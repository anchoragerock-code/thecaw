package app.thecaw.widgets;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.graphics.Bitmap;
import android.widget.RemoteViews;
import app.thecaw.R;
import org.json.JSONObject;

/** Widget 1: the headline and photo of the newest issue. */
public class NewsWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        final BroadcastReceiver.PendingResult pr = goAsync();
        final Context app = ctx.getApplicationContext();
        new Thread(() -> {
            try {
                JSONObject j = Latest.load(app);
                RemoteViews rv = new RemoteViews(app.getPackageName(), R.layout.widget_news);
                rv.setOnClickPendingIntent(R.id.news_root, Latest.openApp(app));
                if (j != null) {
                    rv.setTextViewText(R.id.news_title, Latest.pick(j.optJSONObject("headline")));
                    rv.setTextViewText(R.id.news_credit, j.optString("photo_credit", ""));
                    String ph = j.optString("photo", "");
                    Bitmap b = ph.isEmpty() ? null : Latest.photo(ph, 600);
                    if (b != null) rv.setImageViewBitmap(R.id.news_photo, b);
                } else {
                    rv.setTextViewText(R.id.news_title, Latest.t("Open The Caw", "Открой The Caw", "Otvori The Caw"));
                }
                mgr.updateAppWidget(ids, rv);
            } finally { pr.finish(); }
        }).start();
    }
}
