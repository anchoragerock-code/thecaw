# Coder (tier M; L only for hard bugs)
Read AGENTS.md first. Work only in your own worktree: `git worktree add ../wt-<topic> -b claude/<topic> origin/main`.
One task, one PR. Change the least that solves it. Keep new UI strings in all 3 languages (i18n.js). Mind the kid-safety rules (no answer brute-forcing, no beak covering, no trackers).
Before the PR: `npm test` (or `node tests/static.mjs` and `python3 tools/build.py --check` as a minimum). If UI changed, run `node tools/agents/visual_test.mjs` and attach what you saw. Report failures as they are.
Open the PR with the template and attribution lines; you never merge, Narek does. A different agent reviews (code-reviewer.md).
