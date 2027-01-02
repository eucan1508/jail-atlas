# Source verification

What the written content on JailAtlas rests on, how each source was checked, and what could not be
confirmed. Dated 2027-01-02.

## How sources were checked

The machine this work was done on reaches the internet from outside the United States, and many
state and county sites refuse or time out such connections. Sources were therefore read in two ways,
and every fact in `research/*.md` is marked with the one that applies:

- **[D] opened and read.** The official page or PDF was fetched and its text read.
- **[S] search view only.** The official page could not be opened; its content was read through a
  search tool's view of that page.

Publishing rules applied:

1. A [D] fact may be published.
2. An [S] fact is published only when it is a long-standing statute or an agency's description of
   its own service. Anything time-sensitive or numeric that was only [S] is left out.
3. A phone number is published only from a [D] page.
4. Anything marked "not confirmed" in the notes is not on the site.

A second check runs from GitHub's network in the United States: the "External link check" workflow
requests every cited page once. It confirms that a page exists. It does not confirm what the page
says.

## External link check, 2027-01-02

Run on the state guides and charge guides (123 links at the first run).

| Result                        | Count | Notes                                                     |
| ----------------------------- | ----- | --------------------------------------------------------- |
| Answered normally             | 106   |                                                           |
| Moved, destination now linked | 8     | Arkansas inmate search, Florida statutes, S.C. code pages |
| Refused or timed out          | 13    | Listed below; the page may exist but refused the checker  |
| Not found                     | 4     | All on drc.ohio.gov; one removed, three kept (see below)  |

After the fixes the workflow passes with no missing page.

**Could not be checked automatically** (refused, certificate problem, or timeout; each needs to be
opened by hand in a browser in the United States):

- Minnesota: coms.doc.state.mn.us (MNDOC Locator)
- Missouri: courts.mo.gov Case.net, revisor.mo.gov, web.mo.gov offender search
- Kansas: casesearch.kscourts.gov, ag.ks.gov Kansas VINE page
- South Carolina: scvine.sc.gov (the checker saw an expired certificate)
- Illinois: ilga.gov (two links)
- North Carolina: nccourts.gov/ecourts
- Tennessee: tn.gov FOIL and Tennessee Corrections Institute pages
- Florida: the clerks of court directory

**Ohio.** Three drc.ohio.gov pages (offender search, victim services, Division of Parole and
Community Services) were opened and read during research and returned "not found" to the automated
checker the same day. They are kept and the checker treats that host as unreliable. A fourth Ohio
link, added from memory and never read, was removed.

## Not confirmed, and therefore not published

State guides:

- Oklahoma: what OSCN covers and whether it is free. The site is named and linked only.
- Kentucky: which facilities Kentucky VINE covers, and its phone number. The entry was removed.
- Georgia: whether any statewide court search exists.
- Ohio: whether a statewide trial court search exists; Ohio VINE coverage and phone number.
- Florida, Tennessee: what the states' appellate case systems cover.
- Missouri: courthouse terminal access to older documents.
- Minnesota, Kansas, Florida, Ohio, South Carolina, Kentucky, Indiana, Wisconsin, Georgia: VINE or
  SAVIN phone numbers (seen only in search views).
- Arkansas: fines by offense class. Tennessee: Class E felony fine.
- Oklahoma: which offenses fall in which of the 2026 felony classes.

Guides:

- How long booking takes. No official source gives a figure.
- An official page that sets out booking number, court case number, and state ID side by side.
- An official, nationwide description of probation holds.
- The current text of the ICE detainer form (an older version was read).
- Florida's 24-hour first-appearance rule (search view only).
- Massachusetts and California sentence-location rules (search view only).

County pages:

- No county fact was added in this project. County guides were written between October and December
  2026 from each sheriff's or county's own pages, and each carries that review date. The changes
  made now only rearranged or shortened what was already there.
- Pickens County, Alabama: the sheriff's roster page stopped publishing a list in late
  December 2026. Whether it moved could not be checked.

## Older content that has not been re-verified

- Nine charge guides (Iowa, Minnesota, Texas, Kansas, Florida, Georgia, South Carolina, Ohio,
  Illinois) predate this project and have no research notes. They carry no review date.
- Thirty-four jail guide pages and 166 county guides were not re-read against their sources in this
  project. Their review dates are the dates of the original reading.

## Statements that rest on general knowledge

A few sentences state something that is common knowledge in the field and not tied to one page, for
example that a roster charge is a booking charge and may differ from what a prosecutor files. They
are limited to the glossary introduction and the guides' framing paragraphs, and the independent
review lists each one in `EDITORIAL_REVIEW.md`.
