# Production coverage plan

This is the proposed launch set for the customer product: five Iowa counties and five Minnesota
counties. The county list is an editorial and source-audit plan, not a declaration that live custody
data is already approved for publication. Ramsey is the first Minnesota source with a keyless public
official data contract; the fifth Minnesota county remains intentionally unselected until its
official source passes the same audit.

## Iowa

| County      | Official source to audit                                                                                                        | Status                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Dallas      | [Dallas County Inmate Inquiry](https://inmates.dallascountyiowa.gov/NewWorld.InmateInquiry/dallas?InCustody=True)               | Existing adapter prepared; live execution still gated |
| Cedar       | [Cedar County Sheriff inmate roster](https://cedarcounty.iowa.gov/sheriff/inmate_roster/)                                       | Source audit pending                                  |
| Polk        | [Polk County Jail and Arrest Information](https://www.polkcountyiowa.gov/county-sheriff/detention/jail-and-arrest-information/) | Paused: blocks GitHub runners (HTTP 403)              |
| Linn        | [Linn County Law and Public Safety](https://www.linncountyiowa.gov/160/9061/Law-Public-Safety)                                  | Source audit pending                                  |
| Black Hawk  | [Black Hawk County Who's In Jail](https://www.bhcso.org/whos-in-jail)                                                           | Source audit pending                                  |
| Cerro Gordo | [Cerro Gordo County jail population report](https://sofiles.cerrogordo.gov/inmate_report/)                                      | Adapter tested; production approval pending           |
| Johnson     | [Johnson County Sheriff jail roster](https://ww1.johnsoncountyiowa.gov/Sheriff/jailroster/list)                                 | Adapter tested; production approval pending           |
| Woodbury    | [Woodbury County In Jail Search](https://injail.wcicc.com/)                                                                     | Adapter tested; production approval pending           |
| Clinton     | [Clinton County Jail portal](https://portal.ia-clinton-so.centralsquarecloud.com/inmates)                                       | Paused: blocks GitHub runners (HTTP 403)              |
| Marshall    | [Marshall County Jail portal](https://marshall-so-ia.zuercherportal.com/#/inmates)                                              | Adapter tested; production approval pending           |
| Wapello     | [Wapello County Jail portal](https://wapello-so-ia.zuercherportal.com/#/inmates)                                                | Adapter tested; production approval pending           |
| Ida         | [Ida County Sheriff inmate roster](https://www.idacountysheriff.us/inmate-roster/filters/current/booking_time=desc/1)           | Adapter tested; production approval pending           |

## Minnesota

Minnesota is the proposed second state because five county-level official sources are identifiable
and expose a useful combination of current-custody, roster, and jail-list views. Each still needs a
source-specific parser contract and a human review packet.

| County     | Official source to audit                                                                                                                            | Status                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Ramsey     | [Ramsey County Adult Detention Center roster](https://opendata.ramseycountymn.gov/stories/s/Ramsey-County-Adult-Detention-Center-Roster/xs99-2bse/) | Adapter tested; production approval pending      |
| Stearns    | [Stearns County current jail roster](http://jailroster.stearnscountymn.gov/Current)                                                                 | Reference connector exists; source audit pending |
| Anoka      | [Anoka County inmate locator](https://www.anokacountymn.gov/727/Inmate-Locator)                                                                     | Source audit pending                             |
| Washington | [Washington County Adult Inmate Roster Report](https://washingtoncountymn.gov/3214/Inmate-Information)                                              | Adapter tested; production approval pending      |
| Dakota     | [Dakota County Jail Inmate Search](https://dakotacountymn.gov/residents/public-safety-justice/jail/inmate-search)                                   | Adapter tested; production approval pending      |
| Clay       | [Clay County Inmate Roster](https://claycountymn.gov/1454/Inmate-Roster)                                                                            | Adapter tested; production approval pending      |
| Winona     | [Winona County Detention Center](https://www.winonacounty.gov/314/Jail)                                                                             | Adapter tested; production approval pending      |
| Hennepin   | [Hennepin County Jail Roster](https://jailroster.hennepin.us/)                                                                                      | Adapter tested; production approval pending      |
| Nobles     | [Nobles County Inmate Listing](https://www.co.nobles.mn.us/departments/sheriff/inmate-listing/)                                                     | Adapter tested; production approval pending      |
| Benton     | [Benton County Jail Division](https://www.bentoncountymn.gov/220/Jail-Division)                                                                     | Adapter tested; production approval pending      |
| Freeborn   | [Freeborn County Adult Detention Center](https://www.freeborncountymn.gov/296/Adult-Detention-Center)                                               | Adapter tested; production approval pending      |
| Cottonwood | [Cottonwood County Jail](https://www.cottonwoodcountymn.gov/departments/courts___legal/sheriff/jail.php)                                            | Adapter tested; production approval pending      |
| Redwood    | [Redwood County Sheriff's Office](https://redwoodcounty-mn.gov/departments/sheriffs-office/)                                                        | Adapter tested; production approval pending      |
| Clearwater | [Clearwater County Inmate List](https://clearwatercountymn.gov/inmate-list)                                                                         | Adapter tested; production approval pending      |
| Roseau     | [Roseau County Current Inmate List](https://www.roseaucountymn.gov/offices/sheriff/index.php)                                                       | Adapter tested; production approval pending      |
| Hubbard    | [Hubbard County Inmate Locator](https://prophoenix.co.hubbard.mn.us/InmateLocator/)                                                                 | Adapter tested; production approval pending      |
| Kanabec    | [Kanabec County Inmate Locator](https://jail.kanabec.org/inmatelocator/)                                                                            | Adapter tested; production approval pending      |
| Meeker     | [Meeker County Jail Roster (PDF)](https://www.meekercountymn.gov/306/Jail-Roster-PDF)                                                               | Adapter tested; production approval pending      |
| Wilkin     | [Wilkin County In Custody Report](https://co.wilkin.mn.us/jail/custody.html)                                                                        | Adapter tested; production approval pending      |
| Watonwan   | [Watonwan County Jail Roster](https://www.watonwancountymn.gov/DocumentCenter/View/67/Jail-Roster)                                                  | Adapter tested; production approval pending      |
| Wright     | [Wright County Jail Census](https://www.wrightcountymn.gov/DocumentCenter/View/13203/Jail-Census)                                                   | Adapter tested; production approval pending      |
| Carlton    | [Carlton County jail roster](https://jailroster.co.carlton.mn.us/CCJ_Jail_Roster.pdf)                                                               | Adapter tested; production approval pending      |
| Douglas    | [Douglas County inmate roster](https://www.douglascountymn.gov/inmate-roster)                                                                       | Adapter tested; production approval pending      |
| St. Louis  | [St. Louis County jail roster](https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/jail-roster)                                            | Adapter tested; production approval pending      |
| Steele     | [Steele County inmate roster](https://www.steelecountymn.gov/Sheriff/Inmate_Roster.pdf)                                                             | Adapter tested; production approval pending      |
| Crow Wing  | [Crow Wing County in-custody list](https://www.crowwing.gov/1747/In-Custody-List)                                                                   | Adapter tested; production approval pending      |
| Renville   | [Renville County inmate list](https://www.renvillecountymn.gov/sheriff/divisions/jail/)                                                             | Adapter tested; production approval pending      |
| Otter Tail | [Otter Tail County Jail In Custody List](https://ottertailcounty.gov/public-safety-law/detention/jail-in-custody-list/)                             | Adapter tested; production approval pending      |
| Sherburne  | [Sherburne County Jail inmate search](https://www.co.sherburne.mn.us/903/Inmate-Search)                                                             | Adapter tested; production approval pending      |
| Kandiyohi  | [Kandiyohi County Jail In Custody List](https://www.kcmn.us/departments/sheriff/departments/jail.php)                                               | Adapter tested; production approval pending      |
| TBD        | An additional official Minnesota county source will be selected after audit                                                                         | Intentionally unselected                         |

## Arkansas

Arkansas was added on 2026-10-04. Each county below has an official sheriff roster and official
pages covering visiting, deposits, mail, and bonds. Arkansas County, Hempstead, and Izard also run
the same roster software but were left out because their sites do not publish all four.

| County       | Official source                                                                                                                       | Status                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Jefferson    | [Jefferson County Sheriff inmate roster](https://www.jeffcoso.org/roster.php)                                                         | Adapter tested; production approval pending |
| Logan        | [Logan County Sheriff inmate roster](https://www.loganso.com/roster.php)                                                              | Adapter tested; production approval pending |
| Greene       | [Greene County Sheriff current roster](https://www.greenesoar.gov/inmate-roster/filters/current/booking_time=desc/1)                  | Adapter tested; production approval pending |
| Cleburne     | [Cleburne County Sheriff current roster](https://www.cleburnearso.gov/inmate-roster/filters/current/booking_time=desc/1)              | Adapter tested; production approval pending |
| Faulkner     | [Faulkner County Sheriff current roster](https://www.fcso.ar.gov/inmate-roster/filters/current/booking_time=desc/1)                   | Adapter tested; production approval pending |
| Hot Spring   | [Hot Spring County Sheriff current roster](https://www.hotspringcountysoar.gov/inmate-roster/filters/current/booking_time=desc/1)     | Adapter tested; production approval pending |
| Baxter       | [Baxter County Sheriff current roster](https://www.baxtercountysheriff.com/inmate-roster/filters/current/booking_time=desc/1)         | Adapter tested; production approval pending |
| St. Francis  | [St. Francis County Sheriff current roster](https://www.stfranciscountysheriff.org/inmate-roster/filters/current/booking_time=desc/1) | Adapter tested; production approval pending |
| Mississippi  | [Mississippi County Sheriff inmate roster](https://www.mississippicountysheriffar.org/roster.php)                                     | Adapter tested; production approval pending |
| Randolph     | [Randolph County Sheriff inmate roster](https://www.randolphcountysheriff.org/roster.php)                                             | Adapter tested; production approval pending |
| Hempstead    | [Hempstead County Sheriff inmate roster](https://www.hempsteadcountysheriff.org/roster.php)                                           | Adapter tested; production approval pending |
| Izard        | [Izard County Sheriff inmate roster](https://www.izardcountysheriff.org/roster.php)                                                   | Adapter tested; production approval pending |
| Cross        | [Cross County Sheriff inmate roster](https://www.crosscountysheriff.org/inmate-roster/filters/current/booking_time=desc/1)            | Adapter tested; production approval pending |
| Carroll      | [Carroll County Sheriff inmate roster](https://www.carrollcountysheriffar.gov/inmate-roster/filters/current/booking_time=desc/1)      | Adapter tested; production approval pending |
| Poinsett     | [Poinsett County Sheriff inmate roster](https://www.poinsettsheriffar.gov/inmate-roster/filters/current/booking_time=desc/1)          | Adapter tested; production approval pending |
| Sharp        | [Sharp County Sheriff inmate roster](https://www.myr2m.com/sharpcoroster/)                                                            | Adapter tested; production approval pending |
| Stone        | [Stone County Sheriff inmate roster](https://www.myr2m.com/stonecoroster/)                                                            | Adapter tested; production approval pending |
| Lonoke       | [Lonoke County Sheriff inmate roster](https://www.myr2m.com/lonokecoroster/)                                                          | Adapter tested; production approval pending |
| Independence | [Independence County Sheriff jail roster](https://www.myr2m.com/IndependenceCoRoster/)                                                | Adapter tested; production approval pending |
| Dallas       | [Dallas County Sheriff inmate roster](https://www.myr2m.com/DallasCoRoster/)                                                          | Adapter tested; production approval pending |
| Newton       | [Newton County Sheriff inmate roster](https://www.myr2m.com/NewtonCoRoster/)                                                          | Adapter tested; production approval pending |
| Searcy       | [Searcy County Sheriff inmate roster](https://www.myr2m.com/SearcyCoRoster/)                                                          | Adapter tested; production approval pending |
| Pulaski      | [Pulaski County Regional Detention Facility inmate roster](https://correctionsrecordssearch.com/arpulaskicounty)                      | Adapter tested; production approval pending |
| Sebastian    | [Sebastian County Sheriff inmate inquiry](https://inmate.sebastiancountyar.gov/NewWorld.InmateInquiry/AR0660000?InCustody=True)       | Adapter tested; production approval pending |

## Oklahoma

Oklahoma was added on 2026-10-09.

| County     | Official source                                                                              | Status                                      |
| ---------- | -------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Wagoner    | [Wagoner County Sheriff inmate search](https://www.wagonercountyso.org/inmate-search)        | Adapter tested; production approval pending |
| Lincoln    | [Lincoln County Sheriff inmate search](https://lincolncountysheriffok.gov/inmate-search)     | Adapter tested; production approval pending |
| Pawnee     | [Pawnee County Sheriff inmate search](https://www.pawneecountysook.gov/inmate-search)        | Adapter tested; production approval pending |
| Seminole   | [Seminole County Sheriff inmate search](https://www.seminolecosheriff.com/inmate-search)     | Adapter tested; production approval pending |
| Carter     | [Carter County Sheriff inmate search](https://www.cartercountysheriff.us/inmate-search)      | Adapter tested; production approval pending |
| Canadian   | [Canadian County Sheriff inmate search](https://ccsheriff.net/inmate-search)                 | Adapter tested; production approval pending |
| Sequoyah   | [Sequoyah County Sheriff inmate search](https://scsok.org/inmate-search)                     | Adapter tested; production approval pending |
| Muskogee   | [Muskogee County Sheriff inmate search](https://www.muskogeeso.org/inmate-search)            | Adapter tested; production approval pending |
| Ottawa     | [Ottawa County Sheriff inmate search](https://www.ottawacountysook.gov/inmate-search)        | Adapter tested; production approval pending |
| Love       | [Love County Sheriff inmate search](https://www.lovecosheriff.com/inmate-search)             | Adapter tested; production approval pending |
| Greer      | [Greer County Sheriff inmate search](https://www.greercountysheriff.org/inmate-search)       | Adapter tested; production approval pending |
| Major      | [Major County Sheriff inmate search](https://www.majorcosheriff.com/inmate-search)           | Adapter tested; production approval pending |
| Jackson    | [Jackson County Sheriff inmate search](https://www.jacksoncountyso.com/inmate-search)        | Adapter tested; production approval pending |
| Custer     | [Custer County Sheriff inmate search](https://custercountysheriffok.gov/inmate-search)       | Adapter tested; production approval pending |
| Craig      | [Craig County Sheriff inmate search](https://craigcountyso.com/inmate-search)                | Adapter tested; production approval pending |
| Noble      | [Noble County Sheriff inmate search](https://www.noblecosook.gov/inmate-search)              | Adapter tested; production approval pending |
| Washington | [Washington County Sheriff inmate search](https://www.washingtoncosheriff.com/inmate-search) | Adapter tested; production approval pending |
| Mayes      | [Mayes County Sheriff inmate roster](https://www.mayessheriff.org/roster.php)                | Adapter tested; production approval pending |

## Missouri

Missouri counties run on the same sheriff roster software as several Arkansas and Texas counties, so
they read through the shared `sheriff-roster-site.ts` adapter.

| County         | Official source                                                                                                                    | Status                                      |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Crawford       | [Crawford County Sheriff inmate roster](https://www.crawfordcountyso.org/roster.php)                                               | Adapter tested; production approval pending |
| Camden         | [Camden County Sheriff inmate roster](https://www.camdencountymosheriff.org/roster.php)                                            | Adapter tested; production approval pending |
| Polk           | [Polk County Sheriff inmate roster](https://www.polkcountymosheriff.org/roster.php)                                                | Adapter tested; production approval pending |
| Benton         | [Benton County Sheriff inmate roster](https://www.bentoncountysheriffmo.org/inmate-roster/filters/current/booking_time=desc/1)     | Adapter tested; production approval pending |
| Stone          | [Stone County Sheriff inmate roster](https://www.stonecountymosheriff.com/roster.php)                                              | Adapter tested; production approval pending |
| Lawrence       | [Lawrence County Sheriff inmate roster](https://www.lawrencecosheriff.com/roster.php)                                              | Adapter tested; production approval pending |
| Lewis          | [Lewis County Sheriff inmate roster](https://www.lewiscosheriff.org/inmate-roster/filters/current/booking_time=desc/1)             | Adapter tested; production approval pending |
| Morgan         | [Morgan County Sheriff inmate roster](https://www.morgancountymoso.org/roster.php)                                                 | Adapter tested; production approval pending |
| Andrew         | [Andrew County Sheriff inmate roster](https://www.andrewcountysheriff.org/roster.php)                                              | Adapter tested; production approval pending |
| Callaway       | [Callaway County Sheriff inmate roster](https://www.callawaysheriff.org/roster.php)                                                | Adapter tested; production approval pending |
| Saline         | [Saline County Sheriff inmate roster](https://www.salinecountysheriff.com/roster.php)                                              | Adapter tested; production approval pending |
| Cape Girardeau | [Cape Girardeau County Sheriff inmate roster](https://www.capecountysheriff.org/inmate-roster/filters/current/booking_time=desc/1) | Adapter tested; production approval pending |
| Caldwell       | [Caldwell County Sheriff inmate roster](https://www.caldwellcosdmo.gov/inmate-roster/filters/current/booking_time=desc/1)          | Adapter tested; production approval pending |

## Kansas

Kansas was added on 2026-11-02. Its counties use the same sheriff roster software as the Missouri,
Arkansas, and Texas counties above.

| County      | Official source                                                                                                                      | Status                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Bourbon     | [Bourbon County Sheriff inmate roster](https://www.bourboncountysheriffks.org/inmate-roster/filters/current/booking_time=desc/1)     | Adapter tested; production approval pending |
| Coffey      | [Coffey County Sheriff inmate roster](https://www.coffeycountysheriff.org/inmate-roster/filters/current/booking_time=desc/1)         | Adapter tested; production approval pending |
| Atchison    | [Atchison County Sheriff inmate roster](https://www.atcosheriffks.org/inmate-roster/filters/current/booking_time=desc/1)             | Adapter tested; production approval pending |
| Leavenworth | [Leavenworth County Sheriff inmate roster](https://www.lvsheriff.org/inmate-roster/filters/current/booking_time=desc/1)              | Adapter tested; production approval pending |
| Jefferson   | [Jefferson County Sheriff inmate roster](https://www.jeffersoncountykssheriff.com/inmate-roster/filters/current/booking_time=desc/1) | Adapter tested; production approval pending |
| Woodson     | [Woodson County Sheriff inmate roster](https://www.woodsonsheriff.com/roster.php)                                                    | Adapter tested; production approval pending |
| Cherokee    | [Cherokee County Sheriff inmate roster](https://www.cherokeecountykssheriff.com/inmate-roster/filters/current/booking_time=desc/1)   | Adapter tested; production approval pending |
| Labette     | [Labette County Sheriff inmate roster](https://www.labettecountykssheriff.org/inmate-roster/filters/current/booking_time=desc/1)     | Adapter tested; production approval pending |
| Jackson     | [Jackson County Sheriff jail roster](https://www.jasoks.org/agency-data/jail-roster/)                                                | Adapter tested; production approval pending |
| Brown       | [Brown County Sheriff jail roster](https://www.brownso.org/agency-data/jail-roster/)                                                 | Adapter tested; production approval pending |
| Nemaha      | [Nemaha County Sheriff jail roster](https://nemahasoks.gov/jail/jail-roster/)                                                        | Adapter tested; production approval pending |

## Alabama

Alabama was added on 2026-11-07. Its counties use the same sheriff roster software as the Missouri,
Kansas, Arkansas, and Texas counties above.

| County    | Official source                                                                                                                  | Status                                      |
| --------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Franklin  | [Franklin County Sheriff inmate roster](https://www.franklinsheriff.org/roster.php)                                              | Adapter tested; production approval pending |
| Chilton   | [Chilton County Sheriff inmate roster](https://www.chiltoncountyso.org/roster.php)                                               | Adapter tested; production approval pending |
| St. Clair | [St. Clair County Sheriff inmate roster](https://www.stclairsheriff.org/inmate-roster/filters/current/booking_time=desc/1)       | Adapter tested; production approval pending |
| Jackson   | [Jackson County Sheriff inmate roster](https://www.jacksoncountysheriffal.org/inmate-roster/filters/current/booking_time=desc/1) | Adapter tested; production approval pending |
| Marshall  | [Marshall County Sheriff inmate roster](https://www.marshallso.org/inmate-roster/filters/current/booking_time=desc/1)            | Adapter tested; production approval pending |
| Marion    | [Marion County Sheriff inmate roster](https://www.marionsoal.com/inmate-roster/filters/current/booking_time=desc/1)              | Adapter tested; production approval pending |
| DeKalb    | [DeKalb County Sheriff inmate roster](https://www.dekalbcountysheriff.org/inmate-roster/filters/current/booking_time=desc/1)     | Adapter tested; production approval pending |
| Mobile    | [Mobile County Sheriff current inmates report](https://all.mobileso.com/OthReports/CurrentInmates.aspx)                          | Adapter tested; production approval pending |
| Elmore    | [Elmore County Sheriff inmate roster](https://www.elmoreso.com/inmate-roster/filters/current/booking_time=desc/1)                | Adapter tested; production approval pending |
| Cherokee  | [Cherokee County Sheriff inmate roster](https://www.cherokeecountyalsheriff.com/roster.php)                                      | Adapter tested; production approval pending |
| Colbert   | [Colbert County Sheriff inmate roster](https://www.colbertsheriff.net/roster.php)                                                | Adapter tested; production approval pending |
| Pickens   | [Pickens County Sheriff inmate roster](https://www.pcsoal.org/roster.php)                                                        | Adapter tested; production approval pending |

## Florida

Florida was added on 2026-11-16. Its counties publish a NewWorld Inmate Inquiry; the list is read
with its In Custody filter, and charges come from each person's current booking.

| County  | Official source                                                                                                               | Status                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Walton  | [Walton County Sheriff inmate search](https://nwscorrections.waltonso.org/NewWorld.InMateInquiry/WaltonCounty?InCustody=True) | Adapter tested; production approval pending |
| Flagler | [Flagler County Sheriff inmate search](https://nwwebcad.fcpsn.org/NewWorld.InmateInquiry/FL0180000?InCustody=True)            | Adapter tested; production approval pending |

## Georgia

Georgia was added on 2026-11-29, after the nine earlier states had no counties left that pass the
source rules. Cherokee County publishes its whole jail list on one page; Douglas County links a jail
portal.

| County        | Official source                                                                                                    | Status                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Cherokee      | [Cherokee Sheriff jail inmate list](https://sheriff.cherokeecountyga.gov/jaillist/inmate-search-report.php)        | Adapter tested; production approval pending |
| Douglas       | [Douglas County Jail portal](https://douglas-so-ga.zuercherportal.com/#/inmates)                                   | Adapter tested; production approval pending |
| Athens-Clarke | [Clarke County Jail current prisoner listing](https://enigma.accgov.com/photo/jailcurrent.asp) (first charge only) | Adapter tested; production approval pending |
| Houston       | [Houston County Detention Center portal](https://houston-so-ga.zuercherportal.com/#/inmates)                       | Adapter tested; production approval pending |
| Catoosa       | [Catoosa County Jail portal](https://catoosa-so-ga.zuercherportal.com/#/inmates)                                   | Adapter tested; production approval pending |
| Toombs        | [Toombs County Detention Center portal](https://toombs-so-ga.zuercherportal.com/#/inmates)                         | Adapter tested; production approval pending |

## South Carolina

South Carolina was added on 2026-12-03, after the Georgia list ran out. Each county links a Zuercher
jail portal as its inmate search.

| County   | Official source                                                                                | Status                                      |
| -------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Anderson | [Anderson County Detention Center portal](https://anderson-so-sc.zuercherportal.com/#/inmates) | Adapter tested; production approval pending |
| Pickens  | [Pickens County Detention Center portal](https://pickens-so-sc.zuercherportal.com/#/inmates)   | Adapter tested; production approval pending |
| Oconee   | [Oconee County Detention Center portal](https://oconee-so-sc.zuercherportal.com/#/inmates)     | Adapter tested; production approval pending |
| Laurens  | [Laurens County Detention Center portal](https://laurens-911-sc.zuercherportal.com/#/inmates)  | Adapter tested; production approval pending |
| Union    | [Union County Detention Center portal](https://union-so-sc.zuercherportal.com/#/inmates)       | Adapter tested; production approval pending |
| Colleton | [Colleton County Detention Center portal](https://colleton-so-sc.zuercherportal.com/#/inmates) | Adapter tested; production approval pending |

## Ohio

Ohio was added on 2026-12-06, after the South Carolina list ran out. No county uses a shared
template, so each has its own adapter, except Ashland and Paulding, which use the shared jail-portal
adapter.

| County     | Official source                                                                                                                                        | Status                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Clermont   | [Clermont County Sheriff jail inmate search](https://clermontsheriff.org/jail-inmate-search)                                                           | Adapter tested; production approval pending |
| Licking    | [Licking County Sheriff active inmate listing](https://apps.lickingcounty.gov/sheriff/InmateList/) (open charges only)                                 | Adapter tested; production approval pending |
| Lake       | [Lake County Sheriff daily in-custody reports](https://webapps.lakecountyohio.gov/JailRoster/JailRosterFiles/) (newest dated PDF)                      | Adapter tested; production approval pending |
| Tuscarawas | [Tuscarawas County Sheriff current inmates report](https://cms3.revize.com/revize/tuscarawas/_assets_/files/Current_Inmates_list_for_TCSO_Website.pdf) | Adapter tested; production approval pending |
| Knox       | [Knox County jail roster](https://www.clerkofcourts.co.knox.oh.us/jailroster/jailroster.pdf) (full charges column)                                     | Adapter tested; production approval pending |
| Ashland    | [Ashland County Sheriff active inmates portal](https://ashland-so-oh.zuercherportal.com/#/inmates) (shared jail-portal adapter)                        | Adapter tested; production approval pending |
| Paulding   | [Paulding County Sheriff current inmates portal](https://paulding-so-oh.zuercherportal.com/#/inmates) (shared jail-portal adapter)                     | Adapter tested; production approval pending |

## Illinois

Illinois was added on 2026-12-08, after California turned up no county that passes the source rules.
Menard County uses the shared jail-portal adapter.

| County | Official source                                                                                               | Status                                      |
| ------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Menard | [Menard County Sheriff jail portal](https://menard-911-il.zuercherportal.com/#/) (shared jail-portal adapter) | Adapter tested; production approval pending |

## North Carolina

North Carolina was added on 2026-12-09, after the Illinois list ran out. Catawba County has its own
adapter for the Sheriff's Who's in Jail page.

| County  | Official source                                                                             | Status                                      |
| ------- | ------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Catawba | [Catawba County Sheriff Who's in Jail list](https://injail.catawbacountync.gov/WhosInJail/) | Adapter tested; production approval pending |

## Tennessee

Tennessee was added on 2026-12-09, after the North Carolina list ran out. Both counties use the
shared jail-portal adapter.

| County  | Official source                                                                           | Status                                      |
| ------- | ----------------------------------------------------------------------------------------- | ------------------------------------------- |
| Fayette | [Fayette County Sheriff jail portal](https://fayette-911-tn.zuercherportal.com/#/inmates) | Adapter tested; production approval pending |

## Kentucky

Kentucky was added on 2026-12-09, after the Tennessee list ran out and Pennsylvania had no county
that passes. Grayson County has its own adapter for the Detention Center's inmate listing, which
reads one people file and one charges file from the same export.

| County  | Official source                                                                             | Status                                      |
| ------- | ------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Grayson | [Grayson County Detention Center inmate listing](https://jms.combinedpublic.net/graysonky/) | Adapter tested; production approval pending |

## Indiana

Indiana was added on 2026-12-10, after Virginia had no jail that passes. Both counties use the
shared jail-portal adapter.

| County    | Official source                                                                               | Status                                      |
| --------- | --------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Jefferson | [Jefferson County Sheriff jail portal](https://jefferson-911-in.zuercherportal.com/#/inmates) | Adapter tested; production approval pending |
| Wayne     | [Wayne County Sheriff jail portal](https://wayne-so-in.zuercherportal.com/#/inmates)          | Adapter tested; production approval pending |

## Louisiana

Louisiana was added on 2026-12-16, after the Indiana list ran out; Iberville and Assumption followed
on 2026-12-23. Every parish uses the shared jail-portal adapter.

| Parish               | Official source                                                                                         | Status                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| St. Charles          | [St. Charles Parish Sheriff jail portal](https://stcharles-so-la.zuercherportal.com/#/inmates)          | Adapter tested; production approval pending |
| St. John the Baptist | [St. John the Baptist Parish Sheriff jail portal](https://stjohn-so-la.zuercherportal.com/#/inmates)    | Adapter tested; production approval pending |
| Iberville            | [Iberville Parish Sheriff jail portal](https://iberville-911-la.zuercherportal.com/#/inmates)           | Adapter tested; production approval pending |
| Assumption           | [Assumption Parish Sheriff jail portal](https://portal.la-assumption-so.centralsquarecloud.com/inmates) | Adapter tested; production approval pending |

## Wisconsin

Wisconsin was added on 2027-01-01, after New York and Arizona had no county that passes. Dunn County
has its own adapter, which reads the PDF the county posts each morning.

| County | Official source                                                                                                         | Status                                      |
| ------ | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Dunn   | [Dunn County Current Inmate Listing](https://dunncountywi.gov/index.asp?SEC=%7BEEB87EC6-720F-4C6F-BFDF-8994E563B26C%7D) | Adapter tested; production approval pending |

## What “API content” means here

The public page will have a stable editorial article, H1, title, meta description, canonical URL,
structured data, and a visible source disclosure. Its custody section will be populated by a
server-side adapter reading the approved official source. Some county sources are HTML, PDFs, or
official data views rather than JSON APIs, so each county must be audited before we promise a
uniform API contract.

No photos, demographic fields, booking history, or cross-county person profiles are part of this
launch set. Charges and bond values are shown only when the selected official source publishes them
with a clear label.

## Release gates

1. Record the exact source URL, official relationship evidence, fields, scope, freshness threshold,
   and retention rule for each county.
2. Build and test one adapter per source. A valid empty roster must remain distinct from a failed
   fetch or parser change.
3. Run a privacy-preserving compatibility fetch, then review the normalized output and anomaly
   checks.
4. Migrate the intended production Neon branch and enable the worker with separate production
   secrets and rate limits.
5. Approve the editorial block and source packet for each county before its URL is added to the
   production sitemap.

The current implementation intentionally keeps these planned counties `audit_pending` and `noindex`
until all five gates pass.
