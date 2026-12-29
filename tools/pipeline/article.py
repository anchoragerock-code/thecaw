#!/usr/bin/env python3
"""The Caw weekly issue: print the plain text of a source article (for retelling only;
never republish it).

  python3 article.py URL [--max 9000] [--no-cache]

Cost cuts (agent process, step 3): only the main text (inside <article> or <main> when the page has one),
boilerplate lines (cookies, newsletter, share, related) removed, capped at --max characters (about 1,500
words), and cached in .cache/articles/ at the repo root (git-ignored) so a retry does not fetch again."""
import hashlib, html, http.cookiejar, os, re, sys, urllib.request
UA = "Mozilla/5.0 (compatible; CawKidsNewsBot/0.1)"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BOILER = re.compile(r"cookie|newsletter|subscribe|sign up|follow us|share this|related (stories|articles)|"
                    r"all rights reserved|privacy policy|advertisement|read more:|click here", re.I)

def fetch(url):
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    return opener.open(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30).read().decode("utf-8", "replace")

def extract(raw, mx):
    raw = re.sub(r"(?is)<(script|style|nav|footer|header|aside|form)[^>]*>.*?</\1>", " ", raw)
    m = re.search(r"(?is)<article[^>]*>(.*)</article>", raw) or re.search(r"(?is)<main[^>]*>(.*)</main>", raw)
    body = m.group(1) if m and len(m.group(1)) > 1500 else raw
    paras = [html.unescape(re.sub(r"<[^>]+>", "", p)).strip() for p in re.findall(r"(?is)<p[^>]*>(.*?)</p>", body)]
    paras = [re.sub(r"\s+", " ", p) for p in paras]
    paras = [p for p in paras if len(p) > 60 and not BOILER.search(p)]
    return "\n\n".join(paras)[:mx]

def main():
    url = sys.argv[1]
    mx = int(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else 9000
    cdir = os.path.join(ROOT, ".cache", "articles")
    cfile = os.path.join(cdir, hashlib.sha1(url.encode()).hexdigest()[:16] + ".txt")
    if "--no-cache" not in sys.argv and os.path.exists(cfile):
        print(open(cfile, encoding="utf-8").read()[:mx])
        return
    text = extract(fetch(url), mx)
    os.makedirs(cdir, exist_ok=True)
    open(cfile, "w", encoding="utf-8").write(text)
    print(text)

if __name__ == "__main__":
    main()
