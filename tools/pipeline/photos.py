#!/usr/bin/env python3
"""The Caw weekly issue, photo helper: find FREE photos with author + licence.

  python3 photos.py search "sea otter" [--n 6]   -> JSON list of free Commons files
  python3 photos.py nasa "europa clipper" [--n 5] -> JSON list of NASA public-domain images
  python3 photos.py info "File:Name.jpg"          -> licence/author of one Commons file
  python3 photos.py get URL OUT.jpg               -> download (Commons 960px thumb or NASA)

Rules (story-photos memory): only public domain, CC0, CC BY, CC BY-SA. Never the
publisher's own photo. The Commons API is rate-limited from cloud IPs, so this
uses the Special:Search HTML page and the file page's ?action=raw wikitext.
"""
import hashlib, html, json, re, sys, time, urllib.parse, urllib.request

UA = "CawKidsNewsBot/0.1 (prototype kids news digest)"
COMMONS = "https://commons.wikimedia.org"

def get(url, timeout=30, tries=4):
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == tries - 1:
                raise
            time.sleep(5 + 10 * k)

LICENSES = [  # (regex on wikitext, label, url)
    (r"\{\{\s*(cc-zero|cc0)", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"),
    (r"\{\{\s*(pd-[\w-]+|public domain|pd\b|PD-USGov[\w-]*|NASA)", "Public domain", None),
    (r"cc-by-sa-(\d\.\d)", "CC BY-SA {v}", "https://creativecommons.org/licenses/by-sa/{v}/"),
    (r"cc-by-(\d\.\d)", "CC BY {v}", "https://creativecommons.org/licenses/by/{v}/"),
]
BAD = re.compile(r"cc-by-nc|cc-by-nd|non-?commercial|fair use|\{\{\s*(delete|copyvio|speedy)", re.I)

def strip_wiki(s):
    s = re.sub(r"<ref.*?</ref>|<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]+)\]\]", r"\1", s)           # [[link|text]]
    s = re.sub(r"\[https?://\S+ ([^\]]+)\]", r"\1", s)                # [url text]
    s = re.sub(r"\{\{\s*user at project\s*\|([^}|]+)[^}]*\}\}", r"\1", s, flags=re.I)
    s = re.sub(r"\{\{\s*(?:Creator|U|User|Uw|Ul):?\s*\|?([^}|]+)[^}]*\}\}", r"\1", s, flags=re.I)
    s = re.sub(r"\{\{[^{}]*\}\}", "", s)
    s = re.sub(r"<[^>]+>|'''?|User:", "", s)
    return re.sub(r"\s+", " ", s).strip(" .,;")

def info(title):
    title = title if title.startswith("File:") else "File:" + title
    raw = get(f"{COMMONS}/wiki/{urllib.parse.quote(title.replace(' ', '_'))}?action=raw").decode("utf-8", "replace")
    if BAD.search(raw):
        return None
    lic = None
    for rx, label, url in LICENSES:
        m = re.search(rx, raw, re.I)
        if m:
            v = m.group(1) if "{v}" in label else ""
            lic = {"license": label.format(v=v), "license_url": url.format(v=v) if url else None}
            break
    if not lic:
        return None
    m = re.search(r"\|\s*author\s*=\s*(.+?)\n\s*\|", raw, re.I | re.S)
    author = strip_wiki(m.group(1)) if m else ""
    if not author or len(author) > 120:
        author = "unknown author" if not author else author[:120]
    m = re.search(r"\|\s*description\s*=\s*(.+?)\n\s*\|", raw, re.I | re.S)
    desc = strip_wiki(m.group(1))[:300] if m else ""
    name = title[5:].replace(" ", "_")
    h = hashlib.md5(name.encode()).hexdigest()
    ext = name.rsplit(".", 1)[-1].lower()
    thumb = f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{urllib.parse.quote(name)}/960px-{urllib.parse.quote(name)}"
    if ext == "svg":
        thumb += ".png"
    return {"provider": "Wikimedia Commons", "title": title, "page": f"{COMMONS}/wiki/{urllib.parse.quote(name)}",
            "image": thumb, "author": author, "description": desc, **lic}

def search(q, n=6):
    url = f"{COMMONS}/w/index.php?" + urllib.parse.urlencode(
        {"search": q + " filetype:bitmap", "title": "Special:Search", "ns6": 1, "fulltext": 1, "limit": 30})
    page = get(url).decode("utf-8", "replace")
    titles = []
    for t in re.findall(r'title="(File:[^"]+)"', page):
        t = html.unescape(t)
        if "page does not exist" in t or t in titles or not re.search(r"\.(jpe?g|png|tiff?|webp)$", t, re.I):
            continue
        titles.append(t)
    out = []
    for t in titles:
        if len(out) >= n:
            break
        try:
            r = info(t)
        except Exception:
            r = None
        if r:
            out.append(r)
        time.sleep(0.7)
    return out

def nasa(q, n=5):
    j = json.loads(get("https://images-api.nasa.gov/search?" + urllib.parse.urlencode(
        {"q": q, "media_type": "image", "page_size": 20})))
    out = []
    for it in j["collection"]["items"][: n * 2]:
        d = it["data"][0]
        nid = d["nasa_id"]
        credit = d.get("photographer") or d.get("secondary_creator") or d.get("center") or ""
        credit = credit if "NASA" in credit else ("NASA/" + credit if credit else "NASA")
        out.append({"provider": "NASA Image and Video Library", "title": d.get("title"),
                    "page": f"https://images.nasa.gov/details/{urllib.parse.quote(nid)}",
                    "image": f"https://images-assets.nasa.gov/image/{urllib.parse.quote(nid)}/{urllib.parse.quote(nid)}~medium.jpg",
                    "author": credit, "description": re.sub(r"\s+", " ", d.get("description", ""))[:300],
                    "license": "Public domain (NASA)", "license_url": "https://www.nasa.gov/nasa-brand-center/images-and-media/"})
        if len(out) >= n:
            break
    return out

if __name__ == "__main__":
    cmd, arg = sys.argv[1], sys.argv[2]
    n = int(sys.argv[sys.argv.index("--n") + 1]) if "--n" in sys.argv else None
    if cmd == "search":
        print(json.dumps(search(arg, n or 6), indent=1, ensure_ascii=False))
    elif cmd == "nasa":
        print(json.dumps(nasa(arg, n or 5), indent=1, ensure_ascii=False))
    elif cmd == "info":
        print(json.dumps(info(arg), indent=1, ensure_ascii=False))
    elif cmd == "get":
        open(sys.argv[3], "wb").write(get(arg))
        print("saved", sys.argv[3])
