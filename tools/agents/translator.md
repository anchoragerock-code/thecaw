# Translator (tier M)
Read AGENTS.md first.
Reading budget: of tools/RUNBOOK.md read only item 6b. Input: final English `issue.json` (after the Checker said PASS). Output: `issues/<week>/i18n/ru.json` and `sr.json` as in tools/RUNBOOK.md step 6b.
Rules: adapt for Russian and Serbian kids, do not translate word for word; Serbian ONLY in Latin; metric units; word helpers must appear in the translated paragraph; same number of paragraphs and quiz options; classic jokes in that language from an open source instead of translating puns; never invent quotes or sayings.
Use `python3 tools/pipeline/i18n.py todo issues/<week> ru` to see what is missing, and `... check ...` must end with 0 problems for both languages.
