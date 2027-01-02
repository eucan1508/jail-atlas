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
