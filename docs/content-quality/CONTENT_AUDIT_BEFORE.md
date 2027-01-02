# Content audit: before

The state of jailatlas.com on 2027-01-02, before any change in this project. Measured by
`apps/web/scripts/content-audit.mjs` against the live site; the raw result is
`audit/before-live-2027-01-02.json`.

## How the numbers are made

The script crawls every page in the sitemap plus every internal link it finds. On each page it sets
aside navigation, footer, notices, and the roster records, and looks only at the written text.

- **Template share**: the part of a page's sentences that also appear, with place names and numbers
  masked, on at least three other pages of the same kind.
- **Unique words**: the words left after those shared sentences are removed.
- **Near-duplicate pair**: two pages whose text overlaps by 80 percent or more once names are
  masked.

These are counts, not a quality score. A page can have a low template share and still be poor.

## Pages

| Kind                  | Pages | Median words | Template share | Median unique words |
| --------------------- | ----- | ------------ | -------------- | ------------------- |
| Home                  | 1     | 598          |                |                     |
| County custody        | 159   | 1,047        | 45%            | 576                 |
| Jail guide            | 32    | 955          | 7%             | 896                 |
| State coverage        | 19    | 415          | 58%            | 164                 |
| Charge terms by state | 19    | 518          | 84%            | 84                  |
| Trust and other       | 10    | 332          | 0%             | 332                 |

241 addresses were crawled. 240 answered and were indexable and in the sitemap; one was broken.

## Findings

1. **Charge terms pages were close to one page published 19 times.** 44 pairs of pages overlapped by
   80 percent or more, and every pair was two charge terms pages. Ten state glossaries were 97.5
   percent the same. The shared text described Iowa's OWI charge on the pages of states that use
   other terms, Wisconsin among them.
2. **State coverage pages were mostly one template.** 58 percent of a typical state page was text
   shared with the other states, leaving a median of 164 words of its own. The four FAQ answers were
   the same on all 19 states.
3. **County pages repeated FAQ answers.** Of 1,273 FAQ items, 42 answer texts were reused, in 317
   places. The most common one appeared on 53 county pages with only the county name, time, and
   count changed.
4. **No guides.** The site had no general explanatory articles. Its written content was county
   facts, 32 jail guides, and the templated pages above.
5. **County guides had to have exactly four sections.** A unit test enforced the number, which
   pushed thin sections onto counties whose official site documents less.
6. **Stale counties dropped out of the index.** When a county's data passed the 30-hour limit its
   page stayed reachable but was marked noindex and left the sitemap, so useful guide text went with
   it. Three counties were in that state on the day of the audit.
7. **County parent addresses returned 404.** `/iowa/dallas-county/` and the like had no page and no
   redirect.
8. **One broken link on five pages.** Cloudflare's email obfuscation rewrites the contact address
   into a link that returns 404 to crawlers (`/cdn-cgi/l/email-protection`), on About, Contact,
   Corrections, Privacy, and Cookies.
9. **Privacy and cookie pages did not match the site.** They said no third-party analytics ran.
   Google Analytics, loaded through Google Tag Manager, and Cloudflare Web Analytics were both
   running and the first sets cookies.
10. **Claims of human review.** The methodology, source policy, coverage page, and home page
    described a "human publication review". No record shows a person doing that review.

## What was already sound

- Titles, descriptions, and canonical addresses: no duplicates, none missing, one H1 per page, no
  skipped heading levels.
- No orphan pages, no redirect chains, and the sitemap matched the indexable pages.
- Jail guide pages: 7 percent template share, the most original text on the site.
- County facts carried a source link and a review date.
