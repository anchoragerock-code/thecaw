// After `npx cap add android`: copies the widgets into native/android and registers them in AndroidManifest.xml. Safe to run again.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'widgets', 'android');
const app = path.join(here, 'android', 'app', 'src', 'main');
if (!fs.existsSync(app)) throw new Error('run `npx cap add android` first');
fs.cpSync(path.join(src, 'java'), path.join(app, 'java'), { recursive: true });
// the approved crow artwork first (launcher icons, splash, notification icon, widget crow), then the widgets' own resources
fs.cpSync(path.join(here, 'assets', 'android', 'res'), path.join(app, 'res'), { recursive: true });
fs.cpSync(path.join(src, 'res'), path.join(app, 'res'), { recursive: true });
const mf = path.join(app, 'AndroidManifest.xml');
let x = fs.readFileSync(mf, 'utf8');
if (!x.includes('app.thecaw.widgets.NewsWidget')) {
  if (!x.includes('</application>')) throw new Error('AndroidManifest.xml has no </application>');
  x = x.replace('</application>', fs.readFileSync(path.join(src, 'receivers.xml'), 'utf8') + '    </application>');
}
if (!x.includes('android.permission.INTERNET')) x = x.replace('</manifest>', '    <uses-permission android:name="android.permission.INTERNET" />\n</manifest>');
fs.writeFileSync(mf, x);
console.log('widgets applied to', mf);

// version and signing for store builds: values come from the environment, so the same project also builds an unsigned debug APK
const gp = path.join(app, '..', '..', 'build.gradle');
let g = fs.readFileSync(gp, 'utf8');
if (!g.includes('CAW_KEYSTORE')) {
  g = g.replace('versionCode 1', 'versionCode cawVersionCode')
       .replace('versionName "1.0"', 'versionName cawVersionName')
       .replace('android {', "def cawVersionCode = Integer.parseInt(System.getenv('CAW_VERSION_CODE') ?: '1')\ndef cawVersionName = System.getenv('CAW_VERSION_NAME') ?: '1.0'\n\nandroid {")
       .replace('    buildTypes {', `    signingConfigs {
        release {
            if (System.getenv('CAW_KEYSTORE')) {
                storeFile file(System.getenv('CAW_KEYSTORE'))
                storePassword System.getenv('CAW_KEYSTORE_PASSWORD')
                keyAlias System.getenv('CAW_KEY_ALIAS')
                keyPassword System.getenv('CAW_KEY_PASSWORD')
            }
        }
    }
    buildTypes {`)
       .replace('        release {\n            minifyEnabled false', "        release {\n            if (System.getenv('CAW_KEYSTORE')) { signingConfig signingConfigs.release }\n            minifyEnabled false");
  if (!g.includes('signingConfigs.release') || !g.includes('cawVersionCode')) throw new Error('build.gradle did not match the expected template');
  fs.writeFileSync(gp, g);
}
