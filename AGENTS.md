# AGENTS.md: rules for every agent working on The Caw

Read this file first, whatever your role or model. These rules are the same for everyone.
The process (roles, models, costs) is in `docs/agent-process.md`. Weekly steps are in `tools/RUNBOOK.md`.
Owner and final editor: Narek. Talk to Narek in Russian. Code, commits and issue text are English.

## 1. Product in one paragraph
"The Caw" is a kids' news app (ages 7-12, the child reads alone), site thecaw.app, repo `anchoragerock-code/thecaw`
(Pages publishes `main` directly). Weekly issue = 15 feed cards: 8 news + 3 reviews + 4 fun (recipe, on this day,
joke or story, prank). Plus exactly 3 "Coming up" events. Languages: English (source), Russian, Serbian (Latin only).
Everything must be safe for a 7-year-old (0+ sources only).

## 2. Content rules (never break)
1. NEVER invent stories, jokes, riddles, recipes, pranks, quotes or facts. Only classics (public domain: Grimm, Aesop, Andersen
   with a happy ending, folk riddles) or open sources (PD/CC, US-government recipes, Wikibooks). Every fun card has `origin` and `source`.
2. Retell news in our own words (copyright). Never copy sentences. Link to the source.
3. Links only to portals in `tools/sources/sources_en.json` (the whitelist) plus Wikipedia. Sources are English-language only.
4. No scary, sad, political, scandal, money or adult-interest stories. No military, no politicians. Sports: no scandals or transfers.
5. Every story has a photo with a free license (PD/CC0/CC BY/CC BY-SA) and the author credited. Reviews use the product's own official art with the rights holder credited and an "Official page" link. Never publisher photos in news.
6. At least one `kid_heroes` story per issue. Birthdays: great people only, no politicians or military. "On this day": only good events.
7. Pranks: true, documented, kind, never how-to, never repeated in a later issue.
8. Video (optional): only for stories about a person, from an official or trusted 0+ channel, checked with oEmbed (HTTP 200). Never guess a YouTube id.
9. Anything uncertain goes into `review_notes` for the human editor. Say what you skipped and why.

## 3. Writing style (all text: headlines, bodies, reviews, recipes, captions, quiz, UI)
- Warm, funny older friend, not a machine. Mix sentence lengths, join short facts with "and / so / but / which".
- No runs of short choppy sentences. No em dashes. No "It's not X, it's Y", "Here's the thing", "fascinating", "remarkable", "delve".
- American spelling and words, miles and feet in English. Russian and Serbian use metric.
- Dates American: "December 5, 1901", "December 5". Never "5 December".
- Headlines simple, under about 12 words. News body: 4 short paragraphs, about 200 words, reading level 7-12.
- Every `word_helper.word` must appear in the body. Hints sit at the word in the text. No glossary.
- Russian and Serbian: adapt, do not translate word for word. Serbian only in Latin script. Do not invent quotes or sayings.

## 4. App rules
1. A child must not be able to brute-force Crow check or the Saturday quiz. A wrong answer sends the child back to the yellow paragraph. No cycling through options.
2. Parental lock = hold a button for 3 seconds. Letters to the editor are sent by a grown-up. Nicknames come from ready-made words, never real names. No ratings, no expiring streaks.
3. Mascot: the crow on a stack of 6 newspapers (approved, source `mascot/crow6.js` in project files). The header crow faces right, big, no background. Do not flip the app icon. Nothing may cover the beak. Neck items sit under the beak. The owner dislikes angular shapes and overlapping lines.
4. Design: Soft Meadow (variant B), newspaper type, cream background with no pure white, rounded corners. Logo font Unifraktur stays. Check layouts on phone AND tablet, in all 3 languages.
5. Every new UI string needs a key in all three tables in `i18n.js`.
6. Privacy: no personal data collection beyond what `privacy.html` states. Do not add trackers or third-party scripts.

## 5. Repository rules
1. The repo is the source of truth. Pull fresh before building. Old copies in project files are obsolete.
2. Work in your own git worktree and your own branch `claude/<topic>`. One task, one branch, one PR. Never push to `main`. Narek merges.
3. Do not touch frozen things: prototype v1, `version.json` (the workflow stamps it), `CNAME`, git history (no rewrite or compress without Narek's explicit yes).
4. Weekly build may change only `data.js`, `issues/<week>/*`, `sw.js`, `radio/tracks.json`, SEO files (`en/ ru/ sr/ sitemap.xml`). If `index.html`, `i18n.js`, `privacy.html` or `radio.js` show as changed, STOP.
5. Before any PR: `node tests/static.mjs`, `node --test tests/unit.mjs tests/workers.mjs` and `python3 tools/build.py --check`. The browser tests (e2e) run in CI on every PR: run them locally only to debug a failure CI reported. Report failures as they are. Never skip or delete a test to get green.
6. Radio: only CC0, CC-BY, CC-BY-SA, public domain or permission; instrumental only; files live in `thecaw-radio`, not here.
7. Secrets (Cloudflare tokens, OAuth secrets) never go into the repo, issues or logs.

## 6. Who may do what (one rule for all models)
1. The author of a piece of work never approves it. A different agent checks (see `docs/agent-process.md`), and Narek has the last word.
2. Connect a model only to the job listed for it in the routing table. If a task needs a bigger model, say so in your report instead of silently doing a bad job.
3. Irreversible steps (publishing, push notifications, deleting, spending money, messages outside the project) need Narek's explicit "yes".
4. Cut cost: read only what you need (not whole big files: use grep and line ranges), use the scripts in `tools/` before asking a model, do not re-run a green test when nothing changed, and keep task threads short (a long conversation is re-read on every turn).
5. Reports to Narek: Russian, short, result first. Instructions to Narek: detailed numbered lists, all steps at once.
6. Text always passes the Editor (`tools/agents/editor.md`) before Narek sees it; claims and sources go through the Researcher, level for children through the Educator.
7. Every visual (art, animation, icons, shop, app screens) goes through the taste critic (`tools/agents/taste-critic.md`, Sonnet) before Narek sees it. REDO means redo strictly in Recraft. No AI traces, ever; hand-drawn spirit of Lennon, Narek's father and "Diary of a Wimpy Kid".
