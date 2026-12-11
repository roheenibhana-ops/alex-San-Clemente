# Technical audit, Fri 2026-12-11

## External links (node scripts/check-links.mjs)
- Before fixes: 424 URLs checked, 381 OK, 41 blocked or unverified (403/405/429), 2 broken.
- Fixed in lib/posts (12 files): removed every bot-blocked link from posts (Redfin, Picket Fence Media, Voice of OC, Tripadvisor, USGS, CAL FIRE OSFM, Reserve California, christmasboatparade.com, theinertia.com, sanclementetimes.com/events, cfpnet.com key statistics page) and kept the facts as plain text. Removed the LA28 hospitality link (redirect loop through a waiting room). Replaced the dead City newsflash 62 link in the Christmas post with the City news index (CivicAlerts.aspx).
- besthomesorangecounty.com returns 403 to bots by design (Alex's own site, linked on purpose from LivingHere and the comparison posts). Not removed.
- Still blocked but OUTSIDE this role's scope (data files, not lib/posts): lib/neighborhoods.ts, lib/neighborhoodDeep.ts and lib/places.ts hold Redfin (x5), Picket Fence Media (x2), ryanschrammre.com and tripadvisor.com links. Redfin and the agent blog are listing and competitor style sources: remove them in a content run.
- msc.fema.gov times out intermittently (200 on retry); kept in buying.ts, moving.ts, coastal-home-checks.ts.
- Backfill status: every one of the 43 posts now has at least 5 unique external links (lowest: market-update, new-laws-2027, shorecliffs-beach-club with 5). Backfill mode is complete; re-check weekly because removals can drop a post below 5.

## Live sitemap crawl (https://lifeinsanclemente.com/sitemap.xml)
- 72 URLs, all 200, no redirects, no duplicate titles, canonical matches on every page, exactly one h1 per page, JSON-LD present on every page, no images missing alt text.
- Sitemap lastmod: posts use `updated ?? date` (correct). Static pages use a fixed 2026-11-03 date; bump it if page content changes.
- Meta descriptions: 26 blog posts had descriptions of 190 to 253 characters (truncated in results). Rewrote them to about 150 characters in lib/posts (slugs unchanged). Remaining items:
  - /blog/page/2 to /blog/page/8 share one 91-character description (also flagged as a duplicate). Give each page a distinct description in app/blog/page metadata (outside this role's scope).
  - /privacy (29 chars) and /terms (27 chars) titles are short but acceptable.
  - Title tags over 60 characters: whats-being-built-in-san-clemente (66, check the generated title) and winter-at-the-beach metaTitle (63).
- PageSpeed was not run (no API access from this environment).
