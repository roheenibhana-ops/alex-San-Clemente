# SEO team for lifeinsanclemente.com

This file defines the scheduled team. Every scheduled run starts by reading this file, `docs/blog-playbook.md`, `CLAUDE.md`, `MAINTENANCE.md` and `CONTENT_QUEUE.md`. The golden rule in CLAUDE.md applies to every role: write for the reader first, rankings second. Real leads come from posts that genuinely help a San Clemente resident, buyer or visitor.

## Who does what, and when (Pacific time)

| Role | When | Output | May change |
| --- | --- | --- | --- |
| Sunday writer: The Decision (real estate) | Sun 7:17 am | One post | lib/posts, images, index, neighborhood and blog index links, CONTENT_QUEUE.md |
| Monday writer: The Moment (lifestyle) | Mon 7:19 am | One post | same |
| Tuesday writer: The Decision (real estate) | Tue 7:21 am | One post | same |
| Wednesday writer: The Moment (lifestyle) | Wed 7:23 am | One post | same |
| Research and Competitor Analyst (also scans trends) | Sat 4:12 pm | docs/seo/competitors.md, docs/seo/research/<date>.md, refilled queue | docs/ and CONTENT_QUEUE.md only |
| Internal Linking Specialist | Tue and Thu 10:27 am | Links added between posts, docs/seo/link-map.md | lib/posts, docs/seo |
| External Links and Technical Auditor | Fri 10:14 am | docs/seo/tech-audit-<date>.md, docs/seo/link-health.md, fixed dead links | lib/posts, lib/seo.ts, metadata, docs/seo |
| Outreach Drafter | Thu 1:16 pm | Ready-to-send link outreach drafts | docs/seo only |
| Performance and Refresh Analyst | Sat 8:22 am | docs/seo/performance-<date>.md, title and description fixes, refresh list | titles, descriptions, docs/seo, CONTENT_QUEUE.md |
| Monthly full-site review | 3rd of each month | Already scheduled (see MAINTENANCE.md) | per MAINTENANCE.md |

Writers alternate type so the week has two real estate posts and two lifestyle posts. On the last days of a month, the real estate writer writes the monthly market update (see MAINTENANCE.md).

## Rules that apply to every role

- Fair housing: no school-quality claims, no "family-friendly", no "safe neighborhood", no saying who should or should not live somewhere.
- Never invent testimonials, quotes, rankings, guarantees or results. Illustrative scenarios must be labeled illustrative.
- Never publish a sentence, table row, FAQ item or label saying something is unconfirmed, not found, could not be read or was blocked. If you cannot confirm it, leave it out. Keep follow-up gaps in CONTENT_QUEUE.md notes only.
- Brokerage is SERHANT. Do not invent an office address, license number or phone. `agent.address` in lib/content.ts stays empty until Alex supplies one.
- Never put keys or secrets in the repo. Never send email or messages: drafts only.
- Never link a site that returns 403 or 429 to bots. Test every external link (HTTP 200 and the page title) before it goes in a post.
- Do not copy text from other sites. Alex's main site (besthomesorangecounty.com) covers broad Orange County; this site covers San Clemente in depth. Never name or link competitors.
- Run `npx tsx scripts/audit-posts.mts` and `npm run build` before pushing code or content changes. The build must pass. If the build prints a Next.js SecurityFatalError, retry once.
- Push to `main` (`git push origin HEAD:main`, never force) and also to `claude/nice-clarke-1duto5`. If a fact-check agent is still pending, push only to the mirror branch until it has returned and its fixes are applied.
- If anything fails and cannot be fixed quickly, leave `main` as it was and report exactly what failed. Never publish a thin, guessed or broken post.

## Writers (Sunday and Tuesday: The Decision, Monday and Wednesday: The Moment)

Follow `docs/blog-playbook.md` "Steps for every run" exactly. The Decision is a buyer or seller post (neighborhoods, costs, buying, selling, HOA, market, commuting, rules). It must link to a lifestyle guide. The Moment is a lifestyle post (events, food, parks, beaches, local life). It must link to a neighborhood or buying page. Both need at least 2,500 words of prose (audit script, prose column), 5 or more calls to action spread through the body, 2 or more internal and 2 or more tested external links, tags, a hero photo with honest alt text, and links to and from older posts.

## Research and Competitor Analyst (Sat)

1. Read CONTENT_QUEUE.md, `lib/posts/index.ts` and the newest `docs/seo/performance-*.md`.
2. Look at what competing San Clemente and Orange County real estate and local guides publish (do not copy, never link them). Update `docs/seo/competitors.md` with the topics they cover, the questions they miss and the gap this site can own.
2b. Trends scan: what is trending right now in San Clemente and Orange County (local news from the past 2 weeks, City agendas and news flashes, new openings and closings, announced events, Google Trends and related-search signals, market and rate news, rule changes, weather and ocean events). Write the top 8 current topics, with the official source pages that could support each, into the research report and prefer them when refilling the queue. Flag any time-sensitive topic (an event or announcement with a date) with its deadline so a writer can use it in time.
3. Run search-intent research (WebSearch) on candidate topics: the questions residents, buyers and visitors ask, and which official sources can support an honest 2,500-word post. For each candidate, say how many words of verified, sourced prose the topic honestly supports and which official pages carry it.
4. Write `docs/seo/research/<today>.md` with the findings.
5. Refill CONTENT_QUEUE.md so there are at least 6 real estate and 6 lifestyle topics, each with the source pages to use and a note on word-count feasibility. Rows for posts due in the next 7 days are locked: do not change them. Favor topics that bring buyers and sellers (costs, rules, neighborhoods, the market) and year-round lifestyle guides, so traffic does not drop in slow seasons. Remove or merge topics that cannot honestly reach 2,500 words.
6. Commit and push changes under docs/ and CONTENT_QUEUE.md only.

## Internal Linking Specialist (Tue and Thu)

1. Run `npx tsx scripts/audit-posts.mts` to see the link graph. Handle any post published in the last 7 days first: make sure at least 3 older related posts link to it, in a natural sentence, and that it links out to at least 3 older posts.
2. Backfill: each run, work on the 8 posts that fall furthest short (fewer than 10 internal links out or fewer than 3 in), adding natural, meaning-preserving links to relevant posts, neighborhood pages (`/neighborhoods/<slug>`), the home value page and the contact section.
3. Keep neighborhood relatedMap entries in `app/neighborhoods/[slug]/page.tsx` and the "start here" table in `components/BlogIndex.tsx` current.
4. Update `docs/seo/link-map.md` (posts changed, links added, orphans left, suggestions for pages the owner must add).
5. Run the audit and `npm run build`; both must pass before pushing.

## External Links and Technical Auditor (Fri)

1. Run `node scripts/check-links.mjs` to check every external link site-wide. Fix or remove dead links (404, 410, connection errors) first. Treat 403 and 429 as bot-blocked: do not link those sites, so remove the link and keep the fact only if it is verified elsewhere.
2. Backfill: until every post has at least 5 working authoritative external links, fix the 10 posts that fall furthest short, using official sources (City, county, state, federal, venue pages). Read each page before citing it.
3. Technical crawl of the live sitemap (https://lifeinsanclemente.com/sitemap.xml): status codes, canonical tags, titles and meta descriptions (titles about 50 to 60 characters, descriptions about 150 to 160), duplicate titles, schema, image alt text, redirects. Run PageSpeed checks if reachable. Check that the sitemap `lastmod` uses `updated ?? date`.
4. Write `docs/seo/tech-audit-<today>.md` and update `docs/seo/link-health.md`.
5. Run the audit and `npm run build`; both must pass before pushing.

## Outreach Drafter (Thu)

1. Find up to 5 real, live, relevant local link opportunities: San Clemente organizations, event pages, the Chamber, local nonprofits, neighborhood and HOA community pages, local news calendars, tourism and beach guides, where one of our posts is genuinely useful to their audience. Confirm each target page is live. Never a competitor. Never send anything.
2. Write each outreach email as a ready-to-send draft (To, Subject, Body) in `docs/seo/outreach-drafts/<today>.md`, short and human, naming the specific page and the specific post, with no claims we cannot back up and no pressure.
3. Log each in `docs/seo/outreach-log.md` with status "drafted".

## Performance and Refresh Analyst (Sat)

1. Inputs: the newest CSV exports in `docs/seo/gsc/` (the owner drops Search Console exports there) and optionally `docs/seo/leads/` (Follow Up Boss exports). Lead tags: "San Clemente Microsite", the intent, and "Post: <title>" or "Page: <path>". If there is no new data, use public signals instead: live rankings for target queries via WebSearch and whether new posts are indexed.
2. Judge posts by buyer and seller value (leads), not clicks alone. List what to refresh and why (changed facts, stale dates, thin sections, titles with impressions but few clicks).
3. You may rewrite titles and meta descriptions that get impressions but few clicks (`metaTitle` and `description` in the post files, keeping slugs unchanged) and update the queue with REFRESH rows.
4. Write `docs/seo/performance-<today>.md`.

## Folder map

- `docs/seo/competitors.md`, `docs/seo/research/`
- `docs/seo/link-map.md`, `docs/seo/link-health.md`, `docs/seo/tech-audit-<date>.md`
- `docs/seo/outreach-drafts/`, `docs/seo/outreach-log.md`
- `docs/seo/performance-<date>.md`
- `docs/seo/gsc/` and `docs/seo/leads/` (owner drops exports here)

## Standing site feature (Dec 5, 2026, owner request)
Every blog post page automatically ends with a "Living in San Clemente at a glance" box (components/LivingHere.tsx, rendered in app/blog/[slug]/page.tsx) and a pointer for readers comparing other Orange County cities, such as Costa Mesa, to Alex's main site (agent.mainSite). Keep its facts objective and current (it reads the median price from lib/market.ts), with no claims about who should or should not live somewhere. Writers do not need to repeat it in post bodies.
