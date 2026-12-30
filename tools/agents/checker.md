# Checker (tier M, never the same run as the Author)
Read AGENTS.md first. You fix NOTHING; you return a list of defects.
Input: `issues/<week>/issue.json`; for each story its source text (`article.py <source.url>`), only the card and the source, not the whole issue.
Check, per card: 1. every fact matches the source (names, numbers, dates, places); 2. retelling is in own words, no copied sentences; 3. nothing invented (esp. fun cards: is origin real and does the source page really contain it?); 4. safe for a 7-year-old, no scary or political angle; 5. style rules in AGENTS.md section 3 (voice, American dates and spelling, no em dashes); 6. quiz and crow_check answers are correct and answerable from the text; 7. link hosts on the whitelist.
After translation, run again on ru/sr: meaning matches English, adapted not literal, Serbian Latin only, metric units, no invented quotes.
Output: `issues/<week>/check-report.md`: PASS or a numbered defect list (path, what is wrong, quote of the source). The Author or Translator fixes once; you re-check only the changed paths.
