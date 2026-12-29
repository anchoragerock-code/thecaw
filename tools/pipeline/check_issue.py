#!/usr/bin/env python3
"""Script gate for a weekly issue (agent process, step 4). Run it BEFORE any model review: it is free.

  python3 tools/pipeline/check_issue.py issues/<week> [--strict]

Checks the rules in AGENTS.md that a script can check: card counts and order, exactly 3 coming_up,
word helpers inside the body, American dates, style tells (em dash, banned words), whitelist links,
photo credit and license, origin/source on fun cards, repeated pranks, ru/sr completeness.
Prints ERROR lines (must fix) and WARN lines (look at them). Exit code 1 if any ERROR.
--strict turns warnings into errors. Old archive issues were built under older rules, so expect
warnings there; judge only the issue you are building."""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
BANNED = re.compile(r"\b(delve|fascinating|remarkable|here's the thing|tapestry)\b|—|it's not [^.]{1,40}, it's", re.I)
BRIT_DATE = re.compile(r"\b\d{1,2}(st|nd|rd|th)? (January|February|March|April|May|June|July|August|September|October|November|December)\b")
FUN_NEEDS = {"recipe", "on_this_day", "joke", "story", "prank"}
errs, warns = [], []

def E(m): errs.append(m)
def W(m): warns.append(m)

def texts(card):
    """All prose of a card as (field, text)."""
    for k in ("headline", "dek", "verdict", "title", "text"):
        if isinstance(card.get(k), str): yield k, card[k]
    b = card.get("body")
    for t in (b if isinstance(b, list) else [b] if isinstance(b, str) else []): yield "body", t
    for s in card.get("steps", []) or []:
        if isinstance(s, str): yield "steps", s
    for j in card.get("jokes", []) or []:
        yield "jokes", " ".join(str(x) for x in j.values()) if isinstance(j, dict) else str(j)

def whitelist():
    hosts = set()
    src = json.load(open(os.path.join(ROOT, "tools", "sources", "sources_en.json")))
    for s in src["sources"]:
        for u in [s.get("url", "")] + [f.get("url", "") for f in s.get("feeds", [])]:
            m = re.match(r"https?://(?:www\.)?([^/]+)", u or "")
            if m: hosts.add(m.group(1))
        for d in s.get("domains", []) or []: hosts.add(d.replace("www.", ""))
    allowed = os.path.join(ROOT, "tests", "allowed-hosts.json")
    if os.path.exists(allowed):
        try:
            v = json.load(open(allowed)); hosts |= set(v if isinstance(v, list) else v.get("hosts", []))
        except Exception: pass
    return hosts

def host_ok(url, hosts):
    m = re.match(r"https?://(?:www\.)?([^/]+)", url or "")
    if not m: return False
    h = m.group(1)
    return any(h == x or h.endswith("." + x) or x.endswith("." + h) for x in hosts)

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    d = sys.argv[1].rstrip("/"); strict = "--strict" in sys.argv
    iss = json.load(open(os.path.join(d, "issue.json")))
    st, rv, fn, order = iss.get("stories", []), iss.get("reviews", []), iss.get("fun", []), iss.get("order", [])
    if len(st) != 8: E(f"stories: {len(st)} (need 8)")
    if len(rv) != 3: E(f"reviews: {len(rv)} (need 3)")
    if len(fn) != 4: E(f"fun: {len(fn)} (need 4)")
    if len(order) != 15 or sorted(order) != sorted([f"s{i+1}" for i in range(len(st))] + [f"r{i+1}" for i in range(len(rv))] + [f"f{i+1}" for i in range(len(fn))]):
        E("order: must list every card once (15 ids)")
    if len(iss.get("coming_up", [])) != 3: E(f"coming_up: {len(iss.get('coming_up', []))} (need exactly 3)")
    kinds = sorted(f.get("kind") for f in fn)
    if "recipe" not in kinds or "on_this_day" not in kinds or "prank" not in kinds or not ({"joke", "story"} & set(kinds)):
        E(f"fun kinds {kinds}: need recipe, on_this_day, prank and joke or story")
    if not any(s.get("rubric") == "kid_heroes" for s in st): W("no kid_heroes story (needs one, or a note in review_notes)")
    if len({s.get("rubric") for s in st}) < 6: W("fewer than 6 different rubrics in the 8 news")
    hosts = whitelist()
    cards = [(f"stories.{i}", c) for i, c in enumerate(st)] + [(f"reviews.{i}", c) for i, c in enumerate(rv)] + \
            [(f"fun.{i}", c) for i, c in enumerate(fn)] + [(f"coming_up.{i}", c) for i, c in enumerate(iss.get("coming_up", []))]
    for path, c in cards:
        for field, t in texts(c):
            if BANNED.search(t): E(f"{path}.{field}: banned word or dash: {BANNED.search(t).group(0)!r}")
            if BRIT_DATE.search(t): E(f"{path}.{field}: British date style: {BRIT_DATE.search(t).group(0)!r}")
        body = " ".join(t for f, t in texts(c) if f == "body").lower()
        for w in c.get("word_helper", []) or []:
            word = (w.get("word") or "").lower()
            if word and word[:max(4, len(word) - 2)] not in body: E(f"{path}: word_helper {word!r} not in the body")
        cc = c.get("crow_check")
        if cc and not (isinstance(cc.get("answer"), int) and 0 <= cc["answer"] < len(cc.get("options", []))): E(f"{path}: crow_check answer index")
        if path.startswith("stories") and cc and not isinstance(cc.get("para"), int): E(f"{path}: crow_check needs para")
        for key in ("source", "link"):
            u = (c.get(key) or {}).get("url") if isinstance(c.get(key), dict) else None
            if u and not host_ok(u, hosts): E(f"{path}.{key}: {u} is not on the whitelist")
        if path.startswith(("stories", "reviews", "fun")):
            ph = c.get("photo")
            if not ph: E(f"{path}: no photo")
            else:
                if not ph.get("author") and ph.get("kind") != "product_art": W(f"{path}: photo without author")
                if not ph.get("license"): E(f"{path}: photo without license")
                if ph.get("error"): E(f"{path}: photo.error is set: {ph['error']}")
        if path.startswith("fun"):
            if not c.get("origin"): E(f"{path}: fun card without origin")
            if c.get("kind") in ("recipe", "prank", "on_this_day") and not (c.get("source") or c.get("origin")): E(f"{path}: needs source")
            if c.get("kind") == "recipe" and not c.get("grown_up"): E(f"{path}: recipe without grown_up")
        if path.startswith("stories") and not c.get("source"): E(f"{path}: story without source")
        if path.startswith("stories") and len(c.get("body", [])) != 4: W(f"{path}: {len(c.get('body', []))} paragraphs (normal: 4)")
        if path.startswith("stories") and len((c.get("headline") or "").split()) > 14: W(f"{path}: headline longer than 14 words")
    # a prank must not repeat an earlier one
    pr = next((f for f in fn if f.get("kind") == "prank"), None)
    if pr:
        me = os.path.basename(d)
        for other in sorted(os.listdir(os.path.dirname(d) or ".")):
            if other == me: continue
            try: o = json.load(open(os.path.join(os.path.dirname(d), other, "issue.json")))
            except Exception: continue
            for f in o.get("fun", []):
                if f.get("kind") == "prank" and f.get("headline") == pr.get("headline"): E(f"prank repeated from {other}")
    # translations
    for lang in ("ru", "sr"):
        if not os.path.exists(os.path.join(d, "i18n", lang + ".json")): E(f"i18n/{lang}.json is missing")
        else:
            r = subprocess.run([sys.executable, os.path.join(HERE, "i18n.py"), "check", d, lang], capture_output=True, text=True)
            if r.returncode != 0 or re.search(r"[1-9]\d* problem", r.stdout): E(f"i18n {lang}: " + (r.stdout.strip().splitlines() or ["failed"])[-1])
    if iss.get("status") == "draft" and not any(c.get("review_notes") for _, c in cards): W("draft has no review_notes at all")
    for m in errs: print("ERROR", m)
    for m in warns: print("WARN ", m)
    print(f"{d}: {len(errs)} errors, {len(warns)} warnings")
    sys.exit(1 if errs or (strict and warns) else 0)

if __name__ == "__main__":
    main()
