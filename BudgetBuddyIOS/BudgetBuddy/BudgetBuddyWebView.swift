import SwiftUI
import WebKit
import UIKit
import Vision
import UserNotifications

struct BudgetBuddyWebView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .default()
        configuration.userContentController.add(context.coordinator, name: "receiptScanner")
        configuration.userContentController.add(context.coordinator, name: "reminderScheduler")

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.isOpaque = false
        webView.backgroundColor = .clear
        context.coordinator.webView = webView

        if let fileURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "WebApp"),
           let folderURL = Bundle.main.url(forResource: "WebApp", withExtension: nil) {
            webView.loadFileURL(fileURL, allowingReadAccessTo: folderURL)
        } else {
            webView.loadHTMLString("""
            <html>
            <body style="font-family: -apple-system; padding: 24px;">
              <h2>Earnest</h2>
              <p>The bundled app could not be loaded.</p>
            </body>
            </html>
            """, baseURL: nil)
        }

        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {
    }

    final class Coordinator: NSObject, WKScriptMessageHandler, UINavigationControllerDelegate, UIImagePickerControllerDelegate {
        weak var webView: WKWebView?

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "receiptScanner" {
                presentReceiptCamera()
                return
            }

            if message.name == "reminderScheduler" {
                scheduleReminder(with: message.body)
            }
        }

        private func scheduleReminder(with body: Any) {
            guard let payload = body as? [String: Any],
                  let time = payload["time"] as? String,
                  let note = payload["note"] as? String else {
                return
            }

            let components = time.split(separator: ":")
            guard components.count == 2,
                  let hour = Int(components[0]),
                  let minute = Int(components[1]) else {
                return
            }

            UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
                DispatchQueue.main.async { [weak self] in
                    self?.webView?.evaluateJavaScript("window.handleReminderPermissionResult('\(granted ? "granted" : "denied")');")
                }
            }

            UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ["earnest-daily-reminder"])

            let content = UNMutableNotificationContent()
            content.title = "Earnest Reminder"
            content.body = note
            content.sound = .default

            var dateComponents = DateComponents()
            dateComponents.hour = hour
            dateComponents.minute = minute

            let trigger = UNCalendarNotificationTrigger(dateMatching: dateComponents, repeats: true)
            let request = UNNotificationRequest(identifier: "earnest-daily-reminder", content: content, trigger: trigger)
            UNUserNotificationCenter.current().add(request)
        }

        private func presentReceiptCamera() {
            guard let viewController = topViewController() else { return }

            let picker = UIImagePickerController()
            picker.delegate = self
            picker.allowsEditing = false
            picker.sourceType = UIImagePickerController.isSourceTypeAvailable(.camera) ? .camera : .photoLibrary
            viewController.present(picker, animated: true)
        }

        func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
            picker.dismiss(animated: true)
        }

        func imagePickerController(_ picker: UIImagePickerController, didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey : Any]) {
            picker.dismiss(animated: true)

            guard let image = info[.originalImage] as? UIImage else { return }
            recognizeReceiptText(from: image)
        }

        private func recognizeReceiptText(from image: UIImage) {
            guard let cgImage = image.cgImage else { return }

            let request = VNRecognizeTextRequest { [weak self] request, _ in
                guard let self else { return }
                let observations = request.results as? [VNRecognizedTextObservation] ?? []
                let lines = observations.compactMap { $0.topCandidates(1).first?.string }
                let payload = self.buildReceiptPayload(from: lines)
                self.sendReceiptPayloadToWeb(payload)
            }

            request.recognitionLevel = .accurate
            request.usesLanguageCorrection = true

            let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
            DispatchQueue.global(qos: .userInitiated).async {
                try? handler.perform([request])
            }
        }

        private func buildReceiptPayload(from lines: [String]) -> [String: Any] {
            let cleaned = lines.map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }.filter { !$0.isEmpty }
            let merchant = cleaned.first ?? "Receipt purchase"
            let total = findTotal(in: cleaned) ?? findLastPrice(in: cleaned) ?? 0
            let items = cleaned.compactMap { line -> [String: Any]? in
                guard let price = extractTrailingPrice(from: line) else { return nil }
                let name = line.replacingOccurrences(of: String(price), with: "").trimmingCharacters(in: .whitespaces)
                guard !name.isEmpty, !name.lowercased().contains("total") else { return nil }
                return [
                    "name": name,
                    "price": price
                ]
            }

            return [
                "merchant": merchant,
                "total": total,
                "currency": detectCurrency(in: cleaned),
                "date": isoDateString(from: Date()),
                "items": Array(items.prefix(12))
            ]
        }

        private func detectCurrency(in lines: [String]) -> String {
            let joined = lines.joined(separator: " ").lowercased()
            if joined.contains("php") || joined.contains("peso") {
                return "PHP"
            }
            if joined.contains("$") || joined.contains("usd") {
                return "USD"
            }
            if joined.contains("sgd") {
                return "SGD"
            }
            if joined.contains("eur") {
                return "EUR"
            }
            if joined.contains("jpy") {
                return "JPY"
            }
            if joined.contains("gbp") {
                return "GBP"
            }
            return "PHP"
        }

        private func findTotal(in lines: [String]) -> Double? {
            for line in lines.reversed() {
                if line.lowercased().contains("total"), let price = extractTrailingPrice(from: line) {
                    return price
                }
            }
            return nil
        }

        private func findLastPrice(in lines: [String]) -> Double? {
            for line in lines.reversed() {
                if let price = extractTrailingPrice(from: line) {
                    return price
                }
            }
            return nil
        }

        private func extractTrailingPrice(from line: String) -> Double? {
            let pattern = #"(\d+[.,]\d{2})$"#
            guard let regex = try? NSRegularExpression(pattern: pattern) else { return nil }
            let nsRange = NSRange(line.startIndex..<line.endIndex, in: line)
            guard let match = regex.firstMatch(in: line, options: [], range: nsRange),
                  let range = Range(match.range(at: 1), in: line) else {
                return nil
            }

            let value = line[range].replacingOccurrences(of: ",", with: ".")
            return Double(value)
        }

        private func sendReceiptPayloadToWeb(_ payload: [String: Any]) {
            guard let webView else { return }
            guard let data = try? JSONSerialization.data(withJSONObject: payload, options: []),
                  let json = String(data: data, encoding: .utf8) else {
                return
            }

            DispatchQueue.main.async {
                webView.evaluateJavaScript("window.handleNativeReceiptScan(\(json));")
            }
        }

        private func isoDateString(from date: Date) -> String {
            let formatter = DateFormatter()
            formatter.dateFormat = "yyyy-MM-dd"
            return formatter.string(from: date)
        }

        private func topViewController(base: UIViewController? = nil) -> UIViewController? {
            let root = base ?? UIApplication.shared.connectedScenes
                .compactMap { $0 as? UIWindowScene }
                .flatMap(\.windows)
                .first(where: \.isKeyWindow)?
                .rootViewController

            if let nav = root as? UINavigationController {
                return topViewController(base: nav.visibleViewController)
            }

            if let tab = root as? UITabBarController, let selected = tab.selectedViewController {
                return topViewController(base: selected)
            }

            if let presented = root?.presentedViewController {
                return topViewController(base: presented)
            }

            return root
        }
    }
}
