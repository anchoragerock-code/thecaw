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
- Android: `POST_NOTIFICATIONS` (added by the notifications plugin), small notification icon `ic_stat_caw` (placeholder silhouette is in `native/widgets/android/res/drawable`). Target the API level Google requires at submission time. Families policy: declare audience 6-12, no ads.

## Artwork (2026-12-30)
Approved crow drawings are in `native/assets/src`; `python3 native/make-assets.py` turns them into `native/assets/android/res` (adaptive and legacy launcher icons on teal #317F98, cream splash with the crow, white notification icon, widget crow) and `native/assets/store` (1024 px icon for the App Store, 512 px icon and 1024x500 feature graphic for Google Play). `apply-android.mjs` copies the Android part into the project. If the design thread publishes a different final icon, replace the files in `assets/src` and run the script again.

## Weekly content (done)
The app ships with the issues that existed at build time. At every start `js/native.js` fetches `https://thecaw.app/data.js`; if the list of issues (week and status) differs, it saves the new file on the phone and restarts once. Photos missing inside the app are loaded from thecaw.app (the page's CSP allows `https://thecaw.app` for images and requests). Offline, the saved or shipped copy is used. Only our own site is contacted, no personal data is sent.

## Widgets (Android, first draft)
`tools/build.py` writes `latest.json` (newest published issue: headline, photo and credit, next issue date, three "Coming up" items, in en/ru/sr) next to `data.js`; CI checks it is up to date. Widgets read it over HTTPS.
`native/widgets/android/` holds three widgets in plain Java and RemoteViews (no extra Gradle setup): News (headline and photo), Crow (placeholder: app icon until the redesign, feather count and costume will come through a small plugin), Soon (days to the next issue and Coming up). The language follows the phone, because widgets cannot see the app's own language setting.
`node native/apply-android.mjs` copies them into `native/android` after `npx cap add android` and registers them in the manifest. The workflow `native-android.yml` does all of this on GitHub and builds a debug APK (artifact `thecaw-debug-apk`), so the native code is compiled on every change. Not yet tried on a phone.
iOS widgets (WidgetKit) come after the Android build is accepted by Google.

## Not done yet
iOS widgets, iOS icon and splash wiring (the 1024 px icon is in assets/store), replacing the "hold 3 seconds" check with a harder one if Apple asks, the vibration on/off switch in About, store listing for iOS.
