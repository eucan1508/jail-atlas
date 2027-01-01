import {
  NormalizedCustodySnapshotSchema,
  type BondEntry,
  type Booking,
  type Charge
} from "@jail-atlas/domain";
import { z } from "zod";

import type {
  AdapterContext,
  AdapterStage,
  EmptyResultInterpretation,
  FailureClassification,
  FetchResult,
  NormalizationResult,
  ParseResult,
  SourceAdapter,
  SourceHealth,
  ValidationResult
} from "./contracts.js";

/**
 * A sheriff's jail portal of the kind several Iowa counties run (Zuercher, now CentralSquare).
 * The Inmates page posts a JSON query for everyone in custody on a date and gets back each
 * person with their hold reasons: charges, warrants, sentences, and holds for other agencies.
 */
export type JailPortalConfig = Readonly<{
  adapterKey: string;
  /** "Clinton County"; used in the failure message. */
  countyName: string;
  diagnosticPrefix: string;
  origin: string;
  /**
   * The Inmates page path the sheriff's site links, which the source row records. Older portals
   * route it in the browser ("/#/inmates"); the bare path answers 404 there.
   */
  sourcePath: string;
  /**
   * Newer CentralSquare-hosted portals guard the list with a session-bound CSRF token, handed out
   * by a token endpoint before the list is asked for.
   */
  sessionToken: boolean;
  /**
   * Newer portals take the "in custody on" filter as a local date; older Zuercher-hosted ones
   * take the browser's full filter set with a timestamp.
   */
  inCustodyFilter: "local_date" | "timestamp_with_filters";
  /**
   * South Carolina portals type some charges without a code section ("Charge: Family Court Bench
   * Warrant"), put a heading saying why the person is held before a code section or offense code,
   * and use their own sentence headings. Elsewhere those forms mean the format changed, so they
   * fail closed.
   */
  chargesWithoutStatute?: boolean;
  /**
   * Illinois portals put a heading of their own before the code section ("Charge (ON VIEW): 720
   * ILCS 5/12-3.2 - Domestic Battery (M)", "Charge/Arrest: ..."). Only the full headings named
   * here are read as charges; any other heading fails closed until someone checks what it means.
   */
  chargeHeadings?: readonly string[];
  /** Louisiana parishes cite Revised Statutes with a colon and use their own headings. */
  louisianaStatutes?: boolean;
}>;

export type JailPortalParseOptions = Readonly<{
  chargesWithoutStatute?: boolean;
  chargeHeadings?: readonly string[];
  louisianaStatutes?: boolean;
}>;

export const CLINTON_COUNTY_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "clinton-county-iowa-current-roster",
  countyName: "Clinton County",
  diagnosticPrefix: "CLINTON_COUNTY",
  origin: "https://portal.ia-clinton-so.centralsquarecloud.com",
  sourcePath: "/inmates",
  sessionToken: true,
  inCustodyFilter: "local_date"
};

export const MARSHALL_COUNTY_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "marshall-county-iowa-current-roster",
  countyName: "Marshall County",
  diagnosticPrefix: "MARSHALL_COUNTY",
  origin: "https://marshall-so-ia.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const WAPELLO_COUNTY_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "wapello-county-iowa-current-roster",
  countyName: "Wapello County",
  diagnosticPrefix: "WAPELLO_COUNTY",
  origin: "https://wapello-so-ia.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const UPSHUR_COUNTY_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "upshur-county-tx-current-roster",
  countyName: "Upshur County",
  diagnosticPrefix: "UPSHUR_COUNTY",
  origin: "https://upshur-so-tx.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const WASHINGTON_COUNTY_TX_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "washington-county-tx-current-roster",
  countyName: "Washington County",
  diagnosticPrefix: "WASHINGTON_COUNTY_TX",
  origin: "https://washington-911-tx.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const DOUGLAS_COUNTY_GA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "douglas-county-ga-current-roster",
  countyName: "Douglas County",
  diagnosticPrefix: "DOUGLAS_COUNTY_GA",
  origin: "https://douglas-so-ga.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const HOUSTON_COUNTY_GA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "houston-county-ga-current-roster",
  countyName: "Houston County",
  diagnosticPrefix: "HOUSTON_COUNTY_GA",
  origin: "https://houston-so-ga.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const CATOOSA_COUNTY_GA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "catoosa-county-ga-current-roster",
  countyName: "Catoosa County",
  diagnosticPrefix: "CATOOSA_COUNTY_GA",
  origin: "https://catoosa-so-ga.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const TOOMBS_COUNTY_GA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "toombs-county-ga-current-roster",
  countyName: "Toombs County",
  diagnosticPrefix: "TOOMBS_COUNTY_GA",
  origin: "https://toombs-so-ga.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const ANDERSON_COUNTY_SC_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "anderson-county-sc-current-roster",
  countyName: "Anderson County",
  diagnosticPrefix: "ANDERSON_COUNTY_SC",
  origin: "https://anderson-so-sc.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const PICKENS_COUNTY_SC_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "pickens-county-sc-current-roster",
  countyName: "Pickens County",
  diagnosticPrefix: "PICKENS_COUNTY_SC",
  origin: "https://pickens-so-sc.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const OCONEE_COUNTY_SC_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "oconee-county-sc-current-roster",
  countyName: "Oconee County",
  diagnosticPrefix: "OCONEE_COUNTY_SC",
  origin: "https://oconee-so-sc.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const LAURENS_COUNTY_SC_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "laurens-county-sc-current-roster",
  countyName: "Laurens County",
  diagnosticPrefix: "LAURENS_COUNTY_SC",
  origin: "https://laurens-911-sc.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const UNION_COUNTY_SC_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "union-county-sc-current-roster",
  countyName: "Union County",
  diagnosticPrefix: "UNION_COUNTY_SC",
  origin: "https://union-so-sc.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const COLLETON_COUNTY_SC_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "colleton-county-sc-current-roster",
  countyName: "Colleton County",
  diagnosticPrefix: "COLLETON_COUNTY_SC",
  origin: "https://colleton-so-sc.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const ASHLAND_COUNTY_OH_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "ashland-county-oh-current-roster",
  countyName: "Ashland County",
  diagnosticPrefix: "ASHLAND_COUNTY_OH",
  origin: "https://ashland-so-oh.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const PAULDING_COUNTY_OH_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "paulding-county-oh-current-roster",
  countyName: "Paulding County",
  diagnosticPrefix: "PAULDING_COUNTY_OH",
  origin: "https://paulding-so-oh.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const ROCK_ISLAND_COUNTY_IL_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "rock-island-county-il-current-roster",
  countyName: "Rock Island County",
  diagnosticPrefix: "ROCK_ISLAND_COUNTY_IL",
  origin: "https://rockisland-911-il.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargeHeadings: ["Charge (ON VIEW)"]
};

export const MENARD_COUNTY_IL_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "menard-county-il-current-roster",
  countyName: "Menard County",
  diagnosticPrefix: "MENARD_COUNTY_IL",
  origin: "https://menard-911-il.zuercherportal.com",
  // The Sheriff's page links the portal's home page, which says it shows the current roster.
  sourcePath: "/#/",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargeHeadings: ["Charge/Arrest"]
};

export const WASHINGTON_COUNTY_TN_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "washington-county-tn-current-roster",
  countyName: "Washington County",
  diagnosticPrefix: "WASHINGTON_COUNTY_TN",
  origin: "https://washington-so-tn.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const FAYETTE_COUNTY_TN_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "fayette-county-tn-current-roster",
  countyName: "Fayette County",
  diagnosticPrefix: "FAYETTE_COUNTY_TN",
  origin: "https://fayette-911-tn.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

export const JEFFERSON_COUNTY_IN_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "jefferson-county-in-current-roster",
  countyName: "Jefferson County",
  diagnosticPrefix: "JEFFERSON_COUNTY_IN",
  origin: "https://jefferson-911-in.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const ST_CHARLES_PARISH_LA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "st-charles-parish-la-current-roster",
  countyName: "St. Charles Parish",
  diagnosticPrefix: "ST_CHARLES_PARISH_LA",
  origin: "https://stcharles-so-la.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  louisianaStatutes: true
};

export const ST_JOHN_THE_BAPTIST_PARISH_LA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "st-john-the-baptist-parish-la-current-roster",
  countyName: "St. John the Baptist Parish",
  diagnosticPrefix: "ST_JOHN_THE_BAPTIST_PARISH_LA",
  origin: "https://stjohn-so-la.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  louisianaStatutes: true
};

export const WAYNE_COUNTY_IN_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "wayne-county-in-current-roster",
  countyName: "Wayne County",
  diagnosticPrefix: "WAYNE_COUNTY_IN",
  origin: "https://wayne-so-in.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  chargesWithoutStatute: true
};

export const IBERVILLE_PARISH_LA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "iberville-parish-la-current-roster",
  countyName: "Iberville Parish",
  diagnosticPrefix: "IBERVILLE_PARISH_LA",
  origin: "https://iberville-911-la.zuercherportal.com",
  sourcePath: "/#/inmates",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters",
  louisianaStatutes: true
};

export const ASSUMPTION_PARISH_LA_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "assumption-parish-la-current-roster",
  countyName: "Assumption Parish",
  diagnosticPrefix: "ASSUMPTION_PARISH_LA",
  origin: "https://portal.la-assumption-so.centralsquarecloud.com",
  sourcePath: "/inmates",
  sessionToken: true,
  inCustodyFilter: "local_date",
  louisianaStatutes: true
};

export const ST_CROIX_COUNTY_WI_JAIL_PORTAL: JailPortalConfig = {
  adapterKey: "st-croix-county-wi-current-roster",
  countyName: "St. Croix County",
  diagnosticPrefix: "ST_CROIX_COUNTY_WI",
  origin: "https://stcroix-so-wi.zuercherportal.com",
  // The county's Jail page links the portal's home page, which says it shows the current roster.
  sourcePath: "/#/",
  sessionToken: false,
  inCustodyFilter: "timestamp_with_filters"
};

const JAIL_PORTALS = [
  CLINTON_COUNTY_JAIL_PORTAL,
  MARSHALL_COUNTY_JAIL_PORTAL,
  WAPELLO_COUNTY_JAIL_PORTAL,
  UPSHUR_COUNTY_JAIL_PORTAL,
  WASHINGTON_COUNTY_TX_JAIL_PORTAL,
  DOUGLAS_COUNTY_GA_JAIL_PORTAL,
  HOUSTON_COUNTY_GA_JAIL_PORTAL,
  CATOOSA_COUNTY_GA_JAIL_PORTAL,
  TOOMBS_COUNTY_GA_JAIL_PORTAL,
  ANDERSON_COUNTY_SC_JAIL_PORTAL,
  PICKENS_COUNTY_SC_JAIL_PORTAL,
  OCONEE_COUNTY_SC_JAIL_PORTAL,
  LAURENS_COUNTY_SC_JAIL_PORTAL,
  UNION_COUNTY_SC_JAIL_PORTAL,
  COLLETON_COUNTY_SC_JAIL_PORTAL,
  ASHLAND_COUNTY_OH_JAIL_PORTAL,
  PAULDING_COUNTY_OH_JAIL_PORTAL,
  ROCK_ISLAND_COUNTY_IL_JAIL_PORTAL,
  MENARD_COUNTY_IL_JAIL_PORTAL,
  WASHINGTON_COUNTY_TN_JAIL_PORTAL,
  FAYETTE_COUNTY_TN_JAIL_PORTAL,
  JEFFERSON_COUNTY_IN_JAIL_PORTAL,
  WAYNE_COUNTY_IN_JAIL_PORTAL,
  ST_CHARLES_PARISH_LA_JAIL_PORTAL,
  ST_JOHN_THE_BAPTIST_PARISH_LA_JAIL_PORTAL,
  IBERVILLE_PARISH_LA_JAIL_PORTAL,
  ASSUMPTION_PARISH_LA_JAIL_PORTAL,
  ST_CROIX_COUNTY_WI_JAIL_PORTAL
] as const;

/** The portal configuration for an adapter key, or undefined when the key is not a jail portal. */
export function jailPortal(adapterKey: string | null | undefined): JailPortalConfig | undefined {
  return JAIL_PORTALS.find((portal) => portal.adapterKey === adapterKey);
}

export const CLINTON_COUNTY_ADAPTER_KEY = CLINTON_COUNTY_JAIL_PORTAL.adapterKey;
export const MARSHALL_COUNTY_ADAPTER_KEY = MARSHALL_COUNTY_JAIL_PORTAL.adapterKey;
export const CLINTON_COUNTY_CURRENT_SOURCE_URL = jailPortalSourceUrl(CLINTON_COUNTY_JAIL_PORTAL);
export const MARSHALL_COUNTY_CURRENT_SOURCE_URL = jailPortalSourceUrl(MARSHALL_COUNTY_JAIL_PORTAL);
export const WAPELLO_COUNTY_ADAPTER_KEY = WAPELLO_COUNTY_JAIL_PORTAL.adapterKey;
export const WAPELLO_COUNTY_CURRENT_SOURCE_URL = jailPortalSourceUrl(WAPELLO_COUNTY_JAIL_PORTAL);
export const UPSHUR_COUNTY_ADAPTER_KEY = UPSHUR_COUNTY_JAIL_PORTAL.adapterKey;
export const UPSHUR_COUNTY_CURRENT_SOURCE_URL = jailPortalSourceUrl(UPSHUR_COUNTY_JAIL_PORTAL);
export const JAIL_PORTAL_PARSER_VERSION = "1.0.0" as const;

/** The Inmates page a sheriff's site links; the source row records this URL. */
export function jailPortalSourceUrl(config: JailPortalConfig): string {
  return `${config.origin}${config.sourcePath}`;
}
export function jailPortalTokenUrl(config: JailPortalConfig): string {
  return `${config.origin}/api/portal/config/xsrf_token`;
}
export function jailPortalInitUrl(config: JailPortalConfig): string {
  return `${config.origin}/api/portal/inmates/init`;
}
export function jailPortalListUrl(config: JailPortalConfig): string {
  return `${config.origin}/api/portal/inmates/load`;
}
/** The API paths the transport must allow for a portal. */
export function jailPortalPaths(config: JailPortalConfig): string[] {
  return config.sessionToken
    ? ["/api/portal/config/xsrf_token", "/api/portal/inmates/load"]
    : ["/api/portal/inmates/init", "/api/portal/inmates/load"];
}

const MAX_RECORDS = 900;
const MAX_SHARE_WITHOUT_HOLD_REASONS = 0.1;
const EXPUNGED_TEXT = /^(?:EXP - )?EXPUNGED$/i;
// Marshall County has listed one person with more than 90 hold reasons.
// Houston County, GA has listed one person with more than 200.
const MAX_HOLD_REASONS = 500;
// Every portal jail is on Central time; the "in custody on" filter takes the local date.
const JAIL_TIME_ZONE = "America/Chicago";
const SET_CSRF_MESSAGE = "CSRF token set";
// Iowa code sections ("321J.2(2)(a)"), Texas code sections ("PC 22.01(b-2)"), Arkansas code
// ("5-64-443(a)(2)"), and city ordinances ("25-76(a)"). Section letters are sometimes typed in
// lower case ("321j.21").
// Georgia code sections can end in a decimal ("16-5-23.1(f)(2)"), and some entries put a space
// before a subsection ("16-8-12 (B)") or repeat its opening parenthesis ("16-5-23((e)(1)"). South
// Carolina sections can end with a digit after the subsections ("16-25-0020(e)(1)(a)1"). Ohio
// Revised Code sections have four digits and run their subsections on ("2911.21A1", "2917.11 E3d").
const OHIO_SECTION = String.raw`\d{4}\.\d{1,4}(?:[A-Za-z0-9]{1,8}| [A-Z][A-Za-z0-9]{1,6})?`;
const STATUTE = String.raw`(?:[A-Z]{1,4} )?(?:${OHIO_SECTION}|\d{1,3}[A-Za-z]?\.\d+[A-Za-z]?|\d{1,3}(?:-\d{1,4}[A-Z]?)+(?:\.\d{1,3})?)(?: ?\(\(?[0-9A-Za-z,-]+\))*\d?`;
// Some Georgia entries name the level after the section ("16-5-23.1(f)(2) FELONY - BATTERY").
const CHARGE_TEXT = new RegExp(String.raw`^Charge: (${STATUTE})(?: (FELONY|MISDEMEANOR))? - (.+)$`);
// Texas portals: "Reportable Charge: PC 22.01(a)(1) - ASSAULT CAUSES BODILY INJURY-13990031",
// with the code named before the section and the state offense code after the offense. Holds
// with no section carry a short code ("FD - Federal Detainer") or only the offense code
// ("50990056 - TAMPER W/ ELECTRONIC MONITORING DEVICE-50990056"); those keep no statute.
// A Texas hold with no code at all: "Non-reportable Charge: ICE DETAINER".
const TEXAS_HOLD_TEXT = /^(?:Reportable|Non-reportable) Charge: ([A-Za-z][A-Za-z ]{1,60})$/;
// The state offense code Texas portals append to an offense ("ASSAULT-13990031").
const TEXAS_OFFENSE_CODE = /[- ]\s?\d{8}$/;
const TEXAS_CHARGE_TEXT =
  /^(?:Reportable|Non-reportable) Charge: (?:([A-Z]{1,4} \d[0-9A-Za-z.]*(?:\([0-9A-Za-z,-]+\))*)|[A-Za-z]{1,10}|\d{8}) - (.+?)(?:[- ]\s?\d{8})?( \([A-Za-z ]+\))?$/;
// "Detainer-Out of County Hold: 908.11 - Violation Of Probation - 1985".
const DETAINER_TEXT = new RegExp(String.raw`^Detainer-Out of County Hold: (${STATUTE}) - (.+)$`);
// A Louisiana Revised Statute, cited with a colon ("14:30.1", "40:966 A(1)", "14:98A(1)",
// "15:571.11.1", "14:35.3L", "14:67/B"). Some parishes put the subsection after a period
// ("40:966.A1", "14:95.1.E(1)(a)") or cite two statutes together ("14:67/14:67.1", "14:27-14:30").
const LOUISIANA_STATUTE = String.raw`\d{1,2}:\d{1,4}(?:[.-]\d{1,4}){0,3}[A-Z]{0,2}(?:\.[A-Z]\d{0,2})?(?:[\/-]\d{1,2}:\d{1,4}(?:\.\d{1,4}){0,3})?(?:\/[A-Z0-9]{1,3})?(?: ?[A-Z]{1,2})?(?: ?\([0-9A-Za-z]{1,3}\))*`;
// "Bench warrant W2600586 issued by Clinton, IA (908.11 - Violation Of Probation - 1985)"; the
// warrant number, the issuing court, and the charge in parentheses are each sometimes left out,
// and the charge can carry a short code ("Blue - Blue Warrant") instead of a statute, or no code
// at all ("Unspecified warrant ETX2711000036 (ICE DETAINER)"). Some types name the level first
// ("Felony - Criminal warrant W202600373 (PC 42.072(b) - STALKING)"), and some warrant numbers
// end with a period ("Unspecified warrant 26-01-02-0123. (16-8-12 - THEFT)") or list several
// numbers ("2026MP0000001/2026MP0000002", "WAR#12345"). Type words can carry parentheses, hyphens,
// periods, or a slash ("Bench(FTA) warrant", "Probation Non-Comp. warrant", "Bench/Fugitive
// warrant").
const WARRANT_TEXT = new RegExp(
  String.raw`^Warrant: ((?:(?:[A-Za-z][A-Za-z()./-]*|/)(?: -)? )*?warrant)(?: +[A-Za-z0-9.,/#:-]+)*?(?: +issued by [^()]+)?(?: \((?:(?:(${STATUTE}|${LOUISIANA_STATUTE})|[A-Za-z]{1,10}|\d{8}) - )?(.+)\))?$`
);
// The South Carolina offense code ("2101 - ") between a code section and the offense.
const SC_OFFENSE_CODE = /^\d{3,4} - /;
// Either part can be missing: "Revoked Bond Motion: 16-25-0020(A) - Assault ..." has no offense
// code, and "Bond Revoked: 2101 - Assault" has no code section.
// Laurens County uses two-digit offense codes, puts a court prefix before some sections ("GS/CC
// 16-13-30 - ..."), and sometimes repeats the section before the offense.
const SC_CHARGE_TEXT = new RegExp(
  String.raw`^([A-Z][A-Za-z .()]{0,60}): (?:(?:[A-Z]{1,4}/[A-Z]{1,4} )?(${STATUTE}) - (?:\d{2,4} - )?|\d{2,4} - )(?=.*[A-Za-z])(.+)$`
);
// Colleton County numbers offenses with its own dotted code instead of a code section ("Charge:
// 1.01.001 - Resisting Arrest"); the code is not a statute and is dropped.
const SC_LOCAL_CODE_CHARGE_TEXT =
  /^([A-Z][A-Za-z .()]{0,60}): \d{1,2}\.\d{2}\.\d{3} - (?=.*[A-Za-z])(.+)$/;
// "Holding for Other Agency: Synthetic County Sheriff", naming only the agency the person is held
// for.
const SC_OTHER_AGENCY_HOLD_TEXT =
  /^([A-Z][A-Za-z ]{0,30} [Ff]or Other Agency): ([A-Za-z][A-Za-z0-9 .,'&()/]{1,100})$/;
// "Pretrial: Hold for Other Agency - Hold for Other Agency".
const SC_REPEATED_HOLD_TEXT = /^([A-Z][A-Za-z .()]{0,60}): ([A-Z][A-Za-z ]{2,60}) - \2$/;
// "Charge: Family Court Bench Warrant", or with a one-digit placeholder code ("Charge: 0 - Family
// Court Bench Warrant").
// Tennessee portals number some charges with a lettered local code or case number instead of a
// code section ("Charge: PV-26-123 - Probation Violation", "Charge: RB-RB - Revoked Bond"); the
// code is not a statute and is dropped. Some pair a short name with the offense ("Charge: FTA /
// Failure to Appear"), which is kept as printed.
const LETTER_CODE_CHARGE_TEXT =
  /^Charge: [A-Za-z]{1,6}(?:-[A-Za-z0-9]{1,6}){0,3} - ([A-Za-z][^:]{1,200})$/;
const SLASH_CHARGE_TEXT = /^Charge: ([A-Za-z][A-Za-z ]{0,40} \/ [A-Za-z][^:]{1,200})$/;
// Indiana Code sections have three or four parts, some with a decimal ("35-44.1-3-1", "7.1-5-7-7"),
// subsections that may follow a space, and sometimes a bracketed level code ("35-43-4-2(a)(1)(A)
// [12H]"); some entries put the offense right after the section with no dash ("35-48-4-6.1(A)
// Possession of Methamphetamine (L6)").
const INDIANA_CHARGE_TEXT =
  /^Charge: (\d{1,3}(?:\.\d{1,3})?(?:-\d{1,4}(?:\.\d{1,3})?){1,4}(?: ?\([0-9A-Za-z]{1,4}\)\d?)*(?:\[[0-9A-Za-z]{1,6}\])?)(?: - | )([A-Za-z].{1,999})$/;
// The same Indiana entry when the person is held on a court order
// ("Court Order : 35-44.1-3-1 - L6-Obstruction of Justice").
const INDIANA_COURT_ORDER_TEXT = new RegExp(
  INDIANA_CHARGE_TEXT.source.replace("^Charge: ", "^Court Order ?: ")
);
// Louisiana portals file entries under a heading that says why the person is held ("Charge:",
// "ONSITE CHARGE:", "WARRANT:", "DISTRICT COURT:", "HOLDING OTHER AGENCY:", "P & P :"). The code
// is a Revised Statute with a colon ("14:30.1", "40:966 A(1)", "14:98A(1)", "15:571.11.1",
// "14:35.3L", "14:67/B"), a local ordinance, article, or bare number ("City Ord 123", "Art 899",
// "LA RS 32-1(B)", "123"), or a lone period when none was entered; the offense can start with a
// digit ("2ND DEGREE BATTERY").
const LOUISIANA_HEADING = String.raw`([A-Z][A-Za-z]{0,20}(?: (?:&|[A-Za-z]{1,20})){0,4})`;
const LOUISIANA_LOCAL_CODE = String.raw`(?:[A-Za-z]{1,12}(?: [A-Za-z]{1,12}){0,2} )?\d{1,5}(?:-\d{1,4})?[A-Za-z]?(?:\([0-9A-Za-z]{1,3}\))*`;
// A code typed with periods only ("14.34.9.1"), kept as printed.
const LOUISIANA_DOTTED_CODE = String.raw`\d{1,3}(?:\.\d{1,4}){2,3}`;
const LOUISIANA_CHARGE_TEXT = new RegExp(
  String.raw`^${LOUISIANA_HEADING} ?: (?:(${LOUISIANA_STATUTE}|${LOUISIANA_LOCAL_CODE}|${LOUISIANA_DOTTED_CODE})|\.) - (\S.{0,999})$`
);
// "Probation & Parole Detainer for State of Louisiana", kept as printed.
const LOUISIANA_DETAINER_TEXT =
  /^[A-Z][A-Za-z]{0,20} & [A-Z][A-Za-z]{0,20}(?: [A-Za-z]{1,20})? Detainer for [A-Za-z][A-Za-z .,'&-]{1,80}$/;
// A warrant or hold named with its court ("Charge: Warrant - 29th JDC Bench Warrant"), kept as
// printed.
const LOUISIANA_COURT_CHARGE_TEXT = new RegExp(
  String.raw`^${LOUISIANA_HEADING} ?: ([A-Za-z][A-Za-z ]{0,30} - \d{1,2}(?:st|nd|rd|th) .{1,200})$`
);

// A hold named by its heading: "Parole Hold: Indiana Parole", "72 Hour Hold : 72 hour hold".
const NAMED_HOLD_TEXT = /^([0-9A-Z][0-9A-Za-z ]{0,30} Hold) ?: ([0-9A-Za-z][^:]{0,150})$/;
const PLAIN_CHARGE_TEXT = /^Charge: (?:\d - )?([A-Za-z][^:]{1,200})$/;
const SENTENCE_TEXT =
  /^(Sentenced|Mittimus|Intermittent Mittimus|Electronic Monitoring Program): (Serving .+)$/;
// A longer sentence heading: "Sentenced To Jail: Serving 1095 Days - ...",
// "Weekend Sentenced: Serving 30 Days - ...".
const NAMED_SENTENCE_TEXT =
  /^((?:[A-Za-z]{1,20} )?Sentenced(?: [A-Za-z ]{1,30})?): (Serving \d{1,4} [A-Za-z]+ - .+)$/;
// South Carolina portals use other sentence headings before "Serving 30 Days - ...".
const SC_SENTENCE_TEXT = /^([A-Z][A-Za-z ]{2,40}): (Serving \d{1,4} [A-Za-z]+ - .+)$/;
// "Hold-Out of County for Scott County Sheriff's Office", "Additional Hold for State of Iowa",
// "Hold For Court for Marshall County Court", "Federal for Federal".
// "Sheriff's Hold for Toombs County Superior Court".
// "St. Probation for La. Probation & Parole": the agency can be abbreviated with a period.
const HOLD_TEXT = /^([A-Z][A-Za-z'. -]{0,40}) for (.+)$/;
const ARREST_DATE = /^Arrest Date \d{2}\/\d{2}\/\d{4}$/;
// "Set By Riddle", "Set By PCT 2 JP", or a bond schedule ("Set By Pre-Set Bond").
// South Carolina portals add the setter's role in parentheses ("Set By Jane Doe (Clerk of Court)").
// Two setters can share an entry ("Set By Doe/Roe").
const SET_BY = /^Set By(?: [A-Za-z0-9 .'(),/-]+)?$/;
// "Bond - Cash Only, $5000.00", "Bond - No Bond", "Bond - Cash / Multiple Cases", "Bond - $0.00".
const BOND_TEXT = /^Bond - (?:([^$,][^,]*)(?:, (?=\$)|$))?(?:\$(\d+)\.(\d{2}))?$/;
const NAME_TEXT = /^[^,]+, .+$/;

const PortalRecordSchema = z.object({
  name: z.string(),
  // A booking still being entered can come back with no hold reasons at all.
  hold_reasons: z.string().nullable(),
  is_juvenile: z.boolean(),
  release_date: z.string().nullable(),
  arrest_date: z.string().nullable()
});
const PortalListSchema = z.object({
  records: z.array(z.unknown()).max(MAX_RECORDS),
  total_record_count: z.number().int().nonnegative()
});

const JailPortalBondSchema = z.object({
  type: z.string().min(1).max(100).nullable(),
  noBond: z.boolean(),
  // The portal printed "No Bond" next to a non-zero amount, so neither reading can be trusted.
  conflicting: z.boolean(),
  amountMinor: z.number().int().nonnegative().max(100_000_000_000).nullable()
});
const JailPortalHoldReasonSchema = z.object({
  label: z.string().min(1).max(150),
  statuteCode: z.string().min(1).max(100).nullable(),
  description: z.string().min(1).max(1_000),
  bond: JailPortalBondSchema.nullable()
});
const JailPortalRecordSchema = z.object({
  recordKey: z.string().min(1).max(400),
  displayName: z.string().trim().min(2).max(250),
  holdReasons: z.array(JailPortalHoldReasonSchema).max(MAX_HOLD_REASONS)
});
const JailPortalRosterSchema = z.object({
  records: z.array(JailPortalRecordSchema).max(MAX_RECORDS),
  validEmptyMarker: z.boolean()
});

export type JailPortalRoster = z.infer<typeof JailPortalRosterSchema>;
type JailPortalHoldReason = z.infer<typeof JailPortalHoldReasonSchema>;
type JailPortalBond = z.infer<typeof JailPortalBondSchema>;
export type JailPortalFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type JailPortalIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge" | "bond",
  sourceKey: string
) => string;

export interface JailPortalAdapterOptions {
  readonly fetch: JailPortalFetch;
  readonly facilityId: string;
  readonly createId: JailPortalIdFactory;
  readonly nowMs?: () => number;
}

function normalizeText(value: string): string {
  return (
    value
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&#39;|&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      // "&amp;" last, so an escaped entity such as "&amp;lt;" stays literal text.
      .replace(/&amp;/g, "&")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function classify(
  config: JailPortalConfig,
  context: AdapterContext,
  stage: AdapterStage,
  error: unknown
): FailureClassification {
  const code =
    error instanceof Error ? error.message.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 80) : "UNKNOWN";
  return {
    stage,
    classification: stage === "fetch" || stage === "health_check" ? "network" : "parser",
    publicMessage: `The approved ${config.countyName} jail portal could not be processed safely.`,
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `${config.diagnosticPrefix}_${code}`.slice(0, 100)
  };
}

function parseBond(text: string): JailPortalBond {
  const match = text.match(BOND_TEXT);
  if (!match || (match[1] === undefined && match[2] === undefined)) {
    throw new Error("BOND_UNREADABLE");
  }
  const type = match[1] ?? null;
  const amountMinor = match[2] === undefined ? null : Number(match[2]) * 100 + Number(match[3]);
  if (amountMinor !== null && !Number.isSafeInteger(amountMinor))
    throw new Error("BOND_UNREADABLE");
  // "No Bond, $0.00" is how the portal prints a hold with no bond ("No Bond Allowed, $0.00" on
  // some Texas portals). Any other amount beside it contradicts it; that entry is kept as unknown
  // and shown with both values.
  const saysNoBond = type === "No Bond" || type === "No Bond Allowed";
  const conflicting = saysNoBond && amountMinor !== null && amountMinor !== 0;
  const noBond = saysNoBond && !conflicting;
  return { type, noBond, conflicting, amountMinor: noBond ? null : amountMinor };
}

const OHIO_SECTION_ONLY = new RegExp(`^${OHIO_SECTION}$`);
// Ohio portals number some holds with a bare four-digit code instead of a section ("Charge: 2951 -
// Community Control (Probation Violation)"); the code is not a statute and is dropped.
// Illinois cites the compiled statutes ("720 ILCS 5/12-3.2", "625 ILCS 5/11-501(a)(2)", "720
// ILCS 570/402", or the older "720-5/12-3.2") after a heading naming the kind of arrest; some
// holds carry the county's four-digit offense code instead ("Charge (ON VIEW): 1234 - Failure To
// Appear (M)"). Text joined with "-:-" mixes several fields and fails closed.
const ILLINOIS_CHARGE_TEXT =
  /^([A-Z][A-Za-z ()/]{0,40}): (?:(\d{1,3}(?: ILCS |-)\d{1,4}\/[0-9A-Za-z.-]+(?:\([0-9A-Za-z.-]{1,6}\))*(?: \([A-Za-z]{1,12}\))?)|\d{4}) - (?!.*-:-)([A-Za-z0-9].{0,999})$/;
const OUT_OF_COUNTY = /^Out of County [A-Z][a-z]{2,15}$/;
const OHIO_LOCAL_CODE_CHARGE_TEXT = /^Charge: \d{4} - ([A-Za-z][^:]{1,200})$/;

/**
 * Ohio offense text uses an underscore as a dash ("Theft _ without consent") and can end with the
 * degree ("- F5"). A long statute detail can be cut off mid-list ("Tampering w/ Evidence _ alter,");
 * only the offense name before it is kept then, so no cut-off text is shown.
 */
function ohioDescription(text: string): string {
  const description = text
    .replace(/\s*_\s*/g, " - ")
    .replace(/ - ([FM][1-5]|MM|UM)$/, " ($1)")
    .trim();
  if (!description.endsWith(",")) return description;
  const name = description.split(" - ")[0]!;
  if (name === description) throw new Error("HOLD_REASON_UNREADABLE");
  return name;
}

/**
 * One hold reason reads "<what>; Arrest Date mm/dd/yyyy; Bond - <type>, $<amount>; Set By <who>;".
 * The trailing parts are read from the end, so a semicolon inside a charge name stays with the
 * charge. The arrest date is left out; anything else the portal adds fails closed.
 */
export function parseJailPortalHoldReason(
  entry: string,
  {
    chargesWithoutStatute = false,
    chargeHeadings = [],
    louisianaStatutes = false
  }: JailPortalParseOptions = {}
): JailPortalHoldReason {
  // Entities are decoded first so an apostrophe's "&#39;" is not read as a separator.
  const parts = normalizeText(entry)
    .split(";")
    .map((part) => part.trim());
  while (parts.length > 1 && parts.at(-1) === "") parts.pop();
  let bond: JailPortalBond | null = null;
  while (parts.length > 1) {
    const part = parts.at(-1)!;
    if (ARREST_DATE.test(part) || SET_BY.test(part)) {
      parts.pop();
    } else if (part.startsWith("Bond - ") && bond === null) {
      bond = parseBond(part);
      parts.pop();
    } else {
      break;
    }
  }
  const head = parts.join("; ");

  if (louisianaStatutes) {
    // State prisoners held in the parish jail: "DOC Housing: Serving 1825 Days - Sentence".
    const sentence = head.match(SC_SENTENCE_TEXT);
    if (sentence) {
      return { label: sentence[1]!, statuteCode: null, description: sentence[2]!, bond };
    }
    if (LOUISIANA_DETAINER_TEXT.test(head)) {
      return { label: "Detainer", statuteCode: null, description: head, bond };
    }
    const statute = head.match(LOUISIANA_CHARGE_TEXT);
    const court = statute ? null : head.match(LOUISIANA_COURT_CHARGE_TEXT);
    const heading = statute?.[1] ?? court?.[1];
    if (heading !== undefined) {
      // Headings printed in capitals ("DISTRICT COURT") are shown in title case.
      const label = /charge$/i.test(heading)
        ? "Charge"
        : heading === heading.toUpperCase()
          ? heading.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
          : heading;
      return statute
        ? { label, statuteCode: statute[2] ?? null, description: statute[3]!, bond }
        : { label, statuteCode: null, description: court![2]!, bond };
    }
  }
  const charge = head.match(CHARGE_TEXT);
  if (charge) {
    const level = charge[2] ? ` (${charge[2]})` : "";
    const description = OHIO_SECTION_ONLY.test(charge[1]!)
      ? ohioDescription(charge[3]!)
      : charge[3]!;
    return {
      label: "Charge",
      statuteCode: charge[1]!,
      description: `${description}${level}`,
      bond
    };
  }
  const texasHold = head.match(TEXAS_HOLD_TEXT);
  if (texasHold) {
    return { label: "Hold", statuteCode: null, description: texasHold[1]!, bond };
  }
  const texas = head.match(TEXAS_CHARGE_TEXT);
  if (texas) {
    return {
      label: "Charge",
      statuteCode: texas[1] ?? null,
      description: `${texas[2]!.trim()}${texas[3] ?? ""}`,
      bond
    };
  }
  const detainer = head.match(DETAINER_TEXT);
  if (detainer) {
    return { label: "Detainer", statuteCode: detainer[1]!, description: detainer[2]!, bond };
  }
  // Texas portals file another county's warrant as "Out of County Charge: <warrant text>", and
  // some file their own as "Warrant Charge: <warrant text>".
  // Georgia portals file a warrant under a heading such as "Charge:", "Additional Hold:", or "Hold
  // For Other Agency:" ("Charge: Arrest warrant 2026MP0000001 issued by Houston, GA (16-5-23 -
  // BATTERY)", "Additional Hold: Unspecified warrant").
  const warrant = head
    .replace(/^(?:Out of County|Warrant) Charge: /, "Warrant: ")
    .replace(
      /^[A-Z][A-Za-z .()-]{0,60}: (?=(?:(?:[A-Za-z][A-Za-z()./-]*|\/)(?: -)? )*?warrant\b)/,
      "Warrant: "
    )
    .match(WARRANT_TEXT);
  if (warrant) {
    // Some portals print the type with the word twice ("Arrest Warrant warrant").
    const type = warrant[1]!.replace(/ warrant warrant$/i, " warrant");
    const label = `${type[0]!.toUpperCase()}${type.slice(1)}`;
    return {
      label,
      statuteCode: warrant[2] ?? null,
      description:
        warrant[3]?.replace(TEXAS_OFFENSE_CODE, "").replace(SC_OFFENSE_CODE, "").trim() ?? label,
      bond
    };
  }
  const sentence =
    head.match(SENTENCE_TEXT) ??
    head.match(NAMED_SENTENCE_TEXT) ??
    (chargesWithoutStatute ? head.match(SC_SENTENCE_TEXT) : null);
  if (sentence) {
    return { label: sentence[1]!, statuteCode: null, description: sentence[2]!, bond };
  }
  const hold = head.match(HOLD_TEXT);
  if (hold && !head.includes(":")) {
    const description = hold[1] === "Federal" && hold[2] === "Federal" ? "Federal hold" : head;
    return { label: "Hold", statuteCode: null, description, bond };
  }
  // South Carolina portals print a code section, then the state's offense code, then the offense,
  // under a heading that says why the person is held ("Revoked Bond (Motion to Revoke of Bond):
  // 16-25-0020(e)(1)(a)1 - 2101 - Assault / Domestic Violence, 2nd degree"), or the offense code
  // alone ("Bond Revoked: 2101 - Assault").
  const scHold = chargesWithoutStatute ? head.match(SC_REPEATED_HOLD_TEXT) : null;
  if (scHold) {
    return { label: scHold[1]!, statuteCode: null, description: scHold[2]!, bond };
  }
  const otherAgency = chargesWithoutStatute ? head.match(SC_OTHER_AGENCY_HOLD_TEXT) : null;
  if (otherAgency) {
    return { label: otherAgency[1]!, statuteCode: null, description: otherAgency[2]!, bond };
  }
  const localCode = chargesWithoutStatute ? head.match(SC_LOCAL_CODE_CHARGE_TEXT) : null;
  if (localCode) {
    return { label: localCode[1]!, statuteCode: null, description: localCode[2]!, bond };
  }
  const scCharge = chargesWithoutStatute ? head.match(SC_CHARGE_TEXT) : null;
  if (scCharge) {
    return {
      label: scCharge[1]!,
      statuteCode: scCharge[2] ?? null,
      description: scCharge[3]!,
      bond
    };
  }
  // Illinois headings: the ones the portal's config names are charges; another county's hold
  // ("Out of County Hold: ...") keeps its heading as the label.
  const illinois = chargeHeadings.length > 0 ? head.match(ILLINOIS_CHARGE_TEXT) : null;
  if (illinois && (chargeHeadings.includes(illinois[1]!) || OUT_OF_COUNTY.test(illinois[1]!))) {
    return {
      label: chargeHeadings.includes(illinois[1]!) ? "Charge" : illinois[1]!,
      statuteCode: illinois[2] ?? null,
      description: illinois[3]!,
      bond
    };
  }
  const ohioLocal = head.match(OHIO_LOCAL_CODE_CHARGE_TEXT);
  if (ohioLocal) {
    return {
      label: "Charge",
      statuteCode: null,
      description: ohioDescription(ohioLocal[1]!),
      bond
    };
  }
  // A charge typed without a code section ("Charge: Family Court Bench Warrant").
  const plain = chargesWithoutStatute ? head.match(PLAIN_CHARGE_TEXT) : null;
  if (plain) {
    return { label: "Charge", statuteCode: null, description: plain[1]!, bond };
  }
  const letterCode = head.match(LETTER_CODE_CHARGE_TEXT) ?? head.match(SLASH_CHARGE_TEXT);
  if (letterCode) {
    return { label: "Charge", statuteCode: null, description: letterCode[1]!, bond };
  }
  const indiana = head.match(INDIANA_CHARGE_TEXT);
  if (indiana) {
    return { label: "Charge", statuteCode: indiana[1]!, description: indiana[2]!, bond };
  }
  const courtOrder = head.match(INDIANA_COURT_ORDER_TEXT);
  if (courtOrder) {
    return { label: "Court Order", statuteCode: courtOrder[1]!, description: courtOrder[2]!, bond };
  }
  const namedHold = head.match(NAMED_HOLD_TEXT);
  if (namedHold) {
    return { label: namedHold[1]!, statuteCode: null, description: namedHold[2]!, bond };
  }
  throw new Error("HOLD_REASON_UNREADABLE");
}

function localDate(requestedAt: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: JAIL_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(requestedAt));
  const part = (type: string): string => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

async function readJson(response: Response): Promise<unknown> {
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  try {
    return JSON.parse(await response.text()) as unknown;
  } catch {
    throw new Error("RESPONSE_NOT_JSON");
  }
}

/** Opens the portal: takes the session token where the portal uses one, else reads its setup. */
async function openPortal(
  config: JailPortalConfig,
  options: JailPortalAdapterOptions,
  context: AdapterContext
): Promise<void> {
  const answer = await readJson(
    await options.fetch(
      config.sessionToken ? jailPortalTokenUrl(config) : jailPortalInitUrl(config),
      {
        method: "GET",
        redirect: "error",
        signal: context.signal,
        headers: { accept: "application/json" }
      }
    )
  );
  const parsed = config.sessionToken
    ? z.object({ message: z.literal(SET_CSRF_MESSAGE) }).safeParse(answer)
    : z.object({ page_config: z.object({ dob_format: z.string() }) }).safeParse(answer);
  if (!parsed.success) throw new Error("PORTAL_SETUP_MISSING");
}

export function parseJailPortalList(
  answer: unknown,
  options: JailPortalParseOptions = {}
): JailPortalRoster {
  const list = PortalListSchema.safeParse(answer);
  if (!list.success) throw new Error("LIST_SHAPE_CHANGED");
  if (list.data.records.length !== list.data.total_record_count) {
    throw new Error("ROSTER_COUNT_MISMATCH");
  }

  const records: JailPortalRoster["records"] = [];
  for (const raw of list.data.records) {
    const parsed = PortalRecordSchema.safeParse(raw);
    if (!parsed.success) throw new Error("RECORD_SHAPE_CHANGED");
    const record = parsed.data;
    // The list covers everyone held at any point today; anyone already released is left out,
    // and the portal withholds juveniles.
    if (record.release_date || record.is_juvenile) continue;
    const displayName = normalizeText(record.name);
    if (!NAME_TEXT.test(displayName)) throw new Error("NAME_UNREADABLE");
    const holdReasons = (record.hold_reasons ?? "")
      .split(/<br\s*\/?>/i)
      .map((entry) => entry.trim())
      .filter((entry) => entry.length > 0)
      .map((entry) => parseJailPortalHoldReason(entry, options))
      // A charge the portal marks as expunged ("Charge: EXP - EXPUNGED") has been cleared from
      // the record by law, so it is never shown.
      .filter((reason) => !EXPUNGED_TEXT.test(reason.description));
    records.push({
      recordKey: `${displayName}|${record.arrest_date ?? ""}`,
      displayName,
      holdReasons
    });
  }

  if (new Set(records.map((record) => record.recordKey)).size !== records.length) {
    throw new Error("DUPLICATE_ROSTER_ENTRY");
  }
  // A county jail is never empty; an empty answer is the portal failing.
  if (records.length === 0) throw new Error("ROSTER_EMPTY");
  // A booking still being entered can show no hold reasons yet. A few are normal at a large jail;
  // more than 2 people and more than a tenth of the list means the hold reasons stopped loading.
  const withoutHoldReasons = records.filter((record) => record.holdReasons.length === 0).length;
  if (withoutHoldReasons > Math.max(2, records.length * MAX_SHARE_WITHOUT_HOLD_REASONS)) {
    throw new Error("HOLD_REASONS_MISSING");
  }
  return JailPortalRosterSchema.parse({ records, validEmptyMarker: false });
}

function listQuery(config: JailPortalConfig, requestedAt: string): Record<string, unknown> {
  const paging = { start: 0, count: MAX_RECORDS };
  const sorting = { sort_by_column_tag: "name", sort_descending: false };
  return config.inCustodyFilter === "local_date"
    ? { paging, sorting, in_custody: localDate(requestedAt) }
    : {
        name: "",
        race: "all",
        sex: "all",
        cell_block: "all",
        held_for_agency: "any",
        in_custody: new Date(requestedAt).toISOString(),
        paging,
        sorting
      };
}

async function requestRoster(
  config: JailPortalConfig,
  options: JailPortalAdapterOptions,
  context: AdapterContext
): Promise<JailPortalRoster> {
  if (context.source.sourceUrl !== jailPortalSourceUrl(config)) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  await openPortal(config, options, context);
  const answer = await readJson(
    await options.fetch(jailPortalListUrl(config), {
      method: "POST",
      redirect: "error",
      signal: context.signal,
      headers: { accept: "application/json" },
      body: JSON.stringify(listQuery(config, context.requestedAt))
    })
  );
  try {
    return parseJailPortalList(answer, {
      chargesWithoutStatute: config.chargesWithoutStatute === true,
      chargeHeadings: config.chargeHeadings ?? [],
      louisianaStatutes: config.louisianaStatutes === true
    });
  } catch (error) {
    if (error instanceof Error && error.message === "HOLD_REASON_UNREADABLE") {
      context.logger.warn("jail_portal.hold_reason_unreadable", {
        adapterKey: config.adapterKey,
        shapes: unreadableHoldReasonShapes(answer, {
          chargesWithoutStatute: config.chargesWithoutStatute === true,
          chargeHeadings: config.chargeHeadings ?? [],
          louisianaStatutes: config.louisianaStatutes === true
        })
      });
    }
    if (error instanceof Error && error.message === "HOLD_REASONS_MISSING") {
      // Counts and field names only: how many people have no hold reasons, and which fields the
      // portal sends, so a portal that publishes its charges elsewhere can be told from a fault.
      const rows = PortalListSchema.safeParse(answer);
      const list = rows.success ? rows.data.records : [];
      const blank = list.filter((raw) => {
        const value = (raw as { hold_reasons?: unknown } | null)?.hold_reasons;
        return typeof value !== "string" || value.trim() === "";
      }).length;
      const fields = new Set<string>();
      for (const raw of list.slice(0, 50)) {
        if (raw && typeof raw === "object") for (const key of Object.keys(raw)) fields.add(key);
      }
      context.logger.warn("jail_portal.hold_reasons_missing", {
        adapterKey: config.adapterKey,
        people: list.length,
        withoutHoldReasons: blank,
        fields: [...fields].sort()
      });
    }
    throw error;
  }
}

/**
 * The form of each hold reason the reader does not know, for the run log: its first part with every
 * digit shown as 9 and every word outside a short list of form words shown as "x", and each
 * trailing part the same way. Names and offense descriptions are never included.
 */
const SHAPE_WORDS = new Set([
  "Charge",
  "ILCS",
  "Hold",
  "Additional",
  "For",
  "for",
  "Other",
  "Agency",
  "Superior",
  "State",
  "Magistrate",
  "Court",
  "Sentenced",
  "Arrest",
  "Bench",
  "Failure",
  "to",
  "Appear",
  "Unspecified",
  "warrant",
  "Warrant",
  "issued",
  "by",
  "Probation",
  "Violation",
  "Detainer",
  "Out",
  "of",
  "County",
  "GA",
  "Bond",
  "Date",
  "Set",
  "By",
  "Cash",
  "Surety",
  "Property",
  "No",
  "Allowed",
  "Sentenced",
  "Sentence",
  "Serving",
  "Serve",
  "Days",
  "Day",
  "Months",
  "Weekends",
  "Weekend",
  "Revoked",
  "Revoke",
  "Revocation",
  "Motion",
  "Family",
  "Magistrate",
  "Municipal",
  "General",
  "Sessions",
  "FELONY",
  "MISDEMEANOR"
]);

// A hold's heading ("Charge (ON VIEW):", "Out of County Hold:") and a bond's type ("Bond - No
// Bond") are the portal's own form text when at least three people share them.
const FORM_HEADING = /^([A-Za-z][A-Za-z ()/-]{0,40}:)(.*)$/;
const FORM_BOND = /^(Bond - [A-Za-z][A-Za-z /-]{0,30})(,.*)?$/;

export function unreadableHoldReasonShapes(
  answer: unknown,
  options: JailPortalParseOptions = {}
): string[] {
  const list = PortalListSchema.safeParse(answer);
  if (!list.success) return [];
  const shapes = new Set<string>();
  const formPeople = new Map<string, Set<number>>();
  const note = (text: string | undefined, index: number): void => {
    if (text) formPeople.set(text, (formPeople.get(text) ?? new Set()).add(index));
  };
  list.data.records.forEach((raw, index) => {
    const record = PortalRecordSchema.safeParse(raw);
    if (!record.success) return;
    for (const entry of (record.data.hold_reasons ?? "").split(/<br\s*\/?>/i)) {
      const parts = normalizeText(entry)
        .split(";")
        .map((part) => part.trim());
      note(parts[0]?.match(FORM_HEADING)?.[1], index);
      for (const part of parts.slice(1)) note(part.match(FORM_BOND)?.[1], index);
    }
  });
  const shared = (text: string | undefined): boolean =>
    text !== undefined && (formPeople.get(text)?.size ?? 0) >= 3;
  for (const raw of list.data.records) {
    const record = PortalRecordSchema.safeParse(raw);
    if (!record.success) continue;
    for (const entry of (record.data.hold_reasons ?? "").split(/<br\s*\/?>/i)) {
      if (!entry.trim()) continue;
      try {
        parseJailPortalHoldReason(entry, options);
      } catch {
        const parts = normalizeText(entry)
          .split(";")
          .map((part) => part.trim())
          .filter(Boolean);
        // Words outside a short list of form words are shown as "x", so offense text never shows.
        const mask = (text: string): string =>
          text
            .split(/(\s+)/)
            .map((word) =>
              // Codes, dates, and amounts keep their letters; their digits become 9 below.
              /^[\s(),.:;-]*$/.test(word) ||
              /\d/.test(word) ||
              SHAPE_WORDS.has(word.replace(/[(),.:;]/g, ""))
                ? word
                : word.replace(/[A-Za-z]+/g, "x")
            )
            .join("")
            .slice(0, 160);
        // Shared form text is kept as is; everything else is masked.
        const keepForm = (text: string, form: RegExp): string => {
          const match = text.match(form);
          return match && shared(match[1]) ? `${match[1]}${mask(match[2] ?? "")}` : mask(text);
        };
        const head = keepForm(parts[0] ?? "", FORM_HEADING);
        const tail = parts.slice(1).map((part) => keepForm(part, FORM_BOND));
        shapes.add([head, ...tail].join(" | ").replace(/\d/g, "9"));
        if (shapes.size >= 15) return [...shapes];
      }
    }
  }
  return [...shapes];
}

function bondEntry(
  options: JailPortalAdapterOptions,
  bookingId: string,
  sequence: number,
  bond: JailPortalBond
): BondEntry {
  const id = options.createId(
    "bond",
    `${bookingId}|${sequence}|${bond.type ?? ""}|${bond.amountMinor ?? ""}`
  );
  if (bond.noBond) {
    return { id, bookingId, sequence, sourceLabel: "Bond", note: null, state: "no_bond" };
  }
  if (bond.conflicting && bond.amountMinor !== null) {
    const amount = (bond.amountMinor / 100).toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });
    return {
      id,
      bookingId,
      sequence,
      sourceLabel: "Bond",
      note: `The source lists "No Bond" with ${amount}; contact the jail to confirm.`,
      state: "unknown"
    };
  }
  if (bond.amountMinor === null) {
    return { id, bookingId, sequence, sourceLabel: "Bond", note: bond.type, state: "unknown" };
  }
  return {
    id,
    bookingId,
    sequence,
    sourceLabel: "Bond",
    note:
      bond.amountMinor === 0
        ? [bond.type, "The source displays $0.00; this is not interpreted as no bond."]
            .filter(Boolean)
            .join(". ")
        : bond.type,
    state: "monetary",
    amountMinor: bond.amountMinor,
    currency: "USD"
  };
}

export function createJailPortalAdapter(
  config: JailPortalConfig,
  options: JailPortalAdapterOptions
): SourceAdapter<JailPortalRoster, JailPortalRoster, JailPortalRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  const fail = (context: AdapterContext, stage: AdapterStage, error: unknown) =>
    classify(config, context, stage, error);
  return {
    key: config.adapterKey,
    adapterVersion: "1.0.0",
    parserVersion: JAIL_PORTAL_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<JailPortalRoster>> {
      try {
        return { ok: true, value: await requestRoster(config, options, context) };
      } catch (error) {
        return { ok: false, failure: fail(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<JailPortalRoster>> {
      const result = JailPortalRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: fail(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<JailPortalRoster>> {
      const result = JailPortalRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: fail(context, "parse", result.error) }
      );
    },
    interpretEmptyResult(payload): Promise<EmptyResultInterpretation> {
      return Promise.resolve(
        payload.records.length === 0 && payload.validEmptyMarker
          ? {
              kind: "valid_empty",
              recordCount: 0,
              evidence: `The official ${config.countyName} jail portal listed 0 people in custody.`
            }
          : { kind: "not_empty", recordCount: payload.records.length }
      );
    },
    normalize(payload, emptyResult, context): Promise<NormalizationResult> {
      try {
        const snapshotId = options.createId("snapshot", `${context.source.id}|${context.runId}`);
        const bookings: Booking[] = payload.records.map((record, sourceOrder) => {
          const bookingId = options.createId("booking", record.recordKey);
          const charges: Charge[] = record.holdReasons.map((reason, sequence) => ({
            id: options.createId(
              "charge",
              `${record.recordKey}|${sequence}|${reason.statuteCode ?? ""}|${reason.description}`
            ),
            bookingId,
            sequence,
            description: reason.description,
            sourceLabel: reason.label,
            statuteCode: reason.statuteCode,
            disposition: null
          }));
          const bondEntries: BondEntry[] = record.holdReasons.flatMap((reason, sequence) =>
            reason.bond ? [bondEntry(options, bookingId, sequence, reason.bond)] : []
          );
          return {
            id: bookingId,
            snapshotId,
            person: {
              id: options.createId("person", record.recordKey),
              snapshotId,
              displayName: record.displayName,
              sourceDisplayText: record.displayName
            },
            // The portal shows no booking number.
            bookingIdentifier: null,
            custodyScope: "current_custody" as const,
            bookedAt: null,
            releasedAt: null,
            facilityId: options.facilityId,
            charges,
            bondEntries,
            sourceOrder
          };
        });
        return Promise.resolve({
          ok: true,
          value: NormalizedCustodySnapshotSchema.parse({
            id: snapshotId,
            sourceId: context.source.id,
            ingestRunId: context.runId,
            capturedAt: context.requestedAt,
            sourceLastUpdatedAt: null,
            custodyScope: "current_custody",
            recordCount: bookings.length,
            validEmptyResult: emptyResult.kind === "valid_empty",
            stale: false,
            expiresAt: null,
            bookings
          })
        });
      } catch (error) {
        return Promise.resolve({ ok: false, failure: fail(context, "normalize", error) });
      }
    },
    async healthCheck(context): Promise<SourceHealth> {
      const started = nowMs();
      try {
        await openPortal(config, options, context);
        return {
          status: "healthy",
          checkedAt: context.requestedAt,
          latencyMs: Math.max(0, nowMs() - started),
          failure: null
        };
      } catch (error) {
        return {
          status: "unavailable",
          checkedAt: context.requestedAt,
          latencyMs: Math.max(0, nowMs() - started),
          failure: fail(context, "health_check", error)
        };
      }
    },
    classifyFailure(error, stage, context) {
      return fail(context, stage, error);
    }
  };
}
