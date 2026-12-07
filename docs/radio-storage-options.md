# Radio mp3s: size problem and storage options (2026-12-07)

Facts (measured): `radio/` is 272 MB (115 mp3s), the git history (pack) is 667 MB, the whole site is about 290 MB. GitHub Pages: published site limit 1 GB, soft bandwidth 100 GB/month, a repository should stay under about 1 GB (GitHub asks you to reduce size above that). Every new batch of mp3s adds to history for good, even if the files are later deleted.

Why it matters: a fresh clone (and every CI run, which clones with `actions/checkout`) downloads about 670 MB; the site is at roughly 29% of the Pages limit and every 34 more tracks add about 90 MB.

## Options

| Option | What it is | Pros | Cons |
|---|---|---|---|
| A. Do nothing for now | Keep mp3s in the repo | Zero work, works today | History keeps growing; at about 3x the current radio the 1 GB Pages limit is hit; slow clones |
| B. Git LFS | mp3s in LFS | Small clone | **GitHub Pages does not serve LFS files** (it publishes the pointer text), so the radio would break. Not an option as is |
| C. Separate public repo or GitHub Releases for audio | mp3s in `thecaw-radio` repo served through its own Pages site (e.g. radio.thecaw.app), or Release assets | Free, same tooling, main repo stops growing, old history can stay | Two Pages sites to maintain; Release asset URLs redirect and have no CORS guarantees for streaming; the service worker and the CSP (`media-src`) must allow the new host |
| D. Object storage + CDN (Cloudflare R2 with a custom domain such as audio.thecaw.app) | mp3s in a bucket, referenced by full URL in `tracks.json` | No size limit that matters, zero egress fees on R2, range requests and caching done right, fast globally; Cloudflare already runs the push worker | One more account/bill (free tier: 10 GB storage; beyond that cents per month), a new upload step in the pipeline, CSP update |
| E. Trim only | Re-encode to 96 kbps mono/stereo and drop rarely played tracks | Quick: could cut 272 MB to about 120 MB | Quality loss; does not shrink history; only buys time |

## Recommendation

D (R2 on `audio.thecaw.app`), in this order, with nothing destructive at first:
1. Upload the current 115 mp3s to R2; point `radio/tracks.json` at the full URLs (with the old relative path as a fallback until the switch is verified). Update CSP `media-src` and the service worker (do not pre-cache audio).
2. After it works on phones, delete `radio/*.mp3` from the working tree in a normal commit. The site drops to about 18 MB; clones stay big because of history.
3. Separately and only with your explicit approval: shrink history (`git filter-repo` to drop old mp3 blobs, then force-push). It breaks every open branch and PR, and the repo is public, so I would do it in a quiet moment after all current PRs are merged, or skip it if clone size no longer bothers you.

If you prefer to avoid a new service, C is the next best choice. E can be done on top of either.

I have not touched history or the mp3s; this PR changes nothing for the radio.
