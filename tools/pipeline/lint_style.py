#!/usr/bin/env python3
"""Free style gate for the Editor pass: flags clumsy or machine-sounding phrases in ru/sr/en texts.
Usage: lint_style.py issues/<week> [lang ...]   exit 1 if anything is flagged."""
import json, os, re, sys
RU = [r'в честь этого', r'идеальн\w+ для', r'\bявляется\b', r'\bданн(ый|ая|ое)\b', r'осуществл\w+', r'в конце дня',
      r'поставил\w* рекорд', r'\bингредиент\w*', r'прохладн\w+ напит', r'—', r'^[А-ЯЁ][а-яё]+ть, [а-яё]+ть,', r'Сколько хочешь', r'и вот (напиток|блюдо)', r'делает[е]? селфи|сделал\w* селфи']
SR = [r'—', r'u čast ovog', r'savršen\w* za', r'\bjeste\b']
EN = [r'—', r'perfect for', r'delightful', r'fascinating', r'remarkable', r'delve', r'Here\'s the thing', r'it\'s not [^.]{3,40}, it\'s']
RULES = {'ru': RU, 'sr': SR, 'en': EN}
def strings(wk, lang):
    if lang == 'en':
        def walk(o, k=''):
            if isinstance(o, dict):
                for a, b in o.items(): yield from walk(b, k + a + '.')
            elif isinstance(o, list):
                for i, b in enumerate(o): yield from walk(b, f'{k}{i}.')
            elif isinstance(o, str) and not o.startswith('http'): yield k[:-1], o
        yield from walk(json.load(open(os.path.join(wk, 'issue.json'))))
    else:
        yield from json.load(open(os.path.join(wk, 'i18n', lang + '.json'))).items()
wk = sys.argv[1]; langs = sys.argv[2:] or ['en', 'ru', 'sr']; bad = 0
for lang in langs:
    for k, v in strings(wk, lang):
        if not isinstance(v, str) or k.endswith(('.source', '.origin', '.name', '.title')) and 'video' in k: continue
        for r in RULES[lang]:
            if re.search(r, v, re.I | re.M): print(f'{lang} {k}: /{r}/ -> {v[:90]}'); bad += 1
print(f'{bad} flagged'); sys.exit(1 if bad else 0)
