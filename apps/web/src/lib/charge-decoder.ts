import statuteSections from "./statute-sections.json";
import type { CoverageState } from "./coverage-catalog";

/**
 * Plain-English notes for the abbreviations, statute citations, and offense levels that appear in
 * official jail roster charge text. Every explanation is either a common law-enforcement term or
 * comes from the state's own statutes:
 *  - Section titles in statute-sections.json are the official headnotes published by the
 *    Minnesota Office of the Revisor of Statutes, the Iowa Legislature (Iowa Code 2026), the Kansas
 *    Office of Revisor of Statutes (chapters 8, 21 and 22), the Missouri Revisor of Statutes, and
 *    the Texas Legislature (Penal Code, Health and Safety Code chapters 481 and 483, and
 *    Transportation Code chapters 502, 521, 545, 547, 548, 550, and 601).
 *  - Texas penalty groups follow Texas Health and Safety Code 481.102 to 481.105, including
 *    481.1021, 481.1022, and 481.1031.
 *  - Offense-level penalties follow the statutes named in each level's source.
 * A note is only shown when the term matches; unknown abbreviations are left alone rather than
 * guessed.
 */

export type ChargeNote = Readonly<{ term: string; meaning: string }>;

type Term = Readonly<{
  term: string;
  pattern: RegExp;
  meaning: string;
  states?: readonly CoverageState[];
}>;

const terms: readonly Term[] = [
  {
    term: "FTA",
    pattern: /\bFTA\b/,
    meaning: "Failure to appear: the entry alleges the person missed a required court date."
  },
  {
    term: "FTP",
    pattern: /\bFTP\b/,
    meaning: "Failure to pay: the charge says a fine, fee, or court cost was not paid as ordered."
  },
  {
    term: "DWI",
    pattern: /\bDWI\b/i,
    meaning: "Driving while impaired by alcohol or drugs.",
    states: ["minnesota"]
  },
  {
    term: "DWI",
    pattern: /\bDWI\b/i,
    meaning: "Driving while intoxicated by alcohol or drugs.",
    states: ["texas", "arkansas", "missouri"]
  },
  {
    term: "DWI",
    pattern: /\bDWI\b/i,
    meaning:
      "Driving while impaired. In Oklahoma this is a separate, lesser charge than DUI (47 O.S. 761).",
    states: ["oklahoma"]
  },
  {
    term: "DWI",
    pattern: /\bDWI\b/i,
    meaning:
      "Driving while impaired. North Carolina's statute is titled Impaired driving (G.S. 20-138.1).",
    states: ["north-carolina"]
  },
  {
    term: "DWI",
    pattern: /\bDWI\b/i,
    meaning:
      "Driving while intoxicated or impaired. The exact name of the offense depends on the state."
  },
  {
    term: "DUI",
    pattern: /\bDUI\b/i,
    meaning:
      "Driving under the influence, Oklahoma's main impaired-driving charge (47 O.S. 11-902). It also covers being in actual physical control of a vehicle.",
    states: ["oklahoma"]
  },
  {
    term: "DUI",
    pattern: /\bDUI\b/i,
    meaning: "Driving under the influence of alcohol or drugs."
  },
  {
    term: "OWI",
    pattern: /\bOWI\b/i,
    meaning: "Operating while intoxicated, Iowa's charge for impaired driving (Iowa Code 321J.2).",
    states: ["iowa"]
  },
  {
    term: "OWI",
    pattern: /\bOWI\b/i,
    meaning:
      "Operating while intoxicated. The Wisconsin law is titled Operating under influence of intoxicant or other drug (Wis. Stat. 346.63).",
    states: ["wisconsin"]
  },
  {
    term: "OWI",
    pattern: /\bOWI\b/i,
    meaning:
      "Operating a vehicle while intoxicated, Indiana's impaired-driving offense (IC 9-30-5).",
    states: ["indiana"]
  },
  {
    term: "OWI",
    pattern: /\bOWI\b/i,
    meaning: "Operating while intoxicated, the name some states give to impaired driving."
  },
  {
    term: "OVI",
    pattern: /\bOVI\b/i,
    meaning:
      "Operating a vehicle while impaired, Ohio's impaired-driving offense (Ohio Revised Code 4511.19).",
    states: ["ohio"]
  },
  { term: "BAC", pattern: /\bBAC\b/, meaning: "Blood alcohol concentration." },
  {
    term: "DUS",
    pattern: /\bDUS\b/,
    meaning: "Driving under suspension: driving while the license is suspended."
  },
  {
    term: "DUR",
    pattern: /\bDUR\b/,
    meaning: "Driving under revocation: driving while the license is revoked."
  },
  { term: "DWLS", pattern: /\bDWLS\b/, meaning: "Driving while license suspended." },
  { term: "DL", pattern: /\bDL\b/, meaning: "Driver's license." },
  { term: "MV", pattern: /\bMV\b/, meaning: "Motor vehicle." },
  {
    term: "CS",
    pattern: /\bCS\b/,
    meaning: "Controlled substance: a drug that is illegal or regulated by law."
  },
  {
    term: "CDS",
    pattern: /\bCDS\b/,
    meaning: "Controlled dangerous substance: a drug that is illegal or regulated by law."
  },
  { term: "PCS", pattern: /\bPCS\b/, meaning: "Possession of a controlled substance." },
  {
    term: "UPCS",
    pattern: /\bUPCS\b/,
    meaning: "Unlawful possession of a controlled substance."
  },
  { term: "POSS", pattern: /\bPOSS\b/i, meaning: "Possession." },
  {
    term: "AGG",
    pattern: /\bAGG\b/i,
    meaning: "Aggravated: a more serious form of the offense, such as one involving a weapon."
  },
  { term: "ASSLT", pattern: /\bASSLT\b/i, meaning: "Assault." },
  { term: "ASLT", pattern: /\bASLT\b/i, meaning: "Assault." },
  { term: "MARIJ", pattern: /\bMARIJ\b/i, meaning: "Marijuana." },
  { term: "METH", pattern: /\bMETH\b/i, meaning: "Methamphetamine." },
  {
    term: "PARA",
    pattern: /\bPARA(?:PH)?\b/i,
    meaning: "Paraphernalia: items used to take, make, or store drugs."
  },
  { term: "PROP", pattern: /\bPROP\b/i, meaning: "Property." },
  { term: "INJ", pattern: /\bINJ\b/i, meaning: "Injury." },
  { term: "W/O", pattern: /\bW\/O\b/i, meaning: "Without." },
  { term: "PREV", pattern: /\bPREV\b/i, meaning: "Previous." },
  { term: "CONV", pattern: /\bCONV\b/i, meaning: "Conviction." },
  { term: "MISD", pattern: /\bMISD\b/i, meaning: "Misdemeanor." },
  { term: "FEL", pattern: /\bFEL\b/i, meaning: "Felony." },
  {
    term: "SCH",
    pattern: /\bSCH(?:ED)?\b/i,
    meaning: "Schedule: the category the law places a drug in, based on its risk of abuse."
  },
  {
    term: "G / GM",
    pattern: /\d\s?(?:G|GM|GMS)\b/i,
    meaning: "Grams."
  },
  { term: "OZ", pattern: /\d\s?OZ\b/i, meaning: "Ounces." },
  {
    term: "< > >=",
    pattern: /[<>]/,
    meaning: "< means less than, > means more than, and >= means at least."
  },
  { term: "LEO", pattern: /\bLEO\b/, meaning: "Law enforcement officer." },
  {
    term: "DOC",
    pattern: /\bDOC\b/,
    meaning: "Department of Corrections, the state prison system."
  },
  {
    term: "ICE",
    pattern: /\bICE\b/,
    meaning:
      "U.S. Immigration and Customs Enforcement. An ICE hold asks the jail to keep the person until federal immigration officers take custody."
  },
  {
    term: "287(g)",
    pattern: /\b287\s?\(G\)/i,
    meaning:
      "A detainer under section 287(g) of the federal Immigration and Nationality Act, which lets local officers carry out some immigration duties."
  },
  {
    term: "Mittimus",
    pattern: /\bMITTIMUS\b/i,
    meaning: "A court order sending the person to jail, usually to serve a sentence."
  },
  {
    term: "Capias pro fine",
    pattern: /\bCAPIAS PRO FINE\b/i,
    meaning: "A court order to arrest a person who has not paid a fine."
  },
  {
    term: "Capias",
    pattern: /\bCAPIAS\b(?! PRO FINE)/i,
    meaning: "A court order to arrest the person and bring them before the court."
  },
  {
    term: "Bench warrant",
    pattern: /\bBENCH WARRANT\b/i,
    meaning: "A warrant issued by a judge, often after a missed court date."
  },
  {
    term: "Bond forfeiture",
    pattern: /\bBOND FORFEITURE\b/i,
    meaning:
      "A court order declaring a bail bond forfeited. Such orders often follow a missed court date."
  },
  {
    term: "Hold for other agency",
    pattern: /\bHOLD(?:ING)? FOR (?:AN)?OTHER AGENCY\b|\bHOLD OF ANOTHER AGENCY\b/i,
    meaning:
      "The jail is holding the person for another police agency, county, state, or federal office."
  },
  {
    term: "Probable cause",
    pattern: /\bPROBABLE CAUSE\b/i,
    meaning:
      "The arrest was made without a warrant, on an officer's stated belief that a crime was committed."
  },
  {
    term: "Fugitive from justice",
    pattern: /\bFUGITIVE\b/i,
    meaning:
      "The jail lists the person as wanted in another state and is holding them on that state's case."
  },
  {
    term: "Absconding",
    pattern: /\bABSCOND/i,
    meaning: "Leaving probation or parole supervision without permission."
  },
  {
    term: "Revocation of stay",
    pattern: /\bREVOCATION OF STAY\b/i,
    meaning:
      "A request to end a stayed sentence because the person is accused of not following conditions, such as probation terms.",
    states: ["minnesota"]
  },
  // Minnesota offense levels and terms.
  {
    term: "GM",
    pattern: /(?:^|[\s(-])GM(?:$|[\s)-])/,
    meaning: "Gross misdemeanor: punishable by up to 364 days in jail and a $3,000 fine.",
    states: ["minnesota"]
  },
  {
    term: "F / FE",
    pattern: /\((?:F|FE)\)|\s-\sFE$/,
    meaning: "Felony: a crime punishable by a year or more in prison.",
    states: ["minnesota"]
  },
  {
    term: "M / MS",
    pattern: /\((?:M|MS)\)|\s-\sMS$/,
    meaning: "Misdemeanor: punishable by up to 90 days in jail and a $1,000 fine.",
    states: ["minnesota"]
  },
  {
    term: "PM",
    pattern: /\(PM\)/,
    meaning:
      "Petty misdemeanor: not a crime under Minnesota law; the most it can bring is a $300 fine.",
    states: ["minnesota"]
  },
  {
    term: "DAC",
    pattern: /\bDAC\b/,
    meaning: "Driving after cancellation of a driver's license.",
    states: ["minnesota"]
  },
  {
    term: "Inimical to public safety",
    pattern: /\bIPS\b|\bINIMICAL\b/i,
    meaning:
      "The license was canceled or denied because the state found good cause to believe the person's driving would be inimical (harmful) to public safety (Minn. Stat. 171.04, subd. 1(10)). Driving after that kind of cancellation is a gross misdemeanor (Minn. Stat. 171.24, subd. 5).",
    states: ["minnesota"]
  },
  { term: "CSC", pattern: /\bCSC\b/, meaning: "Criminal sexual conduct.", states: ["minnesota"] },
  {
    term: "OFP",
    pattern: /\bOFP\b/,
    meaning: "Order for protection: a court order in a domestic abuse case.",
    states: ["minnesota"]
  },
  {
    term: "DANCO",
    pattern: /\bDANCO\b/,
    meaning: "Domestic abuse no contact order, issued by a judge in a criminal case.",
    states: ["minnesota"]
  },
  {
    term: "HRO",
    pattern: /\bHRO\b/,
    meaning: "Harassment restraining order.",
    states: ["minnesota"]
  },
  // Iowa offense levels.
  {
    term: "SMMS",
    pattern: /\bSMMS\b/,
    meaning: "Simple misdemeanor: punishable by up to 30 days in jail.",
    states: ["iowa"]
  },
  {
    term: "SRMS",
    pattern: /\bSRMS\b/,
    meaning: "Serious misdemeanor: punishable by up to one year in jail.",
    states: ["iowa"]
  },
  {
    term: "AGMS",
    pattern: /\bAGMS\b/,
    meaning: "Aggravated misdemeanor: punishable by up to two years in prison.",
    states: ["iowa"]
  },
  // Texas.
  {
    term: "SJF",
    pattern: /\bSJF\b/,
    meaning: "State jail felony: punishable by 180 days to two years in a state jail.",
    states: ["texas"]
  },
  {
    term: "MTR",
    pattern: /\bMTR\b/,
    meaning: "Motion to revoke: prosecutors asked the judge to revoke the person's probation.",
    states: ["texas"]
  },
  {
    term: "MTA",
    pattern: /\bMTA\b/,
    meaning:
      "Motion to adjudicate: prosecutors asked the judge to find the person guilty, saying the terms of deferred adjudication were not followed.",
    states: ["texas"]
  },
  {
    term: "MAN DEL",
    pattern: /\bMAN(?:\/| )DEL\b/i,
    meaning: "Manufacture or delivery.",
    states: ["texas"]
  },
  {
    term: "DET",
    pattern: /\bARREST DET\b/i,
    meaning: "Detention, as in evading arrest or detention.",
    states: ["texas"]
  },
  {
    term: "UUMV",
    pattern: /\bUUMV\b/,
    meaning:
      "Unauthorized use of a motor vehicle (Penal Code 31.07, Unauthorized Use of a Vehicle).",
    states: ["texas"]
  },
  {
    term: "UCW",
    pattern: /\bUCW\b/,
    meaning: "Unlawful carrying of a weapon.",
    states: ["texas"]
  },
  {
    term: "TDCJ",
    pattern: /\bTDCJ\b/,
    meaning: "Texas Department of Criminal Justice, which runs the state prisons.",
    states: ["texas"]
  },
  // Arkansas.
  { term: "LT", pattern: /\bLT\b/, meaning: "Less than.", states: ["arkansas"] },
  { term: "GT", pattern: /\bGT\b/, meaning: "Greater than.", states: ["arkansas"] },
  {
    term: "GE",
    pattern: /\bGE\b/,
    meaning: "Greater than or equal to.",
    states: ["arkansas"]
  },
  {
    term: "ADC",
    pattern: /\bADC\b/,
    meaning: "Arkansas Division of Correction, the state prison system.",
    states: ["arkansas"]
  },
  {
    term: "Schedule VI",
    pattern: /\bSCH(?:ED)?\.? ?VI\b/i,
    meaning: "In Arkansas, the drug schedule that includes marijuana.",
    states: ["arkansas"]
  },
  {
    term: "Omnibus DWI Act",
    pattern: /\bOMNIBUS\b/i,
    meaning: "The Arkansas law that covers driving while intoxicated.",
    states: ["arkansas"]
  },
  // Kansas.
  {
    term: "KDOC",
    pattern: /\bKDOC\b/,
    meaning: "Kansas Department of Corrections, the state prison system.",
    states: ["kansas"]
  },
  // Wisconsin (Wis. Stat. 303.08, 946.49; Wis. Admin. Code DOC 328.27).
  {
    term: "Huber",
    pattern: /\bHUBER\b/i,
    meaning:
      "Huber privileges: a person serving a county jail sentence may leave for work and certain other purposes if the court allows it (Wis. Stat. 303.08).",
    states: ["wisconsin"]
  },
  {
    term: "Bail jumping",
    pattern: /\bBAIL JUMP/i,
    meaning:
      "A Class A misdemeanor when the underlying charge is a misdemeanor and a Class H felony when the underlying charge is a felony (Wis. Stat. 946.49).",
    states: ["wisconsin"]
  },
  {
    term: "Probation hold",
    pattern: /\b(?:PROBATION|P\.?O\.?|DOC)\s+HOLD\b/i,
    meaning:
      "The Department of Corrections is holding a person who is on supervision while it looks into a possible violation (Wis. Admin. Code DOC 328.27).",
    states: ["wisconsin"]
  },
  // Kentucky (KRS 532.080).
  {
    term: "PFO",
    pattern: /\bPFO\b|PERSISTENT FELONY OFFENDER/i,
    meaning:
      "Persistent felony offender: not a separate crime but a finding, based on earlier felony convictions, that raises the sentence for a new felony (KRS 532.080).",
    states: ["kentucky"]
  },
  // Indiana (IC 35-50-2-8).
  {
    term: "Habitual offender",
    pattern: /HABITUAL OFFENDER/i,
    meaning: "A sentence enhancement, not a separate crime (IC 35-50-2-8).",
    states: ["indiana"]
  },
  // Louisiana (R.S. 14:2).
  {
    term: "Hard labor",
    pattern: /HARD LABOR/i,
    meaning:
      "In Louisiana law, a crime that can be punished by imprisonment at hard labor is a felony (R.S. 14:2).",
    states: ["louisiana"]
  },
  // Tennessee.
  {
    term: "TDOC",
    pattern: /\bTDOC\b/,
    meaning: "Tennessee Department of Correction, the state prison system.",
    states: ["tennessee"]
  },
  // Alabama (Ala. Code 15-19-1, 13A-5-9, 13A-12-213, 13A-12-214, 13A-6-132).
  {
    term: "Youthful offender",
    pattern: /YOUTHFUL OFFENDER|\bY\.?O\.?\b(?= STATUS| ADJ)/i,
    meaning:
      "A status under Alabama's Youthful Offender Act (Ala. Code 15-19-1). Commitment for a youthful offender is capped at three years (Ala. Code 15-19-6).",
    states: ["alabama"]
  },
  {
    term: "Habitual felony offender",
    pattern: /HABITUAL FELONY OFFENDER/i,
    meaning:
      "A sentencing provision of Alabama's Habitual Felony Offender law (Ala. Code 13A-5-9), not a separate crime.",
    states: ["alabama"]
  },
  {
    term: "Possession of marijuana, first degree",
    pattern: /MARI[JH]UANA\s*(?:-\s*)?(?:1ST|FIRST|I\b)/i,
    meaning:
      "Unlawful possession of marihuana in the first degree, a felony (Ala. Code 13A-12-213).",
    states: ["alabama"]
  },
  {
    term: "Possession of marijuana, second degree",
    pattern: /MARI[JH]UANA\s*(?:-\s*)?(?:2ND|SECOND|II\b)/i,
    meaning: "Possession for personal use only, a Class A misdemeanor (Ala. Code 13A-12-214).",
    states: ["alabama"]
  },
  {
    term: "Domestic violence, third degree",
    pattern: /DOMESTIC VIOLENCE\s*(?:-\s*)?(?:3RD|THIRD|III\b)/i,
    meaning: "Domestic violence in the third degree, the offense set out in Ala. Code 13A-6-132.",
    states: ["alabama"]
  },
  // Oklahoma (21 O.S. 51.1; 47 O.S. 11-902).
  {
    term: "AFCF",
    pattern: /\bAFCF\b/,
    meaning:
      "After former conviction of a felony: the charge carries a higher sentence range because of an earlier felony conviction (21 O.S. 51.1).",
    states: ["oklahoma"]
  },
  {
    term: "APC",
    pattern: /\bAPC\b/,
    meaning:
      "Actual physical control: Oklahoma's impaired-driving law covers being in control of a vehicle while under the influence, not only driving it (47 O.S. 11-902).",
    states: ["oklahoma"]
  },
  // Missouri (RSMo 558.016).
  {
    term: "Persistent offender",
    pattern: /PERSISTENT OFFENDER/i,
    meaning:
      "A finding under Missouri's prior and persistent offender statute (RSMo 558.016), not a separate crime.",
    states: ["missouri"]
  },
  // North Carolina (G.S. 15A-305).
  {
    term: "OFA",
    pattern: /\bOFA\b/,
    meaning: "Order for arrest (G.S. 15A-305).",
    states: ["north-carolina"]
  }
];

const texasPenaltyGroups: Readonly<Record<string, string>> = {
  "1": "Penalty Group 1, the Texas drug group that includes cocaine, methamphetamine, heroin, oxycodone, and hydrocodone.",
  "1-A":
    "Penalty Group 1-A, the Texas drug group for LSD and certain synthetic hallucinogens listed in Health and Safety Code 481.1021.",
  "1-B":
    "Penalty Group 1-B, the Texas drug group for fentanyl and related drugs such as carfentanil.",
  "2": "Penalty Group 2, the Texas drug group that includes MDMA (ecstasy) and psilocybin.",
  "2-A":
    "Penalty Group 2-A, the Texas drug group for the natural or synthetic chemical substances listed in Health and Safety Code 481.1031.",
  "3": "Penalty Group 3, the Texas drug group that includes prescription drugs such as alprazolam (Xanax) and diazepam (Valium).",
  "4": "Penalty Group 4, the Texas drug group for medicines with small amounts of a narcotic, such as some codeine cough syrups."
};

function penaltyGroupNotes(text: string): ChargeNote[] {
  const notes: ChargeNote[] = [];
  for (const match of text.matchAll(/\bPG\s?([1-4](?:-[AB])?(?:\s?\/\s?[1-4](?:-[AB])?)*)/gi)) {
    for (const group of (match[1] ?? "").toUpperCase().split("/")) {
      const key = group.trim();
      const meaning = texasPenaltyGroups[key];
      if (meaning) notes.push({ term: `PG ${key}`, meaning });
    }
  }
  return notes;
}

type StatuteSystem = Readonly<{
  name: string;
  pattern: RegExp;
  key: (match: RegExpMatchArray) => string;
}>;

const statuteSystems: Partial<Record<CoverageState, StatuteSystem>> = {
  // 609.52.2(a)(1), 169A.20.1(2), and the Steele County form 609-14.
  minnesota: {
    name: "Minnesota Statutes",
    pattern: /^(\d{1,3}[A-Z]?)[.-](\d{1,4}[A-Z]?)\b/,
    key: (match) => `${match[1]}.${match[2]}`
  },
  // 321J.2(2)(b), 708.2A, 692A.112-B.
  iowa: {
    name: "Iowa Code",
    pattern: /^(\d{1,3}[A-Z]?)\.(\d{1,4}[A-Z]?)/,
    key: (match) => `${match[1]}.${match[2]}`
  },
  // 8-1567, 21-5415(a), 21-5915 a.
  kansas: {
    name: "Kansas Statutes",
    pattern: /^(\d{1,2})-(\d{3,4}[a-z]?)/,
    key: (match) => `${match[1]}-${match[2]}`
  },
  // 565.225-006Y202053, 303.025.
  missouri: {
    name: "Missouri Revised Statutes",
    pattern: /^(\d{3})\.(\d{3,4})/,
    key: (match) => `${match[1]}.${match[2]}`
  }
};

const sectionTitles = statuteSections as Readonly<Record<string, Readonly<Record<string, string>>>>;

function statuteNote(
  state: CoverageState,
  description: string,
  statuteCode: string | null
): ChargeNote | null {
  const system = statuteSystems[state];
  const titles = sectionTitles[state];
  if (!system || !titles) return null;
  for (const candidate of [statuteCode, description]) {
    const match = candidate?.trim().match(system.pattern);
    if (!match) continue;
    const section = system.key(match);
    const title = titles[section];
    if (title) return { term: `${system.name} ${section}`, meaning: title };
  }
  return null;
}

function oklahomaStatuteNote(description: string): ChargeNote | null {
  const match = description.match(
    /\b(\d{1,2})\s?\.?\s?O\.\s?S\.?\s?(?:§\s?)?(\d{1,4}(?:[.-]\d{1,4}[A-Z]?)*)/i
  );
  if (!match) return null;
  return {
    term: `${match[1]} O.S. ${match[2]}`,
    meaning: `Oklahoma Statutes, Title ${match[1]}, section ${match[2]}.`
  };
}

// Texas rosters cite codes by abbreviation: "PC 49.04", "HSC 481.115(b)".
const texasCodes: Readonly<Record<string, string>> = {
  PC: "Texas Penal Code",
  HSC: "Texas Health and Safety Code",
  TRC: "Texas Transportation Code",
  CCP: "Texas Code of Criminal Procedure",
  FC: "Texas Family Code",
  GC: "Texas Government Code",
  ABC: "Texas Alcoholic Beverage Code"
};

function texasStatuteNote(statuteCode: string | null): ChargeNote | null {
  const match = statuteCode?.trim().match(/^([A-Z]{2,3})\s+(\d{1,3}\.\d{1,4}[A-Z]?)/);
  const code = match ? texasCodes[match[1] ?? ""] : undefined;
  if (!match || !code) return null;
  const term = `${match[1]} ${match[2]}`;
  const title = sectionTitles.texas?.[term];
  return {
    term,
    meaning: title ? `${code} section ${match[2]}: ${title}.` : `${code}, section ${match[2]}.`
  };
}

const maximumNotes = 8;

/** Notes for one charge, in the order its terms appear; empty when nothing is recognized. */
export function explainCharge(
  state: CoverageState,
  description: string,
  statuteCode: string | null
): ChargeNote[] {
  const notes: ChargeNote[] = [];
  const statute =
    statuteNote(state, description, statuteCode) ??
    (state === "oklahoma" ? oklahomaStatuteNote(description) : null) ??
    (state === "texas" ? texasStatuteNote(statuteCode) : null);
  if (statute) notes.push(statute);

  const found: { index: number; note: ChargeNote }[] = [];
  for (const term of terms) {
    if (term.states && !term.states.includes(state)) continue;
    const match = term.pattern.exec(description);
    if (match) found.push({ index: match.index, note: { term: term.term, meaning: term.meaning } });
  }
  if (state === "texas") {
    const index = description.search(/\bPG\s?[1-4]/i);
    for (const note of penaltyGroupNotes(description)) found.push({ index, note });
  }
  found.sort((left, right) => left.index - right.index);
  for (const { note } of found) {
    if (!notes.some((existing) => existing.term === note.term)) notes.push(note);
  }
  return notes.slice(0, maximumNotes);
}

/** Abbreviations that can appear in a state's roster charge text, for the state's terms page. */
/** Terms that mean the same thing on every state's rosters. */
export function commonChargeTerms(): ChargeNote[] {
  const list: ChargeNote[] = [];
  for (const term of terms) {
    if (term.states) continue;
    if (list.some((existing) => existing.term === term.term)) continue;
    list.push({ term: term.term, meaning: term.meaning });
  }
  return list;
}

/** Terms whose meaning is specific to one state, in the order they are defined. */
export function stateChargeTerms(state: CoverageState): ChargeNote[] {
  const list: ChargeNote[] = [];
  for (const term of terms) {
    if (!term.states?.includes(state)) continue;
    if (list.some((existing) => existing.term === term.term)) continue;
    list.push({ term: term.term, meaning: term.meaning });
  }
  if (state === "texas") {
    for (const [group, meaning] of Object.entries(texasPenaltyGroups)) {
      list.push({ term: `PG ${group}`, meaning });
    }
  }
  return list;
}

export function chargeTermsForState(state: CoverageState): ChargeNote[] {
  const list: ChargeNote[] = [];
  for (const term of terms) {
    if (term.states && !term.states.includes(state)) continue;
    if (list.some((existing) => existing.term === term.term)) continue;
    list.push({ term: term.term, meaning: term.meaning });
  }
  if (state === "texas") {
    for (const [group, meaning] of Object.entries(texasPenaltyGroups)) {
      list.push({ term: `PG ${group}`, meaning });
    }
  }
  return list;
}

export type OffenseLevel = Readonly<{ name: string; meaning: string }>;
export type OffenseLevelGuide = Readonly<{
  source: string;
  levels: readonly OffenseLevel[];
  /** Shown above the table when the state's system needs a sentence of explanation. */
  note?: string;
}>;

/** Offense classes with their maximum penalties, only for states whose statutes were checked. */
export const offenseLevels: Partial<Record<CoverageState, OffenseLevelGuide>> = {
  texas: {
    source: "Texas Penal Code sections 12.21 to 12.35",
    levels: [
      { name: "Class C misdemeanor", meaning: "Fine of up to $500. No jail time." },
      { name: "Class B misdemeanor", meaning: "Up to 180 days in jail and a $2,000 fine." },
      { name: "Class A misdemeanor", meaning: "Up to one year in jail and a $4,000 fine." },
      {
        name: "State jail felony",
        meaning: "180 days to two years in a state jail and a fine of up to $10,000."
      },
      {
        name: "Third degree felony",
        meaning: "Two to 10 years in prison and a fine of up to $10,000."
      },
      {
        name: "Second degree felony",
        meaning: "Two to 20 years in prison and a fine of up to $10,000."
      },
      {
        name: "First degree felony",
        meaning: "Five to 99 years or life in prison and a fine of up to $10,000."
      },
      {
        name: "Capital felony",
        meaning:
          "Life in prison without parole (life for someone under 18 at the time), or death if the state seeks it."
      }
    ]
  },
  minnesota: {
    source: "Minnesota Statutes sections 609.02 and 609.03",
    levels: [
      {
        name: "Petty misdemeanor",
        meaning: "Not a crime. The most it can bring is a $300 fine."
      },
      { name: "Misdemeanor", meaning: "Up to 90 days in jail and a $1,000 fine." },
      { name: "Gross misdemeanor", meaning: "Up to 364 days in jail and a $3,000 fine." },
      {
        name: "Felony",
        meaning:
          "A crime that can bring a year or more in prison. The maximum depends on the offense."
      }
    ]
  },
  iowa: {
    source: "Iowa Code sections 902.1, 902.9, and 903.1",
    levels: [
      { name: "Simple misdemeanor", meaning: "Up to 30 days in jail and a fine." },
      { name: "Serious misdemeanor", meaning: "Up to one year in jail and a fine." },
      { name: "Aggravated misdemeanor", meaning: "Up to two years in prison and a fine." },
      { name: "Class D felony", meaning: "Up to five years in prison and a fine." },
      { name: "Class C felony", meaning: "Up to 10 years in prison and a fine." },
      { name: "Class B felony", meaning: "Up to 25 years in prison." },
      { name: "Class A felony", meaning: "Life in prison." }
    ]
  },
  kansas: {
    source: "Kansas Statutes sections 21-6602, 21-6804, 21-6805, 21-6807, and 21-6808",
    levels: [
      { name: "Class C misdemeanor", meaning: "Up to one month in the county jail." },
      { name: "Class B misdemeanor", meaning: "Up to six months in the county jail." },
      { name: "Class A misdemeanor", meaning: "Up to one year in the county jail." },
      {
        name: "Felony severity levels",
        meaning:
          "Felonies are ranked from severity level 1, the most serious, to level 10 (drug crimes from 1 to 5). The sentence comes from the state sentencing grid and the person's criminal history."
      }
    ]
  },
  florida: {
    source: "Florida Statutes sections 775.082 and 775.083",
    levels: [
      {
        name: "Noncriminal violation",
        meaning: "No jail time. The most it can bring is a $500 fine."
      },
      {
        name: "Second degree misdemeanor",
        meaning: "Up to 60 days in jail and a $500 fine."
      },
      { name: "First degree misdemeanor", meaning: "Up to one year in jail and a $1,000 fine." },
      { name: "Third degree felony", meaning: "Up to five years in prison and a $5,000 fine." },
      { name: "Second degree felony", meaning: "Up to 15 years in prison and a $10,000 fine." },
      {
        name: "First degree felony",
        meaning: "Up to 30 years in prison, or life when the law says so, and a $10,000 fine."
      },
      { name: "Life felony", meaning: "Up to life in prison and a $15,000 fine." },
      {
        name: "Capital felony",
        meaning: "Life in prison without parole, or death if a death sentence is imposed."
      }
    ]
  },
  georgia: {
    source: "Georgia Code sections 16-1-3, 17-10-3, and 17-10-4",
    levels: [
      {
        name: "Misdemeanor",
        meaning: "Any crime that is not a felony. The punishment is set in O.C.G.A. 17-10-3."
      },
      {
        name: "Misdemeanor of a high and aggravated nature",
        meaning: "Not a felony. The punishment is set separately in O.C.G.A. 17-10-4."
      },
      {
        name: "Felony",
        meaning:
          "A crime that can bring more than 12 months in prison, life, or death. The range depends on the offense."
      }
    ]
  },
  "south-carolina": {
    source: "South Carolina Code sections 16-1-10 and 16-1-20",
    levels: [
      { name: "Class C misdemeanor", meaning: "Up to one year in prison." },
      { name: "Class B misdemeanor", meaning: "Up to two years in prison." },
      { name: "Class A misdemeanor", meaning: "Up to three years in prison." },
      { name: "Class F felony", meaning: "Up to five years in prison." },
      { name: "Class E felony", meaning: "Up to 10 years in prison." },
      { name: "Class D felony", meaning: "Up to 15 years in prison." },
      { name: "Class C felony", meaning: "Up to 20 years in prison." },
      { name: "Class B felony", meaning: "Up to 25 years in prison." },
      { name: "Class A felony", meaning: "Up to 30 years in prison." },
      {
        name: "Exempt offenses",
        meaning:
          "Some crimes, such as murder and many drug offenses, carry their own penalties set in the statute that creates them."
      }
    ]
  },
  ohio: {
    source: "Ohio Revised Code sections 2929.02, 2929.14, 2929.24, and 2929.28",
    levels: [
      { name: "Minor misdemeanor (MM)", meaning: "No jail; a fine of up to $150." },
      { name: "Fourth-degree misdemeanor (M4)", meaning: "Up to 30 days in jail." },
      { name: "Third-degree misdemeanor (M3)", meaning: "Up to 60 days in jail." },
      { name: "Second-degree misdemeanor (M2)", meaning: "Up to 90 days in jail." },
      { name: "First-degree misdemeanor (M1)", meaning: "Up to 180 days in jail." },
      { name: "Fifth-degree felony (F5)", meaning: "Six to 12 months in prison." },
      { name: "Fourth-degree felony (F4)", meaning: "Six to 18 months in prison." },
      {
        name: "Third-degree felony (F3)",
        meaning: "Nine to 36 months in prison, or up to 60 months for some offenses."
      },
      {
        name: "Second-degree felony (F2)",
        meaning: "A minimum term of two to eight years, with a longer maximum term."
      },
      {
        name: "First-degree felony (F1)",
        meaning: "A minimum term of three to 11 years, with a longer maximum term."
      },
      {
        name: "Murder and aggravated murder",
        meaning: "Carry their own penalties, set separately in Ohio Revised Code 2929.02."
      }
    ]
  },
  illinois: {
    source: "730 ILCS 5/5-4.5 (Unified Code of Corrections)",
    levels: [
      { name: "Petty offense", meaning: "No jail; a fine only." },
      { name: "Class C misdemeanor", meaning: "Up to 30 days in jail." },
      { name: "Class B misdemeanor", meaning: "Up to six months in jail." },
      { name: "Class A misdemeanor", meaning: "Less than one year in jail." },
      { name: "Class 4 felony", meaning: "One to three years in prison." },
      { name: "Class 3 felony", meaning: "Two to five years in prison." },
      { name: "Class 2 felony", meaning: "Three to seven years in prison." },
      { name: "Class 1 felony", meaning: "Four to 15 years in prison." },
      { name: "Class X felony", meaning: "Six to 30 years in prison." },
      { name: "First-degree murder", meaning: "20 to 60 years in prison, or life in some cases." }
    ]
  },
  alabama: {
    source: "Code of Alabama sections 13A-5-6, 13A-5-7, 13A-5-11, and 13A-5-12",
    levels: [
      { name: "Violation", meaning: "Up to 30 days in jail and a $200 fine." },
      { name: "Class C misdemeanor", meaning: "Up to three months in jail and a $500 fine." },
      { name: "Class B misdemeanor", meaning: "Up to six months in jail and a $3,000 fine." },
      { name: "Class A misdemeanor", meaning: "Up to one year in jail and a $6,000 fine." },
      {
        name: "Class D felony",
        meaning: "One year and one day to five years, and a fine of up to $7,500."
      },
      {
        name: "Class C felony",
        meaning: "One year and one day to 10 years, and a fine of up to $15,000."
      },
      { name: "Class B felony", meaning: "Two to 20 years and a fine of up to $30,000." },
      {
        name: "Class A felony",
        meaning: "10 to 99 years or life, and a fine of up to $60,000."
      }
    ]
  },
  arkansas: {
    source:
      "Arkansas Code section 5-4-401, as set out in Arkansas Sentencing Commission tables filed with the General Assembly",
    note: "Prison and jail terms only. Fines are not listed here.",
    levels: [
      { name: "Class C misdemeanor", meaning: "Up to 30 days in jail." },
      { name: "Class B misdemeanor", meaning: "Up to 90 days in jail." },
      { name: "Class A misdemeanor", meaning: "Up to one year in jail." },
      { name: "Class D felony", meaning: "Up to six years in prison." },
      { name: "Class C felony", meaning: "Three to 10 years in prison." },
      { name: "Class B felony", meaning: "Five to 20 years in prison." },
      { name: "Class A felony", meaning: "Six to 30 years in prison." },
      {
        name: "Class Y felony",
        meaning: "10 to 40 years or life in prison. Class Y is the most serious classified felony."
      },
      {
        name: "Unclassified",
        meaning: "The penalty is written in the statute that creates the offense."
      }
    ]
  },
  oklahoma: {
    source: "Oklahoma Statutes Title 21, sections 4 to 6, 10, and 20A",
    note: "Oklahoma gave its felonies lettered classes on January 1, 2026. Several of the new sections have more than one 2026 version, so the class of a specific charge is best read from the court record.",
    levels: [
      {
        name: "Misdemeanor",
        meaning:
          "No classes. Unless the offense's own statute says otherwise, up to one year in county jail and a $500 fine."
      },
      { name: "Class D3 felony", meaning: "Up to two years." },
      { name: "Class D2 felony", meaning: "Up to two years." },
      { name: "Class D1 felony", meaning: "Up to five years." },
      { name: "Class C2 felony", meaning: "Up to seven years." },
      { name: "Class C1 felony", meaning: "Up to eight years." },
      {
        name: "Class B1 to B6, A1 to A3, and Y felonies",
        meaning: "Most of these classes point back to the offense's own statute for the penalty."
      }
    ]
  },
  missouri: {
    source: "Missouri Revised Statutes sections 558.011, 558.002, and 557.021",
    levels: [
      { name: "Infraction", meaning: "A fine of up to $400." },
      { name: "Class D misdemeanor", meaning: "No jail time; a fine only." },
      { name: "Class C misdemeanor", meaning: "Up to 15 days in jail and a $750 fine." },
      { name: "Class B misdemeanor", meaning: "Up to six months in jail and a $1,000 fine." },
      { name: "Class A misdemeanor", meaning: "Up to one year in jail and a $2,000 fine." },
      {
        name: "Class E felony",
        meaning: "Up to four years in prison, or up to one year in county jail."
      },
      {
        name: "Class D felony",
        meaning: "Up to seven years in prison, or up to one year in county jail."
      },
      { name: "Class C felony", meaning: "Three to 10 years in prison." },
      { name: "Class B felony", meaning: "Five to 15 years in prison." },
      { name: "Class A felony", meaning: "10 to 30 years, or life in prison." }
    ]
  },
  "north-carolina": {
    source: "North Carolina General Statutes sections 15A-1340.17 and 15A-1340.23",
    note: "North Carolina does not set one maximum per class. The sentence is read from a chart that crosses the class of the offense with the person's prior record, so the figures below are the top of the range for someone with the most prior convictions.",
    levels: [
      { name: "Class 3 misdemeanor", meaning: "Up to 20 days." },
      { name: "Class 2 misdemeanor", meaning: "Up to 60 days." },
      { name: "Class 1 misdemeanor", meaning: "Up to 120 days." },
      {
        name: "Class A1 misdemeanor",
        meaning: "Up to 150 days. A1 is the most serious misdemeanor class."
      },
      {
        name: "Felony classes I to A",
        meaning:
          "Ten classes, from I (least serious) through H, G, F, E, D, C, B2, and B1 to A. The sentence depends on the class and the prior record level."
      },
      {
        name: "Impaired driving",
        meaning: "Sentenced under its own set of levels, not the classes above."
      }
    ]
  },
  tennessee: {
    source:
      "Tennessee Code Annotated sections 40-35-110 and 40-35-111, as summarized in Tennessee Attorney General and court opinions",
    note: "For felonies the full range is shown. The range that applies to a particular person is narrower and depends on the offender's range (Range I, II, or III).",
    levels: [
      { name: "Class C misdemeanor", meaning: "Up to 30 days in jail and a $50 fine." },
      { name: "Class B misdemeanor", meaning: "Up to six months in jail and a $500 fine." },
      {
        name: "Class A misdemeanor",
        meaning: "Up to 11 months and 29 days in jail and a $2,500 fine."
      },
      { name: "Class E felony", meaning: "One to six years." },
      { name: "Class D felony", meaning: "Two to 12 years and a fine of up to $5,000." },
      { name: "Class C felony", meaning: "Three to 15 years and a fine of up to $10,000." },
      { name: "Class B felony", meaning: "Eight to 30 years and a fine of up to $25,000." },
      { name: "Class A felony", meaning: "15 to 60 years and a fine of up to $50,000." }
    ]
  },
  kentucky: {
    source: "Kentucky Revised Statutes sections 532.060, 532.090, 534.030, and 534.040",
    levels: [
      { name: "Violation", meaning: "A fine of up to $250." },
      { name: "Class B misdemeanor", meaning: "Up to 90 days in jail and a $250 fine." },
      { name: "Class A misdemeanor", meaning: "Up to 12 months in jail and a $500 fine." },
      { name: "Class D felony", meaning: "One to five years in prison." },
      { name: "Class C felony", meaning: "Five to 10 years in prison." },
      { name: "Class B felony", meaning: "10 to 20 years in prison." },
      { name: "Class A felony", meaning: "20 to 50 years, or life in prison." }
    ]
  },
  indiana: {
    source: "Indiana Code 35-50-2 and 35-50-3",
    note: "These levels apply to crimes committed after June 30, 2014. Older cases use Class A to D felonies.",
    levels: [
      { name: "Class C misdemeanor", meaning: "Up to 60 days in jail and a $500 fine." },
      { name: "Class B misdemeanor", meaning: "Up to 180 days in jail and a $1,000 fine." },
      { name: "Class A misdemeanor", meaning: "Up to one year in jail and a $5,000 fine." },
      { name: "Level 6 felony", meaning: "Six months to two and a half years." },
      { name: "Level 5 felony", meaning: "One to six years." },
      { name: "Level 4 felony", meaning: "Two to 12 years." },
      { name: "Level 3 felony", meaning: "Three to 16 years." },
      { name: "Level 2 felony", meaning: "10 to 30 years." },
      { name: "Level 1 felony", meaning: "20 to 40 years." },
      { name: "Murder", meaning: "45 to 65 years." }
    ]
  },
  louisiana: {
    source: "Louisiana Revised Statutes 14:2",
    note: "Louisiana does not sort crimes into lettered classes. Each offense's own statute sets its penalty.",
    levels: [
      { name: "Misdemeanor", meaning: "Any crime that is not a felony." },
      {
        name: "Felony",
        meaning:
          "A crime for which a person may be sentenced to death or to imprisonment at hard labor."
      }
    ]
  },
  wisconsin: {
    source: "Wisconsin Statutes sections 939.50, 939.51, and 973.01",
    note: "A felony sentence to prison is split into confinement followed by extended supervision (Wis. Stat. 973.01). The felony figures below are the maximum terms of imprisonment in Wis. Stat. 939.50.",
    levels: [
      { name: "Class C misdemeanor", meaning: "Up to 30 days in jail and a $500 fine." },
      { name: "Class B misdemeanor", meaning: "Up to 90 days in jail and a $1,000 fine." },
      { name: "Class A misdemeanor", meaning: "Up to nine months in jail and a $10,000 fine." },
      { name: "Class I felony", meaning: "Up to three and a half years and a $10,000 fine." },
      { name: "Class H felony", meaning: "Up to six years and a $10,000 fine." },
      { name: "Class G felony", meaning: "Up to 10 years and a $25,000 fine." },
      { name: "Class F felony", meaning: "Up to 12 and a half years and a $25,000 fine." },
      { name: "Class E felony", meaning: "Up to 15 years and a $50,000 fine." },
      { name: "Class D felony", meaning: "Up to 25 years and a $100,000 fine." },
      { name: "Class C felony", meaning: "Up to 40 years and a $100,000 fine." },
      { name: "Class B felony", meaning: "Up to 60 years." },
      { name: "Class A felony", meaning: "Life in prison." }
    ]
  }
};

export const statuteSourceLabels: Partial<Record<CoverageState, string>> = {
  minnesota: "Minnesota Statutes section titles, Office of the Revisor of Statutes",
  iowa: "Iowa Code 2026 section titles, Iowa Legislature",
  kansas: "Kansas Statutes section titles, Kansas Office of Revisor of Statutes",
  missouri: "Missouri Revised Statutes section titles, Missouri Revisor of Statutes",
  texas:
    "Texas Penal Code, Health and Safety Code, and Transportation Code section titles, Texas Legislature"
};
