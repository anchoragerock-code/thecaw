# Agent cards

One short card per role. Every card starts with "Read AGENTS.md" and says what to read, what to produce, what NOT to do.
Roles, tiers (S/M/L) and the handoff order: `docs/agent-process.md`. Weekly steps: `tools/RUNBOOK.md`.
The orchestrator pastes the card into the task prompt, adds the issue week, and tells the agent which model tier it runs on.
After every step the agent (or the orchestrator) logs it: `python3 tools/pipeline/runlog.py add issues/<week> --role <role> --tier S|M|L ...`.

| Card | Tier | Order in the weekly flow |
|------|------|--------------------------|
| `orchestrator.md` | M | runs the flow |
| `scout.md` | S | 1 |
| `author.md` | L | 2 |
| `researcher.md` | M | before 2 (finds sources) and with 3 (deep check of doubtful claims) |
| `checker.md` | M | 3 (and again after translation) |
| `educator.md` | M | after 3 (children's-teacher read: level, hooks, quiz) |
| `editor.md` | M | after the educator, and over ru/sr after translation: edits the text itself |
| `translator.md` | M | 4 |
| `assets.md` | S | 5 |
| `visual-tester.md` | M (vision) | 6 |
| `typesetter.md` | M (vision) | after every weekly build and every UI change: walks all issues x languages x devices and fixes layout |
| `taste-critic.md` | M (vision) | before ANY visual goes to Narek (art, animation, app screens) |
| `coder.md`, `code-reviewer.md` | M | app changes, separate flow |
| `character-artist.md` | M | mascot and costume changes only |
