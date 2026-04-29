# Earnest

Earnest now has two deliverables in this workspace:

- A browser version in [index.html](C:\Users\iiiNa\OneDrive\Documents\New project\index.html)
- An iOS app project in [BudgetBuddyIOS](C:\Users\iiiNa\OneDrive\Documents\New project\BudgetBuddyIOS)

## What it does

- Lets you type expenses in natural language
- Stores your logbook locally on device using `localStorage` inside the bundled web app
- Defaults to `PHP` / Philippine Peso as the main currency
- Lets you switch display currency and convert between currencies inside the app
- Supports receipt scanning in the iPhone app build and auto-logs the detected total
- Supports multiple books such as House Rent, Food, Grocery, Transportation, and custom books
- Exports the logbook as CSV instead of raw JSON
- Includes a book-level spending chart, smart budget tips, and reminder scheduling
- Shows monthly totals for spending and income
- Supports a monthly budget and remaining balance

## Example messages

- `spent 18.50 on lunch`
- `spent 20k on house rent`
- `spent 24 usd on groceries`
- `paid 120 rent yesterday`
- `income 2500 salary`
- `set budget 1500`
- `delete last`
- `show summary`

## Browser version

Open [index.html](C:\Users\iiiNa\OneDrive\Documents\New project\index.html) in a browser.

If you want a local server instead of opening the file directly, you can run:

```powershell
& "C:\Users\iiiNa\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" -m http.server 8000
```

Then visit `http://localhost:8000`.

## iPhone app version

Open [BudgetBuddy.xcodeproj](C:\Users\iiiNa\OneDrive\Documents\New project\BudgetBuddyIOS\BudgetBuddy.xcodeproj) in Xcode on a Mac.

The iOS app is a native SwiftUI shell with a `WKWebView` that loads the bundled tracker from:

- [BudgetBuddyApp.swift](C:\Users\iiiNa\OneDrive\Documents\New project\BudgetBuddyIOS\BudgetBuddy\BudgetBuddyApp.swift)
- [ContentView.swift](C:\Users\iiiNa\OneDrive\Documents\New project\BudgetBuddyIOS\BudgetBuddy\ContentView.swift)
- [BudgetBuddyWebView.swift](C:\Users\iiiNa\OneDrive\Documents\New project\BudgetBuddyIOS\BudgetBuddy\BudgetBuddyWebView.swift)
- [WebApp](C:\Users\iiiNa\OneDrive\Documents\New project\BudgetBuddyIOS\BudgetBuddy\WebApp)

The iPhone build now also includes native bridges for receipts and reminders:

- The web app sends a `receiptScanner` message from JavaScript
- Swift opens the camera or photo library
- Apple Vision OCR extracts text from the receipt
- The OCR result is parsed into a merchant, total, and item list
- The transaction is auto-added to the logbook
- The web app sends a `reminderScheduler` message from JavaScript
- Swift schedules a repeating local notification using `UNUserNotificationCenter`

## App Store checklist

Before uploading to App Store Connect in Xcode, you still need to do these Apple-specific steps:

1. Replace the placeholder bundle ID `com.example.BudgetBuddy` with your real bundle identifier.
2. Set your Apple Developer team in the Xcode project signing settings.
3. Add proper app icons in `Assets.xcassets/AppIcon.appiconset`.
4. Test on an iPhone simulator and a physical device.
5. Archive the app in Xcode, then upload it through Organizer to App Store Connect.
6. Add screenshots, privacy details, and metadata in App Store Connect before submitting for review.

## Important limitation

This app is now packaged as an iPhone app, but the chat intelligence is still rule-based, not connected to a live AI model. The currency converter also uses locally stored manual rates, not live market rates. Receipt OCR is a best-effort parser and will need real-device validation in Xcode before App Store submission. If you want the chat to feel like a real AI assistant and the converter to use live exchange data, the next step is to add an API-backed message parser plus a rate service.
"# Earnest" 
"# Earnest" 
"# Earnest" 
"# Earnest" 
"# Earnest" 
"# Earnest" 
