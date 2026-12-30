package app.thecaw.widgets;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.widget.RemoteViews;
import app.thecaw.R;

/** Widget 2: the crow. The crow is the approved drawing with the newspaper (drawable crow_widget); the costume and feather count will be added
 *  later (the app will write them to shared preferences "caw_widgets" through a small plugin). */
public class CrowWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        RemoteViews rv = new RemoteViews(ctx.getPackageName(), R.layout.widget_crow);
        rv.setOnClickPendingIntent(R.id.crow_root, Latest.openApp(ctx));
        rv.setTextViewText(R.id.crow_text, Latest.t("Caw! Come read with me", "Кар! Пойдём читать", "Kar! Hajde da čitamo"));
        mgr.updateAppWidget(ids, rv);
    }
}
