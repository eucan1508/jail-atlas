import type { CoverageState } from "./coverage-catalog";

/**
 * State-level copy for the /charge-terms/<state>/ pages: what makes the state's roster charges
 * different, how its statute numbers are built, and where the official code lives. Offense levels
 * and the terms themselves stay in charge-decoder.ts, which also annotates charges on rosters.
 * Research notes: docs/content-quality/research/charge-terms-*.md.
 */
export type ChargeGuide = Readonly<{
  state: CoverageState;
  name: string;
  /** Meta description, unique per state. */
  description: string;
  /** What is particular about this state's charge text. */
  intro: string;
  /** How the statute numbers printed on this state's rosters are put together. */
  citation: readonly string[];
  statuteSource: Readonly<{ label: string; href: string }>;
  /** ISO date the state's sources were last read, when that was recorded. */
  reviewedOn?: string;
}>;

export const chargeGuides: Record<CoverageState, ChargeGuide> = {
  iowa: {
    state: "iowa",
    name: "Iowa",
    description:
      "OWI, SMMS, SRMS, AGMS, and Iowa Code citations on Iowa jail rosters, with the penalty range for each misdemeanor and felony class.",
    intro:
      "Iowa calls impaired driving OWI and labels misdemeanors with four-letter codes such as SRMS. Rosters cite the Iowa Code by chapter and section.",
    citation: [
      "Iowa rosters cite the Iowa Code. In 321J.2(2)(b), 321J is the chapter, 321J.2 is the section, and (2)(b) points to a subsection and paragraph inside it.",
      "Chapter 708 covers assault, chapter 124 covers controlled substances, and chapter 321J covers operating while intoxicated."
    ],
    statuteSource: {
      label: "Iowa Code, Iowa Legislature",
      href: "https://www.legis.iowa.gov/law/iowaCode"
    }
  },
  minnesota: {
    state: "minnesota",
    name: "Minnesota",
    description:
      "GM, DANCO, OFP, DAC, and other codes on Minnesota jail rosters, plus how to read a Minnesota Statutes citation down to the subdivision.",
    intro:
      "Minnesota rosters print the statute number down to the subdivision and mark the level with short codes such as GM. Several court-order terms on them, DANCO and OFP among them, are Minnesota's own.",
    citation: [
      "Minnesota rosters often print a Minnesota Statutes citation such as 609.52.2(a)(1). That means section 609.52 (in chapter 609, the Criminal Code), subdivision 2, paragraph (a), clause (1).",
      "Chapter 609 holds most criminal offenses, chapter 152 covers drug crimes, chapter 169A covers driving while impaired, and chapter 171 covers driver's licenses."
    ],
    statuteSource: {
      label: "Minnesota Statutes, Office of the Revisor",
      href: "https://www.revisor.mn.gov/statutes/"
    }
  },
  texas: {
    state: "texas",
    name: "Texas",
    description:
      "What PC, HSC, SJF, MTR, and penalty groups mean on Texas jail rosters, with offense levels from Class C misdemeanor to capital felony.",
    intro:
      "Texas rosters abbreviate the code a charge comes from, PC for the Penal Code and HSC for the Health and Safety Code, and drug charges name a penalty group instead of a drug.",
    citation: [
      "Texas rosters cite a code and section, such as PC 49.04 (Penal Code section 49.04) or HSC 481.115 (Health and Safety Code section 481.115).",
      "Some Texas rosters put an eight-digit number in front of the charge. That is the state offense code that identifies the exact offense."
    ],
    statuteSource: {
      label: "Texas Constitution and Statutes",
      href: "https://statutes.capitol.texas.gov/"
    }
  },
  arkansas: {
    state: "arkansas",
    name: "Arkansas",
    description:
      "Class Y felonies, Schedule VI, LT and GT, and Arkansas Code citations: the terms that appear on Arkansas detention center rosters.",
    intro:
      "Arkansas adds a class above A, the Class Y felony, and its rosters use shorthand such as LT and GT for drug weights.",
    citation: [
      "Arkansas rosters cite the Arkansas Code by title, chapter, and section. In 5-64-419, 5 is the title (criminal offenses), 64 the chapter, and 419 the section."
    ],
    statuteSource: {
      label: "Arkansas Law, Arkansas General Assembly",
      href: "https://www.arkleg.state.ar.us/ArkansasLaw"
    },
    reviewedOn: "2027-01-02"
  },
  oklahoma: {
    state: "oklahoma",
    name: "Oklahoma",
    description:
      "DUI versus DWI, AFCF, APC, and Oklahoma's new lettered felony classes, for reading the charges on an Oklahoma county jail roster.",
    intro:
      "Oklahoma treats DUI and DWI as two different charges, and since January 1, 2026 its felonies carry lettered classes that older references do not mention.",
    citation: [
      "Oklahoma rosters cite the Oklahoma Statutes by title and section. In 21 O.S. 1283, 21 is the title and 1283 the section.",
      "Some titles use hyphenated section numbers, such as 47 O.S. 11-902 for driving under the influence and 63 O.S. 2-402 for possession of a controlled dangerous substance."
    ],
    statuteSource: {
      label: "Oklahoma Statutes, Oklahoma Legislature",
      href: "https://www.oklegislature.gov/osStatuesTitle.aspx"
    },
    reviewedOn: "2027-01-02"
  },
  missouri: {
    state: "missouri",
    name: "Missouri",
    description:
      "Missouri charge codes, RSMo citations, and Class A to E felonies explained for anyone reading a Missouri county jail roster.",
    intro:
      "Missouri rosters often carry a long state charge code after the statute number. Offenses are classed A to E for felonies and A to D for misdemeanors.",
    citation: [
      "Missouri rosters cite the Revised Statutes of Missouri. In 565.225, 565 is the chapter and 225 the section.",
      "Some Missouri rosters add a longer number after the section, such as 565.225-006Y202053. That is a state charge code that identifies the exact version of the offense."
    ],
    statuteSource: { label: "Revised Statutes of Missouri", href: "https://revisor.mo.gov/" },
    reviewedOn: "2027-01-02"
  },
  kansas: {
    state: "kansas",
    name: "Kansas",
    description:
      "How Kansas jail rosters cite the K.S.A., what Class A to C misdemeanors carry, and how the felony severity levels work on a sentencing grid.",
    intro:
      "Kansas rosters cite the Kansas Statutes Annotated. Misdemeanors have three classes, while felony sentences come from a grid of severity levels, so a Kansas felony rarely has one simple maximum.",
    citation: [
      "Kansas rosters cite the Kansas Statutes Annotated. In 21-5414(a)(2), 21 is the chapter and 5414 the section; the letters and numbers in parentheses point to a subsection.",
      "Chapter 21 holds the criminal code, chapter 22 covers criminal procedure such as probation violations, and chapter 8 covers vehicles and driving."
    ],
    statuteSource: {
      label: "Kansas Statutes, Office of Revisor of Statutes",
      href: "https://ksrevisor.gov/"
    }
  },
  alabama: {
    state: "alabama",
    name: "Alabama",
    description:
      "Alabama felony and misdemeanor classes, youthful offender status, marijuana possession degrees, and Code of Alabama citations on rosters.",
    intro:
      "Alabama sorts felonies into Classes A to D and misdemeanors into A to C, and names several offenses by degree, such as possession of marijuana in the first or second degree.",
    citation: [
      "Alabama rosters cite the Code of Alabama by title, chapter, and section. In 13A-6-22, 13A is the title (the Criminal Code), 6 the chapter, and 22 the section.",
      "Title 13A holds most crimes, including drug offenses in chapter 12. Title 32 covers motor vehicles, such as 32-5A-191 for driving under the influence."
    ],
    statuteSource: {
      label: "Code of Alabama, Alabama Legislature",
      href: "https://alaleg.gov/code-of-alabama"
    },
    reviewedOn: "2027-01-02"
  },
  florida: {
    state: "florida",
    name: "Florida",
    description:
      "How Florida jail rosters cite the Florida Statutes and what each degree of misdemeanor and felony can carry, from second degree to capital.",
    intro:
      "Florida grades offenses by degree instead of by letter, and its rosters cite the Florida Statutes by chapter and section.",
    citation: [
      "Florida rosters cite the Florida Statutes by chapter and section. In 812.014, 812 is the chapter and 014 the section; letters and numbers in parentheses, such as 812.014(2)(c), point to a subsection.",
      "Chapter 812 covers theft, chapter 893 covers drugs, chapter 784 covers assault and battery, and chapter 316 covers traffic offenses."
    ],
    statuteSource: {
      label: "Florida Statutes, Online Sunshine",
      href: "http://www.leg.state.fl.us/statutes/"
    }
  },
  georgia: {
    state: "georgia",
    name: "Georgia",
    description:
      "O.C.G.A. citations on Georgia jail rosters and the difference between a misdemeanor, a high and aggravated misdemeanor, and a felony.",
    intro:
      "Georgia has no lettered classes. A charge is a misdemeanor, a misdemeanor of a high and aggravated nature, or a felony, and rosters cite the O.C.G.A.",
    citation: [
      "Georgia rosters cite the Official Code of Georgia Annotated (O.C.G.A.) by title, chapter, and section. In 16-13-30, 16 is the title (crimes and offenses), 13 the chapter (controlled substances), and 30 the section.",
      "Title 16 holds most crimes, and title 40 covers motor vehicles and traffic, such as 40-6-391 for driving under the influence."
    ],
    statuteSource: { label: "Georgia General Assembly", href: "https://www.legis.ga.gov/" }
  },
  "south-carolina": {
    state: "south-carolina",
    name: "South Carolina",
    description:
      "South Carolina Code citations, Class A to F felonies, and Class A to C misdemeanors, explained for county detention center rosters.",
    intro:
      "South Carolina classes both felonies and misdemeanors by letter, and its misdemeanors can carry more time than in most states, up to three years for Class A.",
    citation: [
      "South Carolina rosters cite the South Carolina Code of Laws by title, chapter, and section. In 16-11-311, 16 is the title (crimes and offenses), 11 the chapter (offenses against property), and 311 the section.",
      "Title 16 holds most crimes, title 44 covers controlled substances, and title 56 covers motor vehicles, such as 56-5-2930 for driving under the influence."
    ],
    statuteSource: {
      label: "South Carolina Code of Laws",
      href: "https://www.scstatehouse.gov/code/statmast.php"
    }
  },
  ohio: {
    state: "ohio",
    name: "Ohio",
    description:
      "OVI, M1 to M4, F1 to F5, and Ohio Revised Code numbers: what the charge codes on an Ohio county jail roster mean in plain English.",
    intro:
      "Ohio rosters shorten offense degrees to codes such as M1 and F3 and use OVI for impaired driving.",
    citation: [
      "Ohio rosters cite the Ohio Revised Code by chapter and section. In 2903.13, 2903 is the chapter (homicide and assault) and 13 the section; a letter after it, such as 2921.331B, points to a division of that section.",
      "Chapters 2901 to 2981 hold most crimes, chapter 2925 covers drug offenses, and chapter 4511 covers traffic, such as 4511.19 for operating a vehicle while impaired (OVI)."
    ],
    statuteSource: { label: "Ohio Revised Code", href: "https://codes.ohio.gov/ohio-revised-code" }
  },
  illinois: {
    state: "illinois",
    name: "Illinois",
    description:
      "ILCS citations, Class X, and Class 1 to 4 felonies on Illinois jail rosters, with the sentence range the law sets for each class.",
    intro:
      "Illinois numbers its felony classes 1 to 4, with Class X above them, and rosters cite the Illinois Compiled Statutes by chapter, act, and section.",
    citation: [
      "Illinois rosters cite the Illinois Compiled Statutes (ILCS) by chapter, act, and section. In 720 ILCS 5/12-3.2, 720 is the chapter (criminal offenses), 5 the act (the Criminal Code of 2012), and 12-3.2 the section; some rosters write it as 720-5/12-3.2.",
      "Chapter 720 holds most crimes, 720 ILCS 570 is the Controlled Substances Act, and 625 ILCS 5 is the Vehicle Code, such as 625 ILCS 5/11-501 for driving under the influence."
    ],
    statuteSource: { label: "Illinois General Assembly", href: "https://www.ilga.gov/" }
  },
  "north-carolina": {
    state: "north-carolina",
    name: "North Carolina",
    description:
      "OFA, DWI, Class A1, and G.S. citations on North Carolina jail rosters, and why a North Carolina class has no single maximum sentence.",
    intro:
      "North Carolina numbers its misdemeanor classes and letters its felony classes, and the sentence for each depends on the person's prior record as much as on the class.",
    citation: [
      "North Carolina rosters cite the General Statutes, written G.S. and then the chapter and section. In G.S. 14-33, 14 is the chapter (criminal law) and 33 the section.",
      "Chapter 14 holds most crimes, chapter 90 covers controlled substances, such as 90-95, and chapter 20 covers motor vehicles, such as 20-138.1 for impaired driving."
    ],
    statuteSource: {
      label: "North Carolina General Statutes",
      href: "https://www.ncleg.gov/Laws/GeneralStatutes"
    },
    reviewedOn: "2027-01-02"
  },
  tennessee: {
    state: "tennessee",
    name: "Tennessee",
    description:
      "T.C.A. citations, TDOC, capias, and Class A to E felonies on Tennessee jail rosters, with the sentence range for each class.",
    intro:
      "Tennessee uses Classes A to E for felonies and A to C for misdemeanors. The familiar 11 months and 29 days is the most a Class A misdemeanor can carry.",
    citation: [
      "Tennessee rosters cite the Tennessee Code Annotated (T.C.A.) by title, chapter, and section. In 39-13-101, 39 is the title (criminal offenses), 13 the chapter, and 101 the section.",
      "Title 39 holds most crimes, such as 39-17-418 for simple possession. Title 55 covers motor vehicles, such as 55-10-401 for driving under the influence, and title 40 covers criminal procedure, such as 40-35-311 for a probation violation warrant."
    ],
    statuteSource: {
      label: "Tennessee Attorney General Opinion 16-03",
      href: "https://www.tn.gov/content/dam/tn/attorneygeneral/documents/ops/2016/op16-003.pdf"
    },
    reviewedOn: "2027-01-02"
  },
  kentucky: {
    state: "kentucky",
    name: "Kentucky",
    description:
      "KRS citations, PFO, and Class A to D felonies on Kentucky detention center rosters, with the jail and prison range for each class.",
    intro:
      "Kentucky classes felonies A to D and misdemeanors A and B. A roster entry of PFO is not a separate crime but a sentence enhancement.",
    citation: [
      "Kentucky rosters cite the Kentucky Revised Statutes (KRS) by chapter and section. In KRS 508.030, 508 is the chapter and 030 the section.",
      "Chapters 500 to 534 make up the Penal Code, chapter 218A covers controlled substances, and chapter 189A covers driving under the influence."
    ],
    statuteSource: {
      label: "Kentucky Revised Statutes",
      href: "https://apps.legislature.ky.gov/law/statutes/"
    },
    reviewedOn: "2027-01-02"
  },
  indiana: {
    state: "indiana",
    name: "Indiana",
    description:
      "Level 1 to 6 felonies, OWI, habitual offender, and Indiana Code citations explained for anyone reading an Indiana county jail roster.",
    intro:
      "Indiana replaced its felony classes with Levels 1 to 6 in 2014, and its impaired-driving offense is operating a vehicle while intoxicated, shortened to OWI.",
    citation: [
      "Indiana rosters cite the Indiana Code (IC) by title, article, chapter, and section. In IC 35-42-2-1, 35 is the title (criminal law and procedure), 42 the article, 2 the chapter, and 1 the section.",
      "Title 35 holds most crimes, with drug offenses in article 48. IC 9-30-5 covers operating a vehicle while intoxicated."
    ],
    statuteSource: { label: "Indiana Code, Indiana General Assembly", href: "https://iga.in.gov/" },
    reviewedOn: "2027-01-02"
  },
  louisiana: {
    state: "louisiana",
    name: "Louisiana",
    description:
      "R.S. citations on Louisiana parish jail rosters, what hard labor means, and why Louisiana has no lettered felony or misdemeanor classes.",
    intro:
      "Louisiana writes citations with a colon, as in R.S. 14:35, and defines a felony by the kind of sentence it can bring, not by a class.",
    citation: [
      "Louisiana rosters cite the Louisiana Revised Statutes (R.S.) by title and section, separated by a colon. In R.S. 14:35, 14 is the title (criminal law) and 35 the section.",
      "Title 14 holds most crimes, such as 14:98 for impaired driving, and title 40 covers controlled substances, such as 40:966. Articles of the Code of Criminal Procedure are cited by article number."
    ],
    statuteSource: {
      label: "Louisiana Revised Statutes 14:2",
      href: "https://legis.la.gov/legis/Law.aspx?d=78337"
    },
    reviewedOn: "2027-01-02"
  },
  wisconsin: {
    state: "wisconsin",
    name: "Wisconsin",
    description:
      "Huber, OWI, bail jumping, and Class A to I felonies on Wisconsin jail rosters, plus how to read a Wisconsin Statutes section number.",
    intro:
      "Wisconsin has nine felony classes, A to I, and three misdemeanor classes. Its rosters also use terms found in few other states, Huber and bail jumping among them.",
    citation: [
      "A Wisconsin Statutes citation has two parts, a chapter and a section: in 940.19, 940 is the chapter and 19 the section.",
      "Chapters 939 to 951 make up the Criminal Code, chapter 961 covers controlled substances, and chapter 346 covers rules of the road, such as 346.63 for operating while intoxicated."
    ],
    statuteSource: {
      label: "Wisconsin Statutes chapter 939",
      href: "https://docs.legis.wisconsin.gov/statutes/statutes/939"
    },
    reviewedOn: "2027-01-02"
  }
};
