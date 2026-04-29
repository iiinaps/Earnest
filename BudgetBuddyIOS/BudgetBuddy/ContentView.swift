import SwiftUI

struct ContentView: View {
    var body: some View {
        NavigationStack {
            BudgetBuddyWebView()
                .ignoresSafeArea(.container, edges: .bottom)
                .navigationTitle("Earnest")
                .navigationBarTitleDisplayMode(.inline)
        }
    }
}

#Preview {
    ContentView()
}
