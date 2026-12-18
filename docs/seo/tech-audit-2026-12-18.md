# Technical audit, Friday 2026-12-18

Live sitemap: 75 URLs (was 72), all return 200, no redirects, no canonical mismatches, no duplicate titles, one h1 per page, JSON-LD on every page, no images missing alt text. New posts since Dec 11 are in the sitemap (recreation guide, three-city comparison), lastmod dates present.

## Links
`node scripts/check-links.mjs`: 435 URLs, 409 OK, 25 blocked/unverified, 1 broken.
- Broken (fixed): `https://www.scdba.org/Village-Art-Faire` (404) in december-guide, now `https://www.scdba.org/Events` (200).
- Blocked, removed from a post: Picket Fence Media 429 link in miramar-food-hall (the post keeps 5 other external links).
- Blocked, left intentionally: 15 besthomesorangecounty.com URLs (Alex's own site).
- Blocked, outside the auditor's edit scope (lib/neighborhoods.ts, lib/neighborhoodDeep.ts, lib/places.ts): Redfin x4, Picket Fence 429 (local beaches), ryanschrammre.com, Tripadvisor. Owner decision needed.
- Backfill: every post has 5 or more distinct external links (lowest: 5). Backfill complete.

## Metadata fixes
- market-update-december description was 206 characters; shortened to about 150.
- whats-being-built metaTitle was 66 characters (shortened by the title template to under 60).
- Remaining: /blog/page/2 to /page/8 share one 91-character description (blog index template, outside scope); /privacy (29) and /terms (27) titles are short but fine.

## Checks
`npx tsx scripts/audit-posts.mts`: no flags. `npm run build`: passes.
