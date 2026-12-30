#!/usr/bin/env python3
"""Print every visible string of an issue (en from issue.json, ru/sr from i18n) with its key.
Usage: editor_dump.py issues/<week> [en|ru|sr]   -- the Editor must read all of it."""
import json, sys, os
SKIP = ('.url', '.page', '.image', '.license_url', '.author', '.license', '.source.name', '.source.title', '.photo.title')
def flat(o, pre=''):
    if isinstance(o, dict):
        for k, v in o.items(): yield from flat(v, f'{pre}{k}.' if pre or True else k)
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from flat(v, f'{pre}{i}.')
    else: yield pre[:-1], o
def main():
    wk = sys.argv[1]; lang = sys.argv[2] if len(sys.argv) > 2 else 'en'
    if lang == 'en':
        d = json.load(open(os.path.join(wk, 'issue.json')))
        items = [(k, v) for k, v in flat(d)]
    else:
        d = json.load(open(os.path.join(wk, 'i18n', lang + '.json')))
        items = list(d.items())
    for k, v in items:
        if not isinstance(v, str) or not v.strip(): continue
        if k.endswith(SKIP) or k in ('issue', 'date', 'status', 'title') or k.split('.')[-1] in ('url', 'image', 'page', 'kind', 'age', 'rubric', 'country', 'order'): continue
        print(f'{k} | {v}')
main()
