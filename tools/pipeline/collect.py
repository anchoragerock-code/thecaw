#!/usr/bin/env python3
"""The Caw weekly issue, step 1: collect candidate stories from the whitelist.

Usage: python3 tools/pipeline/collect.py [--days 8] [--out DIR]
Reads tools/sources/sources_en.json, fetches every RSS/Atom feed of sources with
priority=start, keeps items from the last N days, drops items that hit the
kid-safety blocklist, adds upcoming birthdays (Wikipedia "on this day"),
and writes DIR/candidates.json (DIR defaults to issues/<YYYY-Www>/).
"""
import glob, argparse, datetime as dt, html, json, os, re, sys, time, urllib.request
import feedparser

TOOLS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(TOOLS)  # repository root
UA = "CawKidsNewsBot/0.1 (prototype kids news digest)"

# Words that make a story unsuitable for 7-12 year olds reading alone.
BLOCK = r"""kill|killed|killing|dead|death|deaths|die[sd]?|dying|murder|shoot|shooting|gun|war|wars|bomb|
terror|attack|assault|abuse|rape|sex|sexual|porn|drug|drugs|opioid|overdose|alcohol|suicide|cancer|
disease|pandemic|outbreak|virus|epidemic|famine|starv|crash|disaster|tragedy|victim|injur|wound|blood|
war-torn|missile|weapon|army|military|troops|soldier|police|prison|jail|arrest|crime|criminal|lawsuit|
trump|biden|election|vote|politic|republican|democrat|congress|senate|parliament|tariff|layoff|layoffs|
extinction|extinct|poach|hunted|slaughter|cull|toxic|poison|pollution|collapse|catastroph|threat|
climate crisis|heatwave|wildfire|flood|earthquake|hurricane|tornado|scam|fraud|hack|hacker|abortion|
gender|refugee|migrant|deport|racism|racist|hate|bully|bullying|divorce|funeral|grief|mourning|sad"""
# Audit 2026-12-04: the old pattern matched word beginnings, so "warm", "diet", "saddle", "Gunnison", "armyworm" were all dropped.
# Words match whole (with plural / -ed / -ing endings); only real stems keep the open end.
_STEMS = {"starv", "injur", "politic", "catastroph"}
_WORDS = [w.strip() for w in BLOCK.replace("\n", "").split("|") if w.strip()]
BLOCK_RE = re.compile(r"\b(?:(?:" + "|".join(w for w in _WORDS if w in _STEMS) + r")|(?:" +
                      "|".join(w for w in _WORDS if w not in _STEMS) + "|gunshots?|gunman|gunmen|gunfire|bombing" + r")(?:s|es|ed|ing)?\b)", re.I)

TOPIC_MAP = {  # source topic -> issue rubric
    "nature": "nature", "animals": "animals", "science": "invention",
    "technology": "technology", "space": "space", "good_news": "good_news",
    "dinosaurs": "dinosaurs", "sports": "sports", "kid_heroes": "kid_heroes", "arts": "arts",
    "food": "food", "ocean": "ocean", "records": "records",
    "music": "music",  # candidates for the album review slot, not a news rubric
}

def clean(s, n=600):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    s = re.sub(r"\s+", " ", s).strip()
    return s[:n]

def get(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()

def get_json_retry(urls, tries=4):
    """Wikimedia endpoints rate-limit shared cloud IPs: try mirrors, back off."""
    last = None
    for k in range(tries):
        for u in urls:
            try:
                return json.loads(get(u))
            except Exception as ex:
                last = ex
                time.sleep(2 + 4 * k)
    raise last

SKIP_TITLE = re.compile(r"Good News in History|Horoscope|What We.re Reading|Town Hall|Watch live|\(commentary\)", re.I)
KID_HEROES = re.compile(r"scientist|inventor|engineer|writer|author|novelist|poet|illustrator|artist|painter|"
                        r"composer|musician|explorer|astronaut|cosmonaut|astronomer|physicist|chemist|biologist|"
                        r"naturalist|zoologist|botanist|mathematician|aviator|animator|cartoonist|film ?maker|"
                        r"architect|primatologist|conservationist", re.I)
ADULT_ONLY = re.compile(r"politician|president|prime minister|general|soldier|officer|king|queen|emperor|"
                        r"dictator|criminal|wrestler|footballer|martial|pornograph|model|businessman|businesswoman|banker", re.I)

def iso_week(d):
    y, w, _ = d.isocalendar()
    return f"{y}-W{w:02d}"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=8)
    ap.add_argument("--out")
    ap.add_argument("--archive", action="store_true", help="archive issue: keep news from the --days before the issue date (falls back to the latest news if feeds don't reach back)")
    ap.add_argument("--issue", help="issue date YYYY-MM-DD (default: the coming Saturday); sets the folder and the birthday window")
    a = ap.parse_args()
    now = dt.datetime.now(dt.timezone.utc)
    issue_day = dt.datetime.fromisoformat(a.issue).replace(tzinfo=dt.timezone.utc) if a.issue else now + dt.timedelta(days=1)
    out = a.out or os.path.join(ROOT, "issues", iso_week(issue_day if a.issue else now + dt.timedelta(days=2)))
    os.makedirs(out, exist_ok=True)
    src = json.load(open(os.path.join(TOOLS, "sources", "sources_en.json")))
    ref = min(now, issue_day + dt.timedelta(days=1)) if a.archive else now
    # never reuse a story that is already in any issue
    seen = set()
    for j in glob.glob(os.path.join(ROOT, "issues", "*", "issue.json")):
        try:
            for st in json.load(open(j)).get("stories", []):
                seen.add((st.get("source") or {}).get("url", ""))
        except Exception:
            pass
    cands, report = [], []
    for s in src["sources"]:
        if s.get("priority") != "start" or s.get("kid_safe") == "no":
            continue
        for f in s.get("feeds", []):
            if f.get("type") == "api":
                continue  # APIs are read by coming_up.py
            try:
                feed = feedparser.parse(get(f["url"]))
                n_all = n_keep = 0
                for e in feed.entries:
                    n_all += 1
                    t = e.get("published_parsed") or e.get("updated_parsed")
                    if not t:
                        continue
                    when = dt.datetime(*t[:6], tzinfo=dt.timezone.utc)
                    if ref - when > dt.timedelta(days=a.days) or when > ref:
                        continue
                    link = e.get("link", "")
                    if link in seen:
                        continue
                    seen.add(link)
                    title = clean(e.get("title"), 300)
                    if SKIP_TITLE.search(title):
                        continue
                    summ = clean(e.get("summary") or e.get("description"))
                    hit = BLOCK_RE.search(title + " " + summ)
                    tags = [clean(x.get("term"), 60) for x in e.get("tags", [])][:8]
                    cands.append({
                        "id": f"c{len(cands)+1:03d}", "source_id": s["id"], "source": s["name"],
                        "source_license": s.get("license"), "kid_safe": s.get("kid_safe"),
                        "rubrics": sorted({TOPIC_MAP[t] for t in (f.get("topics") or s.get("topics", [])) if t in TOPIC_MAP}),
                        "title": title, "summary": summ, "link": link, "tags": tags,
                        "published": when.isoformat(), "blocked_word": hit.group(0) if hit else None,
                    })
                    n_keep += 1
                report.append({"feed": f["url"], "ok": True, "items": n_all, "recent": n_keep})
            except Exception as ex:  # one broken feed must not stop the issue
                report.append({"feed": f["url"], "ok": False, "error": str(ex)[:200]})
            time.sleep(0.5)

    # Birthdays of great people for the 7 days after the issue date.
    births = []
    for i in range(0, 8):
        d = issue_day + dt.timedelta(days=i)
        try:
            md = f"{d.month:02d}/{d.day:02d}"
            j = get_json_retry([f"https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/births/{md}",
                                f"https://en.wikipedia.org/api/rest_v1/feed/onthisday/births/{md}"])
            time.sleep(1.5)
            for b in j.get("births", []):
                p = (b.get("pages") or [{}])[0]
                desc = (p.get("description") or "") + " " + (b.get("text") or "")
                if (b.get("year") or 9999) > 1975 or not KID_HEROES.search(desc) or ADULT_ONLY.search(p.get("description") or ""):
                    continue
                births.append({"date": f"{d.month:02d}-{d.day:02d}", "year": b.get("year"), "text": b.get("text"),
                               "wiki": p.get("content_urls", {}).get("desktop", {}).get("page"),
                               "description": p.get("description"),
                               "image_file": (p.get("originalimage") or {}).get("source")})
        except Exception as ex:
            report.append({"feed": f"onthisday {d:%m-%d}", "ok": False, "error": str(ex)[:200]})

    ok = [c for c in cands if not c["blocked_word"]]
    json.dump({"generated": now.isoformat(), "issue": os.path.basename(out), "feeds": report,
               "candidates": ok, "blocked": [c for c in cands if c["blocked_word"]], "birthdays": births},
              open(os.path.join(out, "candidates.json"), "w"), indent=1, ensure_ascii=False)
    print(f"{out}: {len(ok)} candidates, {len(cands)-len(ok)} blocked, {len(births)} birthdays, "
          f"{sum(not r['ok'] for r in report)} failed feeds")

if __name__ == "__main__":
    main()
