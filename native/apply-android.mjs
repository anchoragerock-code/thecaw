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
