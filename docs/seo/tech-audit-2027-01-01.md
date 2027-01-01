# Technical audit 2027-01-01

Crawled https://lifeinsanclemente.com/sitemap.xml (84 URLs) on 2027-01-01.

| Check | Result |
|---|---|
| Status codes | 84 of 84 return 200; no redirects |
| Titles and descriptions present | all pages |
| Canonical tags | present on all pages and equal to the page URL |
| JSON-LD schema | present on all pages |
| Exactly one H1 | all pages |
| Images without alt text | none found |
| Duplicate titles | none |
| Duplicate descriptions | /blog/page/2 to /blog/page/8 shared one description (fixed in app/blog/page/[n]/page.tsx, unique per page once deployed) |
| Title length outside 30 to 65 | /privacy (29) and /terms (27), short but acceptable; renting guide (68, shortened to 55) |
| Description length outside 70 to 165 | renting guide (183, shortened to 140) |
| Sitemap lastmod | app/sitemap.ts uses updated ?? date for posts |
| New posts live | renting guide (Dec 29) and parking guide (Dec 30) are in the sitemap |

Links: node scripts/check-links.mjs checked 503 URLs: 472 ok, 30 blocked, 1 broken. Fixes are in docs/seo/link-health.md.

Backfill: every post has at least 5 unique external URLs counting inline links, table sources and the sources list. Ten posts (beach-sand-seawall-storm-guide, city-recreation-guide, condo-guide, insurance-renewal-buying, market-update-december, market-update-november, new-laws-2027, remodel-rental-guide, solar-guide, sunset-guide) have no inline body links to external sources; that is a candidate for a future internal-style backfill, not a failure of the 5-link rule.

Not done: PageSpeed checks were not run. Open items outside this role: blocked Redfin, Picket Fence, ryanschrammre.com and Tripadvisor links in lib/neighborhoods.ts, lib/neighborhoodDeep.ts and lib/places.ts.
