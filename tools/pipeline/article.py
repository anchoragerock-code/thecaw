#!/usr/bin/env python3
"""The Caw weekly issue: print the plain text of a source article (for retelling only;
never republish it). Usage: python3 article.py URL [--max 9000]"""
import html, http.cookiejar, re, sys, urllib.request
UA = "Mozilla/5.0 (compatible; CawKidsNewsBot/0.1)"
url = sys.argv[1]
mx = int(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else 9000
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
raw = opener.open(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30).read().decode("utf-8", "replace")
raw = re.sub(r"(?is)<(script|style|nav|footer|header|aside|form)[^>]*>.*?</\1>", " ", raw)
og = re.search(r'<meta[^>]+property="og:image"[^>]+content="([^"]+)"', raw)
paras = [html.unescape(re.sub(r"<[^>]+>", "", p)).strip() for p in re.findall(r"(?is)<p[^>]*>(.*?)</p>", raw)]
paras = [re.sub(r"\s+", " ", p) for p in paras if len(p) > 60]
print("\n\n".join(paras)[:mx])
