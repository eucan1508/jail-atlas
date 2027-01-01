# Expansion priority list

When the owner asks to "add places" ("yer ekle"), take the next counties from this list, in order,
instead of picking counties at random. Skip an entry only when it fails the standing source rules
(official source, no cut-off charge or name text beyond what an existing live adapter already
accepts, few blank charges, official guide information available, no data-specific redistribution
ban). Record the outcome in the Status column and move on.

When the list runs out, move on to the next state below without asking first (owner decision,
2026-11-29), build its ranked list here, and add from it.

robots.txt (owner decision, 2026-12-09): a hosting vendor's site-wide default robots.txt (every
Zuercher and CentralSquare jail portal, revize.com files, OCV sheriff sites) does not block a source
that the official sheriff or county site links, read a few times a day with one list request and no
crawling. A robots.txt the sheriff or county sets on its own site that covers the list is still
respected, and a 403, CAPTCHA, or other block still stops the source.

Built 2026-11-12 from:

- Google Trends, United States, last 12 months: "inmate search", "county jail", "jail roster",
  "mugshots", "inmate lookup", and "jail inmates", by state, weighted by each term's national volume
  ("county jail" 1.44, "inmate search" 1.0, "jail roster" 0.42, "mugshots" 0.30, "inmate lookup"
  0.14, "jail inmates" 0.08) and multiplied by state population.
- County-name searches ("<name> county jail"). Names shared by many states (Montgomery, Jefferson,
  Washington, Polk, Orange, and others) inflate those scores.
- Texas Commission on Jail Standards, Abbreviated Population Report, June 2022 (Texas county jail
  populations).
- Rosters measured live while adding counties.

## State demand (population-weighted search interest, Texas = 100)

| Rank | State          | Score | Coverage               |
| ---- | -------------- | ----- | ---------------------- |
| 1    | Texas          | 100   | Live, 9 small counties |
| 2    | Florida        | 76    | Live, 2 counties       |
| 3    | Minnesota      | 43    | Live, 31 counties      |
| 4    | California     | 41    | Not covered            |
| 5    | Georgia        | 39    | Not covered            |
| 6    | Ohio           | 38    | Not covered            |
| 7    | Illinois       | 33    | Not covered            |
| 8    | North Carolina | 29    | Not covered            |
| 9    | South Carolina | 29    | Not covered            |
| 10   | Alabama        | 28    | Live, 7 counties       |
| 11   | Arkansas       | 21    | Live, 22 counties      |
| 16   | Oklahoma       | 17    | Live, 17 counties      |
| 22   | Missouri       | 13    | Live, 9 counties       |

## Priority order

Jail population is the Texas 2022 count where given, or the live roster size measured while
evaluating. "Check" means the official roster has not yet been confirmed to publish a full current
list (rather than a name-only search).

| #   | County          | State | Jail pop.  | Known source / blocker                                                                                | Status           |
| --- | --------------- | ----- | ---------- | ----------------------------------------------------------------------------------------------------- | ---------------- |
| 1   | Jefferson       | TX    | ~1,035     | Full roster PDF on jeffersoncountytx.gov; above the 1,000-record cap                                  | Added 2026-11-12 |
| 2   | Madison         | AL    | ~1,234     | Card list hides extra charges behind '+ N more'; reading them needs ~750 profile requests per refresh | Skipped          |
| 3   | Pulaski         | AR    | ~1,337     | Added from the Sheriff-linked records-search instance (arpulaskicounty), not the Zuercher portal      | Added 2026-11-12 |
| 4   | Lubbock         | TX    | 1,325      | publicrecords.lubbockcounty.gov returns an empty page to automated requests                           | Blocked          |
| 5   | Bell            | TX    | 1,022      | NewWorld inquiry server sends an incomplete TLS certificate chain                                     | Blocked          |
| 6   | Oklahoma County | OK    | large      | JailTracker portal requires a CAPTCHA                                                                 | Skipped          |
| 7   | Tulsa           | OK    | large      | 365labs inmate list requires a reCAPTCHA                                                              | Skipped          |
| 8   | Sedgwick        | KS    | large      | Name search only; page forbids unauthorized use of the data                                           | Skipped          |
| 9   | Tarrant         | TX    | 4,024      | Name or CID search only                                                                               | Skipped          |
| 10  | Dallas          | TX    | 5,964      | Name or booking search only, with a search limit                                                      | Skipped          |
| 11  | Harris          | TX    | 9,499      | Name search only, behind a CAPTCHA                                                                    | Skipped          |
| 12  | Bexar           | TX    | 4,557      | County site answers automated requests with HTTP 429                                                  | Blocked          |
| 13  | Travis          | TX    | 2,236      | Name search only (SIP)                                                                                | Skipped          |
| 14  | El Paso         | TX    | 2,217      | Odyssey jail records search with a CAPTCHA                                                            | Skipped          |
| 15  | Hidalgo         | TX    | 1,325      | Odyssey jail search behind a CAPTCHA                                                                  | Skipped          |
| 16  | McLennan        | TX    | 1,351      | Full PDF list exists but was last updated 2026-08-25 (stale)                                          | Skipped          |
| 17  | Nueces          | TX    | 1,128      | County site answers automated requests with HTTP 403                                                  | Blocked          |
| 18  | Denton          | TX    | 1,053      | Name search only (Odyssey jail records)                                                               | Skipped          |
| 19  | Smith           | TX    | 1,050      | Tyler Jail Search needs a 3+ character name query                                                     | Skipped          |
| 20  | Cameron         | TX    | 1,028      | List mixes current inmates with people released in the last 7 days                                    | Skipped          |
| 21  | Collin          | TX    | 1,021      | Judicial search requires a CAPTCHA                                                                    | Skipped          |
| 22  | Brazoria        | TX    | 954        | Odyssey name search; site 403/503                                                                     | Blocked          |
| 23  | Galveston       | TX    | 850        | Moved to the new list (P2C inmate inquiry)                                                            | Moved            |
| 24  | Montgomery      | TX    | 874        | Inmate lookup requires an account and Cloudflare check                                                | Skipped          |
| 25  | Fort Bend       | TX    | 733        | Name search only                                                                                      | Skipped          |
| 26  | Johnson         | TX    | 825        | Name search only; unauthorized-use notice                                                             | Skipped          |
| 27  | Ector           | TX    | 762        | Tyler portal login returns 403                                                                        | Blocked          |
| 28  | Taylor          | TX    | 717        | Odyssey name search only                                                                              | Skipped          |
| 29  | Gregg           | TX    | 688        | Jail page returns 403                                                                                 | Blocked          |
| 30  | Williamson      | TX    | 595        | Site 403; name or booking search only                                                                 | Blocked          |
| 31  | Mobile          | AL    | ~1,550     | Sheriff's "Current Inmates" report (all.mobileso.com)                                                 | Added 2026-11-13 |
| 32  | Jefferson       | AL    | large      | County site answers automated requests with HTTP 403                                                  | Blocked          |
| 33  | Montgomery      | AL    | large      | Sheriff site unreachable from automated requests                                                      | Blocked          |
| 34  | Jackson         | MO    | large      | Name search only                                                                                      | Skipped          |
| 35  | St. Louis Co.   | MO    | large      | County site answers automated requests with HTTP 403                                                  | Blocked          |
| 36  | Greene          | MO    | large      | No public roster link on the Sheriff site                                                             | Skipped          |
| 37  | Johnson         | KS    | large      | Name search only                                                                                      | Skipped          |
| 38  | Wyandotte       | KS    | large      | Vendor search unreachable (HTTP only)                                                                 | Blocked          |
| 39  | Cleveland       | OK    | mid        | No public roster link on the Sheriff site                                                             | Skipped          |
| 40  | Washington      | AR    | mid        | No public roster link on the Sheriff site                                                             | Skipped          |
| 41  | Sebastian       | AR    | mid (~370) | NewWorld inmate inquiry on the county domain                                                          | Added 2026-11-13 |
| 42  | Benton          | AR    | ~668       | Portal reads cleanly; official site blocks automated access (no guide)                                | Blocked          |
| 43  | Brazos          | TX    | 586        | Tyler portal returns 403                                                                              | Blocked          |
| 44  | Potter          | TX    | 533        | Moved to the new list (Spillman PDF report)                                                           | Moved            |
| 45  | Ellis           | TX    | 515        | LockupLists feed; page forbids unauthorized use of the data                                           | Skipped          |
| 46  | Wichita         | TX    | 510        | County site answers automated requests with HTTP 403                                                  | Blocked          |

## Verified list (approved by the owner 2026-11-13)

The first list ran out of usable entries. Every county below was checked at the source on
2026-11-13: an official full current roster with charges, readable with a plain request, no CAPTCHA
or login. "Template" means the shared "Inmate Roster (N)" sheriff site already read by
`sheriff-roster-site.ts`. Take these in order for "yer ekle".

| #   | County        | State | People | Source                                                                                                               | Status           |
| --- | ------------- | ----- | ------ | -------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 1   | Galveston     | TX    | 667    | P2C inmate inquiry (p2c.galvestoncountytx.gov); list gives the primary charge only, shown as such                    | Added 2026-11-14 |
| 2   | Potter        | TX    | ~590   | Spillman "Prisoners with their Offenses" PDF (public.pottercountysheriff.org)                                        | Added 2026-11-14 |
| 3   | Etowah        | AL    | 581    | Template, roster.php (www.etowahcountysheriff.com); 67 of 583 cards list no charge, profile too (over the 10% limit) | Skipped          |
| 4   | Morgan        | AL    | 505    | Template, roster.php (www.morgancountysheriffal.gov); cards show only the first charge ("More charges in profile")   | Skipped          |
| 5   | Escambia      | AL    | 341    | Template, roster.php (www.escambiacountysheriffal.org); thin guide info; 77 of 346 cards list no charge              | Skipped          |
| 6   | Elmore        | AL    | 301    | Template, inmate-roster path (www.elmoreso.com)                                                                      | Added 2026-11-15 |
| 7   | Callaway      | MO    | 129    | Template, roster.php (www.callawaysheriff.org)                                                                       | Added 2026-11-15 |
| 8   | Mayes         | OK    | 117    | Template, roster.php (www.mayessheriff.org)                                                                          | Added 2026-11-15 |
| 9   | Cherokee      | AL    | 91     | Template, roster.php (www.cherokeecountyalsheriff.com)                                                               | Added 2026-11-15 |
| 10  | Saline        | MO    | 73     | Template, roster.php (www.salinecountysheriff.com); charge lines end with the bond, which is removed                 | Added 2026-11-15 |
| 11  | Barry         | MO    | 53     | Older table-style roster page (www.barrycountysheriff.com) that the shared template does not read                    | Skipped          |
| 12  | Labette       | KS    | 43     | Template, inmate-roster path (www.labettecountykssheriff.org); charges read from profile pages                       | Added 2026-11-15 |
| 13  | Miller        | MO    | 28     | Template, roster.php (www.millercountysheriff.org); the source cuts charge text off mid-word                         | Skipped          |
| 14  | Phillips      | AR    | 29     | Template, roster.php; no visitation, money, mail, or bond guidance, and pages disagree on where detainees are held   | Skipped          |
| 15  | Harrison      | MO    | 19     | Template, roster.php; 3 of 19 people list no charge (over the 10% limit)                                             | Skipped          |
| 16  | Pottawattamie | IA    | —      | The Sheriff's Inmate Locator link goes to pottcounty-ia.gov, which answers automated requests with HTTP 403          | Blocked          |

This list ran out on 2026-11-16.

## Florida list (approved by the owner 2026-11-16)

Checked at the source on 2026-11-16 with the same rules. None of the large counties passed (name
search only, CAPTCHA, blocked, or an unauthorized-use ban), and no Florida sheriff site uses the
shared roster template. Take these in order for "yer ekle".

| #   | County  | People | Source                                                                                                                            | Status           |
| --- | ------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 1   | Monroe  | ~341   | One JSON list on data.keysso.net; the jail guidance and address load from an outside CMS and could not be verified                | Skipped          |
| 2   | Walton  | 331    | NewWorld inquiry (nwscorrections.waltonso.org); charges from each detail page                                                     | Added 2026-11-16 |
| 3   | Flagler | 208    | NewWorld inquiry (nwwebcad.fcpsn.org); charges from each detail page                                                              | Added 2026-11-16 |
| 4   | DeSoto  | 167    | Sheriff's inmate table (jail.desotosheriff.org); since 2026-11-28 the site answers automated requests with a Cloudflare challenge | Blocked          |

Not usable: Alachua (its "view all inmates" request was refused by this session's permission check)
and Martin (a full list needs a blank-name report).

## Template list (approved by the owner 2026-11-17)

Checked at the source on 2026-11-17: shared sheriff roster template, full current roster, no
charge-less cards in the pages checked, no cut-off charge text, and jail guidance on the official
site. Take these in order for "yer ekle"; DeSoto FL (Florida list #4) waits on a transport change
for its page-size preference.

| #   | County         | State | People | Source                                                                                              | Status           |
| --- | -------------- | ----- | ------ | --------------------------------------------------------------------------------------------------- | ---------------- |
| 1   | Cape Girardeau | MO    | 272    | Template, inmate-roster path (www.capecountysheriff.org); long charges wrap with a plain line break | Added 2026-11-17 |
| 2   | Colbert        | AL    | 88     | Template, roster.php (www.colbertsheriff.net); jail page still shows COVID-era rules                | Added 2026-11-17 |
| 3   | Pickens        | AL    | 78     | Template, roster.php (www.pcsoal.org), 10 people a page                                             | Added 2026-11-20 |
| 4   | Caldwell       | MO    | 18     | Template, inmate-roster path (www.caldwellcosdmo.gov); visitation page "Coming Soon"                | Added 2026-11-20 |

Skipped on 2026-11-17: Blount AL, Arkansas County AR, and Terry TX (clean rosters, no jail guidance
on the official site); Putnam MO (held in Grundy County, narrative charge text, stale); Creek OK
(roster removed). Blocked: Nassau FL and Geary KS (incomplete TLS chain), Buchanan MO (HTTP only).

## Current-states list (approved by the owner 2026-11-28)

Checked on 2026-11-28 and 2026-11-29 across the nine live states. Almost every sheriff site on the
shared roster template is already covered or was rejected earlier; these four were the only new
candidates, and three failed the live check.

| #   | County     | State | People | Source                                                                                                         | Status           |
| --- | ---------- | ----- | ------ | -------------------------------------------------------------------------------------------------------------- | ---------------- |
| 1   | Taney      | MO    | 196    | Template, inmate-roster path (www.taneymosheriff.gov); charges cut off at 80 characters mid-word ("1ST DEGRE") | Skipped          |
| 2   | Johnson    | MO    | 156    | Template, roster.php (www.jocomosheriff.org); a charge cut off at 200 characters, plus "." and "INACTIVE" rows | Skipped          |
| 3   | Washington | TX    | 92     | Zuercher jail portal (washington-911-tx.zuercherportal.com) linked from www.washingtoncosheriff.org            | Added 2026-11-29 |
| 4   | Goodhue    | MN    | 39     | County PDF roster; staff notes ("New / Prints Done", "Book and Hold for Court") run into the charge column     | Skipped          |

Also checked and not usable: Livingston MO (jail closed; people are held in Caldwell County), Becker
MN (40% of people list no offense), Morrison MN (charges cut off at 45 characters), Winneshiek IA
(15% list no charge), Scott IA and Levy FL (bot challenge), Randall TX (app feed), and many sites
that answer 403 or show an empty or offline roster. Florida sheriff sites checked offer name or date
search only.

## Georgia list (built 2026-11-29)

Checked at the source on 2026-11-29 with the same rules. Thomas County is the only Georgia sheriff
site on the shared roster template that lists people, and it cuts charge text off at 100 characters.

| #   | County        | People | Source                                                                                                     | Status           |
| --- | ------------- | ------ | ---------------------------------------------------------------------------------------------------------- | ---------------- |
| 1   | Cherokee      | 584    | Sheriff's Jail Inmate List (sheriff.cherokeecountyga.gov): one page with everyone and every charge as JSON | Added 2026-11-29 |
| 2   | Athens-Clarke | 534    | County jail list (enigma.accgov.com); shows each person's first charge only                                | Added 2026-11-29 |
| 3   | Douglas       | —      | Zuercher jail portal (douglas-so-ga.zuercherportal.com) linked from the Sheriff's jail page                | Added 2026-11-29 |
| 4   | Houston       | —      | Zuercher jail portal (houston-so-ga.zuercherportal.com); in-custody date limited to 30 days back           | Added 2026-11-29 |
| 5   | Catoosa       | —      | Zuercher jail portal (catoosa-so-ga.zuercherportal.com) linked from catoosacountysheriff.com               | Added 2026-12-01 |
| 6   | Emanuel       | 130    | interopweb jail population list (needs a new adapter for its paging)                                       | Skipped          |
| 7   | Toombs        | —      | Zuercher jail portal (toombs-so-ga.zuercherportal.com); thin guide information                             | Added 2026-12-01 |

Emanuel was skipped on 2026-12-01: its charge column carries staff notes ("BOND REVOCATION-SEE
COMMENTS").

Not usable: Thomas (charges cut off at 100 characters), Walton (charges cut off at 30 characters;
the file also carries home addresses), Long and Baker (empty rosters), Lowndes and Floyd
(maintenance), White (list disabled), Barrow (HTTP only), Decatur and Banks (CAPTCHA), Twiggs
(copying ban), Terrell (stale scan), Chatham (last 24 to 72 hours only), and the many counties with
name search only or blocked sites.

## South Carolina list (built 2026-12-03)

Checked at the source on 2026-12-03. No South Carolina sheriff uses the shared roster template;
seven counties run a Zuercher jail portal, and the large counties' sites are blocked or offer name
search only.

| #   | County   | People   | Source                                                                                                    | Status                                |
| --- | -------- | -------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 1   | Anderson | ~400     | Zuercher jail portal (anderson-so-sc.zuercherportal.com) linked from the Sheriff's Detention Bureau page  | Added 2026-12-03                      |
| 2   | Pickens  | 363 beds | Zuercher jail portal (pickens-so-sc.zuercherportal.com) linked from the Sheriff's inmate information page | Added 2026-12-03                      |
| 3   | Oconee   | —        | Zuercher jail portal (oconee-so-sc.zuercherportal.com); jail address stated; no bond guidance             | Added 2026-12-04                      |
| 4   | Laurens  | —        | Zuercher jail portal (laurens-911-sc.zuercherportal.com); full jail guidance                              | Added 2026-12-04                      |
| 5   | Union    | ~100     | Zuercher jail portal (union-so-sc.zuercherportal.com); in-custody date limited to 7 days back             | Added 2026-12-05                      |
| 6   | Colleton | —        | Zuercher portal with no in-custody filter; may list people released today; check before adding            | Added 2026-12-05                      |
| 7   | Cherokee | —        | Zuercher portal; no official county page links it (Inmate Search links a private site)                    | Skipped 2026-12-06 (no official link) |

Not usable: York (portal unreachable, county site 403), Kershaw (county site 403), Greenville (bot
challenge), Beaufort, Spartanburg, Berkeley, Aiken, Dorchester, Orangeburg (403), Lexington (406),
Charleston (unreachable).

## Ohio list (built 2026-12-06)

Checked at the source on 2026-12-06, after the South Carolina list ran out. None of the 13 largest
counties has a usable list: Franklin offers name search only, Cuyahoga's list is in an app,
Hamilton, Summit, Stark, and Portage return 403 or a bot challenge, and the southwest counties
(Montgomery, Butler, Warren, Greene, Clark, Miami, Preble, Highland, Union) link a shared regional
site whose roster sits behind a CAPTCHA. Counties are ranked by people held, except that the two
clean HTML lists go before Lake, whose daily report is a 20 MB picture PDF that needs its own layout
reader.

| #   | County     | People | Source                                                                                                             | Status                                                                                                                                                |
| --- | ---------- | ------ | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Clermont   | ~270   | Sheriff's Jail Inmate Search page (clermontsheriff.org), every charge with its Revised Code section                | Added 2026-12-06                                                                                                                                      |
| 2   | Licking    | ~250   | Sheriff's Active Inmate Listing (apps.lickingcounty.gov); charges whose latest disposition ends in RELEASE dropped | Added 2026-12-06                                                                                                                                      |
| 3   | Lake       | ~360   | Daily In Custody Report PDF (webapps.lakecountyohio.gov), 20 MB with photos; charges wrap across lines             | Added 2026-12-06                                                                                                                                      |
| 4   | Tuscarawas | ~90    | Current inmate list PDF linked from the county's jail roster page; hold reasons with charges                       | Added 2026-12-06                                                                                                                                      |
| 5   | Huron      | ~80    | Sheriff's HTML jail roster (huroncountysheriff.com) with charges, updated nightly                                  | Skipped 2026-12-07 (people listed in custody with past release dates)                                                                                 |
| 6   | Knox       | ~80    | Jail roster PDF linked from the county's Sheriff page; use the full "Charges for All Hold Reasons" column          | Added 2026-12-07                                                                                                                                      |
| 7   | Sandusky   | ~70    | Current Inmate Offense List PDF linked from the county's Sheriff page; charges wrap across lines                   | Skipped 2026-12-07 (dismissed and no-billed charges mixed with current ones; no record count)                                                         |
| 8   | Ashland    | —      | Zuercher jail portal (ashland-so-oh.zuercherportal.com) linked from the Sheriff's corrections page                 | Added 2026-12-07                                                                                                                                      |
| 9   | Paulding   | —      | Zuercher jail portal (paulding-so-oh.zuercherportal.com) linked from the Sheriff's corrections page                | Added 2026-12-08                                                                                                                                      |
| 10  | Ross       | —      | Zuercher jail portal (ross-so-oh.zuercherportal.com); the Sheriff's site links only the portal's home page         | Skipped 2026-12-08 (the Sheriff's "Inmate Roster" link goes to a CAPTCHA site; the portal is linked only by its home page and lists no release dates) |

Not usable: Franklin (name search only), Cuyahoga (app only), Hamilton, Summit, Stark, Portage,
Pickaway, Belmont (403, 406, or bot challenge), the Miami Valley counties (CAPTCHA), Mahoning and
Delaware (charges only on per-person pages), Medina (portal hides charges), Trumbull, Richland,
Wood, Allen, Muskingum, Hancock (search apps), Scioto (no charges), Lawrence (scanned images),
Harrison (weekly manual PDF), Shelby (portal not linked), and Fairfield, Wayne, Columbiana,
Ashtabula, Geauga, Erie, Marion, Jefferson (no online roster found).

Checked again 2026-12-08 after Paulding: no other Ohio county links a Zuercher jail portal (Shelby's
portal is still not linked from the Sheriff's site; Highland's was in maintenance), so the Ohio list
is done.

## California list (built 2026-12-08)

Checked at the source on 2026-12-08, after the Ohio list ran out. Every large county is name search
only, behind a CAPTCHA, or blocks automated requests (403, Cloudflare, Akamai). Five counties post a
full list; none passes the source rules today, so no California county was added.

| #   | County   | People | Source                                                                                      | Status                                                                                                         |
| --- | -------- | ------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | Kings    | ~306   | County inmate locator (inmatelocator.countyofkings.com), charges only on each person's page | Skipped 2026-12-08 (the Sheriff's page that should link it returns 403; about 300 detail requests per refresh) |
| 2   | Humboldt | ~269   | Daily Alpha Population Profile PDF on the county's Jail Reports page                        | Skipped 2026-12-08 (charge codes only; case numbers run into the charge code; long names wrap without spaces)  |
| 3   | Napa     | ~259   | County CJNet in-custody report (app.napacounty.gov)                                         | Skipped 2026-12-08 (charge codes only; the county page that should link it returns 403)                        |
| 4   | Tehama   | ~245   | Sheriff's current inmate listing (inmates.tehamaso.org), plain HTTP                         | Skipped 2026-12-08 (section numbers only, without the code name; a waiting page in front of the list)          |
| 5   | Sutter   | —      | Zuercher jail portal (sutter-so-ca.zuercherportal.com)                                      | Skipped 2026-12-08 (the Sheriff's site returns 403, so the link cannot be confirmed)                           |

Not usable: Los Angeles, San Bernardino, Alameda, San Joaquin, Sacramento, Sonoma (CAPTCHA), Orange
(account required), Riverside, Fresno, Kern, Santa Clara, San Mateo, Solano, Santa Barbara, San Luis
Obispo, Santa Cruz, Nevada (name search only), San Diego, Contra Costa, Stanislaus, Monterey, Yuba,
San Benito (403), Ventura, Tulare, Placer, Marin, Shasta, Tuolumne, Glenn, Merced, Butte (Cloudflare
or firewall), El Dorado, Lake, Amador (vendor API refuses requests), San Francisco, Yolo, Trinity,
Colusa (VINE or locator only), Mendocino (booking log with birth dates), Madera, Siskiyou (portal
unreachable), and Imperial, Calaveras, Del Norte, Inyo, Mono, Sierra, Mariposa, Lassen, Plumas,
Modoc, Alpine (no online roster found).

## Illinois list (built 2026-12-08)

Checked at the source on 2026-12-08, after California turned up no usable county. Cook offers name
search only, and most other large counties are behind a CAPTCHA, a bot check, or a 403. Counties are
ranked by people held, with the jail portals (no count shown) after the lists that show one.

| #   | County      | People | Source                                                                                                       | Status                                                                                                                            |
| --- | ----------- | ------ | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Will        | —      | Sheriff's inmate list on the county site                                                                     | Skipped 2026-12-08 (the site's robots.txt disallows automated reading)                                                            |
| 2   | Coles       | ~211   | Sheriff's current inmate list                                                                                | Skipped 2026-12-08 (charge text cut at 100 characters for about 14 people)                                                        |
| 3   | Adams       | ~155   | Sheriff's current inmate list                                                                                | Skipped 2026-12-08 (charge cells cut off mid-word, e.g. "Use of")                                                                 |
| 4   | Rock Island | —      | Zuercher jail portal (rockisland-911-il.zuercherportal.com) linked as Inmate Listings from the county's site | Skipped 2026-12-08 (some holds join several fields with "-:-" and sentenced holds are free text, so not every charge can be read) |
| 5   | Menard      | —      | Zuercher jail portal (menard-911-il.zuercherportal.com) linked from the Sheriff's page (home page link)      | Added 2026-12-08                                                                                                                  |
| 6   | Clay        | —      | Inmate Search page on the Sheriff's site (sheriff.claycounty.illinois.gov)                                   | Skipped 2026-12-09 (the Sheriff's site robots.txt disallows automated reading)                                                    |
| 7   | Sangamon    | —      | Full roster page on sangamonil.gov, loaded by script                                                         | Skipped 2026-12-09 (robots.txt disallows the roster's data endpoint)                                                              |
| 8   | Lee         | —      | Daily Jail List PDF linked from the county's Lee County Jail page                                            | Skipped 2026-12-09 (names and booking numbers only, no charges)                                                                   |

Not usable: Cook, Kane, Peoria (name search only), DuPage (CAPTCHA), Lake, Champaign (Cloudflare),
St. Clair (bot check), Winnebago, Kendall (403), McHenry (PDF a month old; the site points to an
app), Tazewell (charges cut at 30 characters), Kankakee, Macon, Massac (server errors), LaSalle,
Vermilion, Williamson, Stephenson (unreachable), Knox (app only), Crawford (letter-paged, no
charges), McDonough, Whiteside (portal not linked; McDonough's also lists released people), Wayne
(portal in maintenance), McLean (VINE only), and Madison, DeKalb, Jackson (no online roster found),
Jefferson (robots.txt disallows all), Christian, Union (403), Woodford, Henry, Marion, Ford, Morgan,
Douglas (unreachable), and Jersey, Randolph, Livingston, Ogle, Clinton, Monroe, Boone, Effingham (no
full roster linked). With Clay, Sangamon, and Lee skipped, the Illinois list is done after Menard.

## North Carolina list (built 2026-12-09)

Checked at the source on 2026-12-09, after the Illinois list ran out. Most large counties offer a
name search only, block automated requests, or use a vendor portal whose data comes only through its
own API. Charge text on North Carolina lists uses the court system's standard short offense
descriptions, which are abbreviated by the state, not cut by the site; a list whose own text is cut
mid-word still fails.

| #   | County     | People | Source                                                                                    | Status                                                                                                                                |
| --- | ---------- | ------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Catawba    | ~375   | Sheriff's Who's in Jail page (injail.catawbacountync.gov) linked from the Detention pages | Added 2026-12-09                                                                                                                      |
| 2   | Durham     | ~536   | County inmate population search (www2.dconc.gov), "Incarcerated" view                     | Skipped 2026-12-09 (some charge text cut mid-word; the Sheriff's page that links it returns 403)                                      |
| 3   | Craven     | ~300   | County GIS active bookings table (gis.cravencountync.gov)                                 | Skipped 2026-12-09 (the county page that links it could not be reached; the data service also exposes birth dates and home addresses) |
| 4   | Cumberland | —      | Sheriff's Active Inmate Lookup, framed from port 8000                                     | Skipped 2026-12-09 (the framed page is a name search form, not a full list)                                                           |

Not usable: Mecklenburg, Buncombe, Union, Onslow, Alamance, Rockingham, Chatham, Wilson, Franklin,
Granville, Person, Dare (403), Wake (no roster linked), Guilford, Cabarrus, Lincoln (vendor portal
data only through its API), Forsyth (portal unreachable), Gaston, Pitt, Lee, Moore (search forms
only), Johnston (click-through terms; commercial use banned), Brunswick (portal robots.txt disallows
all), Harnett (403 with reCAPTCHA), Iredell, New Hanover (VINE only), Davidson (no charges in the
list), Caldwell, Nash, Carteret, Rowan (site down), Wayne, Randolph, Robeson, Henderson, Burke,
Wilkes, Surry, Stanly, Haywood, McDowell, Davie, Yadkin, Hoke, Richmond, Halifax, Scotland, Beaufort
(unreachable), and Cleveland, Orange, Lenoir, Pender, Columbus, Edgecombe, Stokes, Rutherford,
Transylvania, Alexander, Pasquotank, Watauga, Vance, Sampson (no roster link found).

## Tennessee list (built 2026-12-09)

Checked at the source on 2026-12-09, after the North Carolina list ran out. Many Tennessee counties
use a Zuercher jail portal; under the 2026-12-09 robots.txt decision a portal counts only when the
Sheriff's or county's own site links it.

| #   | County     | People | Source                                                         | Status                                                                                    |
| --- | ---------- | ------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | Washington | —      | Sheriff's jail portal (washington-so-tn.zuercherportal.com)    | Skipped 2026-12-09 (the portal lists no charges for more than a tenth of the people held) |
| 2   | Fayette    | ~78    | Sheriff's jail portal (fayette-911-tn.zuercherportal.com)      | Added 2026-12-09                                                                          |
| 3   | Hamblen    | —      | Sheriff's jail portal                                          | Skipped 2026-12-09 (too little official visiting and mail information)                    |
| 4   | Knox       | —      | Sheriff's Inmate Population page (sheriff.knoxcountytn.gov)    | Skipped 2026-12-09 (split into A–Z letter pages; the page also prints birth dates)        |
| 5   | Anderson   | —      | ISOMS jail portal (tnac.isoms.cloud, port 8001)                | Skipped 2026-12-09 (30 people a page across many pages, not one list)                     |
| 6   | Putnam     | —      | ISOMS jail portal (isoms.putnamcountytnsheriff.gov, port 8001) | Skipped 2026-12-09 (30 people a page across many pages, not one list)                     |
| 7   | Carter     | —      | Zuercher portal                                                | Skipped 2026-12-09 (no link from the official site found)                                 |
| 8   | Sullivan   | —      | Zuercher portal                                                | Skipped 2026-12-09 (no link from the official site found)                                 |
| 9   | Cheatham   | —      | Zuercher portal                                                | Skipped 2026-12-09 (no link from the official site found)                                 |
| 10  | Bedford    | —      | Zuercher portal                                                | Skipped 2026-12-09 (no link from the official site found)                                 |

Not usable: Shelby (429), Davidson (503), Hamilton (no charges in the list), Williamson (Cloudflare
Turnstile), Montgomery (name search only), Wilson (403), Blount (403), Bradley (CAPTCHA), Loudon
(reCAPTCHA).

## Pennsylvania list (checked 2026-12-09)

Checked at the source on 2026-12-09, after the Tennessee list ran out. No county passes today. Since
the state Supreme Court's Mezzacappa v. Northampton County ruling, several counties have stopped
publishing inmate records (Washington County says so on its Inmate Search page), and most now point
to VINE or the state DOC locator.

| #   | County       | People | Source                                              | Status                                                                        |
| --- | ------------ | ------ | --------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | Westmoreland | ~560   | Prison inmates page (apps.westmorelandcountypa.gov) | Skipped 2026-12-09 (no charges; prints birth dates; county site behind a 403) |
| 2   | Mercer       | ~210   | Jail report (mercercountypa.gov/jail/jailreport)    | Skipped 2026-12-09 (no charges, only admission type)                          |
| 3   | Cumberland   | ~309   | Inmate listing (ccweb.ccpa.net/inmatelisting)       | Skipped 2026-12-09 (names only)                                               |
| 4   | Greene       | —      | JailTracker roster                                  | Skipped 2026-12-09 (data only through the vendor's API)                       |
| 5   | Lancaster    | —      | Who's In Jail page                                  | Skipped 2026-12-09 (name or birth-date search only)                           |
| 6   | Philadelphia | —      | Incarcerated person locator                         | Skipped 2026-12-09 (needs full name and birth date or police ID)              |
| 7   | Dauphin      | —      | Inmate Look Up on port 9443                         | Skipped 2026-12-09 (name lookup; unreachable)                                 |
| 8   | Allegheny    | —      | Daily population report and dashboard               | Skipped 2026-12-09 (totals only, no list of people)                           |

Not usable: Bucks (phone lookup only), Montgomery, Luzerne, Berks, Centre, Crawford, Franklin,
Mifflin, Columbia, Armstrong (state or VINE locators only), Washington (stopped releasing records),
Cambria, Lycoming, Clinton, Venango (403), Northampton (unreachable), and Delaware, Chester, York,
Lehigh, Erie, Lackawanna, Butler, Beaver, Schuylkill, Monroe, Lebanon, Blair, Fayette, Adams,
Indiana, Jefferson, Clarion, Somerset, Bedford, Lawrence, McKean, Carbon, Pike, Tioga, Union, Perry
(no roster on the official site).

## Kentucky list (built 2026-12-09)

Checked at the source on 2026-12-09, after Pennsylvania. About 45 of the reachable jails link a
JailTracker roster, whose data comes only through the vendor's API; most others use BluHorse (vendor
API), Cadmus (Turnstile), a login, or a Cloudflare block. Kentucky jails are run by an elected
jailer, and the jailer's own detention center site counts as the official site.

| #   | County    | People | Source                                                                                          | Status                                                                       |
| --- | --------- | ------ | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Grayson   | ~820   | Detention Center inmate listing (jms.combinedpublic.net/graysonky), linked from gcdetention.com | Added 2026-12-09 (one people file and one charges file from the same export) |
| 2   | Boone     | ~441   | Jailer's inmate information app                                                                 | Skipped 2026-12-09 (paged list; no charges in the list)                      |
| 3   | Jefferson | —      | Louisville Metro Corrections inmate inquiry                                                     | Skipped 2026-12-09 (name or booking number search only; 403)                 |
| 4   | Fayette   | —      | Lexington community corrections                                                                 | Skipped 2026-12-09 (login)                                                   |
| 5   | Kenton    | —      | Kenton County jail site                                                                         | Skipped 2026-12-09 (site errors and timeouts)                                |

Not usable: Campbell, Warren, Hardin, Daviess, McCracken, Pike, Bullitt, Oldham, Pulaski, Scott,
Franklin, Hopkins, Calloway, Nelson, Woodford, Adair, Breckinridge, Carroll, Carter, Jackson,
Jessamine, Knox, LaRue, Mason, Rockcastle, Russell, Taylor, Webster, Bell, Boyle, Big Sandy, Clay,
Ohio, Harlan, Leslie, Shelby, Simpson, Montgomery, Lewis, Marion, Caldwell (JailTracker, data only
through its API), Christian, Graves, Muhlenberg, Letcher (BluHorse), Madison, Boyd, Todd (Cadmus
with Turnstile), Laurel, Whitley (Cloudflare block), Allen (login), Henderson (no roster link
found), and Barren, Union, Wayne, Logan, Rowan, Perry, Floyd, Marshall, Greenup (site down or no
roster link).

## Virginia list (checked 2026-12-10)

Checked at the source on 2026-12-10, after the Kentucky list ran out. No jail passes today. Almost
every published roster is a JailTracker page whose data comes only through the vendor's API; the
rest are name searches, blocked sites, totals, or no roster at all.

| #   | Jail                                        | People | Source                                 | Status                                                           |
| --- | ------------------------------------------- | ------ | -------------------------------------- | ---------------------------------------------------------------- |
| 1   | Middle Peninsula Regional Security Center   | ~159   | Current inmate listing (mprsc.org/dcn) | Skipped 2026-12-10 (100-row pages behind a postback; no charges) |
| 2   | Pamunkey Regional Jail                      | ~380   | Who's in Jail list (pamunkeyjail.gov)  | Skipped 2026-12-10 (5 people a page over many pages)             |
| 3   | Henrico County Jail                         | —      | Sheriff's inmate search                | Skipped 2026-12-10 (name or letter search; no charges)           |
| 4   | Arlington, Chesapeake, Roanoke County       | —      | Tyler New World inmate inquiry         | Skipped 2026-12-10 (search forms)                                |
| 5   | Virginia Beach, New River Valley, Riverside | —      | IML inmate lookup on another port      | Skipped 2026-12-10 (lookup tools; unreachable)                   |

Not usable: Rappahannock, Southwest Virginia, Blue Ridge, Meherrin River, Middle River, RSW, Western
Tidewater, Virginia Peninsula, Rockbridge, Piedmont, Northern Neck, Richmond City, Danville
(JailTracker, data only through its API), Newport News, Norfolk (third-party name search),
Alexandria, Chesterfield (totals only), Patrick, Martinsville, Page, Hampton, Roanoke City,
Northwestern Regional, Culpeper, Fauquier (403), and Fairfax, Loudoun, Prince William-Manassas,
Portsmouth, Albemarle-Charlottesville, Central Virginia, Western Virginia, Eastern Shore,
Rockingham-Harrisonburg, Montgomery, Franklin, Gloucester, Henry, Pittsylvania, Accomack, Alleghany,
Botetourt-Craig, Charlotte, Southside, Lancaster, Southampton (no online roster).

## Indiana list (built 2026-12-10)

Checked at the source on 2026-12-10, after Virginia. Five county Zuercher portals exist; only
Jefferson's and Wayne's are linked from an official site. Most other counties use JailTracker, a
name search, a paged list, or link no roster.

| #   | County     | People | Source                                                      | Status                                                           |
| --- | ---------- | ------ | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Jefferson  | —      | Sheriff's jail portal (jefferson-911-in.zuercherportal.com) | Added 2026-12-10                                                 |
| 2   | Wayne      | —      | Sheriff's jail portal (wayne-so-in.zuercherportal.com)      | Added 2026-12-10                                                 |
| 3   | Marshall   | ~300   | Sheriff's roster (marshallso.org)                           | Skipped 2026-12-10 (20 a page over 16 pages; portal not linked)  |
| 4   | Owen       | —      | Zuercher portal                                             | Skipped 2026-12-10 (not linked from the official site)           |
| 5   | Pike       | —      | Zuercher portal                                             | Skipped 2026-12-10 (county site returns 403)                     |
| 6   | Ripley     | ~77    | Current inmate list PDF (ripleycounty.in.gov)               | Skipped 2026-12-10 (more than half the people have no charge)    |
| 7   | Hamilton   | ~200   | County inmate app                                           | Skipped 2026-12-10 (no charges in the list; release dates shown) |
| 8   | Washington | ~116   | Sheriff's roster.php                                        | Skipped 2026-12-10 (paged and letter-paged)                      |

Not usable: Marion, Tippecanoe, Madison, Morgan, Kosciusko, Shelby (name search or third-party
search), Hendricks, LaPorte, Hancock, Boone, St. Joseph (JailTracker or 403), Allen, Vanderburgh,
DeKalb, Delaware (search, paging, or release dates), Porter, Howard, Dearborn (OCV list paged), Vigo
(reCAPTCHA), Elkhart, Warrick (403 or a challenge), Scott, Jackson (offline or paged), and Lake,
Johnson, Monroe, Clark, Bartholomew, Floyd, Grant, Henry, Dubois, Knox, Putnam, Noble, Lawrence (no
roster linked from an official site).

## Louisiana list (built 2026-12-16)

Checked at the source on 2026-12-16, after the Indiana list ran out. Louisiana's jails are run by
parish sheriffs. Ranked by parish size; blank-charge rates are checked in the GitHub dry run.

| #   | Parish               | Source                                                                  | Status                                                                                                              |
| --- | -------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1   | Jefferson            | Sheriff's inmate list                                                   | Skipped 2026-12-16 (about 1% of charges cut off at 30 letters; shows DOB)                                           |
| 2   | Terrebonne           | Sheriff's jail portal (portal-la-terrebonne-911.centralsquarecloud.com) | Skipped 2026-12-16 (charge codes are free text in many shapes, some with no heading; not readable without guessing) |
| 3   | St. Charles          | Sheriff's jail portal (stcharles-so-la.zuercherportal.com)              | Added 2026-12-16                                                                                                    |
| 4   | St. John the Baptist | Sheriff's jail portal (stjohn-so-la.zuercherportal.com)                 | Added 2026-12-16                                                                                                    |
| 5   | Iberville            | Sheriff's jail portal (iberville-911-la.zuercherportal.com)             | Added 2026-12-23                                                                                                    |
| 6   | Assumption           | Sheriff's jail portal (portal.la-assumption-so.centralsquarecloud.com)  | Added 2026-12-23                                                                                                    |
| 7   | St. Mary, Evangeline | Paged rosters                                                           | Owner's call (paged lists)                                                                                          |

Not usable: Lafourche (406 block), East Baton Rouge (its robots.txt disallows ClaudeBot), Calcasieu,
Iberia, Concordia (5 a page), Ouachita, Ascension (paged, with release dates), Livingston,
Tangipahoa (paged), Caddo (no charges; reCAPTCHA), St. Tammany (Cloudflare), Orleans (403, search
only), Lafayette, St. Martin, Vernon, DeSoto, Acadia (403), Rapides, St. Landry (redistribution
ban), Bossier, Lincoln (vendor app), Vermilion (search only), Washington (app on a bare IP address),
St. James, Jackson (portal not linked from an official site), and Natchitoches, Sabine, Morehouse
(no roster linked).

## New York list (checked 2027-01-01)

Checked at the source on 2027-01-01, after the Louisiana list was left with the owner's two paged
parishes. No county passes the source rules today.

| #   | County                           | Source                                           | Status                                                                       |
| --- | -------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------- |
| 1   | Oneida                           | Sheriff's inmate list (HTML table, full charges) | Skipped 2027-01-01 (site terms forbid republishing and automated collection) |
| 2   | Chautauqua                       | Sheriff's inmate list                            | Skipped 2027-01-01 (site terms)                                              |
| 3   | Erie, Monroe                     | Daily PDF                                        | Skipped 2027-01-01 (no charges printed)                                      |
| 4   | Onondaga                         | Search form                                      | Skipped 2027-01-01 (search only)                                             |
| 5   | Delaware, Wayne, Steuben, Ulster | Sheriff's site                                   | Skipped 2027-01-01 (the sheriff's own robots.txt disallows everything)       |

Not usable: every other county checked is VINELink only, links no roster, answers 403, or could not
be reached. New York City's jails are run by the city.

## Arizona list (checked 2027-01-01)

Checked at the source on 2027-01-01 after New York. No county passes the source rules today.

| #   | County          | Source                          | Status                                                                                                                                    |
| --- | --------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Apache          | CitizenRIMS list (full charges) | Skipped 2027-01-01 (the county site sits behind a Cloudflare challenge, so the official link could not be confirmed; needs a new adapter) |
| 2   | Yuma            | Search page                     | Skipped 2027-01-01 (Turnstile challenge)                                                                                                  |
| 3   | Maricopa        | Search page                     | Skipped 2027-01-01 (search only, CAPTCHA)                                                                                                 |
| 4   | Cochise, Mohave | None                            | Skipped 2027-01-01 (rosters discontinued)                                                                                                 |

Not usable: La Paz, Greenlee, Pima, Yavapai, Navajo, Pinal, Coconino, Gila, Graham, Santa Cruz (no
roster linked, search only, or blocked).

## Wisconsin list (built 2027-01-01)

Checked at the source on 2027-01-01 after Arizona. Ranked by what could be confirmed from the
official site; blank-charge rates are checked in the GitHub dry run.

| #   | County    | Source                                                    | Status                                                                                                                    |
| --- | --------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 1   | St. Croix | Sheriff's jail portal (stcroix-so-wi.zuercherportal.com)  | Skipped 2027-01-01 (the dry run found no hold reasons for any of 109 people; its source row stays unapproved)             |
| 2   | Dunn      | County's daily Current Inmate List PDF (dunncountywi.gov) | Added 2027-01-01 (new PDF reader; the county's robots.txt asks for ten seconds between requests, which the adapter keeps) |
| 3   | Lincoln   | Sheriff's jail portal (lincoln-so-wi.zuercherportal.com)  | Check (the county site did not answer, so the official link is unconfirmed)                                               |

Not usable: Iowa County (its own robots.txt disallows the folder the list is in), Sauk (no roster
linked from an official site), Menominee (portal has no inmate list), Washburn (list on a private
address), and La Crosse, Outagamie, Waukesha, Kenosha (blocked or unconfirmed).

## Colorado list (built 2027-01-01)

Researched on 2027-01-01 while checking Wisconsin; no county added yet.

| #   | County   | Source                                                  | Status                                                                                                             |
| --- | -------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | Garfield | Sheriff's current-inmates PDF (garcosheriff.com)        | Next (about 53 people, all with charges; needs a new PDF reader; robots.txt asks for ten seconds between requests) |
| 2   | Pitkin   | Sheriff's PDF                                           | Check (about 9 people, one offense each)                                                                           |
| 3   | Gilpin   | Sheriff's jail portal (gilpin-so-co.zuercherportal.com) | Check (official link unconfirmed)                                                                                  |
| 4   | Montrose | Sheriff's inmate list                                   | Skipped 2027-01-01 (7% of charges cut off at 30 letters)                                                           |

Not usable: Morgan, Kit Carson (official link unconfirmed); the large counties are search only.

## New states, in order

1. **Florida** (demand 76): approved and started 2026-11-16; see the Florida list above.
2. **Georgia** (39): started 2026-11-29 after the nine live states ran out; see the Georgia list
   above.
3. **South Carolina** (29; highest per-capita "inmate search" interest in the country): started
   2026-12-03 after the Georgia list ran out; see the South Carolina list above.
4. **Ohio** (38): started 2026-12-06 after the South Carolina list ran out; see the Ohio list above.
5. **California** (41): checked 2026-12-08 after the Ohio list ran out; no county passes the source
   rules today (see the California list above).
6. **Illinois** (33): started 2026-12-08 after California; see the Illinois list above.
7. **North Carolina** (29): started 2026-12-09 after the Illinois list ran out; see the North
   Carolina list above.

### Next states (ranked 2026-12-09)

Google Trends answered with its robot page (HTTP 429) on 2026-12-09, so the next states are ranked
by county jail population instead: the Vera Institute incarceration-trends state file, 2023 (the
last complete year), scaled so Texas = 100. On the thirteen states already scored, this tracks the
earlier search-interest scores closely (correlation 0.81) but underrates states with unusually high
search interest, such as Minnesota and South Carolina. Connecticut, Rhode Island, Vermont, Delaware,
Hawaii, and Alaska are left out because the state runs their jails. Re-rank with the original Trends
method when it is reachable again.

| #   | State        | Jail score | Jail pop. 2023 | Notes                                                 |
| --- | ------------ | ---------- | -------------- | ----------------------------------------------------- |
| 8   | Tennessee    | 35.8       | 25,337         | Started 2026-12-09; Fayette added, list ran out       |
| 9   | Pennsylvania | 34.9       | 24,646         | Checked 2026-12-09; no county passes                  |
| 10  | Kentucky     | 29.8       | 21,090         | Started 2026-12-09; Grayson added, list ran out       |
| 11  | Virginia     | 28.9       | 20,394         | Checked 2026-12-10; no jail passes                    |
| 12  | Indiana      | 27.2       | 19,220         | Started 2026-12-10; Jefferson and Wayne added         |
| 13  | Louisiana    | 26.9       | 18,991         | Started 2026-12-16; four parishes added, two left     |
| 14  | New York     | 23.0       | 16,223         | Checked 2027-01-01; no county passes                  |
| 15  | Arizona      | 15.0       | 10,575         | Checked 2027-01-01; no county passes                  |
| 16  | Wisconsin    | 15.0       | 10,568         | Started 2027-01-01; Dunn added                        |
| 17  | Colorado     | 13.9       | 9,844          | Researched 2027-01-01; Garfield is next               |
| 18  | Maryland     | 11.9       | 8,408          | Baltimore City's jail is run by the state             |
| 19  | Michigan     | 11.4       | 8,045          | 2023 figure looks low (half of 2019); may rank higher |

Just below: New Jersey (11.0), Mississippi (10.5), Massachusetts (9.3), Washington (8.6), New Mexico
(7.7).

## Notes

- Several top entries exceed today's per-source caps (1,000 records for most adapters, 900 for jail
  portals, 40 pages for sheriff-roster sites, 1 MB default and 3 MB portal response limits). Raising
  those caps safely is part of the first three entries.
- Our pages need a full current roster. A sheriff site that only offers a name search cannot be read
  into a roster page; mark such entries "Skipped (name search only)".
