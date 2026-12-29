# The Caw in App Store and Google Play (Capacitor)

Plan and reasons: project file `plans/app-stores-and-widgets.md`. Nothing here is published; no accounts exist yet. The code is the same web app; `js/native.js` does nothing in a browser.

## What is in the repo
- `js/native.js` (loaded only by the app, no-op in browsers): links that leave the app wait for the grown-up check and then open in the system browser sheet; weekly reminder (Saturdays 9:00 on the device, no server); vibrations through `CawNative.haptic('tap'|'ok'|'no')`.
- `js/app.js`: calls `haptic()` on right/wrong answers (Crow check, quiz), rewards (toast) and the hold button; skips the service worker inside the app; the About "Notifications" button uses the device reminder instead of Web Push.
- `native/`: Capacitor project (own `package.json`, so web CI never installs it). `capacitor.config.json` holds the app id (`app.thecaw`, forever once published).

## Build on a Mac (or a macOS GitHub Actions runner)
```
python3 tools/build.py --out .        # keep data.js current
cd native && npm install
npm run add:ios && npm run add:android   # once; ios/ and android/ stay out of git until we decide to commit them
npm run sync
npx cap open ios      # Xcode
npx cap open android  # Android Studio
```

## Things to set in the native projects (after `cap add`)
- iOS `Info.plist`: `UIBackgroundModes` = `audio` (Caw Radio keeps playing when the screen locks). No camera, microphone or location keys: the app asks for none. Add a privacy manifest (`PrivacyInfo.xcprivacy`) listing UserDefaults access (reason CA92.1).
- iOS Kids Category: age band 9-11 (check 6-8), no third-party SDKs for analytics or ads. Support URL https://thecaw.app, privacy URL https://thecaw.app/privacy.html.
- Android: `POST_NOTIFICATIONS` (added by the notifications plugin), small notification icon `ic_stat_caw` (white crow silhouette, to be drawn). Target the API level Google requires at submission time. Families policy: declare audience 6-12, no ads.

## Weekly content (open decision)
`data.js` and the photos are copied into the app at build time, so a bundled app only knows the issues it shipped with. Options:
1. Ship an app update every week (CI can do it, but each iOS update goes through review).
2. Let `native.js` fetch fresh `data.js` and photos from thecaw.app when online and keep the bundle as the offline fallback (needs photo URLs made absolute; about a day of work). Recommended.
3. Point the app at `https://thecaw.app` (`server.url`): always current, but it is a pure web wrapper and the likeliest to be rejected by Apple (4.2).
Not built yet; decide before the first TestFlight build.

## Not done yet
Widgets (WidgetKit and Glance), icons and splash for the stores, replacing the "hold 3 seconds" check with a harder one if Apple asks, the vibration on/off switch in About, store listing for iOS.
