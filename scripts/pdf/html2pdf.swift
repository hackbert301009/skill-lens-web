// Macht aus einer Webseite ein PDF, mit dem WebKit, das in macOS steckt.
// Aufruf: swift scripts/pdf/html2pdf.swift <URL> <ziel.pdf>
import AppKit
import WebKit

let args = CommandLine.arguments
guard args.count == 3, let url = URL(string: args[1]) else { print("Aufruf: html2pdf <URL> <ziel.pdf>"); exit(1) }
NSApplication.shared.setActivationPolicy(.prohibited)

let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 800, height: 900), styleMask: [.borderless], backing: .buffered, defer: false)
let config = WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
let web = WKWebView(frame: window.frame, configuration: config)
window.contentView = web

final class Printer: NSObject, WKNavigationDelegate {
  func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
    // Das Einblenden beim Scrollen laeuft in einem unsichtbaren Fenster nie ab.
    webView.evaluateJavaScript(
      "document.querySelectorAll('.reveal').forEach(e => { e.style.transition = 'none'; e.classList.add('is-visible') })",
      completionHandler: nil)
    // Schriften und Bilder brauchen nach dem Laden noch einen Augenblick.
    DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
      let info = NSPrintInfo()
      info.paperSize = NSSize(width: 595, height: 842)
      info.topMargin = 45; info.bottomMargin = 45; info.leftMargin = 45; info.rightMargin = 45
      info.jobDisposition = .save
      info.dictionary()[NSPrintInfo.AttributeKey.jobSavingURL] = URL(fileURLWithPath: args[2])
      info.horizontalPagination = .fit
      let job = webView.printOperation(with: info)
      job.showsPrintPanel = false
      job.showsProgressPanel = false
      job.view?.frame = NSRect(x: 0, y: 0, width: 595, height: 842)
      job.runModal(for: window, delegate: self, didRun: #selector(self.done), contextInfo: nil)
    }
  }
  @objc func done(_ job: NSPrintOperation, success: Bool, contextInfo: UnsafeMutableRawPointer?) {
    print(success ? "geschrieben: \(args[2])" : "fehlgeschlagen")
    exit(success ? 0 : 1)
  }
}
let printer = Printer()
web.navigationDelegate = printer
web.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 40) { print("Zeit abgelaufen"); exit(2) }
NSApplication.shared.run()
