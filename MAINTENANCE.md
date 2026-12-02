# Maintenance and refresh plan

How we keep lifeinsanclemente.com fresh. Anyone (a person or a Claude session) should be able to follow this.

## Scheduled SEO team

The weekly writers and specialists are defined in `docs/seo-team.md` (roles, days, what each may change) and `docs/blog-playbook.md` (steps for every writer run). Their outputs live in `docs/seo/`.

## Schedule

| What | How often | Notes |
| --- | --- | --- |
| Neighborhood pages, home page market numbers, Home value stats, lifestyle guides | **Monthly**, last days of the month | Numbers people compare: prices, dues, inventory, days on market |
| Monthly market update | **Each month, as a new post** | Older months stay up as history. Number source below |
| Evergreen blog posts (buying, moving, neighborhood deep dives, HOA guides) | **Every 3 months** | Check facts, links and numbers. Set `updated` on the post |
| Event posts (Halloween, Thanksgiving, Christmas, others) | When dates are announced, then once a year | Keep the same URL and update it each year. Add confirmed dates, remove cancelled events |
| Sudden changes (big price move, new fee, city decision) | When it happens | Correct it right away |
| New posts | About two a week | Each new post links to and from older posts, see below |

## Full-site review (3rd of every month, automated)

On the 3rd of each month a scheduled run reviews the whole site against last month's data: figures, links, dates, events, photos and rules. It uses `node scripts/check-links.mjs` for links and `npx tsx scripts/audit-posts.mts` for posts, then follows the monthly checklist below. Last month's market data is not available until the month has ended, which is why the review runs early in the next month. Alex's team sends the monthly MLS export before then when possible.

## Monthly checklist (run on the 3rd, using last month's data)

1. **Market numbers.** Update `lib/market.ts` (`cityMarket`, `peerCities`, `marketAsOf`, `marketSource`) and the figures in `lib/content.ts` (`market`, `stats`) if they changed. Update neighborhood stats in `lib/neighborhoods.ts` and `lib/neighborhoodDeep.ts`.
2. **Neighborhood MLS numbers.** Ask Alex's team for a monthly export from Sierra or CRMLS for each area: sold count, median sold price, median days on market, active listings, list-to-sale ratio. Public sources are thin and Redfin and other listing sites block automated access.
3. **New market update post.** Write the month's post from `lib/market.ts`, linked to the previous month and the neighborhood pages.
4. **Parks, trails and events.** Check `lib/hoodParks.ts` against the City's Parks & Sport Fields page, and the City calendar for upcoming events.
5. **Dues and fees.** Re-check HOA and Mello-Roos figures quoted in posts. Keep the "confirm for the exact home" wording.
6. **Links.** Test every external link. Fix or remove any that fail. Add new internal links.
7. **Search Console and GA4.** Note which pages gained impressions, clicks and leads. Rewrite titles and descriptions that get impressions but few clicks.
8. **Photos.** Swap stock or stand-in photos for real ones when Alex sends them (see `assets/photo-library/README.md`).

## Quarterly checklist (evergreen posts)

- Re-read the post, re-check every number and claim against its source, and fix anything that moved.
- Add new sections or links if there is something new (a new post, a new city page).
- Set `updated: "YYYY-MM-DD"` in the post file so readers and search engines see the date.
- Do not change the date just to change the date.

## Event posts

- Check dates against the official source: the City calendar (sanclemente.gov/calendar.aspx), the venue or organizer, and the Downtown Business Association.
- Leave out anything unconfirmed; never write a 'could not confirm' section or flag gaps in the text (Roheeni's rule). Do not copy a past year's date into a new year.
- Keep the URL. Update the title and year, the `updated` date and the table of events.
- Add official links (City, organizer, venue) for every event.

## AEO / GEO checklist (every post)
No one can guarantee a featured snippet or an AI citation; these steps make a page easy to quote and trust.
1. The first paragraph or the "In short" callout answers the main question directly in about 40 to 60 words.
2. At least 3 H2s are phrased as the questions a resident would ask, each followed by a short direct answer.
3. At least one real table (caption plus source) for numbers, comparisons or dates.
4. Every fact names its source in the text, with a link to a primary source (City, County, State, official site). Leave out anything unconfirmed rather than marking it.
5. Set `updated` to the latest check date.
6. FAQ has 4 or more real questions that do not repeat the body word for word.
7. Byline links to About and shows the DRE and SERHANT brand; no invented address or license.
8. Event posts carry exact dates, times and venue in a table.
9. 3 or more internal links out and 3 in, with descriptive anchor text.
10. After publishing, confirm the sitemap lastmod and run the Rich Results Test.
Team workflow for a post: research agent (official sources), search-intent agent, lead-conversion agent, then the writer, then an independent fact-check agent before pushing to main. If sources are thin, change the topic instead of padding. Unconfirmed items stay out of the published text; put them in CONTENT_QUEUE.md notes for follow-up instead.

## Calls to action

Every post carries 5 or more calls to action spread through the body (short `cta` lines plus 1 or 2 `ctaCard`s), not only at the bottom. Place them at the end of a section, before an H2, relevant to what was just read, and soft in tone. Check the spread with a quick outline before publishing.

## Cross-linking rule

Posts carry `tags`; the post page builds a "Keep reading" list and the bottom "More San Clemente Guides" cards from shared tags automatically. Body links both ways are still required, and the audit script's link graph flags any post that is under-linked.

Whenever a new post goes up:
- Link it from the blog index "start here" table (`components/BlogIndex.tsx`).
- Link it from the matching neighborhood page (`relatedMap` in `app/neighborhoods/[slug]/page.tsx`).
- Add a link to it from at least two older, related posts.
- Link the new post to at least three existing pages and one or two official external sources.

## Content rules

- **The reader comes first, rankings second.** Useful, honest, easy to act on. Never keyword-stuff or pad.

- Every number has a source, and anything unverifiable is flagged or left out.
- No fair-housing problems: no school-quality claims, no "family-friendly", no "safe neighborhood", no describing who should or should not live somewhere.
- Illustrative scenarios are labeled as illustrative, never presented as real testimonials.
- No claims about rankings, guarantees or results that Alex has not approved.
- Photos: use only photos we have the right to use. Alt text describes what is visible. Do not name a location unless it is confirmed.
- Order posts newest first in `lib/posts/index.ts` (posts share dates, so array order breaks ties).

## Accounts and settings

- Hosting: Cloudflare Workers (project `alex-san-clemente`), deployed from the `main` branch.
- Site URL: `lib/site.ts`. GA4 ID: `components/Analytics.tsx`.
- Lead routing: `app/api/lead/route.ts`. Cloudflare variables `LEAD_DESTINATION` and `FUB_API_KEY` (secret). Rotate the key if it is ever shared.
- Search Console, GA4 and Bing Webmaster Tools are set up for lifeinsanclemente.com.

## What we still need from Alex

- SERHANT office address (and brokerage license number if required on the site), then set `agent.address` in `lib/content.ts` and rebuild the guide PDF.
- Confirmation of how SERHANT wants First Team awards and the RealTrends ranking worded.

- Sign-off on claims (Top 1%, Platinum programs, Barbara Corcoran, RealTrends) and the market numbers.
- A monthly MLS export per neighborhood.
- Real local photos (food places, events, neighborhoods).
- Local knowledge for street-level detail: which streets sell fast, which are quiet, what buyers ask.

## Buyer's Guide PDF

`PWPATH=$(npm root -g)/playwright npx tsx scripts/build-guide.mts` rebuilds `assets/guides/san-clemente-neighborhood-buyers-guide.pdf` from the site data. Run it after any monthly data refresh.

Recent sales: if Alex's team provides a monthly MLS export, save it as `assets/guides/data/recent-sales.json` (format in a comment in `scripts/build-guide.mts`) and the guide adds a "What homes actually sold for" page. Check CRMLS and broker rules on showing sold data before publishing individual addresses; aggregate counts and medians are the safer minimum. Schools: we do not rate or rank schools (fair housing). The guide points to the district's My School Locator and the state School Dashboard.

### The free guide form

`components/GuideForm.tsx` is an inline card (no popup) on the home page, the neighborhoods hub, every neighborhood page and every blog post. It posts name and email to `/api/lead` (Follow Up Boss) with the intent "Guide: San Clemente Neighborhood Buyer's Guide", fires `generate_lead` and `guide_download` in GA4, then shows the download link. Settings live in `lib/guide.ts`. The PDF is served from `public/guides/` and `/guides/` is disallowed in `robots.txt`.

When anything in the guide changes (monthly data, photos, or the brokerage on the SERHANT move date): run `PWPATH=$(npm root -g)/playwright npx tsx scripts/build-guide.mts`, regenerate the cover (`pdftoppm -r 80 -f 1 -l 1 -jpeg assets/guides/san-clemente-neighborhood-buyers-guide.pdf /tmp/cov` then copy `/tmp/cov-01.jpg` to `public/images/guide-cover.jpg`), then commit and push. Set `DRAFT=1` only for review copies.
