#!/usr/bin/env python3
"""Russian and Serbian versions of a weekly issue (Narek 2026-12-03).

The English issue.json stays the master. Each translation lives next to it as a
flat map of "path": value, e.g. issues/<week>/i18n/ru.json:

  {"stories.0.headline": "...", "stories.0.body.2": "...", "fun.2": {...}}

A path can point at a single string or replace a whole object or list (that is
how a joke page gets classic jokes in that language instead of translated puns).
Serbian is written ONCE in Cyrillic (sr.json); the app makes the Latin version
itself with a lossless letter-by-letter transliteration.

  python3 tools/pipeline/i18n.py todo  issues/<week> ru   -> prints every English string still missing
  python3 tools/pipeline/i18n.py check issues/<week> ru   -> missing paths, stale paths, word helpers not in the text
  python3 tools/pipeline/i18n.py latin "Текст"               -> Serbian Cyrillic to Latin
"""
import json, os, re, sys

# string fields that are never translated (ids, links, names of sources, licences, places)
SKIP = {"url", "page", "image", "local", "author", "kind", "rubric", "country", "date", "end",
        "age", "name", "status", "issue", "theme", "order", "title_src", "answer", "para", "year",
        "license", "license_url", "provider", "kids_url", "id", "verified", "author_fixed",
        "youtube_id", "channel", "start"}

def leaves(node, path=""):
    if isinstance(node, dict):
        for k, v in node.items():
            if k in SKIP or k == "review_notes":
                continue
            if k == "title" and (path.endswith("photo") or path.endswith("source") or path.endswith("link")):
                continue  # Commons file names, original headlines of English source articles
            yield from leaves(v, path + "." + k if path else k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from leaves(v, "%s.%d" % (path, i))
    elif isinstance(node, str) and node.strip() and not re.fullmatch(r"[\d\s.:/+-]+", node):
        yield path, node

def translatable(issue):
    out = {}
    for part in ("stories", "reviews", "fun", "coming_up"):
        for p, v in leaves(issue.get(part, []), part):
            out[p] = v
    # product art licence ("Official artwork, shown for review") is prose, CC licence names are not
    for part in ("reviews", "fun", "stories"):
        for i, s in enumerate(issue.get(part, [])):
            ph = s.get("photo") or {}
            if ph.get("kind") == "product_art" and ph.get("license"):
                out["%s.%d.photo.license" % (part, i)] = ph["license"]
    return out

def covered(path, tr):
    parts = path.split(".")
    return any(".".join(parts[:n]) in tr for n in range(1, len(parts) + 1))

def get(node, path):
    for k in path.split("."):
        node = node[int(k)] if isinstance(node, list) else node[k]
    return node

def apply(issue, tr):
    """Return a deep copy of issue with the translation map applied (same as the app does)."""
    d = json.loads(json.dumps(issue))
    for path, val in sorted(tr.items(), key=lambda x: x[0].count(".")):
        if path.startswith("_"):
            continue
        keys = path.split(".")
        node = d
        for k in keys[:-1]:
            node = node[int(k)] if isinstance(node, list) else node.setdefault(k, {})
        last = keys[-1]
        if isinstance(node, list):
            node[int(last)] = val
        else:
            node[last] = val
    return d

def stem(w):
    w = w.lower()
    return w[:max(3, len(w) - 3)] if len(w) > 5 else w

def check(week_dir, lang):
    issue = json.load(open(os.path.join(week_dir, "issue.json")))
    f = os.path.join(week_dir, "i18n", lang + ".json")
    tr = json.load(open(f)) if os.path.exists(f) else {}
    src = translatable(issue)
    missing = [p for p in src if not covered(p, tr)]
    stale = []
    for p in tr:
        if p.startswith("_"):
            continue
        try:
            parent = get(issue, p.rsplit(".", 1)[0]) if "." in p else issue
            if isinstance(parent, list):
                parent[int(p.rsplit(".", 1)[1])]
        except (KeyError, IndexError, ValueError, TypeError):
            stale.append(p)  # a new field on an existing item is fine, a path into nothing is not
    d = apply(issue, tr)
    probs = []
    for part in ("stories", "reviews", "fun"):
        for i, s in enumerate(d.get(part, [])):
            text = " ".join(s.get("body") or []).lower()
            for w in s.get("word_helper") or []:
                if text and stem(w["word"].split()[0]) not in text:
                    probs.append("%s.%d word helper '%s' is not in the text" % (part, i, w["word"]))
            en = issue[part][i]
            if len(s.get("body") or []) != len(en.get("body") or []) and s.get("kind") not in ("joke",):
                probs.append("%s.%d has %d paragraphs, English has %d (Crow check points at a paragraph)" % (part, i, len(s.get("body") or []), len(en.get("body") or [])))
            for k in ("crow_check", "quiz"):
                if s.get(k) and len(s[k].get("options", [])) != len(en.get(k, {}).get("options", [])):
                    probs.append("%s.%d %s option count differs" % (part, i, k))
            if lang == "ru":
                leftover = [p for p, v in leaves(s) if re.search(r"[A-Za-z]{4,}", v) and not re.search(r"[\u0400-\u04FF]", v)]
            else:  # Serbian is Latin script only (Narek 2026-12-03): flag any stray Cyrillic
                cyr = [p for p, v in leaves(s) if re.search(r"[\u0400-\u04FF]", v)]
                if cyr:
                    probs.append("%s.%d has Cyrillic letters in Serbian Latin text: %s" % (part, i, cyr))
                leftover = []
            keep = set(tr.get("_keep", []))  # paths that stay in English on purpose (names of games, satellites, songs)
            for p in leftover:
                if p.split(".")[0] not in ("source", "photo", "link") and "%s.%d.%s" % (part, i, p) not in keep:
                    probs.append("%s.%d.%s looks untranslated" % (part, i, p))
    return src, tr, missing, stale, probs

LAT = {"а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e", "ж": "ž", "з": "z", "и": "i",
       "ј": "j", "к": "k", "л": "l", "љ": "lj", "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r",
       "с": "s", "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č", "џ": "dž", "ш": "š"}

def latin(text):
    out = []
    for i, ch in enumerate(text):
        low = ch.lower()
        if low not in LAT:
            out.append(ch)
            continue
        t = LAT[low]
        if ch != low:  # capital: LJ in all-caps words, Lj otherwise
            nxt = text[i + 1] if i + 1 < len(text) else ""
            prv = text[i - 1] if i else ""
            caps = (nxt.isalpha() and nxt.isupper()) or (not nxt.isalpha() and prv.isalpha() and prv.isupper())
            t = t.upper() if caps else t[0].upper() + t[1:]
        out.append(t)
    return "".join(out)

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "latin":
        print(latin(" ".join(sys.argv[2:])))
    elif cmd in ("todo", "check"):
        src, tr, missing, stale, probs = check(sys.argv[2], sys.argv[3])
        if cmd == "todo":
            print(json.dumps({p: src[p] for p in missing}, ensure_ascii=False, indent=1))
        else:
            print("%s: %d strings, %d missing, %d stale paths, %d problems" % (sys.argv[3], len(src), len(missing), len(stale), len(probs)))
            for p in missing[:40]: print("  MISSING", p)
            for p in stale: print("  STALE", p)
            for p in probs: print("  CHECK", p)
            sys.exit(1 if missing or stale or probs else 0)
