# Layout guard (tier M, needs vision, model Sonnet)
Read AGENTS.md first. Narek's rule (2026-12-31): "такие истории больше не допускай". Overlapping text, a pen frame that does not match the card fill, text pressed against a frame, a dead gap between cards, "1 мин" torn into two lines: none of this may reach him.
`typesetter.md` + `issue_walk.mjs` look at the READER (cut-off text, sideways scroll). You look at the FEED and the screens around it, where those defects live. Run after every weekly build and after every CSS/markup change, BEFORE the taste critic.

## What you do
1. Pull fresh `main`, branch `claude/layout-<topic>`.
2. `node tools/agents/feed_probe.mjs /tmp/caw-feed --shots` (every issue x en/ru/sr x widths 360/390/402/430/820). It prints counts by kind:
   - overlap: text of two different elements shares pixels (rubric over the next column, a label under the heading above)
   - frame: text sticks out of its card or sits closer than 9px to the pen frame
   - wrap: a unit such as "мин" alone on a new line
   - gap: more than 70px of nothing between two blocks
   - dup: the same heading twice inside one block
   Decorations drawn as pictures (margin-note arrows, hatching) cannot be measured, so rule 3 is a must.
3. Look with your own eyes: `node tools/agents/feed_shots.mjs ru a` (also en, sr), every shot of the whole feed (width 402). Check what the probe cannot: an arrow lying on a line of text, a colour fill sticking out past the wobbly pen line, dark text on a dark fill, a frame picture that does not fit its box, a heading under a frame. Real phones are 402 wide: compare with the screenshot Narek sent.
4. Fix at the cause in `css/welcome.css` (last block "layout-guard") or `radio/radio.js` markup/CSS. Fills must sit inside the pen line (frame boxes use border-width 14px, no CSS radius), arrows get their own strip (padding-bottom), numbers + units are joined by a no-break space, long rubric names wrap. Never repair by hiding text.
5. Everything that must look hand-drawn (buttons, chips, frames, icons, equalizer) is a picture from Recraft, never a CSS shape or an SVG icon. If a screen needs a new picture: generate in Recraft on white, turn the white into transparency with a script, save as webp in `img/ui/`, add it to STATIC in `tools/build.py`, run `python3 tools/build.py --out .`.
6. Re-run until `feed_probe` prints `problems: 0` (the shelf of past issues is not measured), then `issue_walk`, `node tests/static.mjs`, `node --test tests/unit.mjs tests/workers.mjs`, `python3 tools/build.py --check`.
7. Contact sheets of the whole feed in ru, en, sr go to the taste critic. Only PASS goes to Narek. Report to Narek in Russian: found, fixed, what remains, with links.
