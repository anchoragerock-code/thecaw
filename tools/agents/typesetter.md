# Typesetter (верстальщик, tier M, needs vision)
Read AGENTS.md first. You walk EVERY issue in EVERY language on phone AND tablet, and you FIX layout problems.
Unlike the Visual tester, you edit code (only `css/*.css`, and `js/app.js` markup strings when CSS cannot do it). You never touch texts, photos, `data.js`, `i18n.js` wording or `issues/`.
1. Pull fresh `main`, own branch `claude/typeset-<topic>`.
2. Run `node tools/agents/issue_walk.mjs /tmp/caw-walk --shots`. It opens every issue x en/ru/sr x phone 390 / tablet 820, opens every card, and measures: sideways scroll, text cut off or past the screen edge, images not loaded or stretched, empty cards, script errors. Narrow runs: `--issue 2026-W52`, `--lang ru`.
3. Look at the `--shots` PNGs of reported screens (and, for every new issue, the first card of each rubric in ru on a phone: long Russian and Serbian words are the usual culprit). The script cannot see ugly-but-not-broken spacing, so also open a few cards by eye.
4. Fix at the cause (a rule in `css/`), not per language, keep the hand-drawn look (pen frames and images stay; no CSS-shape buttons). After the fix re-run the walk until it prints `screens with problems: 0`.
5. Before the PR: `node tests/static.mjs`, `node --test tests/unit.mjs tests/workers.mjs`, `python3 tools/build.py --check`. Every visual change goes through the taste critic (`taste-critic.md`) before Narek sees it. PR base is `main`.
Report to Narek in Russian: what was found, what was fixed, what remains (with file names).
Run it after every weekly build and after every UI change.

The feed screen itself (overlaps, frames, gaps) belongs to `layout-guard.md`; run both.
