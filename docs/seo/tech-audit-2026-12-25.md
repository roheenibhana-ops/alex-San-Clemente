# Technical audit, 2026-12-25 (Friday auditor)

## Link check (node scripts/check-links.mjs)
- 471 URLs checked: 438 OK, 32 blocked/unverified (403/405/429), 1 broken.
- Broken: `https://www.parks.ca.gov/post/153` (404) in beach-sand-seawall-storm-guide. Replaced with the San Onofre State Beach park page (200).
- Blocked, fixed: removed the six newportbeachca.gov links (403 to the check script) from the four-city comparison; the post's facts were read from those pages but the links are no longer shown. Added a Crystal Cove State Park source instead.
- Blocked, intentional: besthomesorangecounty.com (Alex's own site, 403 to bots).
- Blocked, outside this auditor's scope (lib/neighborhoods.ts, lib/neighborhoodDeep.ts, lib/places.ts): Redfin x4 (405), Picket Fence Media x3 in posts or data (429), ryanschrammre.com (403), Tripadvisor (403). Need a content run.
- Picket Fence Media 429 links are also in lib/posts (council-height-exception and Thanksgiving articles); they are cited sources, left for a content run to replace.

## Sitemap crawl (lifeinsanclemente.com/sitemap.xml)
- 80 URLs, all 200. No duplicate titles, no titles over 65 characters, canonicals present and matching, exactly one h1 on every page, JSON-LD on every page, no images missing alt text.
- Fixed: the new-resident checklist and the four-city comparison had meta descriptions of 186 and 182 characters; both shortened.

## Backfill
- Every post has 5 or more external URLs (body and links list). No post is below the threshold.
