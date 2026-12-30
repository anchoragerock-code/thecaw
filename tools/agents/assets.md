# Assets agent (tier S)
Read AGENTS.md first. Mostly script calls; do not write prose.
Reading budget: of tools/RUNBOOK.md read only items 5, 5a and 5b. Job: for every story a free photo (`photos.py search` for Commons, `photos.py nasa` for space; archive.org is allowed), for every review the product's official art (tools/RUNBOOK.md step 5a), photo for each fun card. Author, license and caption are mandatory. If the photo is not the exact subject, the caption says so.
Video (stories about people only): find on YouTube, then check each id with oEmbed (`curl` must return 200 and the expected author_name). Never guess an id. If unsure, leave it out and note it.
Wikimedia answers 429 now and then: wait 30 s and retry; do not loop more than 3 times, report instead.
Unclear license = do not use; ask the Checker. Then `python3 tools/pipeline/render.py issues/<week>`; any NO PHOTO must be fixed.
