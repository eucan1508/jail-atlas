# Content quality project: progress log

Started 2027-01-02. The owner's brief: raise editorial quality, originality, and on-page SEO after
AdSense rejected the site for low-value content. Each phase lands as its own pull request; the live
server is updated only with the owner's approval. This file is the place to resume from.

## How to measure

```text
# Serve a production build locally (needs a database), then:
node apps/web/scripts/content-audit.mjs --base http://localhost:3210 --out docs/content-quality/audit --label <name>
```

The audit crawls every page, drops navigation, the footer, and the roster itself, and reports per
page type how much of the text is shared template, which pages are near-copies, repeated FAQ
answers, metadata problems, broken links, and orphans. Results are kept in `audit/`.

## Baseline (live site, 2027-01-02, `audit/before-live-2027-01-02.json`)

| Page type     | Pages | Median words | Median template share | Median unique words |
| ------------- | ----- | ------------ | --------------------- | ------------------- |
| County roster | 159   | 1,047        | 45%                   | 576                 |
| Jail guide    | 32    | 955          | 7%                    | 896                 |
| State         | 19    | 415          | 58%                   | 164                 |
| Charge terms  | 19    | 518          | 84%                   | 84                  |

- Near-copy page pairs (similarity 0.8 or more): 44, all among charge-terms pages.
- FAQ items: 1,273; answers repeated on more than one page: 42 texts, 317 instances.
- Duplicate titles or descriptions: 0. Canonical mismatches: 0. Pages without exactly one H1: 0.
- Broken internal link: `/cdn-cgi/l/email-protection` (added by Cloudflare's email obfuscation on
  five pages; a Cloudflare dashboard setting, not site code).

## Phases

| #   | Phase                                       | Status      | Pull request |
| --- | ------------------------------------------- | ----------- | ------------ |
| 1   | 404s and stale-data handling                | Merged      | #320         |
| 2   | State page duplication                      | Merged      | #321         |
| 3   | Charge-terms glossaries                     | In review   |              |
| 4   | Repeated FAQ content                        | In review   |              |
| 5   | Editorial quality system and flexible tests | In review   |              |
| 6   | Guides hub and 10-12 guides                 | Not started |              |
| 7   | County pages, in groups of 15-20            | Not started |              |
| 8   | Internal linking and technical SEO          | Not started |              |
| 9   | Final audit and reports                     | Not started |              |

## Phase 1 notes

Findings before any change:

- A county whose roster went stale did not return 404: its page stayed up with the guide and a
  notice, but it was marked noindex, dropped from the sitemap, and dropped from every county list,
  which left it unlinked.
- A county's own address (`/wisconsin/dunn-county/`) and a state's (`/wisconsin/`) returned 404.

Changes:

- A county paused for up to 14 days stays indexed, in the sitemap, and in county lists. The old
  roster is still never shown. After 14 days it drops out of the index until it refreshes.
- `/{state}/{county}/` redirects permanently to its custody page and `/{state}/` to
  `/coverage/{state}/`, for known states only.

Measured on a local production build (`audit/phase1-local.json`): 243 pages, all 200 and indexable,
243 in the sitemap, no broken links, no orphans.

## Phase 2 notes

Before: 19 state pages, 15 of them identical apart from the state name (median 58% shared template,
164 unique words), each ending in the same four FAQ answers.

Changes:

- One shared page component (`components/state-coverage.tsx`) and a data file
  (`lib/state-guides.ts`) with state-specific notes: who runs the jails, where a sentence is served,
  the official prison search, court records, custody notifications, jail oversight, what to try for
  a county that is not listed, two or three state-specific questions, sources, and the date the
  sources were read.
- The generic four-answer state FAQ is gone.
- County cards show "Roster paused" for a paused county.
- The paused version of a county page links to its jail guide (it was the one orphan the audit
  found).
- `lib/editorial-rules.ts` holds the shared checks (stock phrases, sentences reused across pages
  with the place name swapped, official-host test). `tests/unit/state-guides.test.ts` applies them
  to the state guides.

Research notes with the verification level of every fact: `research/state-systems-*.md`. Facts
marked [S] there were read through a search tool because the official site refused connections from
the working network; phone numbers are published only from pages that were opened directly.

After (`audit/phase2-local.json`): state pages median 625 words, 11% shared template, 563 unique
words. Repeated FAQ answers across the site: 38 texts, 241 instances (was 42 and 317).

## Phase 3 notes

Before: 19 charge-terms pages sharing 84% of their text; 44 page pairs at 0.8 similarity or more;
ten states had no offense levels and seven had no citation guide. The OWI note read "Iowa's charge
for driving under the influence" on every state's page and under every state's roster charges.

Changes:

- `/charge-terms/` is new: one glossary for the shorthand that means the same everywhere, grouped by
  kind, with a link to each state guide.
- State pages now hold only what is specific to the state: its offense levels, how its statute
  numbers are built, a link to the official code, and terms used there.
- OWI is explained per state (Iowa, Wisconsin, Indiana) with a neutral note elsewhere. Oklahoma's
  DUI and DWI are explained as the two different charges they are. Ohio's OVI is added.
- Offense levels added for Alabama, Arkansas, Oklahoma, Missouri, North Carolina, Tennessee,
  Kentucky, Indiana, Louisiana, and Wisconsin; citation guides added for the seven states that had
  none; 18 state-specific terms added.
- `tests/unit/charge-guides.test.ts` fails if a state's terms or levels name another state, if OWI
  mentions Iowa outside Iowa, or if two states share a sentence.

Left out because the source could not be confirmed (see `research/charge-terms-*.md`): Tennessee
Class E felony fine, Arkansas fines, Kentucky DUI penalties, the current heading of Louisiana R.S.
14:98, Missouri parole percentages, per-offense Oklahoma felony classes.

## Phase 4 notes

The repeated FAQ answers that remained after phase 2 all came from four templated questions added to
every county page ("How do I find out if someone is in ...", "Who runs ...", "How current is ...",
"Which court handles ..."). Each restated the facts table or court table directly above it with the
county name filled in. They are removed; the county FAQ now holds only the questions written for
that county. Measured with phases 3 to 5 in `audit/phase5-local.json`.

## Phase 5 notes

- `tests/unit/county-guides.test.ts` no longer requires exactly four sections. It checks that a
  guide names the facility, operator, address, and phone; that each section has an official source
  and real text; that review dates are real; that no stock phrase appears; and that search titles
  are distinct. A hand-kept list of 166 county keys is replaced by the catalog.
- Two ratchets in `tests/unit/content-baseline.json`: sentences shared between counties (94 today)
  and one-line FAQ answers (64 today). A change may lower them, never raise them.
- `scripts/check-external-links.mjs` and the "External link check" workflow request each cited
  official page once from GitHub's network and fail on a missing page.
- `CHECKLIST.md` states what a new county or guide must pass; `CLAUDE.md` points to it.

## Open items for the owner

- Publisher identity on the About page: on hold by the owner's decision.
- Cloudflare email obfuscation creates a link that returns 404 to crawlers.

## Independent review of phases 2 and 3

A separate reviewer read the state guides, charge guides, and glossary in three passes and returned
243 findings. What was fixed, kept, and left open is in `EDITORIAL_REVIEW.md`.

## Phases 6 to 8 (branch `content-quality-6-guides`, in progress)

Done on the branch:

- `/guides/` hub, article page, `/editorial-policy/`, "Guides" in the header and footer, guides in
  the sitemap with `lastModified` from real review dates.
- Six guides in `src/lib/guide-articles-a.ts`, written from `research/guides-a-jail-basics.md`.
- Privacy and cookie pages now describe the analytics scripts that actually run.
- "Human publication review" wording removed from the home page, methodology, source policy, and
  coverage page, because no record shows a person doing it.
- Home page: featured guides, first questions, recently reviewed guides, links from the terminology
  block, "How JailAtlas verifies information".
- County pages: the checklist steps no longer carry the same explanatory sentence on every county;
  each step links to the county's own section and to a general guide. The "not a finding of guilt"
  sentence was in 112 county overviews and is now shown once by the page template.
- 61 one-line county FAQ answers rewritten from each county's own verified facts, 3 dropped.
  Ratchets lowered: shared sentences 94 to 89, one-line answers 64 to 0.
- Accessibility tests cover the guides hub, a guide, the glossary, and the editorial policy.
- Reports written: `CONTENT_AUDIT_BEFORE.md`, `SOURCE_VERIFICATION.md`.

All nine phases are merged to `main` (PRs 320 to 326). Final reports are in this folder.

Not done, and why:

- The live server has not been updated. It needs the owner's approval.
- No new county facts were added; most sheriff sites cannot be reached from where the work was done.
  89 shared sentences remain in county guides.
- Nine older charge guides were not re-researched.
- The review fixes to the guides have not had a second independent reading.
- Core Web Vitals were not measured.

## Round 2 (started 2027-01-02, interrupted by a usage limit)

Done and merged to main (not deployed): #327 Next.js 16.4.2 to 16.4.6 (seven advisories fixed in
16.4.5); #328 contact address written between Cloudflare `email_off` comments.

In `research/round-2/` (raw, not yet applied to any page):

- `bNN.out.json`: county research per batch. b01, b04, b05 finished; b02, b03 may be partial; b06 to
  b11 were still running when work stopped.
- `fresh-review.json`: independent cold review of the 13 guides and policy pages, 69 findings, none
  applied yet. Verdicts: hold jail-holds-and-detainers; fix bail-vs-bond (bondsman fee is not
  refundable bail); editorial policy and methodology must say plainly that no person reviewed the
  text; only the mail guide passed as written.
- `WRITER.md`, `apply.mts`: how verified county facts become edits (`bNN.apply.json`) and how they
  are applied to `county-guides.ts`. No apply file had been produced yet.
- `lighthouse-summary.txt`: home mobile performance 61 (LCP 8.4 s, text paragraph, render delay with
  AdSense and GTM scripts loading); guides 99 to 100; accessibility 100 and SEO 100 on pages run;
  one accessibility note (footer brand link label) and third-party cookie notes from AdSense.
- 18 links in a real browser from Turkey: opened: coms.doc.state.mn.us, drc.ohio.gov (3), fcc.gov
  (redirects to /consumers/guides/incarcerated-peoples-communications-services; page last updated
  September 12, 2024 and shows the older interim caps), dccourts.gov (redirects to
  /superior-court/superior-court-case-search), tn.gov foil. Refused or no answer: courts.mo.gov,
  casesearch.kscourts.gov, ag.ks.gov, nccourts.gov, web.mo.gov (403), scvine.sc.gov (certificate),
  revisor.mo.gov, ilga.gov (2), arkleg.state.ar.us, websrv.myfloridacounty.com (no answer).

Still to do: apply county facts after second reading; the 89 shared sentences; apply and re-check
the fresh review; charge guide audit; update the six reports; page-count explanation (259 crawled,
256 answered; "about 215 improved" was a loose count).
