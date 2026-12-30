> **2026-12-07:** the pipeline and build now live in the repository (`tools/`). Run every command from the repo root of a fresh clone. The old copies in project files (`pipeline/`, `app/build.py`) are obsolete. The repo is the source of truth; issue.json and i18n live in `issues/<week>/`.

# The Caw: weekly issue runbook

Every week Claude assembles a DRAFT issue of 15 feed items (8 news + 7 others) for kids aged 7-12
(English only). A human editor reviews it before anything goes out.

Schedule: draft built on Thursday evening (Europe/Belgrade), editor reviews
Friday, issue goes out Saturday morning (Saturday quiz = Quiz Crow badge).

## Archive issues: STOPPED (Narek 2026-12-29)

No more archive issues. The weekly task builds ONLY the coming Saturday's issue (current dates). If that
issue folder already has `issue.json`, remind the editor of its review link and stop; do not build anything else.
(`collect.py --archive` still exists for a one-off request from Narek, never on a schedule.)

## Cost-aware flow (2026-12-29, see docs/agent-process.md)

After step 2 run `python3 tools/pipeline/prefilter.py issues/<week>`: the Author reads `candidates.short.json`
(about 40 short records), NOT the 300 KB `candidates.json`. `article.py` returns only the main text (cap about
1,500 words) and caches it. Before any model review run `python3 tools/pipeline/check_issue.py issues/<week>`
and fix every ERROR first. After each agent step log it:
`python3 tools/pipeline/runlog.py add issues/<week> --role <role> --tier S|M|L --model <id> --tokens-in N --tokens-out N --minutes N`
(`runlog.py summary issues/<week>` prints the cost table). Rules for all agents: `AGENTS.md`. One card per role (what to read, what to produce, what not to do): `tools/agents/`. Screenshots of the whole app for the Visual tester: `node tools/agents/visual_test.mjs /tmp/caw-visual`.

## Steps

0. The issue folder is `issues/<ISO week of the coming Saturday>`. If it
   already has `issue.json`, this week's draft exists: do not overwrite it,
   just remind the editor of its review link and stop.
1. `cd <repo clone> && pip install -q feedparser`
2. `python3 tools/pipeline/collect.py` -> `issues/<YYYY-Www>/candidates.json`
   (feeds of `priority: start` sources from `tools/sources/sources_en.json`,
   last 8 days, kid-safety blocklist, birthdays for the next week).
   Check `feeds` in the output for broken feeds and mention them to the editor.
3. Pick EXACTLY 8 news stories, 3 reviews and 4 fun items (Narek 2026-12-03:
   8 news + 3 reviews + 1 recipe + 1 on-this-day + 1 joke/story + 1 prank
   = 15 items). At least ONE news story must be kid_heroes (what kids and
   teens invented or did; GNN kids/heroes feeds, TIME for Kids 'Service
   Stars', Newsround). If the last week has none, a profile up to ~5 weeks
   old is fine; say so in review_notes.
   News (`stories`, field `rubric`), 8 different rubrics where possible from:
   animals, nature, space, technology, invention, dinosaurs (dinosaurs,
   fossils, archaeology, ancient worlds), ocean, food (where food comes from,
   dishes of the world), arts (art and music), sports (records, kids'
   competitions; no scandals, transfers or money), kid_heroes (what kids and
   teens invented or did), records (records and oddities), good_news (kind
   local news from different countries), birthday (a great person born in
   the issue week: scientist, artist, writer, inventor, explorer, athlete; no
   politicians or military; round anniversaries first). Do not repeat a
   rubric used by 3+ stories in the last two issues if another is available.
   Reviews (`reviews`, field `kind`): 3 per issue, rotating through
   game, movie, album, book, app so every kind comes back regularly:
   `python3 -c "w=<ISO week>;R=['game','movie','album','book','app'];print([R[(w*3+k)%5] for k in range(3)])"`
   Each review has `age` (e.g. "8+") and a one-line `verdict`. Sources:
   Common Sense Media for game/movie/book/app (listing pages are
   JS-rendered, so find review URLs with web search and read them with the
   web-fetch tool, not curl).
   Album slot (Narek 2026-12-02: kids' albums AND cool soundtracks and
   compilations): candidates come from collect.py with rubric "music":
   Kids' Rhythm and Rock (kids/family album reviews) and Film Music Reporter
   (soundtrack release news; adult outlet, so only soundtracks of films/shows
   rated 5+..10+ on Common Sense, and link the kid to the film's Common Sense
   review). In Nov-Feb also GRAMMY.com children's album nominees/winners.
   Common Sense Media itself has no music reviews.
   No in-app purchases for apps; flag online chat in games.
   NEVER INVENT (Narek 2026-12-03, permanent): no made-up stories, jokes,
   recipes or pranks. Use only classics (folk/fairy tales, Aesop, Grimm,
   Andersen with a happy ending, traditional riddles and jokes, classic
   pranks) or items from open sources (public domain or CC licensed).
   Recipe sources (whitelisted 2026-12-03, Narek: "расширяй"): USDA MyPlate
   Kitchen (only recipes credited to USDA CNPP or another US government
   body), usda.gov MyPlate posts, SNAP-Ed Connection, Nutrition.gov (check
   each credit line), Wikibooks Cookbook (CC BY-SA, credit "Wikibooks
   contributors"). These hosts are closed in the cloud env, so read them
   with the web-fetch tool. Rotate sources and match the season and theme. Every fun item gets "origin" (one line: who made it, year,
   licence, what The Caw changed) and "source" {name,url,title} when there is a
   page. Retell classics in simpler words but keep the plot; keep recipe
   ingredients and steps as published (safety notes go to grown_up).
   Fun (`fun`, field `kind`), 4 items, in this order (never invented, see NEVER INVENT above):
   1 x `recipe` (ONLY ONE recipe per issue, Narek 2026-12-03; title, dek, time, serves, ingredients[], steps[], grown_up
   = string naming the grown-up job (oven, knife, stove), allergens, photo),
   1 x `on_this_day` (something GOOD that happened on the issue date in
   history: discovery, invention, first flight, record, launch; never wars,
   disasters, crimes or politics; round anniversaries first. Source list:
   api.wikimedia.org/feed/v1/wikipedia/en/onthisday/events/MM/DD. Fields:
   date "YYYY-MM-DD", year, age, headline "On this day: ...", dek, body 4
   paragraphs, word_helper, crow_check, photo (PD/CC, period photo is
   best), source only if on the whitelist, else none),
   1 x `joke` (jokes [{q, a}], 5-6 clean jokes) OR `story` (short funny
   story: body paragraphs, optional crow_check), 1 x `prank` = WORLD'S BEST PRANKS (Narek 2026-12-03: no more how-to pranks).
   A true, documented story of a famous kind prank: from TV, radio, newspapers,
   film, music, cartoons, art (e.g. BBC spaghetti trees 1957, The Guardian's San
   Serriffe 1977, BBC flying penguins 2008, Canada's house hippo 1999) or a real
   prank by ordinary people that made the news. Never invented; only from open
   sources (Wikipedia or a whitelisted site) with "source" and "origin". Kind,
   funny pranks only: no humiliation, danger, vandalism, fear or money scams.
   Fields: year, where (e.g. "BBC TV, United Kingdom"), headline, dek, body
   (4 paragraphs: what people saw, how it was made, who was fooled, the fun
   ending), word_helper, crow_check, source, origin, photo (free licence; a
   stand-in photo is fine with a caption saying so). Never repeat a prank used
   in an earlier issue. Seasonal fun
   matches the issue theme.
   Feed order (`order`): interleave, e.g.
   ["s1","r1","s2","f1","s3","s4","f2","s5","r2","s6","f3","s7","r3","s8","f4"]
   (s = stories, r = reviews, f = fun, 1-based). Non-news cards have their
   own non-newspaper look in the app and review page.
   Skip anything scary, sad, political, about death/illness as the main topic,
   adverts, or stories only adults care about. Prefer `kid_safe: yes` sources.
4. Read each source: `python3 tools/pipeline/article.py <url>`. Retell in our own words
   (never copy sentences; copyright): headline (simple, under ~12 words),
   dek (one line), 4 short paragraphs (~200 words, 7-12 reading level),
   1-2 word_helper entries, crow_check (3 options, `para` = paragraph index
   with the answer), quiz (different question, 3 options), country.
   VOICE (Narek 2026-12-03, applies to EVERY text in the issue: headlines,
   deks, bodies, reviews, recipe steps, pranks, on-this-day, coming_up,
   captions, quiz and word helpers): sound like a warm, funny older friend,
   not a machine. Mix sentence lengths and join short facts with "and",
   "so", "but", "which"; never a run of short choppy sentences (the "too
   many full stops" AI tell). Talk to the reader ("Imagine...", "you've
   probably..."), add one light joke or playful comparison per item where it
   fits. Avoid AI tells: em dashes, "It's not X, it's Y", "Here's the
   thing", lists of three everywhere, every paragraph ending with a moral,
   "fascinating", "remarkable", "delve". American spelling and words
   (color, favorite, cozy, practiced, mom, trash, candy, miles/feet). Still
   simple for ages 7-12 and every fact true to the source.
   Dates in American style everywhere in the text: "December 5, 1901",
   "December 5" (never "5 December"). Each `word_helper.word` must appear in
   the body in the same form or as a stem (the app highlights it there).
   Put anything uncertain into `review_notes` for the editor.
4b. Coming up (`coming_up`, EXACTLY 3 events (Narek 2026-12-03: "оставляй по три", the feed was too long), the best 3 in the 2-3 weeks after the issue
   date): `python3 tools/pipeline/coming_up.py issues/<week> --from <issue date>` lists
   rocket launches (Launch Library 2) and public holidays in 30 countries
   (Nager.Date); read NASA's monthly "What's Up" page for eclipses, meteor
   showers and supermoons; add big sports events, festivals and cultural or
   science days by hand. Format per event: {"date": "YYYY-MM-DD", "end"
   (optional), "title", "text" (1-2 simple sentences: what happens and how a
   kid can watch or join), "country" (or "Worldwide"), "kind": space |
   nature | sports | culture | holiday | science, "link" (optional
   {"name","url"}, whitelist only)}. No photo, no quiz. Mix kinds and
   countries; skip military launches, plain satellite batches and holidays
   about wars or tragedies.
5a. Review pictures (Narek 2026-12-03): every review shows the PRODUCT'S OWN
   official art (album cover, poster, book cover, game key art, app
   screenshot), never a stand-in. Sources: iTunes Search/Lookup API
   (itunes.apple.com; albums, movies, books, apps; swap 100x100bb for
   1000x1000bb / 800x1200bb), Steam appdetails (store.steampowered.com,
   library_600x900.jpg or header), Open Library covers, or the release post
   on a whitelisted site (e.g. Film Music Reporter for brand-new
   soundtracks). photo = {"kind": "product_art", "image", "page" = official
   product page, "author" = rights holder from the store's copyright line
   (e.g. "© 2018 Ghost Town Games, published by Team17"), "license":
   "Official artwork, shown for review (via <store>)", "caption", "local"};
   download it yourself to photos/art-<kind>.jpg (PNG -> JPG).
5b. EXTRA block (Narek 2026-12-04): "extra": 2-3 bonus news items opened by passing the
   Saturday quiz, same schema as "stories" (rubric: minecraft | ai | screen | music;
   headline, dek, body 2 paragraphs, crow_check, source{name,url,title}, photo with free
   license + author; no "quiz" field). One item per topic: Minecraft (official minecraft.net
   news / Minecraft Education pages, link labeled "Official page"), soft AI (Science News
   Explores, TIME for Kids, BBC Newsround), film or music (BBC Newsround, TIME for Kids,
   Smithsonian). Keep it 0+: no scandals, money, gossip, no scary AI stories; never
   invent; retell in own words. Reading an Extra item earns +5 feathers, same as a story
   (max 15 a week); the +50 quiz prize is unchanged. Items are not part of "order" and
   do not count for "Full Nest". Translate extra.N.* into i18n/ru.json and sr.json.
5. Photo for EVERY story (house rule): `python3 tools/pipeline/photos.py search "<query>"`
   (Wikimedia Commons, only PD / CC0 / CC BY / CC BY-SA) or
   `python3 tools/pipeline/photos.py nasa "<query>"` for space. Never the publisher's photo,
   never film/book/app artwork in NEWS stories (reviews use official art, step 5a). If the photo is not the exact subject, say
   so in the caption ("This is not ...").
5b. Video (Narek 2026-12-03, widened 2026-12-07 "open videos"): every story about a
   PERSON gets ONE video where a good open one exists: creators (composer, musician,
   animator, artist, inventor, engineer) so kids can hear the music, see the animation
   or the invention, and also kid heroes, good-news people and "the man in a costume"
   stories (a TV report on that very person or event, or the person's own talk).
   "video": {"youtube_id", "channel", "title" (short, VOICE rules), "start"
   (optional seconds)}. Only from the creator's or rights holder's official
   channel, an official news channel (CBS, BBC, TODAY, a local TV station) or another
   trusted 0+ source (museum, NASA, orchestra, TEDx, label "- Topic" channel).
   Find candidates by searching YouTube for the person or event, then CHECK each
   id: `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json"`
   must return 200 (401 = embedding off, skip it) with the expected
   author_name. Never guess an id. No fan uploads, reaction or ad-heavy videos,
   nothing scary. The video must be about the SAME person or event as the text
   (same name, same year). If it is not clearly the same, or no open video exists,
   leave the story without a video and list it in the report: never invent or
   stretch a match. Add a review_note asking the editor to watch it once and say
   what to confirm. Translate only video.title in ru/sr (`stories.N.video.title`).
6. Write `issues/<week>/issue.json` (same schema as `issues/2026-W49`: `stories` = 8 news, `reviews` = 3, `fun` = 4, `order` = 15 ids, `coming_up` = exactly 3 events; the The Caw app reads this file directly, keep the schema stable).
6b. Translate (Narek 2026-12-03: the app has English, Russian and Serbian).
   Write `issues/<week>/i18n/ru.json` and `sr.json`: a flat map
   `{"<path>": "<text>"}` over issue.json, e.g. `"stories.0.title"`,
   `"stories.0.body.2"`, `"fun.1.jokes"` (a path may replace a whole list).
   `python3 tools/pipeline/i18n.py todo issues/<week> ru` lists every string still missing.
   Rules:
   - Lively, natural kids' language for 7-12, never word-for-word machine
     style; avoid gendered past-tense address to the reader ("ты прочитал").
   - Serbian ONLY in Latin script (`python3 tools/pipeline/i18n.py latin` converts Cyrillic).
   - Metric units (km, kg, °C) in ru/sr; numbers and dates in local style.
   - Word helpers (`words`) must name a word that really appears in the
     translated paragraph; keep the same number of paragraphs, quiz options
     and answers (answer indexes stay as in English).
   - Jokes/riddles/puns: NEVER invent. Prefer a classic in that language from
     an open source (e.g. Sadovnikov riddles for ru, credited via Wikipedia)
     and replace the whole list plus `fun.N.source`; otherwise translate only
     items that still work without the English pun.
   - Proper names the kids won't know in translation (missions, song titles)
     can stay English: list such paths in `"_keep": [...]`.
   - Source links stay English; the app already tells readers that.
   ADAPT, don't translate (Narek 2026-12-03, "везде переводи адаптируй"): retell for Russian and
   Serbian kids, with their own references where natural (День смеха / prvi april),
   explain foreign things they won't know, keep every fact true; never add invented quotes or sayings.
   Then `python3 tools/pipeline/i18n.py check issues/<week> ru` (and `sr`) must report 0 problems.
   `build.py` attaches the overlays automatically (log shows languages=en,ru,sr).
6c. Crow of the week (optional `crow_of_week`): {"local": "crow/<file>.png", "by": "<nickname>", "age": <number>}, file in `issues/<week>/crow/`.
   Add it ONLY when the editor (Narek) picked a reader's drawing from the mail
   for this issue. Never pick, generate or invent one yourself; otherwise leave
   the field out. Details in project memory: caw-readers-and-tablets.
6e. EDITOR PASS (also run `python3 tools/pipeline/lint_style.py issues/<week>`, it must print 0 flagged) (mandatory, Narek 2026-12-30; before this step the Editor was never called and clumsy cards went live).
   Follow `tools/agents/editor.md`. For en, ru and sr run `python3 tools/pipeline/editor_dump.py issues/<week> <lang>`,
   read EVERY line (headlines, deks, chips like time/serves, steps, verdicts, coming_up, captions, quiz options) and fix
   the files on the spot. Facts, numbers, sources and invented-story rules stay untouched. Then rerun the checks and put
   "Editor pass: N strings changed in en/ru/sr" into the summary for Narek. No Editor pass, no review.html.
7. `python3 tools/pipeline/render.py issues/<week>` -> downloads photos, fills in
   author/licence, builds `review.html`. Any story marked NO PHOTO must be
   fixed or replaced.
8. Publish `review.html` as an artifact (one per issue) and send the editor
   the link with a 3-line summary and the yellow notes count.

9. After the editor approves: rebuild the app with
   `python3 tools/build.py --out .` and republish its
   index.html (plus all other built files) to the The Caw app artifact
   https://claude.ai/artifact/VpUhf4mL9fXTTiZ1B6bgx6 (see app/build.py).

## Known limits

- Wikimedia rate-limits cloud IPs: scripts use Special:Search HTML and
  `?action=raw`, with retries. If a photo download fails, rerun render.py later.
- Blocked or broken feeds (2026-12-02): positive.news and slj.com answer 403
  to bots; apod.nasa.gov and news.un.org are not in the allowed hosts.
- Links in the app go only to whitelisted 0+ portals (sources_en.json).


## Publishing to thecaw.app (updated 2026-12-04, audit)
The GitHub repo anchoragerock-code/thecaw is the source of truth for the site. Other threads change it directly (PRs), so ALWAYS:
1. `git clone`/`git pull` the repo fresh first (never build into an old clone), then `python3 tools/build.py --out .`.
2. Check `git status`/`git diff --stat` before committing: only data.js, issues/<week>/*, sw.js (new cache name), radio/tracks.json and the SEO files (en/, ru/, sr/, sitemap.xml) may change. If index.html, privacy.html, i18n.js or radio.js show up as changed, the copy in /mnt/project-files/app is stale: STOP and sync from the repo (cp the file back), do not publish over the repo.
3. build.py keeps `const CAW_BUILD` (stamped by the pages workflow at publish time, together with version.json; not committed), never touches version.json, about/, tests/, .github/, CNAME, and never overwrites an mp3 that already exists in the clone. It refuses to build if index.html has no CAW_BUILD line.
3b. SEO (2026-12-07): `build.py` also runs `node scripts/build-seo.mjs` (needs Node 18+), which refreshes `en/ ru/ sr/` and `sitemap.xml`. Expect those to change in `git status` along with data.js. A Thursday-built issue is not listed there yet, because its date has not come; the `seo` workflow (Saturday 06:30 UTC, also runnable by hand from the Actions tab) lists it and commits. CI fails if the pages do not match the newest issue they were built for (`node scripts/build-seo.mjs --check --as-committed`); fix with `node scripts/build-seo.mjs`.
4. Push to a branch/PR or to main as before; the `pages` workflow tests, stamps and publishes the site; the `test` workflow runs tests/*.mjs on pull requests (`node tests/static.mjs` before pushing is a quick check).
5. Hand edits to the app are made in the repo, then copied back to /mnt/project-files/app (index.html, i18n.js, privacy.html, radio/radio.js, tests/). sw.js here is a template (placeholders __VERSION__, __FILES__, __PHOTOS__): copy changes into it by hand.
