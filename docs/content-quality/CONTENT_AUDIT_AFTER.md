# Content audit: after

The site as built from `main` on 2027-01-02, after phases 1 to 8. Measured with the same script as
`CONTENT_AUDIT_BEFORE.md`, against a local production build reading live data. Raw result:
`audit/after-local-2027-01-02.json`.

**These changes are not on jailatlas.com yet.** The live server still runs the version from before
this project and is updated only with the owner's approval.

## Pages

| Kind                  | Pages before | Pages after | Template share before | after | Unique words before | after |
| --------------------- | ------------ | ----------- | --------------------- | ----- | ------------------- | ----- |
| County custody        | 159          | 158         | 45%                   | 37%   | 576                 | 542   |
| Jail guide            | 32           | 33          | 7%                    | 8%    | 896                 | 893   |
| State coverage        | 19           | 19          | 58%                   | 14%   | 164                 | 537   |
| Charge terms by state | 19           | 19          | 84%                   | 29%   | 84                  | 215   |
| Guides (new)          | 0            | 13          |                       | 7%    |                     | 856   |
| Trust and other       | 10           | 13          | 0%                    | 0%    | 332                 | 482   |

259 addresses crawled; 256 answered and all are indexable and in the sitemap. Three county pages
returned an error during the crawl and answered normally when requested again; the crawl ran through
a slow database tunnel, and the live site does not use one.

## Duplication

| Measure                                | Before | After |
| -------------------------------------- | ------ | ----- |
| Page pairs 80% or more alike           | 44     | 0     |
| Page pairs 60% or more alike           | 152    | 0     |
| FAQ items                              | 1,273  | 634   |
| FAQ answer texts used more than once   | 42     | 6     |
| Places those repeated answers appear   | 317    | 14    |
| Sentences shared between county guides | 94     | 89    |
| One-line county FAQ answers            | 64     | 0     |
| Duplicate titles or descriptions       | 0      | 0     |

FAQ items fell by half because four templated questions were removed from every county page. They
restated the facts table above them.

## What each finding in the before-audit became

1. Charge terms pages: one central glossary at `/charge-terms/` now carries the shared terms. State
   pages keep only what differs by state. The Iowa OWI text on other states' pages is gone and each
   state names its own impaired-driving charge.
2. State coverage pages: rewritten per state with the state's system, official searches, and its own
   questions.
3. County FAQ repeats: removed or rewritten from each county's facts.
4. Guides: 13 published, each with official sources and a date.
5. Four-section rule: replaced by tests on sources, dates, and required facts.
6. Stale counties: the page stays indexable for 14 days with its guide, official links, and a
   notice; old person records are not shown.
7. County parent addresses: redirect to the custody page.
8. Cloudflare email link: **not fixed**. It is a Cloudflare dashboard setting, which the owner
   controls.
9. Privacy and cookie pages: rewritten to match the scripts that run.
10. Human review claims: removed.

## What has not improved enough

- **County custody pages are still 37 percent template.** The shared part is now mostly headings,
  the checklist, and the notices, but the unique text per county did not grow (576 to 542 words,
  because repeated FAQ answers came out). No new county facts were added in this project; doing that
  means re-reading each sheriff's site, and those sites are largely unreachable from where this work
  was done.
- **89 sentences are still shared between county guides**, such as "The roster does not list bond
  amounts." They are true statements about what a site does not publish, and each needs a local
  rewrite or removal.
- **Charge terms state pages are short** (median 295 words, 215 of them unique). They are now
  accurate and distinct, but nine of the 19 have not been re-researched.
- One jail guide page (`/texas/tom-green-county/jail-guide/`) showed as having no inbound link in
  this crawl because its county page errored; it is linked from that county page.
