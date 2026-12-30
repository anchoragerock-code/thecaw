#!/usr/bin/env python3
"""Copyright gate, no model needed (cost step): finds sentences copied from the source article.

  python3 tools/pipeline/check_copy.py issues/<week> [--n 7] [--offline]

For every story, fetches the source text (article.py, cached in .cache/articles/) and looks for runs of N or more
words (default 7) that appear word for word in both the source and our retelling. Retellings must be in our own words.
Prints each overlap; exit code 1 if any story has one. --offline uses only the cache (skips stories not cached).
Short common phrases are fine (raise --n if they flood the output); long runs are not."""
import argparse, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))

def words(t):
    return re.findall(r"[a-z0-9']+", t.lower().replace("\u2019", "'"))

def overlaps(source, mine, n=7):
    """Return the word runs (length >= n) that occur in both texts."""
    s, m = words(source), words(mine)
    grams = {}
    for i in range(len(s) - n + 1):
        grams.setdefault(tuple(s[i:i + n]), i)
    found, i = [], 0
    while i <= len(m) - n:
        if tuple(m[i:i + n]) in grams:
            j = i + n
            k = grams[tuple(m[i:i + n])] + n
            while j < len(m) and k < len(s) and m[j] == s[k]:
                j += 1; k += 1
            found.append(" ".join(m[i:j])); i = j
        else:
            i += 1
    return found

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dir"); ap.add_argument("--n", type=int, default=7); ap.add_argument("--offline", action="store_true")
    a = ap.parse_args()
    iss = json.load(open(os.path.join(a.dir, "issue.json")))
    bad = 0
    for part in ("stories", "fun", "reviews"):
        for i, c in enumerate(iss.get(part, [])):
            url = (c.get("source") or {}).get("url")
            if not url:
                continue
            cmd = [sys.executable, os.path.join(HERE, "article.py"), url]
            if a.offline:
                import hashlib
                cf = os.path.join(os.path.dirname(os.path.dirname(HERE)), ".cache", "articles", hashlib.sha1(url.encode()).hexdigest()[:16] + ".txt")
                if not os.path.exists(cf):
                    print(f"skip {part}.{i}: not cached"); continue
            r = subprocess.run(cmd, capture_output=True, text=True)
            if r.returncode != 0 or not r.stdout.strip():
                print(f"WARN {part}.{i}: could not read source {url}"); continue
            body = c.get("body")
            mine = " ".join([c.get("headline", ""), c.get("dek", "")] + (body if isinstance(body, list) else [body or ""]) + [s for s in c.get("steps", []) if isinstance(s, str)])
            for o in overlaps(r.stdout, mine, a.n):
                bad += 1
                print(f"COPY {part}.{i} ({len(o.split())} words): \"{o}\"")
    print(f"{a.dir}: {bad} copied runs of {a.n}+ words")
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
