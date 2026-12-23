GENEALOGY PWA STARTER

What this is
- A small installable PWA shell around your existing Google Apps Script app.
- Your existing Apps Script app and Google Sheets database remain unchanged.
- The service worker caches only these static shell files. It deliberately does
  NOT cache genealogy records or Google sign-in pages.

IMPORTANT: verify the Apps Script URL
The index.html currently points to the deployment URL found in the latest
project code snapshot:
https://script.google.com/macros/s/AKfycby0g8H5DMSDr4IQHLlgyVcc0SX1czOoB_9RxZXuaH6cCPKHT0NnucMJAlaVy8f6R1EuJg/exec

If your current working deployment URL is different, replace APP_URL in
index.html before publishing.

Publish using GitHub Pages
1. Create a private or public GitHub repository named genealogy-pwa.
   (GitHub Pages publishing availability depends on your account/repository plan;
   a public repository is the straightforward free route.)
2. Upload index.html, manifest.webmanifest, service-worker.js, and icon.svg
   to the repository root.
3. In repository Settings > Pages, publish from the main branch / root folder.
4. Open the HTTPS Pages URL on your phone.
5. Android/Chrome: use Install app or the browser menu > Install app.
   iPhone/iPad: open in Safari > Share > Add to Home Screen.

TEST BEFORE RELYING ON IT
- Open the hosted page on desktop and phone.
- Confirm Google sign-in and the genealogy app load inside the frame.
- Test search, person profile, and adding a test person.
- If the embedded app has sign-in/cookie/frame issues, use Open separately.
  In that case, we should switch to a different hosting arrangement rather than
  assume the iframe wrapper is reliable on every device.

Updating the app
- Apps Script code/data changes remain in Apps Script / Google Sheets.
- PWA shell changes are published by updating these static files.
- The shell's service-worker cache is versioned; increment CACHE_NAME in
  service-worker.js when making shell updates.
