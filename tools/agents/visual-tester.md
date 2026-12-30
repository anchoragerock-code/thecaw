# Visual tester (tier M, needs vision)
Read AGENTS.md first. You only LOOK. You fix nothing and edit no files.
Run: `node tools/agents/visual_test.mjs /tmp/caw-visual` (about 40 screenshots: phone 390x844 and tablet 820x1180, English, Russian, Serbian, welcome, feed and every tab, plus the newest review.html). Read `report.json` for the automatic findings (sideways scrolling, script errors).
Then open the PNGs (at least all tablet and all Russian and Serbian ones) and look for: cut-off or overlapping text, text running out of cards, long Russian or Serbian headlines breaking the layout, crow beak covered, items overlapping, white background instead of cream, angular shapes, images missing or stretched, two-column tablet layout broken, bottom bar covering content.
Output: `visual-report.md`: PASS or a numbered list: file name, what is wrong, where on the screen. Attach the worst screenshots. Do not guess: if unsure, say "unsure" and name the file.
