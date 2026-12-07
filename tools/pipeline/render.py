#!/usr/bin/env python3
"""The Caw weekly issue, last step: resolve photos and build the review page.

  python3 tools/pipeline/render.py issues/2026-W49
Reads issue.json, for every story looks up photo.title on Commons (or keeps a
NASA photo that already has author/license), downloads it to photos/, writes
author/license back into issue.json and builds review.html (self-contained,
images embedded) for a human editor. A story without a free photo is marked
BLOCKED on the page: per house rules no story goes out without a photo.
"""
import base64, html, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import photos

KINDS = {"game": ("Game review", "#7B3FD1"), "movie": ("Movie review", "#C77700"), "album": ("Album review", "#D6338A"),
         "book": ("Book review", "#8A5A00"), "app": ("App review", "#0E7C9A")}
FUN = {"recipe": ("The Caw kitchen", "#E4572E"), "joke": ("Giggles", "#F2A900"), "story": ("Funny story", "#2A9D8F"),
       "prank": ("World's Best Pranks", "#9B5DE5"), "on_this_day": ("On this day", "#3A86FF")}
RUBRICS = {"animals": ("Animals", "#2E9E5B"), "nature": ("Nature", "#1F8A70"), "technology": ("Tech & Space", "#2F5BD3"),
           "invention": ("Inventions", "#7B3FD1"), "good_news": ("Good News", "#E2522F"), "birthday": ("Birthday", "#D6338A"),
           "space": ("Space", "#1B3A8C"), "dinosaurs": ("Dinosaurs & ancient", "#8C5A2B"), "sports": ("Sports", "#E07B00"),
           "kid_heroes": ("Kid heroes", "#C2185B"), "arts": ("Art & music", "#6A3FB5"), "food": ("Food", "#B5651D"),
           "ocean": ("Ocean", "#0077B6"), "records": ("Records & oddities", "#5C7C1F"),
           "kids_movies": ("Movie pick", "#C77700"), "kids_books": ("Book pick", "#8A5A00"), "apps": ("App pick", "#0E7C9A")}

def esc(s): return html.escape(s or "")

USED = set()

def us_date(s):
    """'1901-12-12' -> 'December 12, 1901' (American style, house rule)."""
    import datetime
    try:
        x = datetime.date.fromisoformat(s or "")
    except ValueError:
        return s or ""
    return f"{x:%B} {x.day}, {x.year}"

def resolve(issue_dir, st, i, prefix="s"):
    p = st.get("photo") or {}
    os.makedirs(os.path.join(issue_dir, "photos"), exist_ok=True)
    if p.get("title", "").startswith("File:") and not p.get("license"):
        meta = photos.info(p["title"])
        if not meta:
            p["error"] = "No free licence found on Commons"
            return p
        p.update({k: meta[k] for k in ("page", "image", "author", "license", "license_url", "provider")})
        if p.get("author_fixed"):  # editor's correction when Commons wikitext is too messy to parse
            p["author"] = p["author_fixed"]
    if p.get("image") and not p.get("local"):
        local = os.path.join("photos", f"{prefix}{i+1:02d}.jpg")
        n = i + 1
        while local in USED or os.path.exists(os.path.join(issue_dir, local)):
            n += 1  # never overwrite a photo another item already uses
            local = os.path.join("photos", f"{prefix}{n:02d}.jpg")
        data = None
        urls = [p["image"]] + ([p["image"].replace("/960px-", f"/{w}px-") for w in (1280, 500, 330)]
                               if "/960px-" in p["image"] else [])
        for u in urls:  # uncached thumb sizes are often refused to bots; try other standard sizes
            try:
                data = photos.get(u, tries=2)
                p["image"] = u
                break
            except Exception:
                continue
        if not data:
            raise RuntimeError("empty image download")
        open(os.path.join(issue_dir, local), "wb").write(data)
        p["local"] = local
        p.pop("error", None)
        import time; time.sleep(2)  # be gentle with upload.wikimedia.org
    st["photo"] = p
    return p

def main(issue_dir):
    path = os.path.join(issue_dir, "issue.json")
    issue = json.load(open(path))
    USED.update((x.get("photo") or {}).get("local") for k in ("stories", "reviews", "fun")
                for x in issue.get(k, []) if (x.get("photo") or {}).get("local"))
    for prefix, items in (("s", issue["stories"]), ("r", issue.get("reviews", [])), ("f", issue.get("fun", []))):
        for i, st in enumerate(items):
            try:
                resolve(issue_dir, st, i, prefix)
            except Exception as ex:
                st.setdefault("photo", {})["error"] = str(ex)[:200]
    json.dump(issue, open(path, "w"), indent=1, ensure_ascii=False)

    cards, quiz, rcards, fcards, byref = [], [], [], [], {}
    allitems = ([("s", i, st) for i, st in enumerate(issue["stories"])] + [("r", i, st) for i, st in enumerate(issue.get("reviews", []))]
                + [("f", i, st) for i, st in enumerate(issue.get("fun", []))])
    for prefix, i, st in allitems:
        if prefix == "r":
            name, col = KINDS.get(st["kind"], (st["kind"], "#333"))
        elif prefix == "f":
            name, col = FUN.get(st["kind"], (st["kind"], "#333"))
        else:
            name, col = RUBRICS.get(st["rubric"], (st["rubric"], "#333"))
        p = st.get("photo", {})
        if p.get("local"):
            b64 = base64.b64encode(open(os.path.join(issue_dir, p["local"]), "rb").read()).decode()
            lic = f'<a href="{esc(p.get("license_url"))}">{esc(p["license"])}</a>' if p.get("license_url") else esc(p.get("license"))
            img = (f'<figure><img src="data:image/jpeg;base64,{b64}" alt=""><figcaption>{esc(p.get("caption"))} ' +
                   (f'<span class="credit">Image: {esc(p.get("author"))}. {lic}. <a href="{esc(p.get("page"))}">Official page</a></span></figcaption></figure>'
                      if p.get("kind") == "product_art" else
                      f'<span class="credit">Photo: <a href="{esc(p.get("page"))}">{esc(p.get("author"))}</a>, {lic}</span></figcaption></figure>'))
        else:
            img = f'<div class="blocked">NO PHOTO: {esc(p.get("error", "missing"))}. This item cannot be published.</div>'
        body = "".join(f"<p>{esc(x)}</p>" for x in st.get("body", []))
        words = "".join(f"<li><b>{esc(w['word'])}</b>: {esc(w['meaning'])}</li>" for w in st.get("word_helper", []))
        words = f'<div class="box"><b>Word helper</b><ul>{words}</ul></div>' if words else ""
        cc = st.get("crow_check")
        ccbox = ""
        if cc:
            ccopts = "".join(f'<li class="{"ok" if k == cc["answer"] else ""}">{esc(o)}</li>' for k, o in enumerate(cc["options"]))
            ccbox = f'<div class="box"><b>Crow check</b> (after reading): {esc(cc["q"])}<ol type="A">{ccopts}</ol></div>'
        q = st.get("quiz")
        if prefix == "s" and q: quiz.append(f'<li><b>{esc(q["q"])}</b> <span class="muted">({esc(name)})</span><ol type="A">' +
                    "".join(f'<li class="{"ok" if k == q["answer"] else ""}">{esc(o)}</li>' for k, o in enumerate(q["options"])) + "</ol></li>")
        notes = "".join(f"<li>{esc(n)}</li>" for n in st.get("review_notes", []))
        notes = f'<div class="notes"><b>For the editor</b><ul>{notes}</ul></div>' if notes else ""
        words_count = sum(len(x.split()) for x in st.get("body", []))
        extra = ""
        if prefix == "r":
            extra = f'<p class="verdict"><b>Age {esc(st.get("age"))}.</b> {esc(st.get("verdict"))}</p>'
        if prefix == "f":
            k = st["kind"]
            extra = f'<p class="verdict"><b>Age {esc(st.get("age"))}.</b>' + (f' {esc(st.get("time"))} · serves {esc(st.get("serves"))}' if k == "recipe" else "") + "</p>"
            if k == "recipe":
                body = (f'<div class="cols"><div><h3>You need</h3><ul>{"".join(f"<li>{esc(x)}</li>" for x in st["ingredients"])}</ul></div>'
                        f'<div><h3>Steps</h3><ol>{"".join(f"<li>{esc(x)}</li>" for x in st["steps"])}</ol></div></div>'
                        f'<p class="grownup"><b>Grown-up job:</b> {esc(st.get("grown_up"))}</p>'
                        + (f'<p class="muted">Allergens: {esc(", ".join(st["allergens"]))}</p>' if st.get("allergens") else ""))
            elif k == "joke":
                body = "".join(f'<div class="joke"><p class="jq">{esc(j["q"])}</p><p class="ja">{esc(j["a"])}</p></div>' for j in st["jokes"])
            elif k == "on_this_day":
                extra = (f'<p class="verdict"><span class="year">{esc(st.get("year"))}</span> '
                         f'<b>Age {esc(st.get("age"))}.</b> {esc(us_date(st.get("date")))}</p>')
            elif k == "prank" and st.get("year"):
                extra = (f'<p class="verdict"><span class="year">{esc(st.get("year"))}</span> '
                         f'<b>Age {esc(st.get("age"))}.</b> {esc(st.get("where", ""))}</p>')
            elif k == "prank":
                body = (f'<h3>You need</h3><ul>{"".join(f"<li>{esc(x)}</li>" for x in st.get("you_need", []))}</ul>' + body
                        + f'<p class="grownup"><b>Golden rule:</b> {esc(st.get("rule"))}</p>')
        if st.get("video"):
            v = st["video"]
            body += (f'<p class="grownup"><b>Video:</b> <a href="https://www.youtube.com/watch?v={esc(v["youtube_id"])}">{esc(v.get("title"))}</a>'
                     f' <span class="muted">({esc(v.get("channel"))}, plays in the app with youtube-nocookie)</span></p>')
        src = st.get("source")
        srcline = (f'<p class="src">{"Retold for kids by The Caw from" if prefix != "f" else "Source:"} <a href="{esc(src["url"])}">{esc(src["name"])}: {esc(src.get("title"))}</a></p>'
                   if src else ('' if st.get("origin") else '<p class="src">Written by The Caw.</p>'))
        if st.get("origin"):
            srcline = f'<p class="src"><b>Where it comes from:</b> {esc(st["origin"])}</p>' + srcline
        label = {"s": "", "r": "R", "f": "F"}[prefix]
        html_card = f'''<article id="{prefix}{i+1}" class="{"news" if prefix == "s" else "extra kind-" + st["kind"]}">
<div class="meta"><span class="num">{label}{i+1}</span><span class="tag" style="background:{col}">{esc(name)}</span>
<span class="muted">{esc(st.get("country"))}{" · " + str(words_count) + " words" if words_count else ""}</span></div>
<h2>{esc(st["headline"])}</h2><p class="dek">{esc(st.get("dek"))}</p>{extra}{img}{body}
{words}{ccbox}{srcline}
{notes}</article>'''
        byref[f"{prefix}{i+1}"] = html_card
        {"s": cards, "r": rcards, "f": fcards}[prefix].append(html_card)
    if issue.get("order"):
        feed_html = '<h2 class="section">Feed</h2>' + "".join(byref[r] for r in issue["order"] if r in byref)
    else:
        feed_html = (f'<h2 class="section">News</h2>{"".join(cards)}<h2 class="section">Reviews</h2>{"".join(rcards)}'
                     + (f'<h2 class="section">Fun</h2>{"".join(fcards)}' if fcards else ""))

    everything = issue["stories"] + issue.get("reviews", []) + issue.get("fun", [])
    n_notes = sum(len(s.get("review_notes", [])) for s in everything)
    n_photo = sum(1 for s in everything if s.get("photo", {}).get("local"))
    theme = issue.get("theme")
    num = f"Issue No. {issue['number']} · " if issue.get("number") else ""
    xmas_css = ""
    xmas_head = ""
    edition = ""
    if theme == "christmas":
        xmas_css = """
:root{--bg:#F6E3C4;--card:#FFF4DC;--xr:#C8102E;--xg:#1E6B3A;--gold:#D9A21B}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#14231a;--card:#1f2e24;--xr:#ff5a6e;--xg:#5fc489;--gold:#f0c24a}}
:root[data-theme="dark"]{--bg:#14231a;--card:#1f2e24;--xr:#ff5a6e;--xg:#5fc489;--gold:#f0c24a}
body{background-color:var(--bg);background-image:radial-gradient(circle at 20px 20px,rgba(255,255,255,.55) 2px,transparent 3px),radial-gradient(circle at 60px 70px,rgba(255,255,255,.4) 1.5px,transparent 2.5px);background-size:90px 90px}
header{background:var(--xr);color:#FFF4DC;border:2px solid var(--line);border-radius:24px;padding:18px 20px 14px;position:relative;overflow:hidden}
header h1{color:#FFF4DC}header p{color:#FFE7B0}
.garland{display:flex;justify-content:space-between;margin:-18px -20px 10px;padding:0 6px}
.garland i{width:14px;height:20px;border-radius:50% 50% 45% 45%;display:block;border:2px solid var(--line);margin-top:6px}
.garland i:nth-child(3n){background:var(--gold)}.garland i:nth-child(3n+1){background:var(--xg)}.garland i:nth-child(3n+2){background:#FFF4DC}
.edition{display:inline-block;background:var(--xg);color:#fff;border:2px solid var(--line);border-radius:999px;padding:3px 14px;font:700 14px "Libre Franklin",sans-serif;letter-spacing:.06em;text-transform:uppercase;margin-top:8px}
article,.summary,.quiz{border-top:8px solid var(--xg)}article:nth-of-type(even){border-top-color:var(--xr)}
h2.section{color:var(--xr);border-bottom-color:var(--xg)}
"""
        holly = ('<svg width="54" height="40" viewBox="0 0 54 40" aria-hidden="true" style="position:absolute;right:16px;top:44px">'
                 '<path d="M27 22 C14 4 2 14 4 22 C10 20 12 28 18 26 C20 32 26 30 27 22Z" fill="#1E6B3A" stroke="#1d1a14" stroke-width="2"/>'
                 '<path d="M27 22 C40 4 52 14 50 22 C44 20 42 28 36 26 C34 32 28 30 27 22Z" fill="#1E6B3A" stroke="#1d1a14" stroke-width="2"/>'
                 '<circle cx="22" cy="26" r="5" fill="#C8102E" stroke="#1d1a14" stroke-width="2"/><circle cx="32" cy="27" r="5" fill="#C8102E" stroke="#1d1a14" stroke-width="2"/>'
                 '<circle cx="27" cy="20" r="5" fill="#C8102E" stroke="#1d1a14" stroke-width="2"/></svg>')
        edition = '<span class="edition">' + (f"Issue No. {issue['number']} · " if issue.get("number") else "") + "Christmas edition</span>"
        xmas_head = '<div class="garland">' + "<i></i>" * 14 + "</div>" + holly
    coming = ""
    if issue.get("coming_up"):
        rows = []
        for e in issue["coming_up"]:
            import datetime as _dt
            def us(d):
                x = _dt.date.fromisoformat(d)
                return f"{x:%B} {x.day}"
            when = us(e["date"]) + (f" – {us(e['end'])}" if e.get("end") else "")
            link = f' <a href="{esc(e["link"]["url"])}">{esc(e["link"]["name"])}</a>' if e.get("link") else ""
            rows.append(f'<li><span class="when">{esc(when)}</span><b>{esc(e["title"])}</b> <span class="muted">· {esc(e.get("country"))} · {esc(e.get("kind"))}</span><br>{esc(e["text"])}{link}</li>')
        coming = f'<section class="quiz coming"><h2>Coming up</h2><ul>{"".join(rows)}</ul></section>'
    page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Caw issue draft</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Libre+Franklin:wght@400;600;700&family=UnifrakturMaguntia&family=Gochi+Hand&display=swap" rel="stylesheet">
<style>
:root{{--fun:#E3EEFF;--bg:#FBE9C2;--card:#FFF4DC;--ink:#1d1a14;--muted:#6b5d45;--line:#1d1a14;--ok:#2E9E5B;--warn:#FFD25E;--bad:#E2522F;--link:#2F5BD3}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#1f1b14;--card:#2a251c;--ink:#f4ead3;--muted:#bba98a;--line:#f4ead3;--link:#8fb0ff;--warn:#8a6a10}}}}
:root[data-theme="dark"]{{--bg:#1f1b14;--card:#2a251c;--ink:#f4ead3;--muted:#bba98a;--line:#f4ead3;--link:#8fb0ff;--warn:#8a6a10}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]) article.extra{{--fun:#25304a}}:root:not([data-theme="light"]) article.kind-recipe{{--fun:#4a2a20}}:root:not([data-theme="light"]) article.kind-joke{{--fun:#4a3f12}}:root:not([data-theme="light"]) article.kind-story{{--fun:#173f39}}:root:not([data-theme="light"]) article.kind-prank{{--fun:#35264d}}:root:not([data-theme="light"]) article.kind-on_this_day{{--fun:#1f2f52}}}}
:root[data-theme="dark"] article.extra{{--fun:#25304a}}:root[data-theme="dark"] article.kind-recipe{{--fun:#4a2a20}}:root[data-theme="dark"] article.kind-joke{{--fun:#4a3f12}}:root[data-theme="dark"] article.kind-story{{--fun:#173f39}}:root[data-theme="dark"] article.kind-prank{{--fun:#35264d}}:root[data-theme="dark"] article.kind-on_this_day{{--fun:#1f2f52}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 "Libre Franklin",sans-serif}}
main{{max-width:760px;margin:0 auto;padding:24px 16px 80px}}
header h1{{font:400 52px/1 "UnifrakturMaguntia",serif;margin:0}}header p{{margin:6px 0 0;color:var(--muted)}}
.summary,article,.quiz{{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:20px;margin:20px 0}}
h2{{font:800 28px/1.15 "Playfair Display",serif;margin:10px 0 4px;font-variant-numeric:lining-nums}}
.dek{{font-weight:600;color:var(--muted);margin:0 0 12px}}
.meta{{display:flex;gap:10px;align-items:center;flex-wrap:wrap}}.num{{font:800 20px "Playfair Display",serif;border:2px solid var(--line);border-radius:999px;width:36px;height:36px;display:grid;place-items:center}}
.tag{{color:#fff;font-weight:700;font-size:13px;padding:4px 12px;border-radius:999px;text-transform:uppercase;letter-spacing:.04em}}
.muted{{color:var(--muted);font-size:14px}}
figure{{margin:12px 0}}figure img{{width:100%;border:2px solid var(--line);border-radius:16px;display:block;max-height:420px;object-fit:cover}}
figcaption{{font-size:14px;color:var(--muted);margin-top:6px}}.credit{{display:block}}
a{{color:var(--link)}}.box{{border:2px dashed var(--line);border-radius:14px;padding:10px 14px;margin:12px 0;font-size:15px}}
.box ul,.box ol{{margin:6px 0 0;padding-left:22px}}li.ok{{font-weight:700;color:var(--ok)}}li.ok::after{{content:"  ✓"}}
.src{{font-size:14px}}.notes{{background:var(--warn);color:#1d1a14;border-radius:14px;padding:10px 14px;font-size:15px}}.notes a{{color:#1d1a14}}
.notes ul{{margin:4px 0 0;padding-left:20px}}.blocked{{background:var(--bad);color:#fff;border-radius:14px;padding:14px;font-weight:700}}
.quiz h2{{margin-top:0}}h2.section{{font-size:34px;margin:36px 0 0;border-bottom:3px solid var(--line);padding-bottom:6px}}.verdict{{margin:0 0 8px}}
article.extra{{background:var(--fun);border:3px dashed var(--line);border-radius:28px}}
article.extra h2{{font:400 32px/1.1 "Gochi Hand",cursive}}
article.extra .tag{{transform:rotate(-3deg);font:400 18px "Gochi Hand",cursive;text-transform:none;letter-spacing:0;border:2px solid var(--line)}}
article.extra .num{{border-style:dashed}}
article.kind-recipe{{--fun:#FFE1D6}}article.kind-joke{{--fun:#FFF1B8}}article.kind-story{{--fun:#D8F3EE}}article.kind-prank{{--fun:#EADCFB}}article.kind-on_this_day{{--fun:#DCE8FF}}.year{{display:inline-block;font:700 22px/1 "Gochi Hand",cursive;background:#3A86FF;color:#fff;border-radius:12px;padding:4px 10px;margin-right:6px}}
article.kind-game,article.kind-movie,article.kind-album,article.kind-book,article.kind-app{{--fun:#E3EEFF}}
h3{{font:400 22px "Gochi Hand",cursive;margin:6px 0}}.cols{{display:grid;grid-template-columns:1fr 1.4fr;gap:16px}}@media(max-width:560px){{.cols{{grid-template-columns:1fr}}}}
.grownup{{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:8px 12px}}
.joke{{border-bottom:2px dashed var(--line);padding:6px 0}}.joke:last-child{{border-bottom:0}}.jq{{font-weight:700;margin:0}}.ja{{margin:2px 0 0;font:400 22px "Gochi Hand",cursive}}.coming ul{{list-style:none;padding:0;margin:0}}.coming li{{padding:10px 0;border-top:2px dashed var(--line)}}.coming li:first-child{{border-top:0}}.when{{display:inline-block;font-weight:700;background:var(--ink);color:var(--card);border-radius:999px;padding:1px 10px;margin-right:8px;font-size:14px}}.quiz>ol>li{{margin:10px 0}}.toc{{columns:2;font-size:15px;padding-left:20px}}@media(max-width:560px){{.toc{{columns:1}}h2{{font-size:24px}}header h1{{font-size:40px}}}}
{xmas_css}</style></head><body><main>
<header>{xmas_head}<h1>The Caw</h1>{edition}<p>DRAFT for review · {num}{esc(issue["issue"])} · goes out {esc(issue["date"])}</p></header>
<section class="summary"><b>Editor checklist.</b> {len(issue["stories"])} news stories + {len(issue.get("reviews", []))} reviews, {n_photo} of {len(everything)} with a free photo, {n_notes} notes marked in yellow.
Read each retelling, check the facts against the source link, and say which stories to change or drop.
<ol class="toc">{"".join(f'<li><a href="#s{i+1}">{esc(s["headline"])}</a></li>' for i, s in enumerate(issue["stories"]))}</ol>
{"<b>Coming up:</b> " + str(len(issue["coming_up"])) + " events<br>" if issue.get("coming_up") else ""}<b>Reviews:</b> {" · ".join(f'<a href="#r{i+1}">{esc(KINDS.get(r["kind"], (r["kind"],))[0])}</a>' for i, r in enumerate(issue.get("reviews", [])))}</section>
{feed_html}{coming}
<section class="quiz"><h2>Saturday quiz (Quiz Crow)</h2><p class="muted">One question from each news story. Right answers are marked.</p><ol>{"".join(quiz)}</ol></section>
</main></body></html>'''
    open(os.path.join(issue_dir, "review.html"), "w").write(page)
    print("wrote", os.path.join(issue_dir, "review.html"), f"({n_photo}/{len(everything)} photos)")

if __name__ == "__main__":
    main(sys.argv[1])
