# AdSense readiness

Where the site stands against the "low value content" rejection, as of 2027-01-02. This is an
assessment, not a prediction: Google does not publish the thresholds it applies, and nothing here
can promise approval.

**Nothing below is live yet.** Apply again only after the changes are deployed and Google has
recrawled the site; see "Before applying".

The AdSense verification code, `ads.txt`, and ad placements were not touched.

## What was likely behind the rejection, and its state now

| Likely cause                                  | Before                         | Now                            |
| --------------------------------------------- | ------------------------------ | ------------------------------ |
| Pages that are copies with a name swapped     | 44 near-duplicate pairs        | 0                              |
| State pages with almost no text of their own  | 164 unique words, 58% template | 537 unique words, 14% template |
| Repeated FAQ blocks                           | 317 repeated answers           | 14                             |
| No editorial content, only listings           | 0 guides                       | 13 sourced guides and a hub    |
| Wrong information (Iowa text on other states) | Present on state glossaries    | Removed                        |
| Policy pages that contradict the site         | Privacy and cookies were wrong | Corrected                      |
| Unclear who is responsible for the content    | No publisher named             | **Unchanged**                  |

## Remaining risks

1. **Most of the site is still third-party data.** 158 of 256 pages are county rosters whose main
   content is records copied from sheriffs' sites. A reviewer can still judge the site as mostly
   aggregated data. The guides, state pages, and jail guides are the counterweight; they are 65
   pages. This ratio is the largest remaining risk and no rewrite removes it.
2. **County pages share 37 percent of their text**, and their own text did not grow. Adding verified
   local facts county by county is the work that would change this.
3. **No named publisher.** The About page does not say who runs the site. Put on hold by the owner.
   Reviewers and readers both look for this, and it is the cheapest remaining fix.
4. **The writing was done with AI tools and has not been read by a person.** The editorial policy
   says so. Google's stated position is that how content is produced matters less than whether it is
   useful and accurate, but unreviewed text can carry errors; the independent review found 147
   problems in the first draft of the guides. The owner should read the guides.
5. **Sensitive subject.** Pages list named people in custody. The site already leaves out photos,
   birth dates, and addresses, states that custody is not a conviction, and has a corrections route.
   Ad networks can still restrict this category regardless of content quality.
6. **Data freshness depends on others.** When a sheriff's site changes or blocks requests, that
   county shows a notice instead of a roster. Several such pages at once make the site look thin. In
   the last check before this project, three sources were failing for reasons on the source's side.
7. **Sources that could not be verified from here.** 18 cited official pages refuse automated
   checks, and some facts were left out because the official page could not be opened. See
   `SOURCE_VERIFICATION.md`.
8. **Nine charge guides and all county guides were not re-verified** in this project.
9. **Young content.** The guides are dated 2027-01-02. A site judged days after a large content
   change may be judged on the old crawl.

## Before applying again

1. Approve and deploy the changes to the live server.
2. Read the 13 guides and the editorial policy. Correct anything that is wrong for your case, and
   decide whether the sentence about AI drafting stays as written.
3. Add the publisher's name and a real contact to the About page.
4. Decide on Cloudflare email obfuscation (five pages have a link that returns 404).
5. In Search Console, submit the sitemap and wait until the guides and rewritten state pages show as
   indexed. Expect this to take from days to a few weeks.
6. Check that `/ads.txt` still answers and that the AdSense code is present in the page source.
7. Then request review.

## If it is rejected again

The next lever is the county pages: add verified local facts to the largest counties first, and
consider whether counties with very little official information should carry a shorter page. Bulk
noindex is not recommended and was not applied.
