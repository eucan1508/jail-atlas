# County research brief (JailAtlas)

You are researching US counties for a public-records website that shows county jail rosters with a
short local guide for families. For each county in your batch file you will (A) check the facts the
site already publishes against official pages you can open, and (B) find NEW local facts from
official sources other than the sheriff's own pages when those are unreachable. Research only: do
not edit any repository file.

## Hard rules

- Official sources only: the sheriff or jail, the county government, the county or state courts
  (clerk, court administrator, public defender), the state corrections department, the state
  jail-inspection or jail-standards body, the state legislature, a state attorney general or
  victim-notification page, a city government. Never a bail bond company, law firm, inmate-search
  aggregator, news site, Wikipedia, or a directory site. A vendor page (phone, deposit, visitation
  company) counts only when an official page links to it, and then only for what it says about this
  specific jail.
- If a site refuses the connection, returns 403, shows a CAPTCHA, or times out: record it as
  unreachable and move on. Do not try to get around a block (no proxies, no archive copies, no
  cached copies, no alternate user agents).
- Mark every fact: [D] = you opened the official page or PDF and read the fact there. [S] = seen
  only in a search-result snippet. Only [D] facts will be published, so prefer opening pages. Never
  report something from memory or general knowledge.
- No guessing, no inference from other counties, no "typically". If nothing official can be found
  for a topic, say so.
- Phone numbers, hours, fees, and addresses must be copied exactly from a [D] page, with the page
  URL.
- Do not collect or report anything about individual inmates.

## Part A: verify what is published

Each county entry has facilityName, operatedBy, address, phone, overview, sections[{title, body,
sourceLabel, sourceUrl}], faq[], courts. Open contactSourceUrl and each distinct
sections[].sourceUrl once. For each, report: reachable or not; and any published statement that the
page now contradicts (quote the published text and what the page says). Do not list statements that
are confirmed; just count them. If the page is unreachable, say so; that is not an error in the
text.

## Part B: new local facts (the main goal)

Look for facts a family member of someone held in THIS county's jail could use and that are specific
to this county. Spend your effort where the published entry is thin (sections whose body says the
site "does not post" or "does not explain" something are the gaps to fill first). Good places to
look, in rough order:

1. The county government site: jail or detention page, clerk of court, court administration, county
   attorney/prosecutor, victim services, public defender, FAQ pages.
2. The state court system's page for this county or district: which court hears criminal cases,
   clerk's address/phone/hours, how to look up a case or court date for this county, how and where
   bail/bond is paid at the court, first-appearance schedule if posted.
3. The state public defender / indigent defense office that serves this county (office name,
   address, phone, how to apply).
4. The state jail-inspection or standards body (for example Texas Commission on Jail Standards,
   Minnesota DOC facility inspections, Iowa DOC jail inspection, Arkansas, Kansas, Ohio DRC Bureau
   of Adult Detention, South Carolina, Alabama, Oklahoma State Department of Health jail
   inspection): the facility's rated capacity, facility type/classification, date and result of the
   latest inspection, who operates it.
5. The sheriff's own pages if reachable: anything on visiting, phones, mail, money, bond, property,
   release, medical co-pay or booking fees, work release, that the published entry lacks.
6. State victim-notification (VINE/SAVIN) page confirming this county jail takes part, with the
   official registration route. Useful fact types: jail capacity and inspection date; who to call
   for what (jail vs. records vs. court clerk); where and when bond is paid and accepted forms of
   payment; court that arraigns and its schedule; clerk's office contact and hours; public defender
   office; property pickup rules; release hours; fees charged to inmates; local programs (work
   release, electronic monitoring) with how to apply; language or accessibility services; how to
   request jail records. Not useful: general statements true of every county, history, staff
   biographies, crime statistics, press releases.

## Output

Write a JSON file at the output path given to you: { "state/county-key": { "reachability": [{"url":
"...", "status": "ok|blocked|timeout|not-found|moved", "note": ""}], "contradictions":
[{"published": "<quote from entry>", "official": "<what the page says>", "url": "...", "level":
"D"}], "confirmedCount": <number of published statements you confirmed on a reachable page>,
"newFacts": [{"topic":
"court|bond|public-defender|capacity-inspection|visiting|phone|mail|money|property|release|fees|programs|records|victim-notification|contact|other",
"fact": "<one plain sentence or two, exact figures>", "sourceLabel": "<agency: page name>", "url":
"https://...", "level": "D|S", "readOn": "2027-01-02"}], "notFound":
["<topics you looked for and could not find on any official page>"] }, ... } Every county key in the
batch must be present even if you found nothing (empty arrays). Work through ALL counties in the
batch; do not stop early, and give the later counties the same effort as the first ones. Aim for
depth: several [D] new facts per county where official pages exist.

Final reply: per county one line (key: reachable pages / contradictions / new [D] facts), then
totals, then which official sites refused you.
