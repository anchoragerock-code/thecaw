#!/usr/bin/env python3
"""Step 2 of the weekly build, no model needed: shrink candidates.json to a short list.

  python3 tools/pipeline/prefilter.py issues/<week> [--top 40] [--per-rubric 5]

Reads candidates.json (about 300 KB), writes candidates.short.json (a few KB): the Author reads this one.
Rules: drop items that hit the blocklist or come from kid_safe=no sources, drop duplicates (same normalized
title, or the same link), keep the freshest, cap each rubric so the list is balanced, always keep kid_heroes
items and the birthdays. Summaries are cut to 220 characters.
"""
import argparse, json, os, re

def norm(t):
    return re.sub(r"[^a-z0-9 ]", "", t.lower()).strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dir")
    ap.add_argument("--top", type=int, default=40)
    ap.add_argument("--per-rubric", type=int, default=5)
    a = ap.parse_args()
    src = json.load(open(os.path.join(a.dir, "candidates.json")))
    seen_t, seen_l, items = set(), set(), []
    for c in sorted(src["candidates"], key=lambda c: c["published"], reverse=True):
        if c.get("blocked_word") or c.get("kid_safe") == "no":
            continue
        k = norm(c["title"])
        if not k or k in seen_t or c["link"] in seen_l:
            continue
        seen_t.add(k); seen_l.add(c["link"])
        items.append(c)
    per, out = {}, []
    # kid_heroes first so they are never squeezed out, then the freshest per rubric
    items.sort(key=lambda c: 0 if "kid_heroes" in c["rubrics"] else 1)
    for c in items:
        rub = c["rubrics"][0] if c["rubrics"] else "other"
        if per.get(rub, 0) >= a.per_rubric:
            continue
        per[rub] = per.get(rub, 0) + 1
        out.append({"id": c["id"], "rubric": c["rubrics"], "source": c["source"], "title": c["title"],
                    "summary": c["summary"][:220], "link": c["link"], "published": c["published"][:10]})
        if len(out) >= a.top:
            break
    births = [{k: b.get(k) for k in ("date", "year", "text", "description", "wiki")} for b in src.get("birthdays", [])]
    bad = [f["feed"] for f in src.get("feeds", []) if not f.get("ok")]
    path = os.path.join(a.dir, "candidates.short.json")
    json.dump({"issue": src.get("issue"), "broken_feeds": bad, "candidates": out, "birthdays": births},
              open(path, "w"), indent=1, ensure_ascii=False)
    print(f"{path}: {len(out)} of {len(src['candidates'])} candidates, {len(births)} birthdays, "
          f"{os.path.getsize(path)//1024} KB (from {os.path.getsize(os.path.join(a.dir,'candidates.json'))//1024} KB); broken feeds: {len(bad)}")

if __name__ == "__main__":
    main()
