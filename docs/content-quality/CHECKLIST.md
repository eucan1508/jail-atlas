# Content checklist

What every new or changed page has to pass before it is published. The tests named here run in
`pnpm check`; the rest is a reading pass, recorded in `EDITORIAL_REVIEW.md`.

## A new county

1. **Local facts from the official site.** The guide in `apps/web/src/lib/county-guides.ts` names
   the facility, its address and phone, who runs it, and at least three topics the sheriff or county
   actually documents (visits, money, phone and mail, bond, records, medical, victim notices, and so
   on). Each topic links the official page it came from. Do not pad a county to a fixed number of
   sections, and do not write a topic the official site does not cover; say where to call instead.
2. **Nothing guessed.** A fee, schedule, vendor, or rule appears only if the official page states
   it. Anything that could not be confirmed goes in `SOURCE_VERIFICATION.md`, not on the page.
3. **Local questions.** At least two FAQ items that answer something specific to this jail with more
   than a phone number. One-line answers count against the baseline.
4. **No copied sentences.** `tests/unit/county-guides.test.ts` counts sentences shared between
   counties once names and numbers are masked. The count in `tests/unit/content-baseline.json` is a
   ceiling: a new county must not raise it. Lower it when older guides are rewritten.
5. **Metadata.** A search title of 60 characters or fewer that no other county has; a description
   written from the roster.
6. **Links.** The county appears on its state page, links to its state's charge guide, and to its
   jail guide when one exists. Run the audit below and confirm there is no orphan or broken link.
7. **Data.** The roster shows a capture time, and the page states what the source leaves out.

## A state or charge guide, or an editorial guide

1. Every statement traces to an official page listed in the guide's sources. Record the verification
   level (opened directly, or read through a search tool) in the research notes.
2. Phone numbers only from pages that were opened and read.
3. `reviewedOn` is the day the sources were actually read.
4. `tests/unit/state-guides.test.ts`, `charge-guides.test.ts`, and `guides.test.ts` pass: no stock
   phrases, no sentence shared between states or guides, official hosts only, distinct descriptions.
5. After merging, run the "External link check" workflow and fix any link it reports missing.

## Three reading passes

Every new or rewritten text is read three separate times, and the result is written down per file in
`EDITORIAL_REVIEW.md`:

1. **Facts:** each claim against its source.
2. **Editing:** plain American English, no filler, no formula, no advice the site should not give.
3. **Originality and intent:** what this page offers that no other page on the site does; title and
   content match; links read naturally.

These passes are done by the people or tools named in the review log. Do not record a human review
that did not take place.

## Measuring

```text
node apps/web/scripts/content-audit.mjs --base <url of a production build> \
  --out docs/content-quality/audit --label <name>
```

Compare template share, near-copy pairs, repeated FAQ answers, orphans, and broken links with the
last saved audit. A page type whose template share rises needs a second look.
