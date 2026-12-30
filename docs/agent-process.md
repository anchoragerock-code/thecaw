# Agent process for The Caw (2026-12-29)

Based on Narek's notes from a talk with a programmer friend (work tree, orchestrator, character agent, visual tester,
routing, one set of rules for all models). Goals: fewer merge conflicts, higher quality, lower cost.

## 1. Principles
1. One set of rules for all agents: `AGENTS.md` in the repo root. Nothing important lives only in someone's memory.
2. One orchestrator plans and hands out work. It writes almost no code.
3. Every agent works in its own git worktree and branch. No two agents edit the same working copy.
4. The author never checks their own work. A different agent (a different prompt, and for key checks a different model) reviews.
5. Models are connected strictly by task: the cheapest model that can do the job reliably. Strong models only for writing and judgment.
6. Scripts first, models second. Anything a script can check (schema, i18n, links, licenses, tests) is a script, not a prompt.

## 2. Roles and models
Tiers: S = small and cheap (Haiku 5.5), M = middle (Sonnet 5.6), L = strong (Opus 5.6). Names change, tiers stay.
Prices, USD per million tokens, from the official pricing page (platform.claude.com/docs/en/about-claude/pricing, read 2026-12-30): Haiku 5.5 input 0.10 / output 0.50 (up to 100k-token prompts); Sonnet 5.6 and 5.5 input 2 / output 10; Opus 5.6 input 4 / output 20; Fable 5.2 input 8 / output 40. Cache reads are about 0.05x of input (Sonnet 0.10, Opus 0.20), Batch is 50% off. So: S is 20x cheaper than M, L is 2x M, Fable is 4x M.
**2026-12-30 decision (cost):** the Author stays on M (Sonnet), the same family that wrote the issues Narek approved. L (Opus) only if Narek says the text is not good enough. Fable is not used. Subagents are started with the Agent tool's `model` parameter (`haiku` or `sonnet`); the cards say which.

| # | Role | Does | Tier | Notes |
|---|------|------|------|-------|
| 1 | Orchestrator | Splits the task, creates worktrees, sends tasks, collects results, talks to Narek | M | It routes, it does not write. Keep its own context small. |
| 2 | Scout (candidate filter) | Reads `candidates.json`, drops unsafe and off-topic items, returns the top ~30 with a one-line reason | S | Replaces loading ~300 KB of candidates into a strong model. |
| 3 | Author (editor-writer) | Picks 8 stories, retells, writes reviews and fun cards, headlines, quiz | M (L only on request) | The only place where voice quality matters most. |
| 4 | Translator | ru and sr adaptation from the final English | M | Adaptation, not machine translation. `i18n.py check` is the gate. |
| 5 | Fact and safety checker | Compares each retelling with the source, checks the no-invent rule, 0+ safety, whitelist, dates, style rules | M (not the author's model run) | Returns a list of defects. Fixes nothing. |
| 6 | Asset agent | Photos, licenses, product art, YouTube oEmbed checks, captions | S | Mostly script calls (`photos.py`, `curl`). Escalates unclear licenses to the checker. |
| 7 | Coder | App and tooling changes in its own worktree, tests included | M (L only for hard bugs) | One PR per task. |
| 8 | Code reviewer | Reviews the coder's PR (bugs, rules in AGENTS.md, kid-safety of UI) | M, or L for risky changes | Never the same session as the coder. |
| 9 | Character artist | Crow and costumes, icons. Two separate generations (for example a calm pose and an energetic pose) merged by the artist for contrast, motion and rhythm | M for code (SVG), image tools as needed | Follows the mascot rules in `AGENTS.md`. Output is checked by the visual tester. |
| 10 | Visual tester | Only looks. Screenshots: phone and tablet, EN/RU/SR, key screens, plus the review page of an issue. Returns a pass or fail report with pictures. Fixes nothing | M (needs vision) | Runs Playwright (preinstalled) for screenshots. |
| 11 | Researcher | Finds primary sources, checks every claim and every fun-card origin against the opened page | M | Added 2026-12-30. Never invents a source or url. |
| 12 | Educator | Reads as a 7-12 year old and a teacher: level, hooks, quiz, tone | M | Returns a list. |
| 13 | Editor | Literary editor who edits issue text and UI strings directly, en/ru/sr, facts untouched | M (L on request) | Added 2026-12-30. Runs the check scripts after editing. |

Handoff rule: Author -> Checker -> (fixes by the Author) -> Translator -> Checker (ru/sr pass) -> Asset agent -> Visual tester -> Narek.
Coder -> Reviewer + tests -> Visual tester (if UI) -> PR -> Narek merges.

## 3. Work tree
1. The orchestrator makes a worktree per task: `git worktree add ../wt-<topic> -b claude/<topic> origin/main`.
2. The agent works and commits only there. Shared files with known conflicts (`index.html`, `sw.js`, `i18n.js`) are touched by one task at a time. The orchestrator serializes such tasks.
3. After merge: `git worktree remove ../wt-<topic>`.
4. Weekly issue work touches only `issues/<week>/` and generated files, so it conflicts with nothing.

## 4. Routing (OmniRoute)
What it is: OmniRoute (github.com/diegosouzapw/OmniRoute, MIT) is a local AI gateway. One OpenAI-compatible endpoint
(`localhost:20128/v1`) that spreads requests over many providers and their free tiers, with fallback when a quota ends.
Verdict for The Caw: **not now.**
1. Our pipeline already picks a model per role by itself (subagent model setting). A gateway adds nothing there.
2. Its main value is pooling free tiers of other vendors. Free offers disappear without notice, and quality varies. We write for 7-year-olds and the voice and safety rules need predictable quality.
3. Some features (account pooling, "proxy and TLS stealth") may break providers' terms. We should not use those.
4. Our content is not secret, but Narek's data (keys, emails) should not pass through an extra hop.
5. Revisit when: monthly spend on routine tasks is large enough that moving role 2 and 6 to cheaper non-Claude models would save real money. Then: test it on those two roles only, keep roles 3 and 5 on Claude, and keep the same `AGENTS.md` for every model.
Today's routing is a plain table (section 2) written into each task prompt by the orchestrator.

## 5. Cost optimization
These are structural estimates, not measurements: nobody has logged real token counts yet (see step 6 of the rollout, which adds logging).
Where tokens go in a weekly issue today (rough order, biggest first):
1. Reading `candidates.json` (about 300 KB, tens of thousands of tokens) in a strong model.
2. Reading about 14 full source articles and writing 8 retellings plus 7 other cards in a strong model.
3. Several retries around photos (Wikimedia 429) and long tool outputs.
4. ru and sr adaptation of about 50 KB of text, twice.
5. The prompt itself: long RUNBOOK and rules re-read every run.
6. One extra archive issue each week on top of the new one.

Cuts, biggest saving first:
1. **Stop the weekly archive build.** DONE 2026-12-29 (Narek): RUNBOOK updated, the scheduled task builds only the coming Saturday's issue. Saves up to half of the weekly cost.
2. **Scout step.** A script pre-filters (blocklist, dedupe, freshness, kid-safe flag, rubric balance) and role 2 (tier S) trims to ~30 items. The Author sees ~30 short records instead of 300 KB.
3. **Trim articles before reading.** `article.py` returns only the main text, capped at about 1,500 words, with no navigation or comments.
4. **Shorter standing prompt.** The Author prompt = `AGENTS.md` (about 1,500 tokens) + a 1-page task card. The long RUNBOOK is for humans and the orchestrator only. A fixed prefix is also cached, so repeated runs pay less.
5. **Tier S for mechanical work**: photo search and license reading, oEmbed checks, `i18n.py todo` lists, file moves.
6. **Batch for non-urgent work.** Translation and archive work can run through the batch interface (about half price) because nobody waits for it.
7. **Checker reads only what changed.** Give it the retelling, the source text and the rule list, not the whole issue.
8. **Re-run only what failed** (tests, i18n check, photos). Never rerun a green step when no file changed.
9. **Reuse.** Cache source article text and photo lookups in `issues/<week>/.cache/` (git-ignored) so a retry does not refetch.
10. **Limits per run.** The orchestrator stops after 2 failed fixes of the same item and reports, instead of looping.
11. **One review loop.** The Author fixes once after the Checker. A second round only for factual errors.
12. **Visual tester runs once per PR**, on a fixed screen list, not after every edit.
Expected effect (estimate): about 40-60% less per week after cuts 1-4 alone, with no loss in quality because the strong model only does writing.

## 5b. Measured numbers (2026-12-30, from the session records)
- The weekly-build session has run since December 2 in ONE persistent conversation: estimated cost 53.57 USD, of which 118M cache-read tokens (it re-reads a context of up to 180k tokens on every turn) against 0.7M fresh input and 0.7M output. Model: Sonnet 5.5, effort medium. The biggest lever is therefore context size, not the model: start every role fresh with a short card.
- The coordinator chat and this thread also run on Sonnet (effort low / medium). A thread of 220k tokens costs about 3.6 USD so far, almost all cache re-reads. Long threads and many wake-ups (one per CI event) make each turn dearer: use a new thread for a new task.
- The five-hour usage limit showed "allowed_warning" on 2026-12-30.
- Script instead of model (added 2026-12-30): `check_copy.py` (copied sentences), clipped-text and overflow detection in `visual_test.mjs`, contact sheets (6 overview images instead of 38), `check_issue.py` (rules), `prefilter.py` (candidates), `article.py` cache.

## 6. Rollout plan for the weekly pipeline (`tools/`)
Narek said go on 2026-12-29 for steps 1-4 (done in this PR: `runlog.py`, `prefilter.py`, `article.py`, `check_issue.py`) and stopped archive issues. Steps 5 and 6 are done too (2026-12-30, Narek "go"): agent cards in `tools/agents/`, screenshot script `tools/agents/visual_test.mjs`. Step 7 is the Thursday 2026-12-31 run (W53) itself, with the new flow and run-log. Step 8 is the memory update. Order:
1. Add logging: every run writes `issues/<week>/run-log.json` (role, model tier, input/output tokens if available, minutes). Needed to replace estimates with numbers.
2. `tools/pipeline/prefilter.py`: dedupe, blocklist, freshness, rubric balance, top ~40 items, short records. Output `candidates.short.json`. (Script, no model.)
3. `tools/pipeline/article.py`: strip to main text, cap about 1,500 words, cache.
4. `tools/pipeline/check_issue.py`: script gate before any model review: schema, 15 cards and order, exactly 3 coming_up, every `word_helper.word` in the body, American dates, forbidden words (em dash, "delve", "fascinating"...), whitelist links, photo author and license present, `fun` has origin and source, used pranks not repeated, i18n 0 problems, ru/sr paragraph counts equal.
5. Prompt cards in `tools/agents/`: `scout.md`, `author.md`, `checker.md`, `translator.md`, `assets.md`, `visual-tester.md`, each short, each starting with "Read AGENTS.md". The Thursday task becomes: orchestrator runs steps in this order with the models in section 2.
6. `tools/agents/visual_test.mjs`: Playwright screenshots (phone 390 px and tablet 820 px, EN/RU/SR, feed, one story, quiz, My crow, Radio, review.html). The tester agent looks at the images and writes a report.
7. Dry run on W53 (next issue) side by side with the old way, compare quality and cost from the run logs, then switch fully.
8. Update the project memory notes (`weekly-pipeline`) to point at `AGENTS.md` and these cards, and drop duplicated rules from memory.

## 7. What Narek needs to do
1. Archive stopped and steps 1-4 approved (2026-12-29). Done.
2. Next: say "go" for steps 5-7 (agent prompt cards, visual test script, dry run on the next issue).
3. Open and dropped by Narek: what "Bb" in the notes means.
