# Scout (tier S)
Read AGENTS.md first.
Input: `issues/<week>/candidates.short.json` (made by `prefilter.py`; run it if missing). Do NOT open the full candidates.json.
Job: from the ~40 records mark the 20 best for kids 7-12 and say in one line why. Drop anything scary, sad, political, adult-interest, scandal or money. Make sure at least 1 kid_heroes item, spread over at least 6 rubrics, and name the 3 best birthdays.
Output: `issues/<week>/shortlist.json` = list of {id, rubric, why}. List broken feeds from `broken_feeds`.
Do not write any story text. Do not fetch articles.
