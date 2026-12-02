# Blog playbook: steps for every writer run

This playbook is for the four weekly writers (Sunday, Monday, Tuesday, Wednesday). CLAUDE.md and `docs/seo-team.md` apply. When this file and CLAUDE.md disagree, CLAUDE.md wins.

## Steps for every run

1. **Sync.** `cd /home/user/alex-San-Clemente && git fetch origin main && git checkout main && git pull origin main`. If `node_modules` is missing, run `npm ci`. If the folder does not exist, attach the repository `roheenibhana-ops/alex-san-clemente` and clone it. Read CLAUDE.md, MAINTENANCE.md, CONTENT_QUEUE.md and `docs/seo-team.md`.
2. **Post type.** Sunday and Tuesday are real estate (The Decision). Monday and Wednesday are lifestyle (The Moment). In the last days of a month the Sunday or Tuesday real estate post is the monthly market update (MAINTENANCE.md). If the day does not match, check the log in CONTENT_QUEUE.md and write the type that was NOT used for the most recent post.
3. **Topic.** Take the first unfinished row of that queue (PRIORITY rows first). Check `lib/posts/index.ts` and the audit output so the topic does not duplicate an existing post (read the older post if it is close). If a topic cannot honestly reach 2,500 words of prose from verified, sourced material, combine it with a related topic or take the next row. Never pad.
4. **Research team (run in parallel with the Agent tool).** (a) Research agent: official sources first (City, county, state, venue, organizer pages), read pages in full, verify dates and numbers, write findings with URL, page title and CONFIRMED or SKIP tags to a scratch file. (b) Search-intent agent: the questions people ask, what top pages get wrong or leave out, a suggested outline. Never use listing sites or competitors as sources. If the confirmed material cannot support 2,500 words, pick another topic or combine.
5. **Write** `lib/posts/<slug>.ts` in the shape of an existing post: takeaways, an "In short" callout first, answer-first openers under H2s, tables, checklists, 8 or more FAQs where useful, links. At least 2,500 words of prose (audit script, prose column; tables do not count). 5 or more calls to action spread through the body (short `cta` lines plus 1 or 2 `ctaCard`, never two together, never before the first answer). 2 or more internal and 2 or more tested external links. Event posts use official sources for dates and never carry a past year's date into a new year. Illustrative scenarios are labeled illustrative.
6. **Photo.** Use a fitting photo from `assets/photo-library/` (or its stock folder). Resize to about 1800px (do not upscale), save as `public/images/blog/<slug>.jpg`, add an entry to `lib/images.ts` with honest alt text (describe what is visible; never name a place unless confirmed). Note stand-ins in CONTENT_QUEUE.md.
7. **Register.** Add the post at the front of `lib/posts/index.ts`. Add a row to the "start here" table in `components/BlogIndex.tsx`, entries in `relatedMap` in `app/neighborhoods/[slug]/page.tsx` for the matching neighborhoods, and body links from at least 3 older related posts. Give the post `tags`. The audit must show no flags (at least 3 related posts, 3 outgoing and 3 incoming post links).
8. **Test links.** curl every external link (status 200 and the page title). Do not link anything that returns 403 or 429.
9. **Independent fact-check.** Spawn a separate agent that did not write the post. It re-verifies every claim against the live source pages and recomputes any arithmetic, and flags unsupported, overstated or fair-housing problematic sentences and any sentence that says something is unconfirmed. Apply every fix. Until it has returned, push only to the mirror branch `claude/nice-clarke-1duto5`.
10. **Check and ship.** `npx tsx scripts/audit-posts.mts` (prose 2,500 or more, no flags), `npm run build` (must pass). Commit with a clear message. Push to `main` (`git push origin HEAD:main`) and to `claude/nice-clarke-1duto5`. Verify `git rev-parse HEAD origin/main` match.
11. **Log.** Add an entry to the log in CONTENT_QUEUE.md: date, type (LIFESTYLE or REAL ESTATE), title, slug, key sources, stand-in photos, time-sensitive items and follow-up gaps (gaps live in CONTENT_QUEUE.md only, never in the post).
12. **Report** in a few plain lines: title, URL, word count, key sources, pages that got new links and which photos are stand-ins. Do not mention unconfirmed items in published text.

## If something blocks you

If the build fails and cannot be fixed, or the post cannot be made accurate and 2,500 words, do not push a broken, guessed or thin post. Say what was skipped and why, and leave `main` as it was.

## DRY RUN

If the run message contains the words DRY RUN, do everything except `git push`, and report what you would have published.
