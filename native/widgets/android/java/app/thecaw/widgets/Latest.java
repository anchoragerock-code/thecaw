package app.thecaw.widgets;

import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;
import org.json.JSONObject;

/** Shared helpers for the three home-screen widgets: they read https://thecaw.app/latest.json (public, no personal data). */
final class Latest {
    static final String SITE = "https://thecaw.app/";
    private static final String PREFS = "caw_widgets";

    /** Fresh data from the site; the last good copy is kept so widgets still show something offline. */
    static JSONObject load(Context c) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        try {
            String t = new String(get(SITE + "latest.json", 256 * 1024), "UTF-8");
            JSONObject j = new JSONObject(t);
            if (j.has("issue")) { p.edit().putString("latest", t).apply(); return j; }
        } catch (Exception ignored) { }
        try { return new JSONObject(p.getString("latest", "")); } catch (Exception e) { return null; }
    }

    /** en, ru or sr (Latin) from the phone's language; the in-app language is not visible to widgets. */
    static String lang() {
        String l = Locale.getDefault().getLanguage();
        if (l.equals("ru")) return "ru";
        if (l.equals("sr") || l.equals("hr") || l.equals("bs")) return "sr";
        return "en";
    }

    static String pick(JSONObject o) {
        if (o == null) return "";
        String s = o.optString(lang(), "");
        return s.isEmpty() ? o.optString("en", "") : s;
    }

    static Bitmap photo(String path, int maxW) {
        try {
            byte[] b = get(SITE + path, 3 * 1024 * 1024);
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            BitmapFactory.decodeByteArray(b, 0, b.length, o);
            o.inSampleSize = Math.max(1, o.outWidth / maxW);
            o.inJustDecodeBounds = false;
            return BitmapFactory.decodeByteArray(b, 0, b.length, o);
        } catch (Exception e) { return null; }
    }

    static PendingIntent openApp(Context c) {
        Intent i = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static String t(String en, String ru, String sr) {
        String l = lang();
        return l.equals("ru") ? ru : l.equals("sr") ? sr : en;
    }

    private static byte[] get(String url, int max) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(12000);
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                if (out.size() > max) throw new Exception("too big");
            }
            return out.toByteArray();
        } finally { c.disconnect(); }
    }

    private Latest() { }
}
