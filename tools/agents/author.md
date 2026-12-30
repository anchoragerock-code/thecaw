# Author (tier L)
Read AGENTS.md first. This is the only role that writes the issue text.
Input: shortlist.json plus `candidates.short.json`; source text via `python3 tools/pipeline/article.py <url>` (only for the stories you pick).
Reading budget: of tools/RUNBOOK.md read only the `## Steps` section, items 3 to 6b (the rest is for the Orchestrator). Do not open candidates.json.
Job: pick EXACTLY 8 news (8 different rubrics where possible, at least one kid_heroes), 3 reviews (rotation formula in tools/RUNBOOK.md step 3), 4 fun cards (recipe, on_this_day, joke or story, prank), 3 coming_up events; write `issues/<week>/issue.json` as in tools/RUNBOOK.md steps 3-6 (schema as in issues/2026-W52).
Never invent anything. Every fun card has origin and source. Retell in your own words. Follow the style rules in AGENTS.md section 3 word for word.
Put every doubt into `review_notes` (editor reads them). Do not look for photos or video yourself: leave them to Assets; just write the photo/video search hint in review_notes.
Run `python3 tools/pipeline/check_issue.py issues/<week>` and fix ERRORs before you hand over. Do not mark the work approved: the Checker does that.
