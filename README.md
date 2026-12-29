# The Caw

A weekly newspaper app for kids aged 7-12. Every Saturday there is a new issue of 15 cards:
8 news stories, 3 reviews (game, movie, album, book or app, in turn) and 4 extra cards
(a kids' recipe, a joke or funny story, a famous prank, and "On this day").
After the Saturday quiz there is an "Extra" block of 2-3 bonus stories (Minecraft, soft AI, film or music news) that opens when the quiz is passed.
The app also has a Saturday quiz, a crow to dress up, Caw Radio and a "Coming up" list.
Languages: English, Russian and Serbian (Latin). Live at https://thecaw.app

This repository is the published site (GitHub Pages) and the single source of truth.
`tools/build.py` builds `data.js` and `sw.js` from the weekly issues (`issues/<week>/issue.json`, translations in `issues/<week>/i18n/`); the weekly pipeline scripts are in `tools/pipeline/` (see `tools/RUNBOOK.md`).
Build in place with `python3 tools/build.py --out .`; CI runs `python3 tools/build.py --check`, which fails if the committed `data.js` does not match the issues.

## Tests and releasing

`npm test` (or each part: `node tests/static.mjs`, `node --test tests/unit.mjs`, `node tests/e2e.mjs`):

- **static**: files in the service worker list exist, scripts parse, CSP present on every page.
- **unit** (`tests/unit.mjs`, no dependencies): the app's own logic cut out of `js/app.js` by name and run in a sandbox: saved state and merging two tabs, feathers and badges, shop prices, quiz scoring and healing, nicknames, search, issue assembly, plus the issue data (https links on the host whitelist, answer indexes, photos, no raw HTML).
  The link whitelist lives in `tests/allowed-hosts.json` (same hosts as `sources/sources_en.json` plus the extra domains of `build.py`); update it together with the sources.
- **workers** (`tests/workers.mjs`, part of the unit run, no network or secrets): the sign-in worker (`/auth` redirect, `/callback` with a mocked code exchange, error without a code, right origin, secret never in the reply) and the push worker (`worker/push-worker.js`, a copy of the deployed one: input validation, size limits, CORS origins, admin key).
- **e2e** (`tests/e2e.mjs`, Playwright): progress, backups, radio, auto-update, language switch, CSP.
- **admin** (`tests/admin.mjs`, Playwright): the editor page: demo mode, link whitelist blocks sending, behind-translation warning, nothing reaches GitHub without signing in.

The `test` workflow runs all three on every pull request. The `pages` workflow, which publishes the site after a merge to `main`, runs the same tests first and publishes (with a fresh build stamp) only when they are green, so the app never asks readers to update to a build that fails its tests. The stamp is written into the published copy only, not committed.
GitHub Pages itself publishes whatever is on `main`, so to stop a red pull request from being merged, require the check **test** in the rules for `main` (Settings, Rules, Rulesets, "Require status checks to pass").

## Radio songs

The mp3 files are published from the separate repository `anchoragerock-code/thecaw-radio` (GitHub Pages) so this repository stays small. `radio/tracks.json` has `audio_base` (where the songs are); the mp3s are no longer stored here (removed 2026-12-07; git history still holds them). To add a song: push the mp3 to `thecaw-radio`, then add its entry to `radio/tracks.json` with `file` = `radio/<same name>.mp3`. The CSP allows that host in `media-src` only.

## Where the app's code lives

`index.html` is only the page shell (head, markup, script tags). Styles are in `css/` (`base.css`, `extras.css`, `welcome.css`, loaded in that order) and the app's code is in `js/app.js` (plus `js/relang.js`, the language switch without reload). The build stamp `const CAW_BUILD` is in `js/app.js` and is written by the pages workflow at publish time (the value in git is only a placeholder). A new file the app loads must be added to the `FILES` list in `sw.js` (run `python3 tools/build.py --out .`, which does it) and to `STATIC` in `tools/build.py`.
