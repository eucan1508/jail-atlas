# Working notes for this repository

- When the owner asks to add places ("yer ekle"), take the next counties from
  `docs/expansion-priority.md`, in order, and update each entry's Status there as part of the
  change.
- Before starting, tell the owner which counties are next on the list (and which ones were skipped,
  and why).
- When the list runs out, move on to the next state under "New states, in order" in
  `docs/expansion-priority.md` without asking first (owner decision, 2026-11-29): research that
  state's counties, write a ranked list into the file, and add the first ones that pass the source
  rules. Report the result afterwards. The source rules themselves (official source, no blocks or
  CAPTCHAs bypassed, no cut-off charge text, few blank charges, official guide information, no
  redistribution ban) do not change.
- robots.txt (owner decision, 2026-12-09): a vendor's site-wide default robots.txt on a hosting
  platform (for example every *.zuercherportal.com portal, CentralSquare portals, revize.com files,
  OCV sheriff sites) does not block a source, as long as the official sheriff or county site links
  the list, it is read only a few times a day with one list request and no crawling, and photos,
  birth dates, and addresses are still left out. A robots.txt the sheriff or county itself sets on
  its own site that covers the list (as at Will County) is still respected, and any 403, CAPTCHA, or
  other block still stops the source; it is never worked around.
- Content quality (from the owner's content brief of 2027-01-02): every new or changed page follows
  `docs/content-quality/CHECKLIST.md`. A new county gets a guide built from what the official site
  actually documents (no fixed number of sections, nothing guessed) and must not raise the ceilings
  in `apps/web/tests/unit/content-baseline.json`.
