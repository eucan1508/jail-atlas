# Editorial review log

What was read, by whom, and what came of it. Entries are added as each phase is reviewed.

**Who did the reading.** The texts were written by an AI assistant (Claude) working for the site
owner. The three passes below were done by a second, separate AI reviewer that was given only the
files and the research notes, not the writer's reasoning. No human editor has read these texts yet.
That is stated here so that nobody mistakes this log for a human review.

**What the passes are.** (1) Facts: each claim against `research/*.md`. (2) Editing: plain American
English, no formula, no advice the site should not give. (3) Originality and intent: copied
structure between states, questions that repeat the page, titles and descriptions.

## Review 1: state guides, charge guides, glossary (2027-01-02)

| File                                     | Pass 1 (facts)                        | Pass 2 (editing) | Pass 3 (originality)          |
| ---------------------------------------- | ------------------------------------- | ---------------- | ----------------------------- |
| `apps/web/src/lib/state-guides.ts`       | 96 findings; fixed, see below         | 47; fixed        | 27; partly fixed, 1 open item |
| `apps/web/src/lib/charge-guides.ts`      | 11 findings; fixed or noted           | 6; fixed         | 5; partly fixed               |
| `apps/web/src/lib/charge-decoder.ts`     | 16 findings (new parts only); fixed   | 7; fixed         | 2; noted                      |
| `apps/web/src/app/charge-terms/page.tsx` | 3 findings; 1 fixed, 2 kept (general) | 4; fixed         | 3; fixed                      |

Phone numbers: all 19 state guides checked; every number published comes from an official page that
was opened and read. None removed.

### Fixed after the review

- **Claims the notes said not to make.** Oklahoma: everything said about what OSCN contains is gone;
  the site is named and linked, nothing more. The "Class Y felony: first-degree murder" row is gone.
  Florida: "has no state agency that inspects jails" now says what the statute does. Louisiana:
  "room for" and "not enough prison beds" replaced by the department's own figures.
- **Mismatches.** DWI no longer applied to Alabama, Iowa, or Kansas. Oklahoma statute range
  corrected to the sections that were read. Tennessee figures no longer attributed to a single
  opinion. Wisconsin note no longer says what the maximums "add up to". Arkansas no longer calls the
  county roster "the only public list". Kansas CaseSearch no longer carries Missouri's caveat.
  Illinois re:SearchIL now carries its May 1, 2025 limit.
- **Statements with no source in the notes** were removed, not reworded: who is held in a jail
  ("awaiting trial"), how notification systems are fed, what a search "will show", courthouse
  terminals in Missouri, Oklahoma County's trust, "254 counties", Governor appointments in Arkansas,
  Huber examples beyond work, and about forty smaller ones.
- **Definitions written from memory** (Alabama youthful offender, habitual felony offender,
  marijuana first degree, domestic violence third degree; Missouri persistent offender; Indiana
  habitual offender; North Carolina order for arrest; Wisconsin bail jumping) were cut back to what
  the statute citation in the notes supports.
- **Links that did not match their label.** Kentucky VINE (pointed at the KOOL page, coverage
  unconfirmed) removed. Minnesota's statute link is now labeled as a statute. Georgia's facilities
  list and Louisiana's FAQ page are no longer filed under "Jail oversight". An Oklahoma Attorney
  General opinion that is not in the notes was dropped from the sources.
- **Formula.** Fifteen intros that ended by pointing "below the list" now state a fact about the
  state. Cute or clipped lines ("Length of sentence decides the place", "does not empty the county
  cell", "an unexpected place", "one wrinkle") were rewritten plainly. "Here" for a state is gone.

### Kept, with the reason

- **Statute section numbers stated more precisely than the notes** (Texas Penal Code 12.21, 12.22,
  12.35; Ohio "all persons confined therein"). These are the statute's own text and the chapter is
  linked. They will be confirmed by the external link check and a direct read when the official
  sites can be reached.
- **Abbreviations in common use** that the notes did not find on an official page: PFO (Kentucky),
  AFCF and APC (Oklahoma), OWI (Indiana). They are what rosters print, which is why the glossary
  explains them; the statute cited for each is confirmed.
- **Two general sentences on the glossary page** (the jail knows custody and bond, the clerk has the
  filed charges; prosecutors can change charges). They describe how the site reads rosters and are
  repeated in the methodology page.

### Open

1. **FAQ answers repeat the page.** The reviewer found that 42 of 45 state FAQ answers restate a
   paragraph or a resource note above them. They are accurate and differ by state, but they add
   little. To be settled in the final audit: either replace them with questions the body does not
   answer, as verified facts allow, or drop the FAQ block on states where nothing new can be said.
2. **Nine older charge guides have no research notes** (Iowa, Minnesota, Texas, Kansas, Florida,
   Georgia, South Carolina, Ohio, Illinois). Their text predates this project and was moved, not
   rewritten. They carry no review date for that reason. They need the same source check as the ten
   states reviewed on 2027-01-02.
3. **Citation walkthroughs share a skeleton** ("X is the title, Y the chapter, Z the section") in
   five states. It is reference material and the facts differ, so it stays for now.
4. **Links added from memory** (Arkansas inmate search, Kansas VINE page, Florida VINE page,
   Kentucky CourtNet page, Indiana MyCase help, Wisconsin offender page, Ohio community sanctions,
   OSCN). Each must pass the "External link check" workflow before the site is updated.

## Guides, editorial policy, home page, and county FAQ answers (2027-01-02)

Scope: the 13 guides under `/guides/`, the editorial policy, the guides index, the new home page
sections, and the 61 county FAQ answers rewritten in this phase.

Who did what: the text was drafted with an AI writing tool from the research notes in `research/`. A
separate AI reviewer, given only the files and the notes, read everything in three passes and was
told not to edit. A third AI pass applied the findings. **No person has reviewed this text.** The
owner should read the guides before relying on them.

First-round result: 147 findings. No guide passed the fact pass or the originality pass on the first
reading. Every finding, with the exact text, the problem, and what was done, is in
`review/guides-2027-01-02.json`.

| File or page                    | Pass 1: facts | Pass 2: editing | Pass 3: originality |
| ------------------------------- | ------------- | --------------- | ------------------- |
| `find-someone-in-jail`          | 9             | 3               | 2                   |
| `how-to-read-a-jail-roster`     | 8             | 3               | 3                   |
| `county-jail-vs-state-prison`   | 4             | 2               | 2                   |
| `what-happens-after-an-arrest`  | 7             | 2               | 1                   |
| `jail-holds-and-detainers`      | 8             | 2               | 1                   |
| `how-often-jail-rosters-update` | 7             | 0               | 1                   |
| `bail-vs-bond`                  | 4             | 2               | 2                   |
| `send-money-to-someone-in-jail` | 6             | 3               | 2                   |
| `jail-phone-calls`              | 6             | 1               | 1                   |
| `jail-visitation`               | 5             | 2               | 2                   |
| `mail-to-someone-in-jail`       | 3             | 1               | 2                   |
| `find-a-court-date`             | 4             | 2               | 2                   |
| `jail-release-and-transfers`    | 6             | 1               | 3                   |
| Editorial policy                | 4             | 2               | 0                   |
| Guides index and home page      | 0             | 4               | 0                   |
| County FAQ answers (12 of 61)   | 4             | 8               | 0                   |

What was done with them: 105 applied as written, 17 applied with changes, 24 sentences or clauses
removed, 1 not applied (a suggested addition whose source address is not in the notes).

The main kinds of problem found and fixed:

- Two facts read only in a search view (Wisconsin and Kentucky sentence rules) had reached a guide.
  Both are gone; a South Carolina rule that was read on the official page replaces them.
- Details attached to a named county that the notes do not contain (dress code items, a school ID
  rule, "free" video terminals, furlough). Removed.
- One county's practice written as a rule for all jails ("jail staff do not phone families", release
  "comes hours after"). Rewritten as that county's statement.
- Law and money stated loosely: the Florida refund rule, the Interstate Agreement on Detainers
  condition, the date the FCC caps took effect, "many states run a free search". Corrected or cut.
- The same fact retold in two or three guides. Each now lives in one guide and the others link to
  it.
- Repeated phrasing across guides ("says plainly", one closing formula) and two usages an American
  reader would not write. Rewritten.
- Statements on the editorial policy that were stronger than the guides could support. Softened, and
  the three checks are now described as AI-assisted.

Still open:

- The fixes have not had a second independent reading.
- The guides use a small set of counties (King, Clark, Tarrant, Jefferson, Columbia, Multnomah) for
  most examples, because those were the official pages that could be opened. Wider examples need
  sources read from a connection inside the United States.
- The FCC rate figures come from the eCFR and the Federal Register. Court challenges to the rule
  were pending with no decision found. The phone guide needs a re-read whenever the FCC acts.
- PACER fees changed on 2027-01-01; the figures are from the PACER page read the next day.
