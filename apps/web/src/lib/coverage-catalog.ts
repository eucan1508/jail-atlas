import { isProductionEnvironment, readEnvironment } from "./env";

export type CoverageState =
  | "iowa"
  | "minnesota"
  | "texas"
  | "arkansas"
  | "oklahoma"
  | "missouri"
  | "kansas"
  | "alabama"
  | "florida"
  | "georgia"
  | "south-carolina"
  | "ohio"
  | "illinois"
  | "north-carolina"
  | "tennessee"
  | "kentucky"
  | "indiana"
  | "louisiana"
  | "wisconsin";

export type CountyCoverageBrief = Readonly<{
  state: CoverageState;
  stateName: string;
  county: string;
  slug: string;
  publishedAt: string;
  seatCity: string;
  h1: string;
  title: string;
  description: string;
  article: string;
  officialSourceUrl: string;
  officialSourceLabel: string;
  sourceStatus: "audit_pending";
}>;

/**
 * Editorial briefs are intentionally separate from custody rows. They describe the page and its
 * source relationship; live records are only rendered after the publication review gate passes.
 */
export const countyCoverageCatalog: readonly CountyCoverageBrief[] = [
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Dallas County",
    slug: "dallas-county",
    publishedAt: "2026-09-25",
    seatCity: "Adel",
    h1: "Dallas County Jail Roster & Inmate Search",
    title: "Dallas County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Check Dallas County, Iowa custody information with the official source, freshness time, and source-listed charges kept in context.",
    article:
      "Dallas County's official Inmate Inquiry publishes the current-custody scope shown here. This page keeps the last successful fetch and source-labelled charges in view.",
    officialSourceUrl:
      "https://inmates.dallascountyiowa.gov/NewWorld.InmateInquiry/dallas?InCustody=True",
    officialSourceLabel: "Dallas County Inmate Inquiry",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Cedar County",
    slug: "cedar-county",
    publishedAt: "2026-09-25",
    seatCity: "Tipton",
    h1: "Cedar County Jail Roster & Inmate Search",
    title: "Cedar County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Cedar County, Iowa custody information with source scope, freshness, and official contact details shown beside the roster.",
    article:
      "Cedar County publishes an inmate roster through its Sheriff's Office. This page preserves the roster's current-custody scope, capture time, and source-labelled fields.",
    officialSourceUrl: "https://cedarcounty.iowa.gov/sheriff/inmate_roster/",
    officialSourceLabel: "Cedar County Sheriff inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Polk County",
    slug: "polk-county",
    publishedAt: "2026-10-16",
    seatCity: "Des Moines",
    h1: "Polk County Jail Roster & Inmate Search",
    title: "Polk County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Polk County, Iowa current-inmate information for the jail in Des Moines from the official Current Inmate Listing, with booking numbers, open charges, Iowa Code sections, and capture time.",
    article:
      "The Polk County Sheriff's Office publishes a Current Inmate Listing of people in its custody, leaving out inmates with federal charges. This page lists only the people the listing shows held at the Polk County Jail in Des Moines, with booking numbers and charges from open cases with their Iowa Code sections, and leaves out ages, physical descriptions, case numbers, arresting agencies, bail, and cleared cases.",
    officialSourceUrl: "https://polkinmates.polkcountyiowa.gov/Inmates/Current",
    officialSourceLabel: "Polk County Sheriff Current Inmate Listing",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Linn County",
    slug: "linn-county",
    publishedAt: "2026-09-25",
    seatCity: "Cedar Rapids",
    h1: "Linn County Jail Roster & Inmate Search",
    title: "Linn County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Check Linn County, Iowa custody information with source status, freshness, and county-specific contact guidance.",
    article:
      "Linn County's Law and Public Safety pages identify the Sheriff's Office and inmate-search resources. The production article documents which source supplies current custody, what fields it publishes, and when the source was last checked.",
    officialSourceUrl: "https://www.linncountyiowa.gov/160/9061/Law-Public-Safety",
    officialSourceLabel: "Linn County Law and Public Safety",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Black Hawk County",
    slug: "black-hawk-county",
    publishedAt: "2026-09-25",
    seatCity: "Waterloo",
    h1: "Black Hawk County Jail Roster & Inmate Search",
    title: "Black Hawk County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Black Hawk County, Iowa custody information with official source context, charges, and update status.",
    article:
      "Black Hawk County Sheriff's Office publishes a current Who's In Jail view. This page explains the source's scope, preserves its labels, and provides a correction path without creating a permanent person profile.",
    officialSourceUrl: "https://www.bhcso.org/whos-in-jail",
    officialSourceLabel: "Black Hawk County Sheriff's Office — Who's In Jail",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Cerro Gordo County",
    slug: "cerro-gordo-county",
    publishedAt: "2026-10-08",
    seatCity: "Mason City",
    h1: "Cerro Gordo County Jail Roster & Inmate Search",
    title: "Cerro Gordo County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cerro Gordo County, Iowa current-custody information for the jail in Mason City from the official population report, with Iowa Code citations and capture time.",
    article:
      "The Cerro Gordo County Sheriff's Office publishes an online population report for its jail in Mason City. This page keeps each person's name and charges with their Iowa Code citations, and leaves out photos, ages, housing units, jail ID numbers, and bond figures.",
    officialSourceUrl: "https://sofiles.cerrogordo.gov/inmate_report/",
    officialSourceLabel: "Cerro Gordo County Sheriff's Office jail population report",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Johnson County",
    slug: "johnson-county",
    publishedAt: "2026-10-14",
    seatCity: "Iowa City",
    h1: "Johnson County Jail Roster & Inmate Search",
    title: "Johnson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Johnson County, Iowa current-custody information for the jail in Iowa City from the official sheriff roster, with pending charges, Iowa Code sections, and capture time.",
    article:
      "The Johnson County Sheriff's Office publishes a jail roster of people in its custody, including some it boards in other counties' jails. This page lists only the people the roster shows at the Johnson County Jail in Iowa City, with each pending charge and its Iowa Code section, and leaves out ages, home addresses, physical descriptions, cause numbers, and bond amounts.",
    officialSourceUrl: "https://ww1.johnsoncountyiowa.gov/Sheriff/jailroster/list",
    officialSourceLabel: "Johnson County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Woodbury County",
    slug: "woodbury-county",
    publishedAt: "2026-10-17",
    seatCity: "Sioux City",
    h1: "Woodbury County Jail Roster & Inmate Search",
    title: "Woodbury County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Woodbury County, Iowa current-inmate information for the jail in Sioux City from the official In Jail Search, with charges, bond amounts, and capture time.",
    article:
      "The Woodbury County Sheriff's Office publishes an In Jail Search of everyone held at the Woodbury County Jail in Sioux City. This page lists each person with the charges and bond amount exactly as the search shows them, and leaves out booking dates and times.",
    officialSourceUrl: "https://injail.wcicc.com/",
    officialSourceLabel: "Woodbury County In Jail Search",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Clinton County",
    slug: "clinton-county",
    publishedAt: "2026-10-25",
    seatCity: "Clinton",
    h1: "Clinton County Jail Roster & Inmate Search",
    title: "Clinton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Clinton County, Iowa current-inmate information for the jail in Clinton from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Clinton County Sheriff's Office links a jail portal that lists everyone held at the Clinton County Jail. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://portal.ia-clinton-so.centralsquarecloud.com/inmates",
    officialSourceLabel: "Clinton County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Marshall County",
    slug: "marshall-county",
    publishedAt: "2026-10-25",
    seatCity: "Marshalltown",
    h1: "Marshall County Jail Roster & Inmate Search",
    title: "Marshall County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Marshall County, Iowa current-inmate information for the jail in Marshalltown from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Marshall County Sheriff's Office links a jail portal as the Inmate List for the Marshall County Jail in Marshalltown. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://marshall-so-ia.zuercherportal.com/#/inmates",
    officialSourceLabel: "Marshall County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Wapello County",
    slug: "wapello-county",
    publishedAt: "2026-11-01",
    seatCity: "Ottumwa",
    h1: "Wapello County Jail Roster & Inmate Search",
    title: "Wapello County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Wapello County, Iowa current-inmate information for the jail in Ottumwa from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Wapello County Sheriff's Office links a jail portal as Current Inmates for the Wapello County Jail in Ottumwa. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://wapello-so-ia.zuercherportal.com/#/inmates",
    officialSourceLabel: "Wapello County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "iowa",
    stateName: "Iowa",
    county: "Ida County",
    slug: "ida-county",
    publishedAt: "2026-11-05",
    seatCity: "Ida Grove",
    h1: "Ida County Jail Roster & Inmate Search",
    title: "Ida County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Ida County, Iowa current-inmate information for the jail in Ida Grove from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Ida County Sheriff's Office publishes a current inmate roster for the Ida County Jail in Ida Grove. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.idacountysheriff.us/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Ida County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Milam County",
    slug: "milam-county",
    publishedAt: "2026-09-29",
    seatCity: "Cameron",
    h1: "Milam County Jail Roster & Inmate Search",
    title: "Milam County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Milam County, Texas current-inmate information with the official sheriff roster, source-listed charges, bond labels, and capture time.",
    article:
      "The Milam County Sheriff's Office publishes a paginated current Inmate Roster. This page preserves the roster's current-custody scope, booking number, source-listed charges, bond labels, and capture time without republishing mugshots.",
    officialSourceUrl: "https://www.milamcountysherifftx.org/roster.php",
    officialSourceLabel: "Milam County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Hutchinson County",
    slug: "hutchinson-county",
    publishedAt: "2026-09-30",
    seatCity: "Stinnett",
    h1: "Hutchinson County Jail Roster & Inmate Search",
    title: "Hutchinson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Hutchinson County, Texas current-inmate information with the official sheriff roster, source-listed charges, bond labels, and capture time.",
    article:
      "The Hutchinson County Sheriff's Office publishes a paginated current Inmate Roster for its jail in Borger. This page preserves the roster's current-custody scope, booking number, source-listed charges, bond labels, and capture time without republishing mugshots.",
    officialSourceUrl: "https://www.hutchinsonsherifftx.org/roster.php",
    officialSourceLabel: "Hutchinson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Kendall County",
    slug: "kendall-county",
    publishedAt: "2026-09-30",
    seatCity: "Boerne",
    h1: "Kendall County Jail Roster & Inmate Search",
    title: "Kendall County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Kendall County, Texas current-inmate information with the official sheriff roster, source-listed charges, bond labels, and capture time.",
    article:
      "The Kendall County Sheriff's Office publishes a paginated current Inmate Roster for the county jail in Boerne. This page preserves the roster's current-custody scope, booking number, source-listed charges, bond labels, and capture time without republishing mugshots.",
    officialSourceUrl: "https://www.kendallcountysheriff.com/roster.php",
    officialSourceLabel: "Kendall County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Kleberg County",
    slug: "kleberg-county",
    publishedAt: "2026-10-04",
    seatCity: "Kingsville",
    h1: "Kleberg County Jail Roster & Inmate Search",
    title: "Kleberg County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Kleberg County, Texas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Kleberg County Sheriff's Office publishes a paginated Current Inmates roster for the detention center in Kingsville, separate from its 48-hour release list. This page keeps only the current-custody list, with booking numbers, source-listed charges, and bond labels, and does not republish mugshots or demographic fields.",
    officialSourceUrl: "https://www.klebergcoso.org/roster.php",
    officialSourceLabel: "Kleberg County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Burleson County",
    slug: "burleson-county",
    publishedAt: "2026-10-10",
    seatCity: "Caldwell",
    h1: "Burleson County Jail Roster & Inmate Search",
    title: "Burleson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Burleson County, Texas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Burleson County Sheriff's Office posts a Current Inmates roster for its jail in Caldwell, next to a separate list of people released in the last 48 hours. This page reads only the current list, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.burlesoncountysherifftx.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Burleson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Tom Green County",
    slug: "tom-green-county",
    publishedAt: "2026-10-15",
    seatCity: "San Angelo",
    h1: "Tom Green County Jail Roster & Inmate Search",
    title: "Tom Green County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Tom Green County, Texas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Tom Green County Sheriff's Office posts a Current Inmates roster for its detention center in San Angelo, separate from its list of people released in the last 48 hours. This page reads only the current list, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.tomgreencountysheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Tom Green County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Angelina County",
    slug: "angelina-county",
    publishedAt: "2026-10-18",
    seatCity: "Lufkin",
    h1: "Angelina County Jail Roster & Inmate Search",
    title: "Angelina County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Angelina County, Texas current-inmate information for the jail in Lufkin from the official Jail Roster, with charges, offense degrees, bond amounts, and capture time.",
    article:
      "Angelina County posts a Jail Roster of everyone held at the county jail in Lufkin, with a detail page for each person. This page lists each person with every offense and its degree and the bond set on each charge, and leaves out ages, races, physical descriptions, mugshots, hold reasons, and arresting agencies.",
    officialSourceUrl: "https://www.angelinacounty.net/injail/",
    officialSourceLabel: "Angelina County Jail Roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Robertson County",
    slug: "robertson-county",
    publishedAt: "2026-10-23",
    seatCity: "Franklin",
    h1: "Robertson County Jail Roster & Inmate Search",
    title: "Robertson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Robertson County, Texas current-inmate information for the jail in Franklin from the official sheriff roster, with booking numbers, source-listed charges, bond amounts, and capture time.",
    article:
      "The Robertson County Sheriff's Office publishes a current inmate roster for the Robertson County Jail in Franklin. This page reads only the current list, keeps booking numbers, source-listed charges, and bond amounts, and does not republish mugshots, ages, commissary IDs, or VINE IDs.",
    officialSourceUrl:
      "https://www.robertsoncountysherifftx.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Robertson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Upshur County",
    slug: "upshur-county",
    publishedAt: "2026-11-01",
    seatCity: "Gilmer",
    h1: "Upshur County Jail Roster & Inmate Search",
    title: "Upshur County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Upshur County, Texas current-inmate information for the jail in Gilmer from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Upshur County website links a jail portal as its inmate search for the Upshur County Jail in Gilmer. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://upshur-so-tx.zuercherportal.com/#/inmates",
    officialSourceLabel: "Upshur County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Washington County",
    slug: "washington-county",
    publishedAt: "2026-11-29",
    seatCity: "Brenham",
    h1: "Washington County Jail Roster & Inmate Search",
    title: "Washington County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Washington County, Texas current-inmate information for the jail in Brenham from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Washington County Sheriff's website links a jail portal as its inmate roster for the Washington County Jail in Brenham. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://washington-911-tx.zuercherportal.com/#/inmates",
    officialSourceLabel: "Washington County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Jefferson County",
    slug: "jefferson-county",
    publishedAt: "2026-11-12",
    seatCity: "Beaumont",
    h1: "Jefferson County Jail Roster & Inmate Search",
    title: "Jefferson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jefferson County, Texas current-inmate information for the correctional facility in Beaumont from the official sheriff inmate log, with source-listed charges and capture time.",
    article:
      "The Jefferson County Sheriff's Office publishes a daily inmate log for the Jefferson County Correctional Facility in Beaumont. This page reads every page of that log with source-listed charges, and leaves out race, age, arrest agencies, bond amounts, and warrant numbers.",
    officialSourceUrl:
      "https://jeffersoncountytx.gov/blobs/Sheriff/content/documents/inmate/CURRENTINMATES.PDF",
    officialSourceLabel: "Jefferson County Sheriff's Office inmate log",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Galveston County",
    slug: "galveston-county",
    publishedAt: "2026-11-14",
    seatCity: "Galveston",
    h1: "Galveston County Jail Roster & Inmate Search",
    title: "Galveston County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Galveston County, Texas current-inmate information for the county jail in Galveston from the Sheriff's official Inmate Inquiry, with each person's primary charge and capture time.",
    article:
      "The Galveston County Sheriff's Office runs the county jail at 5700 Avenue H in Galveston and publishes an Inmate Inquiry of everyone currently held. Its list shows each person's primary charge, so this page shows that charge and leaves out ages, birth dates, race, and arresting agencies.",
    officialSourceUrl: "https://p2c.galvestoncountytx.gov/jailinmates.aspx",
    officialSourceLabel: "Galveston County Sheriff's Office Inmate Inquiry",
    sourceStatus: "audit_pending"
  },
  {
    state: "texas",
    stateName: "Texas",
    county: "Potter County",
    slug: "potter-county",
    publishedAt: "2026-11-14",
    seatCity: "Amarillo",
    h1: "Potter County Jail Roster & Inmate Search",
    title: "Potter County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Potter County, Texas current-inmate information for the Detention Center in Amarillo from the Sheriff's official jail roster, with source-listed charges, offense levels, and capture time.",
    article:
      "The Potter County Sheriff's Office runs the Detention Center in Amarillo and publishes a daily report of everyone held there with their charges. This page reads that report with each charge and its offense level, and leaves out ages, demographics, bonds, courts, and dispositions.",
    officialSourceUrl:
      "https://public.pottercountysheriff.org/pottersheriff/PrisonerAndTheirOffensesReport.pdf",
    officialSourceLabel: "Potter County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },

  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Jefferson County",
    slug: "jefferson-county",
    publishedAt: "2026-10-04",
    seatCity: "Pine Bluff",
    h1: "Jefferson County Jail Roster & Inmate Search",
    title: "Jefferson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jefferson County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      'The Jefferson County Sheriff\'s Office publishes a paginated Inmate Roster for the W.C. "Dub" Brassell Adult Detention Center in Pine Bluff. This page reads every roster page, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or demographic fields.',
    officialSourceUrl: "https://www.jeffcoso.org/roster.php",
    officialSourceLabel: "Jefferson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Logan County",
    slug: "logan-county",
    publishedAt: "2026-10-04",
    seatCity: "Paris",
    h1: "Logan County Jail Roster & Inmate Search",
    title: "Logan County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Logan County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Logan County Sheriff's Office publishes a current Inmate Roster for its detention center in Paris. This page keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or demographic fields.",
    officialSourceUrl: "https://www.loganso.com/roster.php",
    officialSourceLabel: "Logan County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Greene County",
    slug: "greene-county",
    publishedAt: "2026-10-04",
    seatCity: "Paragould",
    h1: "Greene County Jail Roster & Inmate Search",
    title: "Greene County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Greene County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Greene County Sheriff's Office publishes separate current and released views of its Inmate Roster for the detention center in Paragould. This page reads only the current view, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.greenesoar.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Greene County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Cleburne County",
    slug: "cleburne-county",
    publishedAt: "2026-10-04",
    seatCity: "Heber Springs",
    h1: "Cleburne County Jail Roster & Inmate Search",
    title: "Cleburne County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cleburne County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Cleburne County Sheriff's Office publishes separate current and released views of its Inmate Roster for the detention center in Heber Springs. This page reads only the current view, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.cleburnearso.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Cleburne County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Faulkner County",
    slug: "faulkner-county",
    publishedAt: "2026-10-05",
    seatCity: "Conway",
    h1: "Faulkner County Jail Roster & Inmate Search",
    title: "Faulkner County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Faulkner County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Faulkner County Sheriff's Office publishes separate current and released views of its Inmate Roster for the detention center units in Conway. This page reads only the current view, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.fcso.ar.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Faulkner County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Hot Spring County",
    slug: "hot-spring-county",
    publishedAt: "2026-10-06",
    seatCity: "Malvern",
    h1: "Hot Spring County Jail Roster & Inmate Search",
    title: "Hot Spring County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Hot Spring County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Hot Spring County Sheriff's Office publishes separate current and released views of its Inmate Roster for the detention center in Malvern. This page reads only the current view, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.hotspringcountysoar.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Hot Spring County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Baxter County",
    slug: "baxter-county",
    publishedAt: "2026-10-07",
    seatCity: "Mountain Home",
    h1: "Baxter County Jail Roster & Inmate Search",
    title: "Baxter County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Baxter County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Baxter County Sheriff's Office publishes separate current and released views of its Inmate Roster for the detention center in Mountain Home. This page reads only the current view, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.baxtercountysheriff.com/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Baxter County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "St. Francis County",
    slug: "st-francis-county",
    publishedAt: "2026-10-07",
    seatCity: "Forrest City",
    h1: "St. Francis County Jail Roster & Inmate Search",
    title: "St. Francis County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search St. Francis County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The St. Francis County Sheriff's Office publishes separate current and released views of its Inmate Roster for the detention center in Forrest City. This page reads only the current view, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.stfranciscountysheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "St. Francis County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Mississippi County",
    slug: "mississippi-county",
    publishedAt: "2026-10-07",
    seatCity: "Luxora",
    h1: "Mississippi County Jail Roster & Inmate Search",
    title: "Mississippi County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Mississippi County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Mississippi County Sheriff's Office publishes an Inmate Roster for its detention center in Luxora, which serves the whole county, including Blytheville and Osceola. This page reads the current roster, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.mississippicountysheriffar.org/roster.php",
    officialSourceLabel: "Mississippi County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Randolph County",
    slug: "randolph-county",
    publishedAt: "2026-10-08",
    seatCity: "Pocahontas",
    h1: "Randolph County Jail Roster & Inmate Search",
    title: "Randolph County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Randolph County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Randolph County Sheriff's Office publishes an Inmate Roster for its detention center in Pocahontas. This page reads the current roster, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.randolphcountysheriff.org/roster.php",
    officialSourceLabel: "Randolph County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Hempstead County",
    slug: "hempstead-county",
    publishedAt: "2026-10-18",
    seatCity: "Hope",
    h1: "Hempstead County Jail Roster & Inmate Search",
    title: "Hempstead County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Hempstead County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Hempstead County Sheriff's Office publishes a Current Inmates roster for its detention center in Hope, separate from its list of people released in the last 48 hours. This page reads only the current list, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.hempsteadcountysheriff.org/roster.php",
    officialSourceLabel: "Hempstead County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Izard County",
    slug: "izard-county",
    publishedAt: "2026-10-19",
    seatCity: "Melbourne",
    h1: "Izard County Jail Roster & Inmate Search",
    title: "Izard County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Izard County, Arkansas current-inmate information from the official sheriff roster, with booking numbers, source-listed charges, bond labels, and capture time.",
    article:
      "The Izard County Sheriff's Department publishes a Current Inmates roster for its detention facility in Melbourne, separate from its list of recent releases. This page reads only the current list, keeps booking numbers, source-listed charges, and bond labels, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.izardcountysheriff.org/roster.php",
    officialSourceLabel: "Izard County Sheriff's Department inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Cross County",
    slug: "cross-county",
    publishedAt: "2026-10-21",
    seatCity: "Wynne",
    h1: "Cross County Jail Roster & Inmate Search",
    title: "Cross County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cross County, Arkansas current-inmate information for the jail in Wynne from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Cross County Sheriff's Office publishes a current inmate roster for the Cross County Jail and Detention Center in Wynne. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.crosscountysheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Cross County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Carroll County",
    slug: "carroll-county",
    publishedAt: "2026-11-01",
    seatCity: "Berryville",
    h1: "Carroll County Jail Roster & Inmate Search",
    title: "Carroll County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Carroll County, Arkansas current-inmate information for the detention center in Berryville from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Carroll County Sheriff's Office publishes a current inmate roster for the Carroll County Detention Center in Berryville. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.carrollcountysheriffar.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Carroll County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Poinsett County",
    slug: "poinsett-county",
    publishedAt: "2026-11-05",
    seatCity: "Harrisburg",
    h1: "Poinsett County Jail Roster & Inmate Search",
    title: "Poinsett County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Poinsett County, Arkansas current-inmate information for the jail in Harrisburg from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Poinsett County Sheriff's Office publishes a current inmate roster for the Poinsett County Detention Center in Harrisburg. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.poinsettsheriffar.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Poinsett County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Lonoke County",
    slug: "lonoke-county",
    publishedAt: "2026-10-23",
    seatCity: "Lonoke",
    h1: "Lonoke County Jail Roster & Inmate Search",
    title: "Lonoke County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Lonoke County, Arkansas current-inmate information from the official sheriff roster, with source-listed charges, bond amounts, and capture time.",
    article:
      "The Lonoke County Sheriff's Office shows its jail roster for the Lonoke County Jail in Lonoke on its Jail Roster page. This page reads every current inmate on that roster with source-listed charges and bond amounts, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/lonokecoroster/",
    officialSourceLabel: "Lonoke County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Independence County",
    slug: "independence-county",
    publishedAt: "2026-10-23",
    seatCity: "Batesville",
    h1: "Independence County Jail Roster & Inmate Search",
    title: "Independence County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Independence County, Arkansas current-inmate information for the jail in Batesville from the official sheriff roster, with source-listed charges and capture time.",
    article:
      "The Independence County Sheriff's Office links its Jail Roster for the Independence County Jail in Batesville from its website. This page reads every current inmate on that roster with source-listed charges, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/IndependenceCoRoster/",
    officialSourceLabel: "Independence County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Dallas County",
    slug: "dallas-county",
    publishedAt: "2026-10-24",
    seatCity: "Fordyce",
    h1: "Dallas County Jail Roster & Inmate Search",
    title: "Dallas County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Dallas County, Arkansas current-inmate information for the jail in Fordyce from the official sheriff roster, with source-listed charges, bond amounts, and capture time.",
    article:
      "The Dallas County Sheriff's Office links its Inmate Roster for the Dallas County Jail in Fordyce from its website. This page reads every current inmate on that roster with source-listed charges and bond amounts, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/DallasCoRoster/",
    officialSourceLabel: "Dallas County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Newton County",
    slug: "newton-county",
    publishedAt: "2026-11-11",
    seatCity: "Jasper",
    h1: "Newton County Jail Roster & Inmate Search",
    title: "Newton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Newton County, Arkansas current-inmate information for the jail in Jasper from the official sheriff roster, with source-listed charges, bond amounts, and capture time.",
    article:
      "The Newton County Sheriff's Office links its Inmate Roster for the Newton County Jail in Jasper from its Jail page. This page reads every current inmate on that roster with source-listed charges and bond amounts, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/NewtonCoRoster/",
    officialSourceLabel: "Newton County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Searcy County",
    slug: "searcy-county",
    publishedAt: "2026-11-11",
    seatCity: "Marshall",
    h1: "Searcy County Jail Roster & Inmate Search",
    title: "Searcy County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Searcy County, Arkansas current-inmate information for the jail in Marshall from the official sheriff roster, with source-listed charges, bond amounts, and capture time.",
    article:
      "The Searcy County Sheriff's Office points the public to the RPS inmate app for the Searcy County Jail roster in Marshall. This page reads every current inmate on that app's web roster with source-listed charges and bond amounts, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/SearcyCoRoster/",
    officialSourceLabel: "Searcy County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Pulaski County",
    slug: "pulaski-county",
    publishedAt: "2026-11-12",
    seatCity: "Little Rock",
    h1: "Pulaski County Jail Roster & Inmate Search",
    title: "Pulaski County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Pulaski County, Arkansas current-inmate information for the Regional Detention Facility in Little Rock from the official sheriff inmate roster, with source-listed charges and capture time.",
    article:
      "The Pulaski County Sheriff's Office links its inmate roster for the Pulaski County Regional Detention Facility in Little Rock, the largest county jail in Arkansas. This page reads every current inmate on that roster with source-listed charges and their offense class, and leaves out birth dates, photos, physical descriptions, and arresting agencies.",
    // The Sheriff's Inmate Roster link opens this records-search instance, which is what is read.
    officialSourceUrl:
      "https://api.correctionsrecordssearch.com/instances/lookup?alias=arpulaskicounty",
    officialSourceLabel: "Pulaski County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Sebastian County",
    slug: "sebastian-county",
    publishedAt: "2026-11-13",
    seatCity: "Fort Smith",
    h1: "Sebastian County Jail Roster & Inmate Search",
    title: "Sebastian County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Sebastian County, Arkansas current-inmate information for the Adult Detention Center in Fort Smith from the official Sheriff's inmate inquiry, with source-listed charges and capture time.",
    article:
      "The Sebastian County Sheriff's Office runs the Adult Detention Center at 801 South A Street in Fort Smith and publishes an inmate inquiry of everyone currently held. This page reads each current booking and its source-listed charges, and leaves out birth dates, home addresses, photos, physical descriptions, and arresting agencies.",
    officialSourceUrl:
      "https://inmate.sebastiancountyar.gov/NewWorld.InmateInquiry/AR0660000?InCustody=True",
    officialSourceLabel: "Sebastian County Sheriff's Office inmate inquiry",
    sourceStatus: "audit_pending"
  },

  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Sharp County",
    slug: "sharp-county",
    publishedAt: "2026-10-14",
    seatCity: "Ash Flat",
    h1: "Sharp County Jail Roster & Inmate Search",
    title: "Sharp County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Sharp County, Arkansas current-inmate information from the official sheriff roster, with source-listed charges, bond amounts, and capture time.",
    article:
      "The Sharp County Sheriff's Office posts the jail roster for its detention center in Ash Flat on its Inmate Roster page. This page reads every current inmate on that roster with source-listed charges and bond amounts, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/sharpcoroster/",
    officialSourceLabel: "Sharp County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "arkansas",
    stateName: "Arkansas",
    county: "Stone County",
    slug: "stone-county",
    publishedAt: "2026-10-16",
    seatCity: "Mountain View",
    h1: "Stone County Jail Roster & Inmate Search",
    title: "Stone County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Stone County, Arkansas current-inmate information from the official sheriff roster, with source-listed charges, bond amounts, and capture time.",
    article:
      "The Stone County Sheriff's Office links its Inmate Roster to the jail roster for its 40-bed detention center in Mountain View. This page reads every current inmate on that roster with source-listed charges and bond amounts, and leaves out mugshots, ages, home towns, arresting agencies, and court dates.",
    officialSourceUrl: "https://www.myr2m.com/stonecoroster/",
    officialSourceLabel: "Stone County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Wagoner County",
    slug: "wagoner-county",
    publishedAt: "2026-10-09",
    seatCity: "Wagoner",
    h1: "Wagoner County Jail Roster & Inmate Search",
    title: "Wagoner County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Wagoner County, Oklahoma current-custody information from the sheriff's official inmate search, with booking IDs, source-listed charges, and capture time.",
    article:
      "The Wagoner County Sheriff's Office publishes an inmate search for its jail in Wagoner. This page lists the people the search shows as in custody, with each booking ID and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and bond amounts.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.wagonercountyso.org/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Wagoner County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Lincoln County",
    slug: "lincoln-county",
    publishedAt: "2026-10-09",
    seatCity: "Chandler",
    h1: "Lincoln County Jail Roster & Inmate Search",
    title: "Lincoln County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Lincoln County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Lincoln County Sheriff's Office in Chandler publishes an inmate search for its detention center. This page lists the people the search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://lincolncountysheriffok.gov/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Lincoln County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Pawnee County",
    slug: "pawnee-county",
    publishedAt: "2026-10-10",
    seatCity: "Pawnee",
    h1: "Pawnee County Jail Roster & Inmate Search",
    title: "Pawnee County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Pawnee County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Pawnee County Sheriff's Office runs the county jail in Pawnee and posts an inmate search that it says is updated hourly. This page lists the people the search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.pawneecountysook.gov/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Pawnee County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Seminole County",
    slug: "seminole-county",
    publishedAt: "2026-10-11",
    seatCity: "Wewoka",
    h1: "Seminole County Jail Roster & Inmate Search",
    title: "Seminole County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Seminole County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Seminole County Sheriff's Office in Wewoka runs the county jail and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.seminolecosheriff.com/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Seminole County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Carter County",
    slug: "carter-county",
    publishedAt: "2026-10-25",
    seatCity: "Ardmore",
    h1: "Carter County Jail Roster & Inmate Search",
    title: "Carter County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Carter County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Carter County Sheriff's Office in Ardmore runs the county jail and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.cartercountysheriff.us/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Carter County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Canadian County",
    slug: "canadian-county",
    publishedAt: "2026-10-26",
    seatCity: "El Reno",
    h1: "Canadian County Jail Roster & Inmate Search",
    title: "Canadian County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Canadian County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Canadian County Sheriff's Office in El Reno runs the county jail and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://ccsheriff.net/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Canadian County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Sequoyah County",
    slug: "sequoyah-county",
    publishedAt: "2026-10-27",
    seatCity: "Sallisaw",
    h1: "Sequoyah County Jail Roster & Inmate Search",
    title: "Sequoyah County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Sequoyah County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Sequoyah County Sheriff's Office in Sallisaw runs the county jail and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://scsok.org/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Sequoyah County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Muskogee County",
    slug: "muskogee-county",
    publishedAt: "2026-10-29",
    seatCity: "Muskogee",
    h1: "Muskogee County Jail Roster & Inmate Search",
    title: "Muskogee County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Muskogee County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Muskogee County Sheriff's Office runs the county jail in Muskogee and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.muskogeeso.org/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Muskogee County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Ottawa County",
    slug: "ottawa-county",
    publishedAt: "2026-10-30",
    seatCity: "Miami",
    h1: "Ottawa County Jail Roster & Inmate Search",
    title: "Ottawa County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Ottawa County, Oklahoma current-custody information from the sheriff's official inmate search, with source-listed charges and capture time.",
    article:
      "The Ottawa County Sheriff's Office runs the county jail in Miami and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with the charges as the sheriff lists them. The search shows no booking numbers, and photos, birth dates, home towns, and the holding agency are left out.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.ottawacountysook.gov/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Ottawa County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Love County",
    slug: "love-county",
    publishedAt: "2026-10-30",
    seatCity: "Marietta",
    h1: "Love County Jail Roster & Inmate Search",
    title: "Love County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Love County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Love County Sheriff's Office runs the Love County Justice Center in Marietta and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and housing assignments.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.lovecosheriff.com/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Love County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Greer County",
    slug: "greer-county",
    publishedAt: "2026-10-31",
    seatCity: "Mangum",
    h1: "Greer County Jail Roster & Inmate Search",
    title: "Greer County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Greer County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Greer County Sheriff's Office runs the county jail in Mangum and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.greercountysheriff.org/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Greer County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Major County",
    slug: "major-county",
    publishedAt: "2026-10-31",
    seatCity: "Fairview",
    h1: "Major County Jail Roster & Inmate Search",
    title: "Major County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Major County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Major County Sheriff's Office runs the county jail in Fairview and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.majorcosheriff.com/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Major County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Jackson County",
    slug: "jackson-county",
    publishedAt: "2026-10-31",
    seatCity: "Altus",
    h1: "Jackson County Jail Roster & Inmate Search",
    title: "Jackson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jackson County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Jackson County Sheriff's Office runs the county jail in Altus and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.jacksoncountyso.com/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Jackson County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Custer County",
    slug: "custer-county",
    publishedAt: "2026-10-31",
    seatCity: "Arapaho",
    h1: "Custer County Jail Roster & Inmate Search",
    title: "Custer County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Custer County, Oklahoma current-custody information from the sheriff's official inmate search, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Custer County Sheriff's Office runs the county jail in Arapaho and posts an inmate search of the people it holds. This page lists everyone that search shows as in custody, with each booking number and the charges as the sheriff lists them, and leaves out photos, birth dates, home addresses, and classification.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://custercountysheriffok.gov/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Custer County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Craig County",
    slug: "craig-county",
    publishedAt: "2026-11-09",
    seatCity: "Vinita",
    h1: "Craig County Jail Roster & Inmate Search",
    title: "Craig County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Craig County, Oklahoma current-inmate information for the jail in Vinita from the official sheriff inmate search, with source-listed charges and capture time.",
    article:
      "The Craig County Sheriff's Office publishes an in-custody inmate search for the Craig County Jail in Vinita. This page reads the same official list, checks it against the jail's second booking list, keeps booking numbers and source-listed charges, and leaves out photos, birth dates, and home addresses.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://craigcountyso.com/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Craig County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Noble County",
    slug: "noble-county",
    publishedAt: "2026-11-09",
    seatCity: "Perry",
    h1: "Noble County Jail Roster & Inmate Search",
    title: "Noble County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Noble County, Oklahoma current-inmate information for the jail in Perry from the official sheriff inmate search, with source-listed charges and capture time.",
    article:
      "The Noble County Sheriff's Office publishes an in-custody inmate search for the Noble County Jail in Perry. This page reads the same official list, checks it against the jail's second booking list, keeps source-listed charges, and leaves out photos, birth dates, and home addresses.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.noblecosook.gov/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Noble County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Washington County",
    slug: "washington-county",
    publishedAt: "2026-11-10",
    seatCity: "Bartlesville",
    h1: "Washington County Jail Roster & Inmate Search",
    title: "Washington County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Washington County, Oklahoma current-inmate information for the jail in Bartlesville from the official sheriff inmate search, with source-listed charges and capture time.",
    article:
      "The Washington County Sheriff's Office publishes an in-custody inmate search for the Washington County Jail in Bartlesville. This page reads the same official list, checks it against the jail's second booking list, keeps source-listed charges, and leaves out photos, ages, towns, and bond amounts.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl: "https://www.washingtoncosheriff.com/dmxConnect/api/Booking/Read.php",
    officialSourceLabel: "Washington County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Crawford County",
    slug: "crawford-county",
    publishedAt: "2026-11-01",
    seatCity: "Steelville",
    h1: "Crawford County Jail Roster & Inmate Search",
    title: "Crawford County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Crawford County, Missouri current-inmate information for the detention center in Steelville from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Crawford County Sheriff's Office publishes a current inmate roster for the Crawford County Detention Center in Steelville. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.crawfordcountyso.org/roster.php",
    officialSourceLabel: "Crawford County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Camden County",
    slug: "camden-county",
    publishedAt: "2026-11-01",
    seatCity: "Camdenton",
    h1: "Camden County Jail Roster & Inmate Search",
    title: "Camden County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Camden County, Missouri current-inmate information for the detention facility in Camdenton from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Camden County Sheriff's Office publishes a current inmate roster for the Camden County Adult Detention Facility in Camdenton. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.camdencountymosheriff.org/roster.php",
    officialSourceLabel: "Camden County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Polk County",
    slug: "polk-county",
    publishedAt: "2026-11-02",
    seatCity: "Bolivar",
    h1: "Polk County Jail Roster & Inmate Search",
    title: "Polk County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Polk County, Missouri current-inmate information for the county jail in Bolivar from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Polk County Sheriff's Office publishes a current inmate roster for the Polk County Jail in Bolivar. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.polkcountymosheriff.org/roster.php",
    officialSourceLabel: "Polk County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Benton County",
    slug: "benton-county",
    publishedAt: "2026-11-02",
    seatCity: "Warsaw",
    h1: "Benton County Jail Roster & Inmate Search",
    title: "Benton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Benton County, Missouri current-inmate information for the detention facility in Warsaw from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Benton County Sheriff's Office publishes a current inmate roster for the Benton County Detention Facility in Warsaw. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.bentoncountysheriffmo.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Benton County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Stone County",
    slug: "stone-county",
    publishedAt: "2026-11-03",
    seatCity: "Galena",
    h1: "Stone County Jail Roster & Inmate Search",
    title: "Stone County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Stone County, Missouri current-inmate information for the jail in Galena from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Stone County Sheriff's Office publishes a current inmate roster for the Stone County Jail in Galena. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.stonecountymosheriff.com/roster.php",
    officialSourceLabel: "Stone County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Lawrence County",
    slug: "lawrence-county",
    publishedAt: "2026-11-04",
    seatCity: "Mt. Vernon",
    h1: "Lawrence County Jail Roster & Inmate Search",
    title: "Lawrence County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Lawrence County, Missouri current-inmate information for the jail in Mt. Vernon from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Lawrence County Sheriff's Office publishes a current inmate roster for the Lawrence County Jail in Mt. Vernon. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.lawrencecosheriff.com/roster.php",
    officialSourceLabel: "Lawrence County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Lewis County",
    slug: "lewis-county",
    publishedAt: "2026-11-04",
    seatCity: "Monticello",
    h1: "Lewis County Jail Roster & Inmate Search",
    title: "Lewis County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Lewis County, Missouri current-inmate information for the jail in Monticello from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Lewis County Sheriff's Office publishes a current inmate roster for the 18-bed Lewis County Jail in Monticello. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.lewiscosheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Lewis County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Morgan County",
    slug: "morgan-county",
    publishedAt: "2026-11-05",
    seatCity: "Versailles",
    h1: "Morgan County Jail Roster & Inmate Search",
    title: "Morgan County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Morgan County, Missouri current-inmate information for the jail in Versailles from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Morgan County Sheriff's Office publishes a current inmate roster for the Morgan County Adult Detention Center in Versailles. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.morgancountymoso.org/roster.php",
    officialSourceLabel: "Morgan County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Andrew County",
    slug: "andrew-county",
    publishedAt: "2026-11-10",
    seatCity: "Savannah",
    h1: "Andrew County Jail Roster & Inmate Search",
    title: "Andrew County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Andrew County, Missouri current-inmate information for the jail in Savannah from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Andrew County Sheriff's Office publishes a current inmate roster for the Andrew County Jail in Savannah. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.andrewcountysheriff.org/roster.php",
    officialSourceLabel: "Andrew County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Bourbon County",
    slug: "bourbon-county",
    publishedAt: "2026-11-02",
    seatCity: "Fort Scott",
    h1: "Bourbon County Jail Roster & Inmate Search",
    title: "Bourbon County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Bourbon County, Kansas current-inmate information for the jail in Fort Scott from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Bourbon County Sheriff's Office publishes a current inmate roster for the Bourbon County Jail in Fort Scott. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.bourboncountysheriffks.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Bourbon County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Coffey County",
    slug: "coffey-county",
    publishedAt: "2026-11-02",
    seatCity: "Burlington",
    h1: "Coffey County Jail Roster & Inmate Search",
    title: "Coffey County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Coffey County, Kansas current-inmate information for the jail in Burlington from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Coffey County Sheriff's Office publishes a current inmate roster for the Coffey County Jail in Burlington. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.coffeycountysheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Coffey County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Atchison County",
    slug: "atchison-county",
    publishedAt: "2026-11-03",
    seatCity: "Atchison",
    h1: "Atchison County Jail Roster & Inmate Search",
    title: "Atchison County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Atchison County, Kansas current-inmate information for the jail in Atchison from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Atchison County Sheriff's Office publishes a current inmate roster for the 74-bed Atchison County Jail. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.atcosheriffks.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Atchison County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Leavenworth County",
    slug: "leavenworth-county",
    publishedAt: "2026-11-04",
    seatCity: "Leavenworth",
    h1: "Leavenworth County Jail Roster & Inmate Search",
    title: "Leavenworth County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Leavenworth County, Kansas current-inmate information for the jail in Leavenworth from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Leavenworth County Sheriff's Office publishes a current inmate roster for the county jail at the Justice Center in Leavenworth. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.lvsheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Leavenworth County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Jefferson County",
    slug: "jefferson-county",
    publishedAt: "2026-11-04",
    seatCity: "Oskaloosa",
    h1: "Jefferson County Jail Roster & Inmate Search",
    title: "Jefferson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jefferson County, Kansas current-inmate information for the jail in Oskaloosa from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Jefferson County Sheriff's Office publishes a current inmate roster for the Jefferson County Jail in Oskaloosa. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.jeffersoncountykssheriff.com/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Jefferson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Woodson County",
    slug: "woodson-county",
    publishedAt: "2026-11-05",
    seatCity: "Yates Center",
    h1: "Woodson County Jail Roster & Inmate Search",
    title: "Woodson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Woodson County, Kansas current-inmate information for the jail in Yates Center from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Woodson County Sheriff's Office publishes a current inmate roster for the county jail in Yates Center. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.woodsonsheriff.com/roster.php",
    officialSourceLabel: "Woodson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Cherokee County",
    slug: "cherokee-county",
    publishedAt: "2026-11-05",
    seatCity: "Columbus",
    h1: "Cherokee County Jail Roster & Inmate Search",
    title: "Cherokee County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cherokee County, Kansas current-inmate information for the jail in Columbus from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Cherokee County Sheriff's Office publishes a current inmate roster for the 106-bed Cherokee County Jail in Columbus. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.cherokeecountykssheriff.com/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Cherokee County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Jackson County",
    slug: "jackson-county",
    publishedAt: "2026-11-05",
    seatCity: "Holton",
    h1: "Jackson County Jail Roster & Inmate Search",
    title: "Jackson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jackson County, Kansas current-inmate information for the jail in Holton from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Jackson County Sheriff's Office publishes a jail roster for the Jackson County Jail in Holton. This page reads every page of that list, keeps booking numbers and source-listed charges with their Kansas statute numbers, and does not republish photos, bond amounts, or ages.",
    officialSourceUrl: "https://www.jasoks.org/agency-data/jail-roster/",
    officialSourceLabel: "Jackson County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Brown County",
    slug: "brown-county",
    publishedAt: "2026-11-07",
    seatCity: "Hiawatha",
    h1: "Brown County Jail Roster & Inmate Search",
    title: "Brown County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Brown County, Kansas current-inmate information for the jail in Hiawatha from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Brown County Sheriff's Office publishes a jail roster for the 50-bed Brown County Jail in Hiawatha. This page reads every page of that list, keeps booking numbers and source-listed charges with their Kansas statute numbers, and does not republish photos, bond amounts, or ages.",
    officialSourceUrl: "https://www.brownso.org/agency-data/jail-roster/",
    officialSourceLabel: "Brown County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Nemaha County",
    slug: "nemaha-county",
    publishedAt: "2026-11-07",
    seatCity: "Seneca",
    h1: "Nemaha County Jail Roster & Inmate Search",
    title: "Nemaha County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Nemaha County, Kansas current-inmate information for the jail in Seneca from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Nemaha County Sheriff's Office publishes a jail roster for the Nemaha County Jail in Seneca. This page reads that list, keeps booking numbers and source-listed charges with their Kansas statute numbers, and does not republish photos, bond amounts, or ages.",
    officialSourceUrl: "https://nemahasoks.gov/jail/jail-roster/",
    officialSourceLabel: "Nemaha County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Mower County",
    slug: "mower-county",
    publishedAt: "2026-10-01",
    seatCity: "Austin",
    h1: "Mower County Jail Roster & Inmate Search",
    title: "Mower County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Mower County, Minnesota current-custody information from the official jail roster, including booking identifiers, source-listed charges, and the latest source update time.",
    article:
      "Mower County publishes an official Jail Roster PDF for the county jail in Austin. JailAtlas keeps only rows explicitly marked IN CUSTODY, separates each person's name from the source booking number, preserves source-listed charge text, and excludes released rows and demographic fields.",
    officialSourceUrl: "https://mower-sftp.co.mower.mn.us/WSFTPSVR/mcounty/jail/JailRoster.rpt.pdf",
    officialSourceLabel: "Mower County official jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Wright County",
    slug: "wright-county",
    publishedAt: "2026-10-03",
    seatCity: "Buffalo",
    h1: "Wright County Jail Roster & Inmate Search",
    title: "Wright County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Wright County, Minnesota current-custody information from the official Jail Census, with source-listed charges and the latest capture time.",
    article:
      "Wright County publishes a Jail Census PDF that lists every adult currently held in the county jail in Buffalo. JailAtlas checks each capture against the census record total, keeps names and source-listed charge text, and leaves out photos, age, sex, release dates, and holding-agency fields.",
    officialSourceUrl: "https://www.wrightcountymn.gov/DocumentCenter/View/13203/Jail-Census",
    officialSourceLabel: "Wright County official Jail Census",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Carlton County",
    slug: "carlton-county",
    publishedAt: "2026-10-03",
    seatCity: "Carlton",
    h1: "Carlton County Jail Roster & Inmate Search",
    title: "Carlton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Carlton County, Minnesota current-custody information from the official jail roster, with source-listed charges and the latest capture time.",
    article:
      "Carlton County publishes an hourly jail roster PDF for the county jail in Carlton. JailAtlas checks each capture against the roster's record total, keeps names and source-listed charges, and leaves out mugshots, age, agencies, court dates, and bail amounts.",
    officialSourceUrl: "https://jailroster.co.carlton.mn.us/CCJ_Jail_Roster.pdf",
    officialSourceLabel: "Carlton County official jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Douglas County",
    slug: "douglas-county",
    publishedAt: "2026-10-04",
    seatCity: "Alexandria",
    h1: "Douglas County Jail Roster & Inmate Search",
    title: "Douglas County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Douglas County, Minnesota current-custody information from the official jail roster, with source-listed charges and the latest capture time.",
    article:
      "Douglas County publishes its jail's Inmate Roster as a single page sorted by name for the jail in Alexandria. JailAtlas checks each capture against the page's result total, keeps names and every listed charge, and leaves out booking times, arresting agencies, and case status.",
    officialSourceUrl: "https://www.douglascountymn.gov/inmate-roster",
    officialSourceLabel: "Douglas County official inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "St. Louis County",
    slug: "st-louis-county",
    publishedAt: "2026-10-05",
    seatCity: "Duluth",
    h1: "St. Louis County Jail Roster & Inmate Search",
    title: "St. Louis County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search St. Louis County, Minnesota current-custody information for the jail in Duluth from the official hourly jail roster, with source-listed charges and capture time.",
    article:
      "St. Louis County publishes an hourly Jail Roster Report covering everyone in its custody, including people boarded in other counties' jails. This page keeps only the people the report places at the St. Louis County Jail in Duluth, checks that the report's running numbers have no gaps, and leaves out dates of birth, bail, arresting agencies, and the jail's LID numbers.",
    officialSourceUrl: "https://www.stlouiscountymn.gov/Portals/0/rpts/SLCJ_Jail_Roster.PDF",
    officialSourceLabel: "St. Louis County official jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Steele County",
    slug: "steele-county",
    publishedAt: "2026-10-05",
    seatCity: "Owatonna",
    h1: "Steele County Jail Roster & Inmate Search",
    title: "Steele County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Steele County, Minnesota current-custody information for the detention center in Owatonna from the official inmate roster, with source-listed charges and capture time.",
    article:
      "The Steele County Sheriff's Office publishes an Inmate Roster PDF for the detention center in Owatonna. JailAtlas checks each capture against the roster's Total Records line, keeps names and source-listed charges, and leaves out booking dates, agencies, and hold reasons.",
    officialSourceUrl: "https://www.steelecountymn.gov/Sheriff/Inmate_Roster.pdf",
    officialSourceLabel: "Steele County official inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Crow Wing County",
    slug: "crow-wing-county",
    publishedAt: "2026-10-06",
    seatCity: "Brainerd",
    h1: "Crow Wing County Jail Roster & Inmate Search",
    title: "Crow Wing County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Crow Wing County, Minnesota current-custody information for the jail in Brainerd from the official In Custody list, with booking numbers, statute codes, and capture time.",
    article:
      "The Crow Wing County Sheriff's Office publishes an In Custody list for the jail in Brainerd that it rebuilds through the day. This page keeps names, booking numbers, and each charge's statute code with the source's short charge text, and leaves out photos, ages, intake times, and case status.",
    officialSourceUrl: "https://www3.crowwing.us/letg/Sheriff/Jail/custody2.html",
    officialSourceLabel: "Crow Wing County official In Custody list",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Renville County",
    slug: "renville-county",
    publishedAt: "2026-10-06",
    seatCity: "Olivia",
    h1: "Renville County Jail Roster & Inmate Search",
    title: "Renville County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Renville County, Minnesota current-custody information for the jail in Olivia from the official Inmate List, with booking numbers, statute codes, and capture time.",
    article:
      "The Renville County Sheriff's Office publishes an In Custody list for its 72-bed jail in Olivia, which also holds federal inmates. This page keeps names, booking numbers, and each charge's statute code with the source's short charge text, and leaves out photos, ages, intake times, case status, and bail figures.",
    officialSourceUrl: "https://custody.renvillecountymn.gov/custody.html",
    officialSourceLabel: "Renville County official Inmate List",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Otter Tail County",
    slug: "otter-tail-county",
    publishedAt: "2026-10-11",
    seatCity: "Fergus Falls",
    h1: "Otter Tail County Jail Roster & Inmate Search",
    title: "Otter Tail County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Otter Tail County, Minnesota current-custody information for the jail in Fergus Falls from the official In Custody List, with booking numbers, statute codes, and capture time.",
    article:
      "Otter Tail County publishes a Jail In Custody List for its 111-bed jail in Fergus Falls and says the list is updated every two hours. This page keeps names, booking numbers, and each charge's statute code with the source's charge text, and leaves out photos, MNI numbers, ages, intake dates, bail figures, and projected release dates.",
    officialSourceUrl: "https://web1.co.ottertail.mn.us/sheriff/report/custody%20list.rpt.pdf",
    officialSourceLabel: "Otter Tail County Jail In Custody List",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Sherburne County",
    slug: "sherburne-county",
    publishedAt: "2026-10-11",
    seatCity: "Elk River",
    h1: "Sherburne County Jail Roster & Inmate Search",
    title: "Sherburne County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Sherburne County, Minnesota current-custody information for the jail in Elk River from the official inmate search, with booking numbers, statute codes, and capture time.",
    article:
      "The Sherburne County Sheriff's Office runs a 732-bed regional jail in Elk River that also holds people for ICE, the U.S. Marshals, and other agencies, and it publishes a search of everyone currently in custody. This page lists that search in full, with each booking number and the statute and description of every charge, and leaves out birth dates, SPN numbers, physical descriptions, bail figures, and court details.",
    // The inmate search page loads its list from this official endpoint, which is what is read.
    officialSourceUrl:
      "https://inmatelocatorext.co.sherburne.mn.us/InmateLocatorAPI/api/Inmates/search",
    officialSourceLabel: "Sherburne County Jail inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Kandiyohi County",
    slug: "kandiyohi-county",
    publishedAt: "2026-10-12",
    seatCity: "Willmar",
    h1: "Kandiyohi County Jail Roster & Inmate Search",
    title: "Kandiyohi County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Kandiyohi County, Minnesota current-custody information for the jail in Willmar from the official In Custody List, with booking numbers, statute codes, and capture time.",
    article:
      "The Kandiyohi County Sheriff's Office publishes an In Custody List for its jail in Willmar, which also holds ICE detainees. This page keeps names, booking numbers, and each charge's statute code with the source's charge text, and leaves out photos, MNI numbers, ages, intake dates, case status, and bail figures.",
    officialSourceUrl: "https://www2.kcmn.us/LETG/custody/custody.html",
    officialSourceLabel: "Kandiyohi County Jail In Custody List",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Ramsey County",
    slug: "ramsey-county",
    publishedAt: "2026-09-26",
    seatCity: "Saint Paul",
    h1: "Ramsey County Jail Roster & Inmate Search",
    title: "Ramsey County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Review Ramsey County, Minnesota adult detention information with official source context, freshness, and clear data limits.",
    article:
      "Ramsey County provides an Adult Detention Center roster through its official open-data service. This page distinguishes current custody from the source's short release window and displays the source update time.",
    officialSourceUrl:
      "https://opendata.ramseycountymn.gov/stories/s/Ramsey-County-Adult-Detention-Center-Roster/xs99-2bse/",
    officialSourceLabel: "Ramsey County Adult Detention Center roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Stearns County",
    slug: "stearns-county",
    publishedAt: "2026-09-26",
    seatCity: "Saint Cloud",
    h1: "Stearns County Jail Roster & Inmate Search",
    title: "Stearns County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Check Stearns County, Minnesota custody information with the official jail roster source and its current-custody scope.",
    article:
      "Stearns County's Sheriff's Office links its jail roster for current custody information. This page preserves the source's labels, records the source timestamp, and directs unanswered questions to the official jail contact.",
    officialSourceUrl: "https://jailroster.stearnscountymn.gov/Current",
    officialSourceLabel: "Stearns County current jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Anoka County",
    slug: "anoka-county",
    publishedAt: "2026-09-26",
    seatCity: "Anoka",
    h1: "Anoka County Jail Roster & Inmate Search",
    title: "Anoka County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Find Anoka County, Minnesota custody information with the official inmate locator, source scope, and freshness details.",
    article:
      "Anoka County's official inmate locator covers current and recently released records. This page publishes only the approved current-custody scope and keeps any release window separate from current custody.",
    officialSourceUrl:
      "https://incustodysearch.co.anoka.mn.us/JailInfoForPublic/inmates_jsonp.aspx?callback=anokaInmates",
    officialSourceLabel: "Anoka County official inmate locator data feed",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Washington County",
    slug: "washington-county",
    publishedAt: "2026-10-15",
    seatCity: "Stillwater",
    h1: "Washington County Jail Roster & Inmate Search",
    title: "Washington County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Washington County, Minnesota current-inmate information for the jail in Stillwater from the official Adult Inmate Roster Report, with booking numbers and capture time.",
    article:
      "The Washington County Sheriff's Office publishes an Adult Inmate Roster Report for its 228-bed jail in Stillwater. This page keeps each listed name and booking number, and leaves out JID numbers, booking dates, and estimated release dates. The report does not list charges or bail.",
    officialSourceUrl:
      "https://web1.washingtoncountymn.gov/ImageShare/Images/reports/inmateroster/InmateRosterReport.pdf",
    officialSourceLabel: "Washington County Jail Adult Inmate Roster Report",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Dakota County",
    slug: "dakota-county",
    publishedAt: "2026-10-16",
    seatCity: "Hastings",
    h1: "Dakota County Jail Roster & Inmate Search",
    title: "Dakota County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Dakota County, Minnesota current-inmate information for the jail in Hastings from the official jail inmate search, with booking numbers, open charges, statute codes, and capture time.",
    article:
      "The Dakota County Sheriff's Office publishes a Jail Inmate Search for its 263-bed jail at the Law Enforcement Center in Hastings. This page lists everyone the search shows in jail, with booking numbers and each open charge with its Minnesota statute, and leaves out birth dates, demographics, arrest locations, court numbers, and charges the county has already cleared.",
    officialSourceUrl:
      "https://dakotacountymn.gov/content/mndakotacountywebsite/api/search.json?method=JailInmateSearch",
    officialSourceLabel: "Dakota County Jail Inmate Search",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Clay County",
    slug: "clay-county",
    publishedAt: "2026-10-18",
    seatCity: "Moorhead",
    h1: "Clay County Jail Roster & Inmate Search",
    title: "Clay County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Clay County, Minnesota current-inmate information for the correctional facility in Moorhead from the official inmate roster, with charges and capture time.",
    article:
      "Clay County posts an inmate roster of everyone held at the Clay County Correctional Facility in Moorhead, rebuilt from the jail system through the day. This page lists each person with the charges shown for them, and leaves out ages, booking dates, arresting agencies, mugshots, and hold notes.",
    officialSourceUrl: "https://files.claycountymn.gov/InmateRoster/index.htm",
    officialSourceLabel: "Clay County Inmate Roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Winona County",
    slug: "winona-county",
    publishedAt: "2026-10-18",
    seatCity: "Winona",
    h1: "Winona County Jail Roster & Inmate Search",
    title: "Winona County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Winona County, Minnesota current-inmate information for the detention center in Winona from the official Sheriff's roster, with charges, statute codes, bail amounts, and capture time.",
    article:
      "The Winona County Sheriff's Office prints a daily Inmate Roster of everyone held at the Winona County Detention Center. This page lists each person with every charge and its Minnesota statute and the bail amount when one is set, and leaves out ages, arresting agencies, hold reasons, court dates, and mugshots.",
    officialSourceUrl: "https://www.winonaco.com/Sheriff/Reports/Inmate_Roster_.pdf",
    officialSourceLabel: "Winona County Sheriff's Office Inmate Roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Hennepin County",
    slug: "hennepin-county",
    publishedAt: "2026-10-19",
    seatCity: "Minneapolis",
    h1: "Hennepin County Jail Roster & Inmate Search",
    title: "Hennepin County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Hennepin County, Minnesota current-inmate information for the jail in downtown Minneapolis from the Sheriff's official jail roster, with booking numbers, open charges, statute codes, and capture time.",
    article:
      "The Hennepin County Sheriff's Office publishes a jail roster, updated hourly, of people held at the Adult Detention Center in downtown Minneapolis. This page lists everyone the roster shows housed in the jail's two buildings, the Public Safety Facility and City Hall, with booking numbers and each open charge with its Minnesota statute, and leaves out ages, arresting agencies, case numbers, bail options, court dates, and cases the county has already cleared.",
    officialSourceUrl:
      "https://api.hennepincounty.gov/hcso-public-services-api/v1/JailRoster/Search",
    officialSourceLabel: "Hennepin County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Nobles County",
    slug: "nobles-county",
    publishedAt: "2026-10-20",
    seatCity: "Worthington",
    h1: "Nobles County Jail Roster & Inmate Search",
    title: "Nobles County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Nobles County, Minnesota current-inmate information for the jail in Worthington from the Sheriff's official Inmate Listing, with charges, offense levels, and capture time.",
    article:
      "The Nobles County Sheriff's Office posts an Inmate Listing of everyone held at the Nobles County Jail in the Prairie Justice Center in Worthington, refreshed through the day. This page lists each person with every charge and its level, and leaves out photos, booking dates, and arresting agencies.",
    officialSourceUrl: "https://ftp.co.nobles.mn.us/jail/Inmate_listing/inmate_listing.html",
    officialSourceLabel: "Nobles County Sheriff's Office Inmate Listing",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Benton County",
    slug: "benton-county",
    publishedAt: "2026-10-20",
    seatCity: "Foley",
    h1: "Benton County Jail Roster & Inmate Search",
    title: "Benton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Benton County, Minnesota current-inmate information for the jail in Foley from the Sheriff's official Current Inmate List, with charges, offense levels, bonds, and capture time.",
    article:
      "The Benton County Sheriff's Office links a Current Inmate List of people held at the Benton County Jail in Foley. This page lists each person with every charge and its level and the bonds listed for them, and leaves out ages, physical descriptions, photos, arresting agencies, and arrest dates.",
    officialSourceUrl:
      "https://api.correctionsrecordssearch.com/instances/lookup?alias=bentoncountymn",
    officialSourceLabel: "Benton County Sheriff's Office Current Inmate List",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Freeborn County",
    slug: "freeborn-county",
    publishedAt: "2026-10-21",
    seatCity: "Albert Lea",
    h1: "Freeborn County Jail Roster & Inmate Search",
    title: "Freeborn County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Freeborn County, Minnesota current-inmate information for the Adult Detention Center in Albert Lea from the Sheriff's official In Custody List, with charges and capture time.",
    article:
      "The Freeborn County Sheriff's Office posts an In Custody List for the Adult Detention Center in Albert Lea each weekday morning. This page lists each person with every charge on that list, and leaves out photos and intake dates. ICE detainees held at the center are not on the county's list.",
    officialSourceUrl: "https://www.freeborncountymn.gov/438/Jail-Roster",
    officialSourceLabel: "Freeborn County Sheriff's Office In Custody List",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Cottonwood County",
    slug: "cottonwood-county",
    publishedAt: "2026-10-22",
    seatCity: "Windom",
    h1: "Cottonwood County Jail Roster & Inmate Search",
    title: "Cottonwood County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cottonwood County, Minnesota current-inmate information for the jail in Windom from the Sheriff's official Jail Roster, with charges, statute codes, bail amounts, and capture time.",
    article:
      "The Cottonwood County Sheriff's Office prints a Jail Roster of everyone held at the county jail in Windom twice a day, at 6 a.m. and 6 p.m. This page lists each person with every charge and its statute code and the bail amounts on the roster, and leaves out the agency holding them, hold reasons, booking dates, and projected release dates.",
    officialSourceUrl:
      "https://cms5.revize.com/revize/cottonwoodmn/Photo%20Gallery/Sheriff/Jail%20Roster.pdf",
    officialSourceLabel: "Cottonwood County Sheriff's Office Jail Roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Clearwater County",
    slug: "clearwater-county",
    publishedAt: "2026-10-31",
    seatCity: "Bagley",
    h1: "Clearwater County Jail Roster & Inmate Search",
    title: "Clearwater County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Clearwater County, Minnesota current-inmate information for the jail in Bagley from the Sheriff's official Inmate List, with charges, statute codes, and capture time.",
    article:
      "The Clearwater County Sheriff's Office posts an Inmate List of the people held at the county jail in Bagley and updates it about every hour. This page lists each person with every charge and its statute code, and leaves out age, sex, booking times, and inmate numbers.",
    // The Inmate List page loads its list from this county file, which is what is read.
    officialSourceUrl: "https://map.co.clearwater.mn.us/inmate-list/inmate-data/inmates.json",
    officialSourceLabel: "Clearwater County Sheriff's Office Inmate List",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Roseau County",
    slug: "roseau-county",
    publishedAt: "2026-11-10",
    seatCity: "Roseau",
    h1: "Roseau County Jail Roster & Inmate Search",
    title: "Roseau County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Roseau County, Minnesota current-inmate information for the detention center in Roseau from the official sheriff inmate list, with jail IDs, source-listed charges, and capture time.",
    article:
      "The Roseau County Sheriff's Office publishes a current inmate list for the Roseau County Detention Center in Roseau. This page reads the same official list, keeps jail IDs and source-listed charges with their offense level, and leaves out ages, arresting agencies, and booking dates.",
    // The Sheriff's Inmate List shows this file from the county's storage bucket.
    officialSourceUrl:
      "https://s3.us-east-2.amazonaws.com/inmates.co.roseau.mn.us/CurrentInmateList.pdf",
    officialSourceLabel: "Roseau County Sheriff's Office inmate list",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Hubbard County",
    slug: "hubbard-county",
    publishedAt: "2026-11-11",
    seatCity: "Park Rapids",
    h1: "Hubbard County Jail Roster & Inmate Search",
    title: "Hubbard County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Hubbard County, Minnesota current-inmate information for the jail in Park Rapids from the official sheriff inmate locator, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Hubbard County Sheriff's Office publishes an inmate locator for the Hubbard County Detention Center in Park Rapids. This page reads everyone the locator lists, opens each person's charges the same way the locator does, keeps booking numbers and source-listed charges, and leaves out birth dates, ages, physical descriptions, and cell locations.",
    officialSourceUrl: "https://prophoenix.co.hubbard.mn.us/InmateLocator/",
    officialSourceLabel: "Hubbard County Sheriff's Office inmate locator",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Kanabec County",
    slug: "kanabec-county",
    publishedAt: "2026-11-11",
    seatCity: "Mora",
    h1: "Kanabec County Jail Roster & Inmate Search",
    title: "Kanabec County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Kanabec County, Minnesota current-inmate information for the jail in Mora from the official sheriff inmate locator, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Kanabec County Sheriff's Office publishes an inmate locator for the Kanabec County Jail in Mora. This page reads everyone the locator lists, opens each person's charges the same way the locator does, keeps booking numbers and source-listed charges, and leaves out birth dates, ages, physical descriptions, and cell locations.",
    officialSourceUrl: "https://jail.kanabec.org/inmatelocator/",
    officialSourceLabel: "Kanabec County Sheriff's Office inmate locator",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Meeker County",
    slug: "meeker-county",
    publishedAt: "2026-11-12",
    seatCity: "Litchfield",
    h1: "Meeker County Jail Roster & Inmate Search",
    title: "Meeker County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Meeker County, Minnesota current-inmate information for the jail in Litchfield from the official sheriff jail roster, with source-listed charges and capture time.",
    article:
      "The Meeker County Sheriff's Office publishes a daily jail roster for the Meeker County Jail in Litchfield. This page reads every page of that roster, checks it against the roster's own total, keeps source-listed charges with their statutes, and leaves out home addresses, ages, and arrest times.",
    officialSourceUrl:
      "https://www.meekercountymn.gov/DocumentCenter/View/721/Meeker-County-Jail-Roster",
    officialSourceLabel: "Meeker County Sheriff's Office jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Wilkin County",
    slug: "wilkin-county",
    publishedAt: "2026-11-12",
    seatCity: "Breckenridge",
    h1: "Wilkin County Jail Roster & Inmate Search",
    title: "Wilkin County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Wilkin County, Minnesota current-inmate information for the jail in Breckenridge from the official in-custody report, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Wilkin County Jail publishes an in-custody report for the jail in Breckenridge. This page reads that report, keeps booking numbers, statutes, and charge descriptions as the report prints them, and leaves out photos, ages, and intake times.",
    officialSourceUrl: "https://co.wilkin.mn.us/jail/custody.html",
    officialSourceLabel: "Wilkin County Jail in-custody report",
    sourceStatus: "audit_pending"
  },

  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Redwood County",
    slug: "redwood-county",
    publishedAt: "2026-10-23",
    seatCity: "Redwood Falls",
    h1: "Redwood County Jail Roster & Inmate Search",
    title: "Redwood County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Redwood County, Minnesota current-inmate information for the jail in Redwood Falls from the Sheriff's official In Custody roster, with charges, statute codes, bail amounts, and capture time.",
    article:
      "The Redwood County Sheriff's Office posts an In Custody roster of everyone held at the Redwood County Jail in Redwood Falls. This page lists each person with every charge and its statute code and the bail amounts on the roster, and leaves out the agency holding them, booking dates, and projected release dates.",
    officialSourceUrl: "https://redwoodcounty-mn.gov/download/17042/",
    officialSourceLabel: "Redwood County Sheriff's Office In Custody roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "minnesota",
    stateName: "Minnesota",
    county: "Watonwan County",
    slug: "watonwan-county",
    publishedAt: "2026-11-06",
    seatCity: "St. James",
    h1: "Watonwan County Jail Roster & Inmate Search",
    title: "Watonwan County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Watonwan County, Minnesota current-inmate information for the jail in St. James from the official jail roster, with source-listed charges, bail entries, and capture time.",
    article:
      "Watonwan County posts a Jail Roster PDF for the county jail in the Law Enforcement Annex of the courthouse in St. James. This page reads every page of that roster, checks its Total Records count, keeps each person's charges and bail entries as printed, and leaves out agencies, booking dates, and release dates.",
    officialSourceUrl: "https://www.watonwancountymn.gov/DocumentCenter/View/67/Jail-Roster",
    officialSourceLabel: "Watonwan County Jail Roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Franklin County",
    slug: "franklin-county",
    publishedAt: "2026-11-07",
    seatCity: "Russellville",
    h1: "Franklin County Jail Roster & Inmate Search",
    title: "Franklin County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Franklin County, Alabama current-inmate information for the detention center in Russellville from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Franklin County Sheriff's Office publishes a current inmate roster for the Franklin County Detention Center in Russellville. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.franklinsheriff.org/roster.php",
    officialSourceLabel: "Franklin County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Chilton County",
    slug: "chilton-county",
    publishedAt: "2026-11-07",
    seatCity: "Clanton",
    h1: "Chilton County Jail Roster & Inmate Search",
    title: "Chilton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Chilton County, Alabama current-inmate information for the jail in Clanton from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Chilton County Sheriff's Office publishes a current inmate roster for the 232-bed Chilton County Jail in Clanton. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl: "https://www.chiltoncountyso.org/roster.php",
    officialSourceLabel: "Chilton County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "St. Clair County",
    slug: "st-clair-county",
    publishedAt: "2026-11-07",
    seatCity: "Pell City",
    h1: "St. Clair County Jail Roster & Inmate Search",
    title: "St. Clair County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search St. Clair County, Alabama current-inmate information for the jail in Pell City from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The St. Clair County Sheriff's Office publishes a current inmate roster for the St. Clair County Jail in Pell City. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.stclairsheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "St. Clair County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Jackson County",
    slug: "jackson-county",
    publishedAt: "2026-11-08",
    seatCity: "Scottsboro",
    h1: "Jackson County Jail Roster & Inmate Search",
    title: "Jackson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jackson County, Alabama current-inmate information for the jail in Scottsboro from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Jackson County Sheriff's Office publishes a current inmate roster for the 208-bed Jackson County Jail in Scottsboro. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.jacksoncountysheriffal.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Jackson County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Marshall County",
    slug: "marshall-county",
    publishedAt: "2026-11-08",
    seatCity: "Guntersville",
    h1: "Marshall County Jail Roster & Inmate Search",
    title: "Marshall County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Marshall County, Alabama current-inmate information for the jail in Guntersville from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Marshall County Sheriff's Office publishes a current inmate roster for the Marshall County Jail in Guntersville. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.marshallso.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Marshall County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Marion County",
    slug: "marion-county",
    publishedAt: "2026-11-08",
    seatCity: "Hamilton",
    h1: "Marion County Jail Roster & Inmate Search",
    title: "Marion County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Marion County, Alabama current-inmate information for the jail in Hamilton from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The Marion County Sheriff's Office publishes a current inmate roster for the Marion County Jail in Hamilton. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.marionsoal.com/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Marion County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "DeKalb County",
    slug: "dekalb-county",
    publishedAt: "2026-11-08",
    seatCity: "Fort Payne",
    h1: "DeKalb County Jail Roster & Inmate Search",
    title: "DeKalb County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search DeKalb County, Alabama current-inmate information for the jail in Fort Payne from the official sheriff roster, with booking numbers, source-listed charges, and capture time.",
    article:
      "The DeKalb County Sheriff's Office publishes a current inmate roster for the DeKalb County Detention Center in Fort Payne. This page reads only the current list, keeps booking numbers and source-listed charges, and does not republish mugshots or ages.",
    officialSourceUrl:
      "https://www.dekalbcountysheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "DeKalb County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Mobile County",
    slug: "mobile-county",
    publishedAt: "2026-11-13",
    seatCity: "Mobile",
    h1: "Mobile County Jail Roster & Inmate Search",
    title: "Mobile County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Mobile County, Alabama current-inmate information for Metro Jail in Mobile from the Sheriff's official current-inmates report, with source-listed charges and capture time.",
    article:
      "The Mobile County Sheriff's Office runs Metro Jail, which holds about 1,500 people a day for the county and the City of Mobile, and publishes a report of everyone currently held. This page reads that report with each person's source-listed charges and leaves out booking dates, bond amounts, and case numbers.",
    officialSourceUrl: "https://all.mobileso.com/OthReports/CurrentInmates.aspx",
    officialSourceLabel: "Mobile County Sheriff's Office current inmates report",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Elmore County",
    slug: "elmore-county",
    publishedAt: "2026-11-15",
    seatCity: "Wetumpka",
    h1: "Elmore County Jail Roster & Inmate Search",
    title: "Elmore County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Elmore County, Alabama current-inmate information for the county jail in Wetumpka from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Elmore County Sheriff's Office runs the county jail in Wetumpka, which holds municipal, county, and state inmates, and publishes a current inmate roster. This page reads that roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.elmoreso.com/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Elmore County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Callaway County",
    slug: "callaway-county",
    publishedAt: "2026-11-15",
    seatCity: "Fulton",
    h1: "Callaway County Jail Roster & Inmate Search",
    title: "Callaway County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Callaway County, Missouri current-inmate information for the county jail in Fulton from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Callaway County Sheriff's Office runs the county jail in Fulton and publishes a current inmate roster. This page reads that roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.callawaysheriff.org/roster.php",
    officialSourceLabel: "Callaway County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "oklahoma",
    stateName: "Oklahoma",
    county: "Mayes County",
    slug: "mayes-county",
    publishedAt: "2026-11-15",
    seatCity: "Pryor",
    h1: "Mayes County Jail Roster & Inmate Search",
    title: "Mayes County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Mayes County, Oklahoma current-inmate information for the county jail in Pryor from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Mayes County Sheriff's Office in Pryor runs the county jail and publishes a current inmate roster. This page reads that roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.mayessheriff.org/roster.php",
    officialSourceLabel: "Mayes County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Cherokee County",
    slug: "cherokee-county",
    publishedAt: "2026-11-15",
    seatCity: "Centre",
    h1: "Cherokee County Jail Roster & Inmate Search",
    title: "Cherokee County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cherokee County, Alabama current-inmate information for the Detention Center in Centre from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Cherokee County Sheriff's Office runs the Detention Center at 110 Cedar Bluff Road in Centre, which holds county, municipal, state, and U.S. Marshals Service inmates, and publishes a current inmate roster. This page reads that roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.cherokeecountyalsheriff.com/roster.php",
    officialSourceLabel: "Cherokee County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Saline County",
    slug: "saline-county",
    publishedAt: "2026-11-15",
    seatCity: "Marshall",
    h1: "Saline County Jail Roster & Inmate Search",
    title: "Saline County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Saline County, Missouri current-inmate information for the county jail in Marshall from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Saline County Sheriff's Office runs the county jail in Marshall, with eight men's pods, one women's pod, and three holding cells, and publishes a current inmate roster. This page reads that roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.salinecountysheriff.com/roster.php",
    officialSourceLabel: "Saline County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "kansas",
    stateName: "Kansas",
    county: "Labette County",
    slug: "labette-county",
    publishedAt: "2026-11-15",
    seatCity: "Oswego",
    h1: "Labette County Jail Roster & Inmate Search",
    title: "Labette County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Labette County, Kansas current-inmate information for the county jail in Oswego from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Labette County Sheriff's Office runs the county jail at 718 5th Street in Oswego and publishes a current inmate roster. This page reads that roster with each person's charges from their roster profile and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl:
      "https://www.labettecountykssheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Labette County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "florida",
    stateName: "Florida",
    county: "Walton County",
    slug: "walton-county",
    publishedAt: "2026-11-16",
    seatCity: "DeFuniak Springs",
    h1: "Walton County Jail Roster & Inmate Search",
    title: "Walton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Walton County, Florida current-inmate information for the county jail in DeFuniak Springs from the Sheriff's official inmate search, with source-listed charges and capture time.",
    article:
      "The Walton County Sheriff's Office runs the Walton County Jail in DeFuniak Springs, an accredited 596-bed jail for men and women, and publishes an inmate search of everyone in custody. This page reads that list with the charges on each person's current booking and leaves out photos, birth dates, addresses, and bonds.",
    officialSourceUrl:
      "https://nwscorrections.waltonso.org/NewWorld.InMateInquiry/WaltonCounty?InCustody=True",
    officialSourceLabel: "Walton County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "florida",
    stateName: "Florida",
    county: "Flagler County",
    slug: "flagler-county",
    publishedAt: "2026-11-16",
    seatCity: "Bunnell",
    h1: "Flagler County Jail Roster & Inmate Search",
    title: "Flagler County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Flagler County, Florida current-inmate information for the Sheriff Perry Hall Inmate Detention Facility in Bunnell from the Sheriff's official inmate search, with source-listed charges and capture time.",
    article:
      "The Flagler County Sheriff's Office runs the Sheriff Perry Hall Inmate Detention Facility at 1002 Justice Lane in Bunnell, with 15 housing units and room for 400 people, and publishes an inmate search of everyone in custody. This page reads that list with the charges on each person's current booking and leaves out photos, birth dates, addresses, and bonds.",
    officialSourceUrl: "https://nwwebcad.fcpsn.org/NewWorld.InmateInquiry/FL0180000?InCustody=True",
    officialSourceLabel: "Flagler County Sheriff's Office inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "georgia",
    stateName: "Georgia",
    county: "Cherokee County",
    slug: "cherokee-county",
    publishedAt: "2026-11-29",
    seatCity: "Canton",
    h1: "Cherokee County Jail Roster & Inmate Search",
    title: "Cherokee County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cherokee County, Georgia current-inmate information for the Adult Detention Center in Canton from the Sheriff's official jail list, with source-listed charges and capture time.",
    article:
      "The Cherokee Sheriff's Office runs the Adult Detention Center at 498 Chattin Drive in Canton and publishes a jail list of everyone held there. This page reads that list with every charge and leaves out inmate IDs, booking dates, arresting agencies, case numbers, and bonds.",
    officialSourceUrl: "https://sheriff.cherokeecountyga.gov/jaillist/inmate-search-report.php",
    officialSourceLabel: "Cherokee Sheriff's Office jail inmate list",
    sourceStatus: "audit_pending"
  },
  {
    state: "georgia",
    stateName: "Georgia",
    county: "Douglas County",
    slug: "douglas-county",
    publishedAt: "2026-11-29",
    seatCity: "Douglasville",
    h1: "Douglas County Jail Roster & Inmate Search",
    title: "Douglas County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Douglas County, Georgia current-inmate information for the jail in Douglasville from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Douglas County Sheriff's Office links a jail portal as its inmate search for the Douglas County Jail in Douglasville. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://douglas-so-ga.zuercherportal.com/#/inmates",
    officialSourceLabel: "Douglas County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "georgia",
    stateName: "Georgia",
    county: "Athens-Clarke County",
    slug: "athens-clarke-county",
    publishedAt: "2026-11-29",
    seatCity: "Athens",
    h1: "Athens-Clarke County Jail Roster & Inmate Search",
    title: "Athens-Clarke County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Athens-Clarke County, Georgia current-inmate information for the Clarke County Jail in Athens from the official prisoner listing, with each person's first charge and capture time.",
    article:
      "The Clarke County Sheriff's Office runs the Clarke County Jail at 3015 Lexington Road in Athens, and the county publishes a current prisoner listing that shows each person's first charge only. This page reads that listing and leaves out ID numbers, booking dates, bonds, case numbers, and years of birth. New bookings appear on the listing after a 24-hour delay.",
    officialSourceUrl: "https://enigma.accgov.com/photo/jailcurrent.asp",
    officialSourceLabel: "Clarke County Jail current prisoner listing",
    sourceStatus: "audit_pending"
  },
  {
    state: "georgia",
    stateName: "Georgia",
    county: "Houston County",
    slug: "houston-county",
    publishedAt: "2026-11-29",
    seatCity: "Perry",
    h1: "Houston County Jail Roster & Inmate Search",
    title: "Houston County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Houston County, Georgia current-inmate information for the Detention Center from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Houston County website links a jail portal as its inmate search for the Houston County Detention Center. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://houston-so-ga.zuercherportal.com/#/inmates",
    officialSourceLabel: "Houston County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "georgia",
    stateName: "Georgia",
    county: "Catoosa County",
    slug: "catoosa-county",
    publishedAt: "2026-12-01",
    seatCity: "Ringgold",
    h1: "Catoosa County Jail Roster & Inmate Search",
    title: "Catoosa County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Catoosa County, Georgia current-inmate information for the Catoosa County Jail in Ringgold from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Catoosa County Sheriff's Office links a jail portal as its current inmate list for the Catoosa County Jail at 5842 Highway 41 in Ringgold. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://catoosa-so-ga.zuercherportal.com/#/inmates",
    officialSourceLabel: "Catoosa County Jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "georgia",
    stateName: "Georgia",
    county: "Toombs County",
    slug: "toombs-county",
    publishedAt: "2026-12-01",
    seatCity: "Lyons",
    h1: "Toombs County Jail Roster & Inmate Search",
    title: "Toombs County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Toombs County, Georgia current-inmate information for the Charles Durst Detention Center in Lyons from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Toombs County Sheriff's Office links a jail portal as its current inmate list for the Charles Durst Detention Center at 357 N.W. Broad Street in Lyons. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://toombs-so-ga.zuercherportal.com/#/inmates",
    officialSourceLabel: "Toombs County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "south-carolina",
    stateName: "South Carolina",
    county: "Anderson County",
    slug: "anderson-county",
    publishedAt: "2026-12-03",
    seatCity: "Anderson",
    h1: "Anderson County Jail Roster & Inmate Search",
    title: "Anderson County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Anderson County, South Carolina current-inmate information for the Anderson County Detention Center in Anderson from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Anderson County Sheriff's Office links a jail portal as its inmate search for the Anderson County Detention Center. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://anderson-so-sc.zuercherportal.com/#/inmates",
    officialSourceLabel: "Anderson County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "south-carolina",
    stateName: "South Carolina",
    county: "Pickens County",
    slug: "pickens-county",
    publishedAt: "2026-12-03",
    seatCity: "Pickens",
    h1: "Pickens County Jail Roster & Inmate Search",
    title: "Pickens County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Pickens County, South Carolina current-inmate information for the Pickens County Detention Center in Pickens from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Pickens County Sheriff's Office links a jail portal as its inmate search for the Pickens County Detention Center at 701 South Catherine Street in Pickens. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://pickens-so-sc.zuercherportal.com/#/inmates",
    officialSourceLabel: "Pickens County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "south-carolina",
    stateName: "South Carolina",
    county: "Oconee County",
    slug: "oconee-county",
    publishedAt: "2026-12-04",
    seatCity: "Walhalla",
    h1: "Oconee County Jail Roster & Inmate Search",
    title: "Oconee County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Oconee County, South Carolina current-inmate information for the Oconee County Detention Center in Walhalla from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Oconee County Sheriff's Office links a jail portal as its inmate search for the Oconee County Detention Center at 300 South Church Street in Walhalla. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://oconee-so-sc.zuercherportal.com/#/inmates",
    officialSourceLabel: "Oconee County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "south-carolina",
    stateName: "South Carolina",
    county: "Laurens County",
    slug: "laurens-county",
    publishedAt: "2026-12-04",
    seatCity: "Laurens",
    h1: "Laurens County Jail Roster & Inmate Search",
    title: "Laurens County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Laurens County, South Carolina current-inmate information for the Johnson Detention Center in Laurens from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Laurens County Sheriff's Office links a jail portal as its inmate search for the Johnson Detention Center at 154 Templeton Road in Laurens. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://laurens-911-sc.zuercherportal.com/#/inmates",
    officialSourceLabel: "Laurens County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "south-carolina",
    stateName: "South Carolina",
    county: "Union County",
    slug: "union-county",
    publishedAt: "2026-12-05",
    seatCity: "Union",
    h1: "Union County Jail Roster & Inmate Search",
    title: "Union County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Union County, South Carolina current-inmate information for the Union County Detention Center in Union from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "Union County links a jail portal as its inmate search for the Union County Detention Center at 1657 Jonesville Highway in Union. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://union-so-sc.zuercherportal.com/#/inmates",
    officialSourceLabel: "Union County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "south-carolina",
    stateName: "South Carolina",
    county: "Colleton County",
    slug: "colleton-county",
    publishedAt: "2026-12-05",
    seatCity: "Walterboro",
    h1: "Colleton County Jail Roster & Inmate Search",
    title: "Colleton County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Colleton County, South Carolina current-inmate information for the Colleton County Detention Center in Walterboro from the official jail portal, with charges, warrants, holds, bond amounts, and capture time.",
    article:
      "The Colleton County Sheriff's Office links a jail portal as its inmate search for the Colleton County Detention Center at 22 Klein Street in Walterboro. This page shows each person still in custody with every charge, warrant, or hold and its bond as the portal lists them, and leaves out ages, photos, and arrest dates.",
    officialSourceUrl: "https://colleton-so-sc.zuercherportal.com/#/inmates",
    officialSourceLabel: "Colleton County Detention Center portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Clermont County",
    slug: "clermont-county",
    publishedAt: "2026-12-06",
    seatCity: "Batavia",
    h1: "Clermont County Jail Roster & Inmate Search",
    title: "Clermont County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Clermont County, Ohio current-inmate information for the Clermont County Jail in Batavia from the Sheriff's jail inmate search, with charges, Ohio Revised Code sections, holds, and capture time.",
    article:
      "The Clermont County Sheriff's Office publishes a jail inmate search that lists everyone held in the Clermont County Jail at 4700 East Filager Road in Batavia. This page shows each person with every charge and its Ohio Revised Code section, or the agency holding them, and leaves out birth dates, case numbers, court dates, and bonds.",
    officialSourceUrl: "https://clermontsheriff.org/jail-inmate-search",
    officialSourceLabel: "Clermont County Sheriff's jail inmate search",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Licking County",
    slug: "licking-county",
    publishedAt: "2026-12-06",
    seatCity: "Newark",
    h1: "Licking County Jail Roster & Inmate Search",
    title: "Licking County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Licking County, Ohio current-inmate information for the Licking County Justice Center in Newark from the Sheriff's active inmate listing, with each open charge, its offense level, and capture time.",
    article:
      "The Licking County Sheriff's Office posts an active inmate listing for the Licking County Justice Center in Newark. This page shows each person with every charge that still holds them, as the listing words it, and leaves out charges the court has already released, housing, booking dates, and bonds.",
    officialSourceUrl: "https://apps.lickingcounty.gov/sheriff/InmateList/",
    officialSourceLabel: "Licking County Sheriff's active inmate listing",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Lake County",
    slug: "lake-county",
    publishedAt: "2026-12-06",
    seatCity: "Painesville",
    h1: "Lake County Jail Roster & Inmate Search",
    title: "Lake County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Lake County, Ohio current-inmate information for the Lake County Adult Detention Facility in Painesville from the Sheriff's daily in-custody report, with every charge and capture time.",
    article:
      "The Lake County Sheriff's Office posts a daily in-custody report for the Lake County Adult Detention Facility at 104 East Erie Street in Painesville. This page reads the newest report and shows each adult held with every charge as the report words it, and leaves out photos, birth dates, booking numbers, courts, dockets, and bonds.",
    officialSourceUrl: "https://webapps.lakecountyohio.gov/JailRoster/JailRosterFiles/",
    officialSourceLabel: "Lake County Sheriff's daily in-custody reports",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Tuscarawas County",
    slug: "tuscarawas-county",
    publishedAt: "2026-12-06",
    seatCity: "New Philadelphia",
    h1: "Tuscarawas County Jail Roster & Inmate Search",
    title: "Tuscarawas County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Tuscarawas County, Ohio current-inmate information for the Tuscarawas County Jail in New Philadelphia from the Sheriff's current inmates report, with each hold reason, its Revised Code section, and capture time.",
    article:
      "The Tuscarawas County Sheriff's Office posts a current inmates report on its jail roster page. This page shows each person held in the county jail with every hold reason and its Ohio Revised Code section, and leaves out booking times, birth dates, ages, and physical descriptions.",
    officialSourceUrl:
      "https://cms3.revize.com/revize/tuscarawas/_assets_/files/Current_Inmates_list_for_TCSO_Website.pdf",
    officialSourceLabel: "Tuscarawas County Sheriff's current inmates report",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Knox County",
    slug: "knox-county",
    publishedAt: "2026-12-07",
    seatCity: "Mount Vernon",
    h1: "Knox County Jail Roster & Inmate Search",
    title: "Knox County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Knox County, Ohio current-inmate information for the Knox County Jail in Mount Vernon from the jail roster linked on the Sheriff's page, with each charge, its Revised Code section, and capture time.",
    article:
      "The Knox County Sheriff's page links a jail roster report posted on the Clerk of Courts site. This page shows each person held in the county jail with every charge and its Ohio Revised Code section, and leaves out photos and arrest dates.",
    officialSourceUrl: "https://www.clerkofcourts.co.knox.oh.us/jailroster/jailroster.pdf",
    officialSourceLabel: "Knox County jail roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Ashland County",
    slug: "ashland-county",
    publishedAt: "2026-12-07",
    seatCity: "Ashland",
    h1: "Ashland County Jail Roster & Inmate Search",
    title: "Ashland County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Ashland County, Ohio current-inmate information for the Ashland County Jail from the Sheriff's active inmates portal, with each charge or hold, its Revised Code section, bond, and capture time.",
    article:
      "The Ashland County Sheriff's Office links an active inmates portal from its corrections page. This page shows each person held in the county jail with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, ages, race, sex, and arrest dates.",
    officialSourceUrl: "https://ashland-so-oh.zuercherportal.com/#/inmates",
    officialSourceLabel: "Ashland County Sheriff's active inmates portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "ohio",
    stateName: "Ohio",
    county: "Paulding County",
    slug: "paulding-county",
    publishedAt: "2026-12-08",
    seatCity: "Paulding",
    h1: "Paulding County Jail Roster & Inmate Search",
    title: "Paulding County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Paulding County, Ohio current-inmate information for the Paulding County Jail from the Sheriff's current inmates portal, with each charge or hold, its Revised Code section, bond, and capture time.",
    article:
      "The Paulding County Sheriff's Office links a current inmates portal under Jail Information on its site. This page shows each person held in the county jail with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://paulding-so-oh.zuercherportal.com/#/inmates",
    officialSourceLabel: "Paulding County Sheriff's current inmates portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "illinois",
    stateName: "Illinois",
    county: "Menard County",
    slug: "menard-county",
    publishedAt: "2026-12-08",
    seatCity: "Petersburg",
    h1: "Menard County Jail Roster & Inmate Search",
    title: "Menard County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Menard County, Illinois current-inmate information for the Menard County Detention Facility in Petersburg from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The Menard County Sheriff's page links a jail portal that shows the current roster of the Menard County Detention Facility in Petersburg. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://menard-911-il.zuercherportal.com/#/",
    officialSourceLabel: "Menard County Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "north-carolina",
    stateName: "North Carolina",
    county: "Catawba County",
    slug: "catawba-county",
    publishedAt: "2026-12-09",
    seatCity: "Newton",
    h1: "Catawba County Jail Roster & Inmate Search",
    title: "Catawba County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Catawba County, North Carolina current-inmate information for the Catawba County Detention Facility in Newton from the Sheriff's Who's in Jail list, with every charge and capture time.",
    article:
      "The Catawba County Sheriff's Office posts a Who's in Jail list of everyone held in the Catawba County Detention Facility in Newton. This page shows each person with every charge as the list prints it, and leaves out photos, ages, confinement dates, bonds, court dates, and dockets.",
    officialSourceUrl: "https://injail.catawbacountync.gov/WhosInJail/",
    officialSourceLabel: "Catawba County Sheriff's Who's in Jail list",
    sourceStatus: "audit_pending"
  },
  {
    state: "tennessee",
    stateName: "Tennessee",
    county: "Fayette County",
    slug: "fayette-county",
    publishedAt: "2026-12-09",
    seatCity: "Somerville",
    h1: "Fayette County Jail Roster & Inmate Search",
    title: "Fayette County, TN Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Fayette County, Tennessee current-inmate information for the Fayette County Jail in Somerville from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The Fayette County Sheriff's Office links a jail portal that shows the current roster of the Fayette County Jail in Somerville. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://fayette-911-tn.zuercherportal.com/#/inmates",
    officialSourceLabel: "Fayette County Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "kentucky",
    stateName: "Kentucky",
    county: "Grayson County",
    slug: "grayson-county",
    publishedAt: "2026-12-09",
    seatCity: "Leitchfield",
    h1: "Grayson County Jail Roster & Inmate Search",
    title: "Grayson County, KY Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Grayson County, Kentucky current-inmate information for the Grayson County Detention Center in Leitchfield from the Jailer's inmate listing, with every charge and capture time.",
    article:
      "The Grayson County Detention Center's website links an inmate listing of everyone held by the Grayson County Jailer in Leitchfield, including the many state and federal inmates the jail houses. This page shows each person with every charge as the listing prints it, and leaves out photos, height, weight, sex, race, age, booking dates, bonds, and dispositions.",
    officialSourceUrl: "https://jms.combinedpublic.net/graysonky/",
    officialSourceLabel: "Grayson County Detention Center inmate listing",
    sourceStatus: "audit_pending"
  },
  {
    state: "indiana",
    stateName: "Indiana",
    county: "Jefferson County",
    slug: "jefferson-county",
    publishedAt: "2026-12-10",
    seatCity: "Madison",
    h1: "Jefferson County Jail Roster & Inmate Search",
    title: "Jefferson County, IN Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Jefferson County, Indiana current-inmate information for the Jefferson County Jail in Madison from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The Jefferson County Sheriff's Office links a jail portal that shows the current roster of the Jefferson County Jail in Madison. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://jefferson-911-in.zuercherportal.com/#/inmates",
    officialSourceLabel: "Jefferson County Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "indiana",
    stateName: "Indiana",
    county: "Wayne County",
    slug: "wayne-county",
    publishedAt: "2026-12-10",
    seatCity: "Richmond",
    h1: "Wayne County Jail Roster & Inmate Search",
    title: "Wayne County, IN Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Wayne County, Indiana current-inmate information for the Wayne County Detention Center in Richmond from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The Wayne County Sheriff's Office links a jail portal that shows the current roster of the Wayne County Detention Center in Richmond. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://wayne-so-in.zuercherportal.com/#/inmates",
    officialSourceLabel: "Wayne County Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },

  {
    state: "louisiana",
    stateName: "Louisiana",
    county: "St. Charles Parish",
    slug: "st-charles-parish",
    publishedAt: "2026-12-16",
    seatCity: "Hahnville",
    h1: "St. Charles Parish Jail Roster & Inmate Search",
    title: "St. Charles Parish, LA Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search St. Charles Parish, Louisiana current-inmate information for the Nelson Coleman Correctional Center in Killona from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The St. Charles Parish Sheriff's Office links a jail portal from its Jail Roster page that shows who is held at the Nelson Coleman Correctional Center in Killona. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://stcharles-so-la.zuercherportal.com/#/inmates",
    officialSourceLabel: "St. Charles Parish Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "louisiana",
    stateName: "Louisiana",
    county: "St. John the Baptist Parish",
    slug: "st-john-the-baptist-parish",
    publishedAt: "2026-12-16",
    seatCity: "Edgard",
    h1: "St. John the Baptist Parish Jail Roster & Inmate Search",
    title: "St. John the Baptist Parish, LA Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search St. John the Baptist Parish, Louisiana current-inmate information for the Sherman Walker Correctional Facility in LaPlace from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The St. John the Baptist Parish Sheriff's Office links a jail portal from its Parish Prison page that shows who is held at the Lt. Sherman Walker Correctional Facility in LaPlace. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://stjohn-so-la.zuercherportal.com/#/inmates",
    officialSourceLabel: "St. John the Baptist Parish Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "louisiana",
    stateName: "Louisiana",
    county: "Iberville Parish",
    slug: "iberville-parish",
    publishedAt: "2026-12-23",
    seatCity: "Plaquemine",
    h1: "Iberville Parish Jail Roster & Inmate Search",
    title: "Iberville Parish, LA Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Iberville Parish, Louisiana current-inmate information for the Iberville Parish Jail in Plaquemine from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The Iberville Parish Sheriff's Office links a jail portal from the Inmate Roster link on its home page that shows who is held at the Iberville Parish Jail in Plaquemine. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://iberville-911-la.zuercherportal.com/#/inmates",
    officialSourceLabel: "Iberville Parish Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "louisiana",
    stateName: "Louisiana",
    county: "Assumption Parish",
    slug: "assumption-parish",
    publishedAt: "2026-12-23",
    seatCity: "Napoleonville",
    h1: "Assumption Parish Jail Roster & Inmate Search",
    title: "Assumption Parish, LA Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Assumption Parish, Louisiana current-inmate information for the Assumption Parish Detention Center in Napoleonville from the Sheriff's jail portal, with each charge or hold, its statute, bond, and capture time.",
    article:
      "The Assumption Parish Sheriff's Office links a jail portal from its Public Portal page that shows who is held at the Assumption Parish Detention Center in Napoleonville. This page shows each person held there with every charge, warrant, or hold and its bond as the portal lists them, and leaves out photos, birth dates, race, sex, and arrest dates.",
    officialSourceUrl: "https://portal.la-assumption-so.centralsquarecloud.com/inmates",
    officialSourceLabel: "Assumption Parish Sheriff's jail portal",
    sourceStatus: "audit_pending"
  },
  {
    state: "wisconsin",
    stateName: "Wisconsin",
    county: "Dunn County",
    slug: "dunn-county",
    publishedAt: "2027-01-01",
    seatCity: "Menomonie",
    h1: "Dunn County Jail Roster & Inmate Search",
    title: "Dunn County, WI Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Dunn County, Wisconsin current-inmate information for the Dunn County Jail in Menomonie from the county's daily Current Inmate List, with each charge, warrant, sentence, or hold and capture time.",
    article:
      "Dunn County posts a Current Inmate List on its Jail page each morning, between 5 and 7 a.m., showing who is held at the Dunn County Jail in Menomonie. This page shows each person on that list with every charge, warrant, sentence, or hold as the county prints it, and leaves out photos, ages, booking dates, and release dates. The list prints no bond amounts, and anyone booked or released after the morning update appears the next day.",
    officialSourceUrl:
      "https://dunncountywi.gov/index.asp?SEC=%7BEEB87EC6-720F-4C6F-BFDF-8994E563B26C%7D",
    officialSourceLabel: "Dunn County Current Inmate Listing",
    sourceStatus: "audit_pending"
  },

  {
    state: "missouri",
    stateName: "Missouri",
    county: "Cape Girardeau County",
    slug: "cape-girardeau-county",
    publishedAt: "2026-11-17",
    seatCity: "Jackson",
    h1: "Cape Girardeau County Jail Roster & Inmate Search",
    title: "Cape Girardeau County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Cape Girardeau County, Missouri current-inmate information for the county jail in Jackson from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Cape Girardeau County Sheriff's Office in Jackson runs the county jail and publishes a current inmate roster. This page reads that roster with each person's source-listed charges, including the Missouri statute number in front of each one, and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl:
      "https://www.capecountysheriff.org/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Cape Girardeau County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Colbert County",
    slug: "colbert-county",
    publishedAt: "2026-11-17",
    seatCity: "Tuscumbia",
    h1: "Colbert County Jail Roster & Inmate Search",
    title: "Colbert County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Colbert County, Alabama current-inmate information for the county jail in Tuscumbia from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Colbert County Sheriff's Office runs the Colbert County Jail at 107 W. 4th Street in Tuscumbia, which holds men; women arrested in the county are held at the Tuscumbia City Jail. This page reads the Sheriff's current inmate roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.colbertsheriff.net/roster.php",
    officialSourceLabel: "Colbert County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "alabama",
    stateName: "Alabama",
    county: "Pickens County",
    slug: "pickens-county",
    publishedAt: "2026-11-20",
    seatCity: "Carrollton",
    h1: "Pickens County Jail Roster & Inmate Search",
    title: "Pickens County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Pickens County, Alabama current-inmate information for the county jail in Carrollton from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Pickens County Sheriff's Office runs the county jail at 188 Cemetery Street in Carrollton and publishes a current inmate roster. This page reads that roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl: "https://www.pcsoal.org/roster.php",
    officialSourceLabel: "Pickens County Sheriff's Office inmate roster",
    sourceStatus: "audit_pending"
  },
  {
    state: "missouri",
    stateName: "Missouri",
    county: "Caldwell County",
    slug: "caldwell-county",
    publishedAt: "2026-11-20",
    seatCity: "Kingston",
    h1: "Caldwell County Jail Roster & Inmate Search",
    title: "Caldwell County Jail Roster & Inmate Search - JailAtlas.com",
    description:
      "Search Caldwell County, Missouri current-inmate information for the Detention Center in Kingston from the Sheriff's official inmate roster, with source-listed charges and capture time.",
    article:
      "The Caldwell County Sheriff's Department runs the 178-bed Caldwell County Detention Center in Kingston, opened in 2004, which holds men and women from Caldwell County, nearby counties, and the U.S. Marshals Service. This page reads the Sheriff's current inmate roster with each person's source-listed charges and leaves out photos, ages, booking dates, and bonds.",
    officialSourceUrl:
      "https://www.caldwellcosdmo.gov/inmate-roster/filters/current/booking_time=desc/1",
    officialSourceLabel: "Caldwell County Sheriff's Department inmate roster",
    sourceStatus: "audit_pending"
  }
];

export function countiesForState(state: CoverageState): readonly CountyCoverageBrief[] {
  return countyCoverageCatalog.filter((county) => county.state === state);
}

export function findCountyCoverage(state: string, county: string): CountyCoverageBrief | undefined {
  return countyCoverageCatalog.find((entry) => entry.state === state && entry.slug === county);
}

export function coveragePreviewAllowed(): boolean {
  return !isProductionEnvironment(readEnvironment());
}

export function countyCoveragePath(entry: CountyCoverageBrief): string {
  return `/${entry.state}/${entry.slug}/custody/`;
}
