# Live ingest activation runbook

The repository now contains a guarded live worker, but it is intentionally not enabled by the
migration. The migration provisions the three audited Iowa source records as `verification_pending`,
with the adapter records disabled and publication approval off.

1. Apply migrations through the repository workflow so the customer does not need to open Neon:

   ```text
   GitHub → Actions → Apply database migrations → Run workflow → confirm: APPLY
   ```

   The workflow uses the existing customer `DATABASE_URL` repository secret. It validates the
   migration journal and applies append-only Drizzle migrations. If the workflow is unavailable, the
   same command can be run from a customer-controlled environment:

   ```text
   pnpm --filter @jail-atlas/database db:migrate
   ```

2. Run one dry-run per approved Iowa adapter. The dry-run reads source metadata from Neon, performs
   the network allowlist and parser checks, and does not write a custody snapshot:

   ```text
   INGEST_MODE=live
   INGEST_NETWORK_ACCESS=enabled
   INGEST_DATABASE_WRITES=disabled
   ALLOW_LIVE_SOURCE_FETCHES=true
   SOURCE_HOST_ALLOWLIST=inmates.dallascountyiowa.gov
   DATABASE_URL=<customer Neon URL>
   LIVE_SOURCE_ADAPTER_KEY=dallas-newworld-inmate-inquiry
   pnpm --filter @jail-atlas/ingest-worker dev -- run --dry-run
   ```

   Repeat with the Cedar and Black Hawk hostnames and adapter keys after their source pages pass the
   same check.

3. After a dry-run succeeds, approve the source without opening Neon:

   ```text
   GitHub → Actions → Approve live source → Run workflow
   adapter_key=<approved adapter key>
   state=<IA, MN, TX, AR, OK, MO, KS, AL, FL, GA, or SC>
   county_slug=<county slug>
   confirm=APPROVE
   ```

   This transaction marks the source healthy, enables its adapter, and publishes the county. Only
   run it after the source-specific dry-run and human review have passed.

   For the four audited Iowa sources, the worker can also run the checks sequentially in county
   order:

   ```text
   INGEST_MODE=live
   INGEST_NETWORK_ACCESS=enabled
   INGEST_DATABASE_WRITES=disabled
   ALLOW_LIVE_SOURCE_FETCHES=true
   SOURCE_HOST_ALLOWLIST=inmates.dallascountyiowa.gov,cedarcounty.iowa.gov,www.bhcso.org,sofiles.cerrogordo.gov,ww1.johnsoncountyiowa.gov,polkinmates.polkcountyiowa.gov,injail.wcicc.com,marshall-so-ia.zuercherportal.com,wapello-so-ia.zuercherportal.com,www.idacountysheriff.us
   DATABASE_URL=<customer Neon URL>
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=IA --dry-run
   ```

   Polk County is paused: its Current Inmate Listing answers from other networks, but its Akamai
   edge returns HTTP 403 to GitHub Actions runners within seconds of the per-person detail requests,
   and then refuses the list too. The adapter (`polk-county.ts`) and its source row stay in place
   and can be re-enabled in `live-state-runner.ts` if the refresh moves to a network the county
   accepts.

   Clinton County is paused the same way: its jail portal answers from other networks, but returns
   HTTP 403 to GitHub Actions runners on the first request, before any list is read. The adapter
   (`jail-portal.ts`, shared with Marshall and Wapello Counties) and its source row stay in place,
   unapproved.

   Mower is paused: on 2026-12-03 the county replaced its PDF roster with a ProPhoenix inmate search
   whose in-custody list includes people with past "Released Date" values, so current custody cannot
   be read from it reliably. Its adapter and guide stay in the repository.

   The state command is intentionally limited to Dallas, Cedar, Black Hawk, and the Ramsey, Stearns,
   Anoka, Mower, Wright, and Carlton Minnesota adapters until the remaining Iowa and Minnesota
   source contracts have approved adapters. A dry-run is allowed while the source rows are
   `verification_pending`; it never writes a snapshot or changes publication status.

   Ramsey can be checked with the public county open-data host:

   ```text
   INGEST_MODE=live
   INGEST_NETWORK_ACCESS=enabled
   INGEST_DATABASE_WRITES=disabled
   ALLOW_LIVE_SOURCE_FETCHES=true
   SOURCE_HOST_ALLOWLIST=opendata.ramseycountymn.gov,jailroster.stearnscountymn.gov,incustodysearch.co.anoka.mn.us,mower-sftp.co.mower.mn.us,www.wrightcountymn.gov,jailroster.co.carlton.mn.us,www.douglascountymn.gov,www.stlouiscountymn.gov,www.steelecountymn.gov,www3.crowwing.us,custody.renvillecountymn.gov,web1.co.ottertail.mn.us,inmatelocatorext.co.sherburne.mn.us,www2.kcmn.us,web1.washingtoncountymn.gov,dakotacountymn.gov,files.claycountymn.gov,www.winonaco.com,api.hennepincounty.gov,jailroster.hennepin.us,ftp.co.nobles.mn.us,api.correctionsrecordssearch.com,www.freeborncountymn.gov,cms5.revize.com,redwoodcounty-mn.gov,www.watonwancountymn.gov,map.co.clearwater.mn.us,s3.us-east-2.amazonaws.com,prophoenix.co.hubbard.mn.us,jail.kanabec.org,www.meekercountymn.gov,co.wilkin.mn.us
   DATABASE_URL=<customer Neon URL>
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=MN --dry-run
   ```

   Milam County, Texas can be checked against the official sheriff roster with:

   ```text
   SOURCE_HOST_ALLOWLIST=www.milamcountysherifftx.org
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=TX --dry-run
   ```

   The Texas sequence runs Milam, Kendall, Kleberg, Burleson, Tom Green, Angelina
   (`www.angelinacounty.net`), Robertson, Upshur, Washington, and Jefferson
   (`jeffersoncountytx.gov`, whose printed current inmate list is read by `jefferson-county-tx.ts`),
   Galveston (`p2c.galvestoncountytx.gov`, the Sheriff's P2C Inmate Inquiry, read with its own "All
   rows" list request by `galveston-county-tx.ts`; that list gives each person's primary charge
   only), and Potter (`public.pottercountysheriff.org`, the Spillman "Report of Prisoners with Their
   Offenses" PDF read by `potter-county-tx.ts`). Upshur and Washington read their jail portals
   through `jail-portal.ts`, shared with Marshall and Wapello Counties in Iowa. Burleson, Tom Green,
   and Robertson use the shared `sheriff-roster-site.ts` adapter, configured in `texas-rosters.ts`.
   Hutchinson is paused: its sheriff domain stopped resolving on 2026-09-30, and the county's
   replacement page is a hand-typed list headed "Recently Released Inmates", so it cannot be read as
   current custody. Its adapter and guide stay in the repository and can be re-enabled in
   `live-state-runner.ts` if a reliable roster returns.

   Arkansas runs Jefferson, Logan, Greene, Cleburne, Faulkner, Hot Spring, Baxter, St. Francis,
   Mississippi, Randolph, Hempstead, Izard, Cross, Carroll, and Poinsett through one shared adapter
   (`sheriff-roster-site.ts`, configured in `arkansas-rosters.ts`). Jefferson, Logan, Mississippi,
   Randolph, Hempstead, and Izard use the `roster.php?grp=` layout; Greene, Cleburne, Faulkner, Hot
   Spring, Baxter, St. Francis, Cross, Carroll, and Poinsett use
   `/inmate-roster/filters/current/...` paths and only the current view is read. Every crawl must
   collect exactly the count in the page's "Inmate Roster (N)" heading or the county fails closed.
   The Sharp, Stone, Lonoke, Independence, Dallas, Newton, and Searcy County rosters are hosted by
   their roster service at `www.myr2m.com` and read by `myr2m-roster.ts`, which pages with ASP.NET
   form posts (the only source allowed to POST) and must match both the "shown out of N total" line
   and the roster's name list. Sebastian County's NewWorld inmate inquiry
   (`inmate.sebastiancountyar.gov`, `sebastian-county-ar.ts`) is read like Dallas County, Iowa: the
   in-custody list, then each person's detail page for the current booking's charges:

   ```text
   SOURCE_HOST_ALLOWLIST=www.jeffcoso.org,www.loganso.com,www.greenesoar.gov,www.cleburnearso.gov,www.fcso.ar.gov,www.hotspringcountysoar.gov,www.baxtercountysheriff.com,www.stfranciscountysheriff.org,www.mississippicountysheriffar.org,www.randolphcountysheriff.org,www.hempsteadcountysheriff.org,www.izardcountysheriff.org,www.crosscountysheriff.org,www.carrollcountysheriffar.gov,www.poinsettsheriffar.gov,www.myr2m.com,inmate.sebastiancountyar.gov
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=AR --dry-run
   ```

   Oklahoma runs Wagoner, Lincoln, Pawnee, Seminole, Carter, Canadian, Sequoyah, Muskogee, Ottawa,
   Love, Greer, Major, Jackson, Custer, Craig, Noble, and Washington, which read the JSON endpoints
   behind each sheriff's inmate search (`/dmxConnect/api/Booking/`). For all seventeen, the list
   total must match its rows and a second official ID list must name the same people. Wagoner,
   Canadian, Sequoyah, Jackson, and Craig also fetch each booking's detail for its charges and check
   it against the list entry (the Canadian, Sequoyah, and Jackson details also carry the booking
   number and must show no release date); the Lincoln, Pawnee, Seminole, Carter, Muskogee, Ottawa,
   Love, Greer, Major, Custer, and Noble lists already carry the charges and must show no release
   dates, and the Washington list carries the charges with no release date field. On a mismatch the
   crawl restarts (up to three times) and then fails closed:

   ```text
   SOURCE_HOST_ALLOWLIST=www.wagonercountyso.org,lincolncountysheriffok.gov,www.pawneecountysook.gov,www.seminolecosheriff.com,www.cartercountysheriff.us,ccsheriff.net,scsok.org,www.muskogeeso.org,www.ottawacountysook.gov,www.lovecosheriff.com,www.greercountysheriff.org,www.majorcosheriff.com,www.jacksoncountyso.com,custercountysheriffok.gov,craigcountyso.com,www.noblecosook.gov,www.washingtoncosheriff.com,www.mayessheriff.org
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=OK --dry-run
   ```

   Mayes County uses the shared sheriff roster template (`roster.php`), configured in
   `oklahoma-rosters.ts`, and runs in the same Oklahoma batch.

   Missouri runs Crawford, Camden, Polk, Benton, Stone, Lawrence, Lewis, Morgan, Andrew, Callaway,
   Saline, Cape Girardeau, and Caldwell through the shared sheriff roster adapter
   (`sheriff-roster-site.ts`, configured in `missouri-rosters.ts`). Saline's charge lines end with
   the bond amount and type, which the adapter removes, and Cape Girardeau wraps long charges with a
   plain line break, which is read as a space. Crawford, Camden, Polk, Stone, Lawrence, Morgan, and
   Andrew use the `roster.php?grp=` layout; Benton and Lewis use
   `/inmate-roster/filters/current/...` paths. Every crawl must collect exactly the count in the
   page's "Inmate Roster (N)" heading or the county fails closed:

   ```text
   SOURCE_HOST_ALLOWLIST=www.crawfordcountyso.org,www.camdencountymosheriff.org,www.polkcountymosheriff.org,www.bentoncountysheriffmo.org,www.stonecountymosheriff.com,www.lawrencecosheriff.com,www.lewiscosheriff.org,www.morgancountymoso.org,www.andrewcountysheriff.org,www.callawaysheriff.org,www.salinecountysheriff.com,www.capecountysheriff.org,www.caldwellcosdmo.gov
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=MO --dry-run
   ```

   Kansas runs Bourbon, Coffey, Atchison, Leavenworth, Jefferson, Woodson, Cherokee, and Labette
   through the same shared sheriff roster adapter, configured in `kansas-rosters.ts`; Woodson uses
   the `roster.php?grp=` layout and the rest use `/inmate-roster/filters/current/...` paths, and all
   must collect exactly the "Inmate Roster (N)" count. Labette's cards list no charges, so its
   charges are read from each person's profile page:

   ```text
   SOURCE_HOST_ALLOWLIST=www.bourboncountysheriffks.org,www.coffeycountysheriff.org,www.atcosheriffks.org,www.lvsheriff.org,www.jeffersoncountykssheriff.com,www.woodsonsheriff.com,www.cherokeecountykssheriff.com,www.jasoks.org,www.brownso.org,nemahasoks.gov,www.labettecountykssheriff.org
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=KS --dry-run
   ```

   Jackson, Brown, and Nemaha counties publish their rosters as paged WordPress lists
   (`www.jasoks.org`, `www.brownso.org`, `nemahasoks.gov`), read by `toolset-jail-roster.ts`. The
   crawl follows the list's own Next links, and the people it collects must match the page's "Number
   of Inmates" count, or the county fails closed. It runs in the same Kansas batch.

   Alabama runs Franklin, Chilton, St. Clair, Jackson, Marshall, Marion, DeKalb, Elmore, Cherokee,
   Colbert, and Pickens counties through the same shared sheriff roster adapter, configured in
   `alabama-rosters.ts`. Franklin and Chilton use the `roster.php?grp=` layout and the others the
   `/inmate-roster/filters/current/...` paths; each must collect exactly the "Inmate Roster (N)"
   count. Mobile County's Metro Jail publishes a single "Current Inmates" report
   (`all.mobileso.com`, `mobile-county-al.ts`); the download must be complete and list at least 200
   people:

   ```text
   SOURCE_HOST_ALLOWLIST=www.franklinsheriff.org,www.chiltoncountyso.org,www.stclairsheriff.org,www.jacksoncountysheriffal.org,www.marshallso.org,www.marionsoal.com,www.dekalbcountysheriff.org,all.mobileso.com,www.elmoreso.com,www.cherokeecountyalsheriff.com,www.colbertsheriff.net,www.pcsoal.org
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=AL --dry-run
   ```

   Florida runs Walton and Flagler counties through `newworld-inquiry.ts`, which reads a NewWorld
   "Inmate Inquiry" with its In Custody filter: every list page, then each person's detail page,
   keeping the charges on the booking that has no release date. Walton's server starts failing after
   about 170 back-to-back reads and now and then drops a connection, so the adapter pauses half a
   second between its requests and reads a page again (up to 10 times a run) after a dropped
   connection or 5xx answer; a block (401, 403, 429) still fails the county:

   ```text
   SOURCE_HOST_ALLOWLIST=nwscorrections.waltonso.org,nwwebcad.fcpsn.org
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=FL --dry-run
   ```

   Georgia runs Cherokee County through `cherokee-county-ga.ts`, which reads the Sheriff's Jail
   Inmate List page: the page carries everyone in the Adult Detention Center and every charge as two
   JSON arrays joined on the booking ID, and the adapter accepts only the page's unfiltered view.
   Athens-Clarke County is read by `athens-clarke-county-ga.ts` from the county's current prisoner
   listing, which shows each person's first charge only. Douglas and Houston Counties read their
   jail portals through `jail-portal.ts`, like Upshur and Washington in Texas:

   ```text
   SOURCE_HOST_ALLOWLIST=sheriff.cherokeecountyga.gov,douglas-so-ga.zuercherportal.com,enigma.accgov.com,houston-so-ga.zuercherportal.com,catoosa-so-ga.zuercherportal.com,toombs-so-ga.zuercherportal.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=GA --dry-run
   ```

   South Carolina runs Anderson, Pickens, Oconee, Laurens, Union, and Colleton Counties through
   their Zuercher jail portals, read by `jail-portal.ts`:

   ```text
   SOURCE_HOST_ALLOWLIST=anderson-so-sc.zuercherportal.com,pickens-so-sc.zuercherportal.com,oconee-so-sc.zuercherportal.com,laurens-911-sc.zuercherportal.com,union-so-sc.zuercherportal.com,colleton-so-sc.zuercherportal.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=SC --dry-run
   ```

   Ohio runs Clermont County through the Sheriff's jail inmate search page
   (`clermont-county-oh.ts`), Licking County through the Sheriff's active inmate listing
   (`licking-county-oh.ts`), Lake County through the newest daily in-custody report PDF
   (`lake-county-oh.ts`, about 20 MB), Tuscarawas County through the current inmates report PDF
   (`tuscarawas-county-oh.ts`), Knox County through the jail roster PDF's full charges column
   (`knox-county-oh.ts`), and Ashland and Paulding counties through their jail portals
   (`jail-portal.ts`):

   ```text
   SOURCE_HOST_ALLOWLIST=clermontsheriff.org,apps.lickingcounty.gov,webapps.lakecountyohio.gov,cms3.revize.com,www.clerkofcourts.co.knox.oh.us,ashland-so-oh.zuercherportal.com,paulding-so-oh.zuercherportal.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=OH --dry-run
   ```

   Illinois runs Menard County through its jail portal (`jail-portal.ts`):

   ```text
   SOURCE_HOST_ALLOWLIST=menard-911-il.zuercherportal.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=IL --dry-run
   ```

   North Carolina runs Catawba County through the Sheriff's Who's in Jail page
   (`catawba-county-nc.ts`):

   ```text
   SOURCE_HOST_ALLOWLIST=injail.catawbacountync.gov
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=NC --dry-run
   ```

   Tennessee runs Fayette County through the shared jail-portal adapter:

   ```text
   SOURCE_HOST_ALLOWLIST=fayette-911-tn.zuercherportal.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=TN --dry-run
   ```

   Kentucky runs Grayson County through the Detention Center's inmate listing files
   (`grayson-county-ky.ts`):

   ```text
   SOURCE_HOST_ALLOWLIST=jms.combinedpublic.net
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=KY --dry-run
   ```

   Indiana runs Jefferson and Wayne counties through the shared jail-portal adapter:

   ```text
   SOURCE_HOST_ALLOWLIST=jefferson-911-in.zuercherportal.com,wayne-so-in.zuercherportal.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=IN --dry-run
   ```

   Louisiana runs St. Charles, St. John the Baptist, Iberville, and Assumption parishes through the
   shared jail-portal adapter:

   ```text
   SOURCE_HOST_ALLOWLIST=stcharles-so-la.zuercherportal.com,stjohn-so-la.zuercherportal.com,iberville-911-la.zuercherportal.com,portal.la-assumption-so.centralsquarecloud.com
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=LA --dry-run
   ```

   Wisconsin runs Dunn County through its own adapter, which reads the county's listing page and,
   ten seconds later, the day's PDF:

   ```text
   SOURCE_HOST_ALLOWLIST=dunncountywi.gov
   pnpm --filter @jail-atlas/ingest-worker dev -- run --state=WI --dry-run
   ```

4. Review the dry-run output and the source evidence. Only then run the `Approve live source`
   workflow for that specific adapter. The workflow performs the approval transaction with the
   customer-owned `DATABASE_URL`; no one needs to open Neon or paste SQL:

   ```text
   GitHub → Actions → Approve live source → Run workflow
   adapter_key=<approved adapter key>
   state=<IA, MN, TX, AR, OK, MO, KS, AL, FL, GA, or SC>
   county_slug=<county slug>
   confirm=APPROVE
   ```

   The workflow marks the source healthy, enables its adapter, and publishes the county in one
   transaction. It refuses to run unless the explicit `APPROVE` confirmation is supplied.

5. Run the write-enabled job for that one adapter:

   ```text
   INGEST_MODE=live
   INGEST_NETWORK_ACCESS=enabled
   INGEST_DATABASE_WRITES=enabled
   ALLOW_LIVE_SOURCE_FETCHES=true
   SOURCE_HOST_ALLOWLIST=inmates.dallascountyiowa.gov
   DATABASE_URL=<customer Neon URL>
   LIVE_SOURCE_ADAPTER_KEY=dallas-newworld-inmate-inquiry
   pnpm --filter @jail-atlas/ingest-worker dev -- run
   ```

The worker records a failed run without replacing the last successful snapshot. It runs only the
adapter named by `LIVE_SOURCE_ADAPTER_KEY`; scheduling Iowa counties one by one is therefore a
workflow concern. Each state runs twice a day, 12 hours apart: Iowa at 00:00 and 12:00 UTC,
Minnesota at 06:00 and 18:00, Texas at 03:00 and 15:00, Arkansas at 09:00 and 21:00, and Oklahoma at
01:00 and 13:00. The approved county adapters run sequentially inside each slot, and a county that
fails is tried once more, three minutes after the first pass, before the run is reported.

## Retry from another runner

Some sources refuse or ignore one runner's address and answer the next one (the shared roster.php
host and some Cloudflare-fronted sheriff sites do this to whole states at a time). After every state
has run, the `Retry network failures from another runner` job reads again, one by one, each county
whose last failure was a time-out, a dropped connection, or HTTP 403, 415, 429, or 5xx. It makes up
to three attempts, each from a new runner and only for the counties still failing. Parser and policy
failures are not retried. The cache purge waits for this job. A run whose first pass failed still
ends as failed, even when the retry fixed every county; the retry job's summary shows the final
result for those counties.

## Failure log

Every live-ingest run writes a per-county result table to its job summary. Scheduled and `write`
runs also add a comment to the open GitHub issue labelled `ingest-log` ("Ingest health log") when
any county fails or the run stops before a county completes. The comment names the state, each
failed adapter, its failure stage and code, and links the run. Successful runs are not logged, so an
issue with no new comments means every county refreshed. The workflow creates the issue on the first
failure.
