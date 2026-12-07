#!/usr/bin/env python3
"""The Caw weekly issue: candidates for the "Coming up" block (events in the 2-3
weeks after the issue date). Writes <issue dir>/coming_up_candidates.json.

  python3 tools/pipeline/coming_up.py issues/2026-W50 [--from 2026-12-12] [--days 21]

Sources: Launch Library 2 (rocket launches), Nager.Date (public holidays
for 30 countries), NASA "What's Up" skywatching page of the month
(sky events: read it with article.py, the script only finds the URL).
Big sports events, festivals and cultural days are added by hand from
Wikipedia/official sites; see RUNBOOK.
"""
import argparse, datetime as dt, json, os, re, urllib.request

UA = "CawKidsNewsBot/0.1 (prototype kids news digest)"
SKIP_LAUNCH = re.compile(r"NROL|USSF|military|Starlink|Kuiper|OneWeb|Rassvet|Yaogan|SDA|classified", re.I)
SKIP_HOLIDAY = re.compile(r"genocide|victims|memorial|remembrance|martyr|war|revolution|coup|police|army|armed forces|mourning|regime", re.I)

# A spread of countries on every continent; Nager.Date has no worldwide range query.
COUNTRIES = ["US", "CA", "MX", "BR", "AR", "GB", "IE", "FR", "DE", "IT", "ES", "NL", "SE", "FI", "PL",
             "RS", "GR", "TR", "EG", "ZA", "NG", "KE", "IN", "CN", "JP", "KR", "ID", "PH", "AU", "NZ"]

def get(url):
    return json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30).read())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("issue_dir")
    ap.add_argument("--from", dest="start")
    ap.add_argument("--days", type=int, default=21)
    a = ap.parse_args()
    start = dt.date.fromisoformat(a.start) if a.start else dt.date.today()
    end = start + dt.timedelta(days=a.days)
    out = {"from": start.isoformat(), "to": end.isoformat(), "launches": [], "holidays": [], "sky_page": None, "errors": []}
    try:
        j = get("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=60&mode=detailed")
        for r in j.get("results", []):
            d = (r.get("net") or "")[:10]
            if not d or not (start.isoformat() <= d <= end.isoformat()):
                continue
            if SKIP_LAUNCH.search(r.get("name", "")):
                continue
            m = r.get("mission") or {}
            prec = ((r.get("net_precision") or {}).get("abbrev") or "").upper()
            if prec and prec not in ("SEC", "MIN", "HR", "DAY"):
                continue  # only a month or quarter known: too vague for kids
            out["launches"].append({"date": d, "name": r.get("name"), "provider": (r.get("launch_service_provider") or {}).get("name"),
                                    "mission": m.get("description", "")[:400], "type": m.get("type"),
                                    "crewed": bool((r.get("rocket") or {}).get("spacecraft_stage")),
                                    "pad": ((r.get("pad") or {}).get("location") or {}).get("name"),
                                    "status": (r.get("status") or {}).get("abbrev")})
    except Exception as ex:
        out["errors"].append(f"launches: {ex}")
    seen = {}
    for cc in COUNTRIES:
        for year in sorted({start.year, end.year}):
            try:
                for h in get(f"https://date.nager.at/api/v3/PublicHolidays/{year}/{cc}"):
                    if not (start.isoformat() <= h["date"] <= end.isoformat()) or SKIP_HOLIDAY.search(h.get("name", "")):
                        continue
                    key = (h["date"], h["name"])
                    seen.setdefault(key, {"date": h["date"], "name": h["name"], "countries": []})["countries"].append(cc)
            except Exception as ex:
                out["errors"].append(f"holidays {cc}: {str(ex)[:80]}")
    out["holidays"] = sorted(seen.values(), key=lambda x: x["date"])
    months = {start.strftime("%B %Y"), end.strftime("%B %Y")}
    out["sky_page"] = [f"https://science.nasa.gov/solar-system/skywatching/skywatching-tips/whats-up-{m.split()[0].lower()}-{m.split()[1]}-skywatching-tips-from-nasa/" for m in sorted(months)]
    json.dump(out, open(os.path.join(a.issue_dir, "coming_up_candidates.json"), "w"), indent=1, ensure_ascii=False)
    print(f"{len(out['launches'])} launches, {len(out['holidays'])} holidays, errors: {out['errors']}")
    print("Pick exactly 3 events for coming_up (the best three, mixed kinds).")

if __name__ == "__main__":
    main()
