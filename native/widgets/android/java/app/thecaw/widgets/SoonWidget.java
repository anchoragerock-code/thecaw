package app.thecaw.widgets;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.widget.RemoteViews;
import app.thecaw.R;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONObject;

/** Widget 3: days until the next issue and the three "Coming up" events. */
public class SoonWidget extends AppWidgetProvider {
    private static final int[] ROWS = {R.id.soon_1, R.id.soon_2, R.id.soon_3};

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        final BroadcastReceiver.PendingResult pr = goAsync();
        final Context app = ctx.getApplicationContext();
        new Thread(() -> {
            try {
                JSONObject j = Latest.load(app);
                RemoteViews rv = new RemoteViews(app.getPackageName(), R.layout.widget_soon);
                rv.setOnClickPendingIntent(R.id.soon_root, Latest.openApp(app));
                rv.setTextViewText(R.id.soon_head, Latest.t("Coming up", "Скоро", "Uskoro"));
                if (j != null) {
                    try {
                        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
                        long days = TimeUnit.MILLISECONDS.toDays(f.parse(j.optString("next_date")).getTime() - System.currentTimeMillis()) + 1;
                        String when = days <= 0 ? Latest.t("New issue today!", "Новый выпуск сегодня!", "Novi broj danas!")
                            : Latest.t("Next issue in " + days + (days == 1 ? " day" : " days"),
                                       "Следующий выпуск через " + days + " дн.", "Sledeći broj za " + days + " d.");
                        rv.setTextViewText(R.id.soon_next, when);
                        SimpleDateFormat out = new SimpleDateFormat("MMM d", Locale.getDefault());
                        JSONArray a = j.optJSONArray("coming_up");
                        for (int i = 0; i < ROWS.length; i++) {
                            String line = "";
                            if (a != null && i < a.length()) {
                                JSONObject c = a.getJSONObject(i);
                                Date d = f.parse(c.optString("date"));
                                line = out.format(d) + "  " + Latest.pick(c.optJSONObject("title"));
                            }
                            rv.setTextViewText(ROWS[i], line);
                        }
                    } catch (Exception ignored) { }
                }
                mgr.updateAppWidget(ids, rv);
            } finally { pr.finish(); }
        }).start();
    }
}
