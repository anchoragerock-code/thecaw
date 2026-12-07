# Plan: load data.js per week and language (not implemented; waiting for the index.html work to finish)

Today `data.js` (about 450 KB, 4 issues, three languages) is loaded in full by `index.html` and cached by the service worker, and it grows by about 100 KB per issue.

## Proposal
1. `tools/build.py` writes, besides today's `data.js`, a small `issues-index.js` (week, date, title, status, theme, number: about 1 KB per issue, enough for the shelf, search list and "Coming up") and one file per week and language: `data/<week>.en.js`, `data/<week>.ru.js`, `data/<week>.sr.js` (each registers itself: `CAW_LOAD('<week>','ru',{...})`). The English part holds the story text; ru/sr hold only the translation maps that today live in `issue.i18n`.
2. `index.html` loads the index plus the newest issue in the reader's language at start (about 60 to 80 KB instead of 450 KB), and loads older weeks on demand when they are opened or searched (search over past issues loads their English file lazily or uses a per-week search text in the index).
3. Service worker: pre-cache the index and the two newest weeks in the chosen language only; other files are cached on first open (same rule as photos today).
4. Compatibility: keep `data.js` generated in the same build for one release so old cached pages keep working; remove it after two releases. The `version.json` auto-update already moves readers to the new page.
5. Tests: unit tests build `CAW_ISSUES` by loading the per-week files in a sandbox; `build.py --check` verifies that per-week files merge back into exactly today's data.

## Why wait
It touches the data loading code, the shelf, search, the service worker and `index.html`, which the design thread is editing now. Doing it in parallel would give constant merge conflicts. Start once that PR is merged. Size of work: about one PR, build side about half a day, app side about one day with tests.

Benefit is modest today (450 KB gzips to about 120 KB), real after about 20 issues, so this is not urgent.
