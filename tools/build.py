#!/usr/bin/env python3
"""Build the The Caw web app (installable PWA) from the weekly issues.

  python3 tools/build.py [--out DIR] [--published-only] [--check]

Reads issues/*/issue.json (schema: "stories" = 7 news, "reviews" = 3
reviews with kind game|movie|album|book|app), copies their photos and writes
a static site to DIR (default ./dist): index.html, data.js, sw.js,
manifest.webmanifest, icons, issues/<week>/photos/*. Upload DIR to any static
host (GitHub Pages, Netlify, Cloudflare Pages) to install The Caw on a phone.
"""
import datetime
import glob, json, os, shutil, subprocess, sys, time

TOOLS = os.path.dirname(os.path.abspath(__file__))
HERE = os.path.dirname(TOOLS)  # repository root: the site files (index.html, radio/, fonts/ ...) live here
ISSUES = os.path.join(HERE, "issues")
STATIC = ["index.html", "i18n.js", "css/base.css", "css/extras.css", "css/welcome.css", "js/relang.js", "js/native.js", "js/hand.js", "js/app.js", "privacy.html", "manifest.webmanifest", "img/crow-head.webp", "img/ui/bell-bow.webp", "img/ui/bell.webp", "img/ui/coin.webp", "img/ui/feather.webp", "img/ui/garland.webp", "img/ui/ni-about.webp", "img/ui/ni-crow.webp", "img/ui/ni-radio.webp", "img/ui/ni-today.webp", "img/ui/rule-1.webp", "img/ui/rule-2.webp", "img/ui/rule-3.webp", "img/ui/rule-4.webp", "img/ui/vrule.webp", "img/crow-head-santa.webp", "img/crow-sit.webp", "img/crow-big.webp", "img/crow-big-santa.webp", "img/crow-big-b.webp", "img/crow-big-m.webp", "img/crow-big-p.webp", "img/crow-big-santa-b.webp", "img/crow-big-santa-m.webp", "img/crow-big-santa-p.webp", "img/crow-big-santa-t.webp", "img/crow-big-santa-w.webp", "img/crow-big-t.webp", "img/crow-big-w.webp", "img/crow-sit-b.webp", "img/crow-sit-m.webp", "img/crow-sit-p.webp", "img/crow-sit-santa-b.webp", "img/crow-sit-santa-m.webp", "img/crow-sit-santa-p.webp", "img/crow-sit-santa-t.webp", "img/crow-sit-santa-w.webp", "img/crow-sit-santa.webp", "img/crow-sit-t.webp", "img/crow-sit-w.webp", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "musicians.html", "img/ui/st-btn-en.webp", "img/ui/st-btn-ru.webp", "img/ui/st-btn-sr.webp", "img/ui/st-bub-en.webp", "img/ui/st-bub-ru.webp", "img/ui/st-bub-sr.webp", "img/ui/st-h1-en.webp", "img/ui/st-h1-ru.webp", "img/ui/st-h1-sr.webp", "img/ui/masthead.webp", "img/radio.webp", "img/ui/digits.webp", "img/start-fly.webp", "img/start-fly-mid.webp", "img/start-fly-down.webp", "img/start-bubble.webp", "img/ui/badge-1.webp", "img/ui/badge-2.webp", "img/ui/badge-3.webp", "img/ui/badge-4.webp", "img/ui/badge-5.webp", "img/ui/badge-6.webp", "img/ui/badge-7.webp", "img/ui/badge-8.webp", "img/shop/b/classic.webp", "img/shop/b/cocoa.webp", "img/shop/b/forest.webp", "img/shop/b/golden.webp", "img/shop/b/midnight.webp", "img/shop/b/mint.webp", "img/shop/b/ocean.webp", "img/shop/b/plum.webp", "img/shop/b/rose.webp", "img/shop/b/ruby.webp", "img/shop/b/sky.webp", "img/shop/b/slate.webp", "img/shop/b/snow.webp", "img/shop/bg-ararat.webp", "img/shop/bg-aurora.webp", "img/shop/bg-belgrade.webp", "img/shop/bg-china.webp", "img/shop/bg-egypt.webp", "img/shop/bg-japan.webp", "img/shop/bg-library.webp", "img/shop/bg-london.webp", "img/shop/bg-night.webp", "img/shop/bg-nyc.webp", "img/shop/bg-paris.webp", "img/shop/bg-rome.webp", "img/shop/bg-sea.webp", "img/shop/bg-sky.webp", "img/shop/bg-snow.webp", "img/shop/bg-space.webp", "img/shop/bg-sunset.webp", "img/shop/bg-sydney.webp", "img/shop/bowtie.webp", "img/shop/cap.webp", "img/shop/costume-detective.webp", "img/shop/costume-painter.webp", "img/shop/costume-photographer.webp", "img/shop/costume-pirate.webp", "img/shop/costume-poet.webp", "img/shop/costume-professor.webp", "img/shop/costume-rocker.webp", "img/shop/crown.webp", "img/shop/f_angry.webp", "img/shop/f_doubt.webp", "img/shop/f_happy.webp", "img/shop/f_love.webp", "img/shop/f_sly.webp", "img/shop/f_star.webp", "img/shop/f_think.webp", "img/shop/f_wink.webp", "img/shop/f_wow.webp", "img/shop/g_3d.webp", "img/shop/g_aviator.webp", "img/shop/g_heart.webp", "img/shop/g_round.webp", "img/shop/g_square.webp", "img/shop/g_star.webp", "img/shop/grad.webp", "img/shop/medal.webp", "img/shop/party.webp", "img/shop/santa.webp", "img/shop/scarf.webp", "img/shop/tophat.webp", "img/shop/tree-apple.webp", "img/shop/tree-birch.webp", "img/shop/tree-cherry.webp", "img/shop/tree-maple.webp", "img/shop/tree-oak.webp", "img/shop/tree-palm.webp", "img/shop/tree-pine.webp", "img/shop/tree-snowfir.webp", "img/shop/wizard.webp", "img/ui/frame-card.webp", "img/ui/frame-pill.webp", "img/ui/frame-sq.webp", "img/ui/photo-frame.webp", "img/ui/fr-1.webp", "img/ui/fr-2.webp", "img/ui/fr-3.webp", "img/ui/fr-4.webp", "img/ui/pc1-o.webp", "img/ui/pc1-m.webp", "img/ui/pc2-o.webp", "img/ui/pc2-m.webp", "img/ui/pc3-o.webp", "img/ui/pc3-m.webp", "img/ui/pw1-o.webp", "img/ui/pw1-m.webp", "img/ui/pw2-o.webp", "img/ui/pw2-m.webp", "img/ui/pw3-o.webp", "img/ui/pw3-m.webp", "img/ui/pc4-o.webp", "img/ui/pc4-m.webp", "img/ui/pc5-o.webp", "img/ui/pc5-m.webp", "img/ui/pc6-o.webp", "img/ui/pc6-m.webp", "img/ui/pw4-o.webp", "img/ui/pw4-m.webp", "img/ui/pw5-o.webp", "img/ui/pw5-m.webp", "img/ui/pw6-o.webp", "img/ui/pw6-m.webp", "img/ui/blob-1.webp", "img/ui/blob-2.webp", "img/ui/doodle-arrow.webp", "img/ui/doodle-blot.webp", "img/ui/doodle-star.webp", "img/ui/doodle-wave.webp", "img/ui/doodle-spark.webp", "img/ui/doodle-scrib.webp", "img/ui/doodle-ring.webp", "img/ui/chip-1.webp", "img/ui/chip-2.webp", "img/ui/chip-3.webp", "img/ui/ring.webp", "img/ui/chev-l.webp", "img/ui/pill-green.webp", "img/ui/pill-yellow.webp", "img/ui/rp-prev.webp", "img/ui/rp-next.webp", "img/ui/rp-play.webp", "img/ui/rp-stop.webp", "img/ui/eq-1.webp", "img/ui/eq-2.webp"]  # caw.ics was removed from the site 2026-12-04 (calendar reminder replaced by push)

# --- link whitelist (audit 2026-12-04c) -------------------------------------
# Every link in an issue must lead to a registrable domain from the 0+ whitelist
# (tools/sources/sources_en.json) or one of the extras below. A subdomain of an allowed domain is fine.
LINK_KEYS = ("url", "page", "link", "href", "src", "license_url")
EXTRA_DOMAINS = {
    "wikimedia.org": "Commons photo pages",
    "wikipedia.org": "Wikipedia and Simple Wikipedia",
    "creativecommons.org": "licence deeds",
    "apple.com": "official product pages of apps, books and albums (reviews)",
    "steampowered.com": "official game pages (reviews)",
    "nasa.gov": "NASA news and image libraries",
    "myplate.gov": "recipes", "usda.gov": "recipes", "minecraft.net": "Extra block",
    "archive.org": "CC0 / public-domain photos from the Internet Archive (approved by Narek 2026-12-25)",
}
def _reg(host):
    parts = host.lower().rstrip(".").split(".")
    n = 3 if len(parts) >= 3 and parts[-2] in ("co", "org", "com", "gov", "ac") and len(parts[-1]) == 2 else 2
    return ".".join(parts[-n:])
def allowed_domains():
    from urllib.parse import urlparse
    ok = set(EXTRA_DOMAINS)
    try: src = json.load(open(os.path.join(TOOLS, "sources", "sources_en.json")))
    except Exception as e: sys.exit("ERROR cannot read tools/sources/sources_en.json for the link whitelist: %s" % e)
    for s in src.get("sources", []):
        h = urlparse(s.get("url", "")).hostname
        if h: ok.add(_reg(h))
    return ok
_ALLOWED = None
def check_link(url, path, week):
    global _ALLOWED
    from urllib.parse import urlparse
    if _ALLOWED is None: _ALLOWED = allowed_domains()
    u = urlparse(url)
    if u.scheme != "https" or not u.hostname: return "%s: %s is not an https link: %s" % (week, path, url[:60])
    if _reg(u.hostname) not in _ALLOWED:
        return "%s: %s links to %s, which is not on the 0+ whitelist (add it to tools/sources/sources_en.json only if Narek approved the site): %s" % (week, path, u.hostname, url[:80])
    return None

def validate(d, week):
    """audit 2026-12-04: stop the build on things that would break or endanger the app."""
    errs = []
    def urls(node, path=""):
        if isinstance(node, dict):
            for k, v in node.items(): urls(v, path + "/" + k)
        elif isinstance(node, list):
            for i, v in enumerate(node): urls(v, "%s/%d" % (path, i))
        elif isinstance(node, str) and path.rsplit("/", 1)[-1] in LINK_KEYS and node:
            e = check_link(node, path, week)
            if e: errs.append(e)
    urls(d)
    for grp in ("stories", "reviews", "fun", "extra"):
        for i, s in enumerate(d.get(grp, [])):
            tag = "%s %s[%d]" % (week, grp, i)
            if not s.get("headline"): errs.append(tag + ": no headline")
            if grp != "fun" and not s.get("body"): errs.append(tag + ": no body")
            if grp == "stories":
                q = s.get("quiz") or {}
                if q and not (isinstance(q.get("answer"), int) and 0 <= q["answer"] < len(q.get("options", []))): errs.append(tag + ": quiz answer index out of range")
            cc = s.get("crow_check") or {}
            if cc and not (isinstance(cc.get("answer"), int) and 0 <= cc["answer"] < len(cc.get("options", []))): errs.append(tag + ": crow_check answer index out of range")
            ph = s.get("photo") or {}
            if grp == "extra":  # Extra (Narek 2026-12-04): bonus news after the quiz, 2-3 items, same schema as stories (no quiz needed)
                if not cc: errs.append(tag + ": extra needs a crow_check")
                if not (s.get("source") or {}).get("url"): errs.append(tag + ": extra needs a source link")
                if not ph.get("local"): errs.append(tag + ": no photo")
            if grp == "stories" and not ph.get("local"): errs.append(tag + ": no photo")
    if not d.get("date"): errs.append(week + ": no date")
    return errs

def main():
    out = os.path.join(HERE, "dist")
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    check = "--check" in sys.argv  # CI: build into a temp dir (no radio mp3s copied) and fail if the committed data.js / sw.js are out of date
    if check:
        import tempfile; out = tempfile.mkdtemp(prefix="caw-build-")
    same = os.path.realpath(out) == os.path.realpath(HERE)  # building in place: nothing to copy
    def _cp(s, d):
        os.makedirs(os.path.dirname(d), exist_ok=True)
        if os.path.realpath(s) != os.path.realpath(d): shutil.copyfile(s, d)
    published_only = "--published-only" in sys.argv
    os.makedirs(out, exist_ok=True)
    issues, files, bad = [], [], []
    for path in sorted(glob.glob(os.path.join(ISSUES, "*", "issue.json"))):
        d = json.load(open(path))
        if published_only and d.get("status") == "draft":
            continue
        week = os.path.basename(os.path.dirname(path))
        for e in validate(d, week): print("ERROR", e); bad.append(e)
        d["_dir"] = "issues/" + week
        # Crow of the week (Narek 2026-12-03): "crow_of_week": {"local": "crow/<file>.png", "by": "Mia", "age": 9}
        # a reader's drawing sent in by a grown-up; replaces the header crow for that issue
        cw = d.get("crow_of_week") or {}
        if cw.get("local"):
            src = os.path.join(os.path.dirname(path), cw["local"])
            if os.path.exists(src):
                dst = os.path.join(out, "issues", week, cw["local"])
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                _cp(src, dst)
                files.append("issues/%s/%s" % (week, cw["local"]))
            else:
                print("WARNING: missing crow of the week", src)
                d.pop("crow_of_week", None)
        for s in d.get("stories", []) + d.get("reviews", []) + d.get("fun", []) + d.get("extra", []):
            s.pop("review_notes", None)  # editor notes never go to kids
            loc = (s.get("photo") or {}).get("local")
            if loc:
                src = os.path.join(os.path.dirname(path), loc)
                dst = os.path.join(out, "issues", week, loc)
                if os.path.exists(src):
                    os.makedirs(os.path.dirname(dst), exist_ok=True)
                    _cp(src, dst)
                    files.append("issues/%s/%s" % (week, loc))
                else:
                    print("WARNING: missing photo", src)
        # translations (Narek 2026-12-03): issues/<week>/i18n/ru.json, sr.json = {"path": value}
        tr = {}
        for lang in ("ru", "sr"):
            tp = os.path.join(os.path.dirname(path), "i18n", lang + ".json")
            if os.path.exists(tp):
                tr[lang] = {k: v for k, v in json.load(open(tp)).items() if not k.startswith("_")}
        if tr:
            d["i18n"] = tr
        issues.append(d)
        n, r = len(d.get("stories", [])), len(d.get("reviews", []))
        print("%s: %d stories, %d reviews, status=%s, languages=%s" % (week, n, r, d.get("status"), ",".join(["en"] + sorted(d.get("i18n", {})))))
    with open(os.path.join(out, "data.js"), "w") as f:
        f.write("window.CAW_ISSUES=" + json.dumps(issues, ensure_ascii=False, separators=(",", ":")) + ";\n")
    # 2026-12-29: latest.json is what the home-screen widgets read (no personal data, public site only): the newest PUBLISHED issue in three languages
    pub = [i for i in issues if i.get("status") == "published"]
    latest = {}
    if pub:
        d = pub[-1]; tr = d.get("i18n", {}); st0 = d["stories"][0]; ph = st0.get("photo") or {}
        def L(key, en):
            return {"en": en, **{lg: tr[lg][key] for lg in ("ru", "sr") if lg in tr and key in tr[lg]}}
        latest = {"issue": d["issue"], "number": d.get("number"), "date": d["date"],
                  "next_date": (datetime.date.fromisoformat(d["date"]) + datetime.timedelta(days=7)).isoformat(),
                  "headline": L("stories.0.headline", st0["headline"]), "dek": L("stories.0.dek", st0.get("dek", "")),
                  "photo": "%s/%s" % (d["_dir"], ph["local"]) if ph.get("local") else "",
                  "photo_credit": " ".join(x for x in (ph.get("author"), ph.get("license")) if x),
                  "coming_up": [{"date": c.get("date"), "title": L("coming_up.%d.title" % k, c.get("title", ""))} for k, c in enumerate(d.get("coming_up", [])[:3])]}
    with open(os.path.join(out, "latest.json"), "w") as f:
        json.dump(latest, f, ensure_ascii=False, indent=1); f.write("\n")
    for name in STATIC:
        _cp(os.path.join(HERE, name), os.path.join(out, name))
    def _radio_copy(s, d):  # 2026-12-04: the mp3s already in the site folder win (they were re-tagged in the repo); only new songs are copied
        if s.endswith(".mp3") and os.path.exists(d): return d
        return shutil.copy2(s, d)
    if check:  # keep CI light: radio.js and tracks.json only, the mp3s are checked in place
        os.makedirs(os.path.join(out, "radio")); [shutil.copy2(os.path.join(HERE, "radio", n), os.path.join(out, "radio", n)) for n in ("radio.js", "tracks.json")]
    elif not same:
        shutil.copytree(os.path.join(HERE, "radio"), os.path.join(out, "radio"), dirs_exist_ok=True, copy_function=_radio_copy)  # Caw Radio player, playlist and mp3s
    rp = os.path.join(out, "radio", "tracks.json")  # only publish songs whose mp3 is really there
    rl = json.load(open(rp)); rl["tracks"] = rl["tracks"] if rl.get("audio_base") else [t for t in rl["tracks"] if os.path.exists(os.path.join(HERE if check else out, t["file"]))]  # songs live in the thecaw-radio repo when audio_base is set
    json.dump(rl, open(rp, "w"), ensure_ascii=False, indent=1); print("radio: %d songs" % len(rl["tracks"]))
    fdir = os.path.join(HERE, "fonts")  # self-hosted fonts: no requests to Google
    if not same and not check: shutil.copytree(fdir, os.path.join(out, "fonts"), dirs_exist_ok=True)
    fonts = ["fonts/" + n for n in sorted(os.listdir(fdir))]
    # 2026-12-04 (audit): the repo is the source of truth for what changed on the site. Never lose these when building INTO a clone of the repo:
    # - const CAW_BUILD in js/app.js is stamped by .github/workflows/pages.yml at publish time together with version.json; keep the stamp that is already there
    # - about/, tests/, .github/, CNAME, README.md, version.json are not built here and are left alone (the build only adds and overwrites, never deletes)
    ip = os.path.join(out, "js", "app.js"); vp = os.path.join(out, "version.json")
    src = open(ip).read()
    if "\nconst CAW_BUILD='" not in src: sys.exit("build stopped: js/app.js has no const CAW_BUILD line")
    if os.path.exists(vp):
        import re
        v = json.load(open(vp)).get("v", "dev")
        open(ip, "w").write(re.sub(r"^const CAW_BUILD='[^']*';", lambda m: "const CAW_BUILD='%s';" % v, src, count=1, flags=re.M))
    # sw.js is no longer a template: the repository's own sw.js is edited by hand, and the build only rewrites its three data lines (CACHE, FILES, PHOTOS)
    import re
    sw = open(os.path.join(HERE, "sw.js")).read()
    shell = ["./", "index.html", "i18n.js", "css/base.css", "css/extras.css", "css/welcome.css", "js/relang.js", "js/native.js", "js/hand.js", "js/app.js", "data.js", "manifest.webmanifest", "img/crow-head.webp", "img/crow-head-santa.webp", "img/crow-sit.webp", "img/crow-big.webp", "img/crow-big-santa.webp", "img/crow-big-b.webp", "img/crow-big-m.webp", "img/crow-big-p.webp", "img/crow-big-santa-b.webp", "img/crow-big-santa-m.webp", "img/crow-big-santa-p.webp", "img/crow-big-santa-t.webp", "img/crow-big-santa-w.webp", "img/crow-big-t.webp", "img/crow-big-w.webp", "img/crow-sit-b.webp", "img/crow-sit-m.webp", "img/crow-sit-p.webp", "img/crow-sit-santa-b.webp", "img/crow-sit-santa-m.webp", "img/crow-sit-santa-p.webp", "img/crow-sit-santa-t.webp", "img/crow-sit-santa-w.webp", "img/crow-sit-santa.webp", "img/crow-sit-t.webp", "img/crow-sit-w.webp", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "privacy.html", "radio/radio.js"] + fonts
    newest = sorted({f.split("/")[1] for f in files if f.startswith("issues/")})[-2:]  # audit 2026-12-04: pre-cache only the two newest issues' photos
    photos = [f for f in files if f.split("/")[1] in newest]
    old_files = json.loads(re.search(r"^const FILES = (\[.*?\]);", sw, re.M).group(1))
    if check and set(old_files) != set(shell): bad.append("sw.js FILES list is out of date (missing: %s, extra: %s): run `python3 tools/build.py --out .`" % (sorted(set(shell) - set(old_files)), sorted(set(old_files) - set(shell))))
    sw = re.sub(r"^const CACHE = '[^']*';", lambda m: "const CACHE = 'caw-%s';" % time.strftime("%Y%m%d%H%M%S"), sw, count=1, flags=re.M)
    sw = re.sub(r"^const FILES = \[.*?\];", lambda m: "const FILES = %s;" % json.dumps(shell), sw, count=1, flags=re.M)
    sw = re.sub(r"^const PHOTOS = \[.*?\];", lambda m: "const PHOTOS = %s;" % json.dumps(photos), sw, count=1, flags=re.M)
    open(os.path.join(out, "sw.js"), "w").write(sw)
    if check:
        # the build must reproduce what is committed: same issues in data.js (sw.js differs only by its timestamp)
        committed = open(os.path.join(HERE, "data.js")).read()
        if committed != open(os.path.join(out, "data.js")).read(): bad.append("data.js in the repository is out of date: run `python3 tools/build.py --out .` and commit")
        if not os.path.exists(os.path.join(HERE, "latest.json")) or open(os.path.join(HERE, "latest.json")).read() != open(os.path.join(out, "latest.json")).read(): bad.append("latest.json in the repository is out of date: run `python3 tools/build.py --out .` and commit")
        shutil.rmtree(out, ignore_errors=True)
    if bad: sys.exit("build stopped: %d problem(s) above" % len(bad))
    print("built", out)
    if not check:  # 2026-12-07: keep the crawlable pages (en/ ru/ sr/) and sitemap.xml in step with data.js, no separate step to remember
        seo = os.path.join(HERE, "scripts", "build-seo.mjs")
        try:
            subprocess.run(["node", seo], cwd=out, check=True)
        except FileNotFoundError:
            sys.exit("build stopped: node is not installed, so scripts/build-seo.mjs could not run (the SEO pages would go stale)")
        except subprocess.CalledProcessError:
            sys.exit("build stopped: scripts/build-seo.mjs failed")

if __name__ == "__main__":
    main()
