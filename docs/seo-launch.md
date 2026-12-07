# The Caw: search and first readers

## What the site now gives search engines

- `index.html`: title, description, canonical link, Open Graph and Twitter share cards, hreflang links, structured data (schema.org WebApplication), and a `noscript` fallback.
- `en/`, `ru/`, `sr/`: plain-text landing pages (what The Caw is, what is inside, the headlines of the newest issue). The app itself fills its text in with JavaScript, so these pages are what a crawler can read without running it.
- `sitemap.xml`, `robots.txt`, `og-image.png` (1200x630 share picture).
- This is automatic now: `python3 tools/build.py --out .` runs `scripts/build-seo.mjs` at the end, and the `seo` workflow (`.github/workflows/seo.yml`) reruns it every Saturday morning, when the new issue's date arrives, and commits the result. Only issues whose date has come are listed. By hand: `node scripts/build-seo.mjs`; `--check` tells whether the files are stale (CI runs `--check --as-committed`, which compares against the issue the pages were last built for).
- The share picture shows the Christmas crow; regenerate it after January 7th if you want the normal one.

## Steps for the owner (about 30 minutes, once)

1. **GitHub Pages**: repo Settings, Pages, make sure "Enforce HTTPS" is ticked and the custom domain is `thecaw.app`.
2. **Google Search Console** (search.google.com/search-console):
   1. Add property, choose "Domain", type `thecaw.app`.
   2. Google shows a TXT record. Add it in the DNS settings of the place where the domain is registered (Type TXT, Host `@`, Value as shown). Wait a few minutes, press Verify.
   3. Sitemaps in the left menu, enter `sitemap.xml`, Submit.
   4. URL inspection: paste `https://thecaw.app/`, then "Request indexing". Do the same for `https://thecaw.app/en/`, `/ru/`, `/sr/`.
3. **Bing Webmaster Tools** (bing.com/webmasters): sign in, "Import from Google Search Console" (fastest, it copies the site and the sitemap). Bing also feeds DuckDuckGo and Ecosia.
4. **Yandex Webmaster** (webmaster.yandex.com): optional, worth it for Russian-speaking readers. Add the site, verify by the same TXT record, add the sitemap.
5. After about a week open Search Console, "Pages": check that the five pages are indexed. First results for a new site usually take one to four weeks; searching the exact name "The Caw" will not rank well at first because the name is common.
6. Share-card check: paste `https://thecaw.app/` into a messenger or into the Facebook Sharing Debugger and see that the picture and title appear.

## Honest ways to find the first readers (free)

1. **Friends and family with children aged 7 to 12.** Ten real families, and ask them to tell you what the kid did not understand. This also fills the test with children you planned.
2. **Parent groups of your own languages** (Serbian, Russian-speaking and English-speaking parents abroad: Facebook groups, Telegram chats, school parent chats). Ask the admin first, post once, say plainly that it is free, has no ads, no accounts and no tracking, and ask for feedback instead of "install it".
3. **Your child's school and teachers.** Offer the Saturday issue as a reading-and-quiz activity; a librarian or a class teacher can pass the link to parents. The "Letters to the editor" feature gives classes a way to write back.
4. **Libraries and homeschool communities.** Local children's librarians and homeschool groups look for safe, free reading. Send a short email with the link and the privacy page.
5. **Show HN / Product Hunt / Indie Hackers.** Adults who build things; they bring feedback and links, not necessarily child readers. Post once, honestly, "free kids' newspaper, no ads, no tracking".
6. **Parent and teacher newsletters and bloggers** who write about kid-safe apps or screen time. Write personally to a few, offer a look, expect most not to answer.
7. **Musicians and young composers** for Caw Radio: the open call in the app doubles as a way to be found; every musician who joins tells their own audience.

Avoid: buying installs or reviews, fake reviews, posting the same text into many groups, collecting children's emails or any child data for marketing, and anything that pushes kids themselves (the readers are children, so address parents and teachers).
