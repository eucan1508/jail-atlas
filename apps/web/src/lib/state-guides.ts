import type { CoverageState } from "./coverage-catalog";

/**
 * State-level reference content for the /coverage/<state>/ pages.
 *
 * Every statement here was checked against the official page named in `sources` on `reviewedOn`.
 * The research notes, with the verification level of each fact, are in
 * docs/content-quality/research/state-systems-*.md. Rules for editing:
 *
 * - Write only what an official state page or statute says. No phone number unless the official
 *   page carrying it was opened and read.
 * - Each state gets its own facts and its own questions. Do not copy a sentence from one state to
 *   another with the name swapped; tests/unit/state-guides.test.ts rejects that.
 * - Change `reviewedOn` only when the sources were actually re-read.
 */

export type StateResourceKind = "prison" | "courts" | "victims" | "oversight";

export type StateResource = Readonly<{
  kind: StateResourceKind;
  name: string;
  href: string;
  note: string;
}>;

export type StateGuide = Readonly<{
  state: CoverageState;
  name: string;
  /** Meta description, unique per state. */
  description: string;
  /** One or two sentences under the page title. */
  intro: string;
  /** Who runs the jails and where a sentence is served. */
  system: readonly string[];
  resources: readonly StateResource[];
  /** What to try when the county is not on JailAtlas. */
  notListed: string;
  faq: readonly Readonly<{ question: string; answer: string }>[];
  sources: readonly Readonly<{ label: string; href: string }>[];
  /** ISO date the sources were last read. */
  reviewedOn: string;
}>;

export const stateResourceLabels: Record<StateResourceKind, string> = {
  prison: "State prison search",
  courts: "Court records",
  victims: "Custody notifications",
  oversight: "Jail oversight"
};

const REVIEWED = "2027-01-02";

export const stateGuides: Record<CoverageState, StateGuide> = {
  iowa: {
    state: "iowa",
    name: "Iowa",
    description:
      "Iowa county jail rosters by county, plus where to look next: the state prison search, Iowa Courts Online, and IowaVINE custody alerts.",
    intro:
      "County jail rosters for Iowa, searchable by county or city. The notes under the list cover the state prison search, Iowa Courts Online, and IowaVINE.",
    system: [
      "Iowa's county jails are in the charge of the county sheriffs (Iowa Code 356.1), and the same jails hold people sentenced under city ordinances. The Iowa Department of Corrections inspects every jail and municipal holding facility and can bar a jail from holding people until a problem is corrected (Iowa Code 356.43).",
      "Length of sentence decides the place. Confinement of one year or less is served in a facility the county provides; anything longer is a commitment to the director of the Department of Corrections (Iowa Code 903.4). A person who drops off a county roster after sentencing may be on the way to a state prison."
    ],
    resources: [
      {
        kind: "prison",
        name: "Iowa Department of Corrections Offender Search",
        href: "https://doc-search.iowa.gov/",
        note: "The department's search for people in state prison or under state supervision."
      },
      {
        kind: "courts",
        name: "Iowa Courts Online Search",
        href: "https://www.iowacourts.state.ia.us/ESAWebApp/DefaultFrame",
        note: "The public docket is free and needs no registration. Case documents are not online; they can be read at public terminals in the courthouse."
      },
      {
        kind: "victims",
        name: "IowaVINE",
        href: "https://www.iowaattorneygeneral.gov/for-crime-victims/iowavine",
        note: "Run by the Attorney General's Victim Assistance Section. It sends alerts on release, transfer, escape, or death for people in Iowa jails and prisons. Sign up at vinelink.com or by phone at 1-888-742-8463."
      }
    ],
    notListed:
      "IowaVINE follows custody in Iowa jails as well as prisons, so it can confirm a booking in a county that is not listed here. The sheriff's office for that county remains the authority on who is in its jail.",
    faq: [
      {
        question: "Can I read Iowa criminal court filings online?",
        answer:
          "You can see the docket, which lists hearings, filings, and case events, on Iowa Courts Online at no cost and without an account. The documents themselves are not posted; the Judicial Branch makes them available on public terminals at the courthouse."
      },
      {
        question:
          "Someone was sentenced to more than a year in Iowa. Will they stay in the county jail?",
        answer:
          "Not for the sentence itself. Iowa Code 903.4 sends confinement of more than one year to the Department of Corrections, and a year or less to a county facility. After a transfer, use the department's Offender Search, not the county roster."
      }
    ],
    sources: [
      {
        label: "Iowa Code 356.1 (county jails)",
        href: "https://www.legis.iowa.gov/docs/code/356.1.pdf"
      },
      {
        label: "Iowa Code 356.43 (jail inspections)",
        href: "https://www.legis.iowa.gov/docs/code/356.43.pdf"
      },
      {
        label: "Iowa Code 903.4 (place of confinement)",
        href: "https://www.legis.iowa.gov/docs/code/903.4.pdf"
      },
      {
        label: "Iowa Attorney General: IowaVINE",
        href: "https://www.iowaattorneygeneral.gov/for-crime-victims/iowavine"
      }
    ],
    reviewedOn: REVIEWED
  },
  minnesota: {
    state: "minnesota",
    name: "Minnesota",
    description:
      "Minnesota county jail rosters by county, with the MNDOC Locator, Minnesota Court Records Online, and public jail inspection reports explained.",
    intro:
      "Search Minnesota jail rosters by county. Further down: the MNDOC Locator, court records, and where the state posts its jail inspection reports.",
    system: [
      "A Minnesota sheriff has charge and custody of the county jail (Minn. Stat. 387.11). The Department of Corrections inspects and licenses jails and lockups at least once every two years, and state law requires each inspection report to be posted on the department's website within 30 days (Minn. Stat. 241.021).",
      "Prison sentences for felonies are served in the custody of the commissioner of corrections. Shorter sentences, with the line drawn at about one year, are served in a county jail, workhouse, or work farm (Minn. Stat. 609.105)."
    ],
    resources: [
      {
        kind: "prison",
        name: "MNDOC Locator",
        href: "https://coms.doc.state.mn.us/publicviewer/",
        note: "Adults committed to the commissioner of corrections who are in prison or released under supervision. The department says a new sentence can take several business days to appear."
      },
      {
        kind: "courts",
        name: "Minnesota Court Records Online (MCRO)",
        href: "https://publicaccess.courts.state.mn.us/",
        note: "The Judicial Branch's free search for district court cases and documents. Some case types and older documents are not available remotely."
      },
      {
        kind: "oversight",
        name: "Department of Corrections jail inspections",
        href: "https://www.revisor.mn.gov/statutes/cite/241.021",
        note: "The licensing law behind Minnesota's jail inspections, including the rule that inspection reports are made public."
      }
    ],
    notListed:
      "For a county that is not on JailAtlas, go to that sheriff's website or call the jail. The MNDOC Locator will not help, because it lists people committed to state prison.",
    faq: [
      {
        question: "Are Minnesota jail inspection reports public?",
        answer:
          "Yes. Minn. Stat. 241.021 directs the Department of Corrections to post each jail inspection report on its website within 30 days of completing it."
      },
      {
        question: "Why can't I find a newly sentenced person in the MNDOC Locator?",
        answer:
          "The locator lists adults committed to the commissioner of corrections, and the department notes that new sentences may take several business days to show up. Until then the person may still be on the county roster."
      },
      {
        question: "Who sends release notices for Minnesota state prisons?",
        answer:
          "The Department of Corrections points victims to its Minnesota Haven service for notifications about people in state prison. County jails are handled separately."
      }
    ],
    sources: [
      {
        label: "Minn. Stat. 387.11 (sheriff and county jail)",
        href: "https://www.revisor.mn.gov/statutes/cite/387.11"
      },
      {
        label: "Minn. Stat. 241.021 (licensing and inspection)",
        href: "https://www.revisor.mn.gov/statutes/cite/241.021"
      },
      {
        label: "Minn. Stat. 609.105 (place of imprisonment)",
        href: "https://www.revisor.mn.gov/statutes/cite/609.105"
      },
      { label: "MNDOC Locator", href: "https://coms.doc.state.mn.us/publicviewer/" }
    ],
    reviewedOn: REVIEWED
  },
  texas: {
    state: "texas",
    name: "Texas",
    description:
      "Texas county jail rosters by county. Also: county jail versus state jail versus TDCJ, where court records live, and the IVSS custody alert system.",
    intro:
      "Texas has county jails, state jails, and state prisons, and they are easy to mix up. Find a county roster here, then see how the three differ.",
    system: [
      "The sheriff is the keeper of the county jail in Texas (Local Government Code 351.041). County jails hold people awaiting trial and people serving misdemeanor time: up to one year for a Class A misdemeanor and up to 180 days for a Class B (Penal Code 12.21, 12.22).",
      "A state jail is a different place. A state jail felony carries 180 days to two years in a state jail, and first-, second-, and third-degree felonies carry imprisonment in the Texas Department of Criminal Justice (Penal Code 12.32 to 12.35). Neither group stays on a county roster once transferred."
    ],
    resources: [
      {
        kind: "prison",
        name: "TDCJ Inmate Information Search",
        href: "https://inmate.tdcj.texas.gov/InmateSearch/start",
        note: "People held in a Texas Department of Criminal Justice facility. It does not list county jail inmates."
      },
      {
        kind: "courts",
        name: "Texas State Law Library: court records guide",
        href: "https://guides.sll.texas.gov/court-records",
        note: "Texas has no single database of court records. The library explains re:SearchTX, which has a free plan but may not hold every county's records, and the portals some county and district clerks run."
      },
      {
        kind: "victims",
        name: "Integrated Victim Services System (IVSS)",
        href: "https://ivss.tdcj.texas.gov/frequently-asked-questions/",
        note: "Texas no longer uses VINE. IVSS covers people in TDCJ custody or on parole, (800) 848-4284. A separate IVSS-Counties service covers county jails in many counties, 866-268-8959."
      },
      {
        kind: "oversight",
        name: "Texas Commission on Jail Standards",
        href: "https://www.tcjs.state.tx.us/jail-complaints-inquiries/",
        note: "Takes complaints and questions about county jails through an online form or at 512-463-5505."
      }
    ],
    notListed:
      "Texas has 254 counties, and each sheriff's office decides how, or whether, to post its jail list online. IVSS-Counties covers county jails in many counties, though not all, and the county's district or county clerk can confirm whether a case has been filed.",
    faq: [
      {
        question: "What is the difference between a county jail and a state jail in Texas?",
        answer:
          "A county jail is run by the sheriff and holds people awaiting trial or serving misdemeanor sentences. A state jail is where a state jail felony sentence of 180 days to two years is served under Penal Code 12.35. State jail inmates appear in the TDCJ search, not on a county roster."
      },
      {
        question: "Is there one website for Texas criminal court records?",
        answer:
          "No. The Texas State Law Library says the state does not have a single database. re:SearchTX offers a free plan but is mostly civil and may be missing records from some counties, so the clerk of the court where the case was filed is the dependable source."
      },
      {
        question: "How do I report a problem at a Texas county jail?",
        answer:
          "The Texas Commission on Jail Standards accepts county jail complaints and inquiries through a form on its website and by phone at 512-463-5505."
      }
    ],
    sources: [
      {
        label: "Local Government Code ch. 351 (county jails)",
        href: "https://statutes.capitol.texas.gov/Docs/LG/htm/LG.351.htm"
      },
      {
        label: "Penal Code ch. 12 (punishments)",
        href: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.12.htm"
      },
      {
        label: "Texas State Law Library: court records",
        href: "https://guides.sll.texas.gov/court-records"
      },
      {
        label: "TDCJ IVSS: frequently asked questions",
        href: "https://ivss.tdcj.texas.gov/frequently-asked-questions/"
      },
      {
        label: "Texas Commission on Jail Standards",
        href: "https://www.tcjs.state.tx.us/jail-complaints-inquiries/"
      }
    ],
    reviewedOn: REVIEWED
  },
  arkansas: {
    state: "arkansas",
    name: "Arkansas",
    description:
      "Arkansas county jail rosters by county, with the ADC inmate search, Arkansas VINE, and what the ADC waiting list means for people held in county jails.",
    intro:
      "Arkansas detention center rosters, by county. Some people sentenced to state prison are still held in these jails, for reasons explained below the list.",
    system: [
      "County jails and detention centers in Arkansas are local facilities. The Arkansas Department of Corrections says plainly that it is not responsible for people held in a city or county jail and sends questions about them to the jail itself.",
      "The two systems overlap in one place. A person sentenced to the Division of Correction can wait in a county jail until a bed opens, and the state's inmate search does not show them until the transfer happens. During that wait the county roster is the only public list that includes them."
    ],
    resources: [
      {
        kind: "prison",
        name: "Arkansas Division of Correction Inmate Search",
        href: "https://apps.ark.org/inmate_info/index.php",
        note: "People in Division of Correction custody. Anyone still on the waiting list in a county jail is left out until transferred."
      },
      {
        kind: "courts",
        name: "Search ARCourts",
        href: "https://arcourts.gov/administration/acap/courtconnect",
        note: "The Arkansas Judiciary's case search. Circuit courts are included; only some district courts take part."
      },
      {
        kind: "victims",
        name: "Arkansas VINE",
        href: "https://dps.arkansas.gov/crime-info-support/arkansas-crime-information-center/community-information/offender-tracking/",
        note: "Operated by the Arkansas Crime Information Center with data from every county jail, the Division of Correction, and Community Correction. Registration is at vinelink.com or 1-800-510-0415."
      },
      {
        kind: "oversight",
        name: "Criminal Detention Facilities Review Committees",
        href: "https://dps.arkansas.gov/law-enforcement/clest/criminal-detention-facilities-review-committees/",
        note: "Governor-appointed committees that evaluate each jail every year. Citizen inquiries about a jail: (501) 324-9493."
      }
    ],
    notListed:
      "Arkansas VINE receives booking data from all county jails, which makes it the quickest way to check a county that JailAtlas does not list. For charges and bond, call that county's sheriff or detention center.",
    faq: [
      {
        question:
          "Someone was sentenced to prison in Arkansas but is not in the state inmate search. Where are they?",
        answer:
          "Probably still in the county jail. The Department of Corrections explains that people on the Division of Correction waiting list do not appear in its inmate search until they are moved to a state unit. Check the county roster or call the jail."
      },
      {
        question: "Who checks on conditions in Arkansas county jails?",
        answer:
          "Criminal Detention Facilities Review Committees, appointed by the Governor and organized by district, evaluate each jail once a year. Citizen inquiries about a jail go to (501) 324-9493."
      }
    ],
    sources: [
      {
        label: "Arkansas Department of Corrections: friends and family",
        href: "https://doc.arkansas.gov/friends-and-family-portal/"
      },
      {
        label: "Arkansas Crime Information Center: offender tracking",
        href: "https://dps.arkansas.gov/crime-info-support/arkansas-crime-information-center/community-information/offender-tracking/"
      },
      {
        label: "Criminal Detention Facilities Review Committees",
        href: "https://dps.arkansas.gov/law-enforcement/clest/criminal-detention-facilities-review-committees/"
      }
    ],
    reviewedOn: REVIEWED
  },
  oklahoma: {
    state: "oklahoma",
    name: "Oklahoma",
    description:
      "Oklahoma county jail rosters by county. Includes the ODOC Offender Lookup, OSCN dockets, OK VINE, and published state jail inspection results.",
    intro:
      "Jail rosters for Oklahoma counties. The state publishes jail inspection results and court dockets online, and both are linked after the county list.",
    system: [
      "Most Oklahoma county jails are run by the sheriff. A county may instead hand its jail to a public trust, as Oklahoma County has done, in which case the trust and not the sheriff answers for it. The State Department of Health inspects city and county jails at least once a year.",
      "A prison sentence does not empty the county cell right away. The Department of Corrections says people typically wait about six to nine months in county jail after sentencing before they are moved into state custody, so a sentenced person can stay on a county roster for a long time."
    ],
    resources: [
      {
        kind: "prison",
        name: "ODOC Offender Lookup",
        href: "https://okoffender.doc.ok.gov/",
        note: "The Oklahoma Department of Corrections' search for people sentenced to state custody."
      },
      {
        kind: "courts",
        name: "Oklahoma State Courts Network dockets",
        href: "https://www.oscn.net/dockets/",
        note: "The state courts' docket search. Use it to look up a case number, the charges as filed, and upcoming hearings."
      },
      {
        kind: "victims",
        name: "OK VINE",
        href: "https://oklahoma.gov/ppb/victim-services/vine.html",
        note: "Free custody alerts at vinelink.com or 1-877-654-8463. It does not send parole notices; the Pardon and Parole Board runs its own program for those."
      },
      {
        kind: "oversight",
        name: "Oklahoma State Department of Health: jail inspections",
        href: "https://oklahoma.gov/health/services/licensing-inspections/health-resources-development-service/jails.html",
        note: "Posts jail inspection results by year and takes complaints through a Jail Inspection Complaint Form or at (405) 426-8170."
      }
    ],
    notListed:
      "For a county that is not on JailAtlas, search OSCN for the court case and contact the sheriff or jail trust for custody. OK VINE can also be searched by name.",
    faq: [
      {
        question:
          "Why is someone still in an Oklahoma county jail months after being sentenced to prison?",
        answer:
          "That is normal in Oklahoma. The Department of Corrections says the usual wait in county jail before transfer to state custody is roughly six to nine months."
      },
      {
        question: "Can I see how an Oklahoma jail did on its last inspection?",
        answer:
          "Yes. The State Department of Health inspects city and county jails at least annually and publishes the results by year on its jails page. The same office accepts complaints about jail conditions."
      },
      {
        question: "Does OK VINE tell me about parole hearings?",
        answer:
          "No. OK VINE covers custody changes such as release or transfer. Parole notifications come from a separate program run by the Pardon and Parole Board."
      }
    ],
    sources: [
      {
        label: "Oklahoma State Department of Health: jails",
        href: "https://oklahoma.gov/health/services/licensing-inspections/health-resources-development-service/jails.html"
      },
      {
        label: "Oklahoma Department of Corrections: offender information",
        href: "https://oklahoma.gov/doc/offender-info.html"
      },
      {
        label: "Pardon and Parole Board: VINE",
        href: "https://oklahoma.gov/ppb/victim-services/vine.html"
      },
      {
        label: "Attorney General Opinion 2026-8 (jail trusts)",
        href: "https://oklahoma.gov/content/dam/ok/en/oag/opinions/ag-opinions/2026/A.G.%20Opinion%202026-8.pdf"
      }
    ],
    reviewedOn: REVIEWED
  },
  missouri: {
    state: "missouri",
    name: "Missouri",
    description:
      "Missouri county jail rosters by county, plus Case.net for court cases, the Department of Corrections offender search, and MOVANS custody alerts.",
    intro:
      "Missouri jail rosters by county, followed by the statewide tools that go with them: Case.net, the state offender search, and MOVANS.",
    system: [
      "Missouri law makes the sheriff of each county the jailer (RSMo 221.020). Some counties share a regional jail district instead of each keeping its own jail, so the facility named on a roster is not always in the county where the arrest happened.",
      "Misdemeanor sentences are served in the county jail, up to one year for a Class A misdemeanor. Felony sentences go to the Department of Corrections, although a court may order a county jail term of up to one year for a Class D or E felony (RSMo 558.011)."
    ],
    resources: [
      {
        kind: "prison",
        name: "Missouri Department of Corrections Offender Search",
        href: "https://web.mo.gov/doc/offSearchWeb/",
        note: "People under active Department of Corrections sentences, including those on probation or parole."
      },
      {
        kind: "courts",
        name: "Missouri Case.net",
        href: "https://www.courts.mo.gov/cnet/",
        note: "The state courts' case search. Public documents filed on or after July 1, 2023 can be opened remotely; older ones are read at the courthouse."
      },
      {
        kind: "victims",
        name: "MOVANS",
        href: "https://dps.mo.gov/dir/programs/cvsu/movans.php",
        note: "The Missouri Victim Automated Notification System, run by the Department of Public Safety. It covers the Department of Corrections and participating county jails."
      }
    ],
    notListed:
      "Case.net covers courts statewide, so it can show whether a case exists even when the county's jail is not on JailAtlas. For custody itself, ask the sheriff; not every jail reports to MOVANS.",
    faq: [
      {
        question: "Can I open Missouri court documents from home?",
        answer:
          "For newer filings, yes. Case.net gives remote access to public documents filed on or after July 1, 2023. Earlier documents are available on public terminals at the courthouse."
      },
      {
        question: "Can a felony sentence be served in a Missouri county jail?",
        answer:
          "Sometimes. RSMo 558.011 lets a court set a county jail term of up to one year for a Class D or E felony. Other felony prison terms are served in the Department of Corrections."
      }
    ],
    sources: [
      {
        label: "RSMo 221.020 (sheriffs to be jailers)",
        href: "https://revisor.mo.gov/main/OneSection.aspx?section=221.020"
      },
      {
        label: "RSMo 558.011 (authorized terms)",
        href: "https://revisor.mo.gov/main/OneSection.aspx?section=558.011"
      },
      {
        label: "Missouri Department of Public Safety: MOVANS",
        href: "https://dps.mo.gov/dir/programs/cvsu/movans.php"
      }
    ],
    reviewedOn: REVIEWED
  },
  kansas: {
    state: "kansas",
    name: "Kansas",
    description:
      "Kansas county jail rosters by county. Also covers KASPER for state prison records, the courts' CaseSearch site, and Kansas VINE for county jails.",
    intro:
      "Who is in a Kansas county jail, by county. KASPER, the district court case search, and the state's two notification services are described below.",
    system: [
      "In Kansas the sheriff has charge and custody of the county jail (K.S.A. 19-811). Misdemeanor confinement is served there: up to one year for a Class A misdemeanor, six months for Class B, and one month for Class C (K.S.A. 21-6602).",
      "People sentenced to the Secretary of Corrections are tracked by the Kansas Department of Corrections, which keeps its own public record of each person's custody and supervision history."
    ],
    resources: [
      {
        kind: "prison",
        name: "KASPER (Kansas Adult Supervised Population Electronic Repository)",
        href: "https://kdocrepository.doc.ks.gov/kasper/",
        note: "People sentenced to the Secretary of Corrections since 1980, whether incarcerated, on post-release supervision, or discharged."
      },
      {
        kind: "courts",
        name: "Kansas district court CaseSearch",
        href: "https://casesearch.kscourts.gov/",
        note: "The Judicial Branch replaced its older public access portal with this site in November 2025. Searching is free. It is not the official court record."
      },
      {
        kind: "victims",
        name: "Kansas VINE",
        href: "https://www.ag.ks.gov/divisions/victim-services/kansas-vine",
        note: "Covers adults held in county jails. State prisons are outside it; the Department of Corrections runs a separate victim notification program."
      }
    ],
    notListed:
      "Kansas VINE follows adults in county jails across the state and can be searched by name. The sheriff's office in that county can confirm custody by phone.",
    faq: [
      {
        question: "Does Kansas VINE cover people in state prison?",
        answer:
          "No. Kansas VINE is for adults in county jails. For someone in a Kansas Department of Corrections facility, victim notification is handled by the department's own program."
      },
      {
        question: "How long can a misdemeanor sentence be in a Kansas county jail?",
        answer:
          "K.S.A. 21-6602 sets the ceiling at one year for a Class A misdemeanor, six months for Class B, and one month for Class C. All three are served in the county jail."
      }
    ],
    sources: [
      {
        label: "K.S.A. 19-811 (sheriff and county jail)",
        href: "https://ksrevisor.gov/statutes/chapters/ch19/019_008_0011.html"
      },
      {
        label: "K.S.A. 21-6602 (misdemeanor terms)",
        href: "https://ksrevisor.gov/statutes/chapters/ch21/021_066_0002.html"
      },
      {
        label: "Kansas Attorney General: Kansas VINE",
        href: "https://www.ag.ks.gov/divisions/victim-services/kansas-vine"
      }
    ],
    reviewedOn: REVIEWED
  },
  alabama: {
    state: "alabama",
    name: "Alabama",
    description:
      "Alabama county jail rosters by county, with the ADOC inmate search, the state's own victim notification system, and what Alabama court records cost.",
    intro:
      "Alabama jail rosters by county. The state handles court record fees and victim notices in its own way; both are covered after the list.",
    system: [
      "The sheriff has legal custody and charge of the county jail in Alabama (Ala. Code 14-6-1). State prisons are a separate system under the Alabama Department of Corrections.",
      "The department's inmate search is narrow by design. It lists only people currently in its custody, keeps no history of past inmates, and leaves out cases handled under the Youthful Offender Act."
    ],
    resources: [
      {
        kind: "prison",
        name: "ADOC Inmate Search",
        href: "https://www.doc.alabama.gov/inmate/inmate-search/",
        note: "People currently incarcerated by the Alabama Department of Corrections. No historical records and no Youthful Offender cases."
      },
      {
        kind: "courts",
        name: "Just One Look",
        href: "https://pa.alacourt.com/",
        note: "Alabama's public court record search charges $9.99 for each name or case search. Records can be viewed without that fee at the circuit clerk's office."
      },
      {
        kind: "victims",
        name: "Alabama Victim Notification System",
        href: "https://victims.alabama.gov/",
        note: "Alabama runs its own system and does not use VINE. The Attorney General's Victim Assistance office answers at 1-800-626-7676."
      }
    ],
    notListed:
      "The state notification system is built around Department of Corrections custody, so for a county jail that is not listed here the sheriff's office is the place to ask.",
    faq: [
      {
        question: "Are Alabama court records free to search online?",
        answer:
          "No. Just One Look, the public search, costs $9.99 per name or case search. You can look at a case file in person at the circuit clerk's office instead."
      },
      {
        question: "Why is a person missing from the ADOC inmate search?",
        answer:
          "The search shows current Department of Corrections inmates only. Someone held in a county jail, someone already released, and anyone sentenced as a youthful offender will not come up."
      }
    ],
    sources: [
      {
        label: "Alabama Department of Corrections: inmate search",
        href: "https://www.doc.alabama.gov/inmate/inmate-search/"
      },
      {
        label: "Alabama Attorney General: victim assistance",
        href: "https://www.alabamaag.gov/victim-assistance/"
      },
      { label: "Code of Alabama", href: "https://alaleg.gov/code-of-alabama" }
    ],
    reviewedOn: REVIEWED
  },
  florida: {
    state: "florida",
    name: "Florida",
    description:
      "Florida county jail rosters by county. Explains who runs Florida jails, the one-year line between jail and prison, and the state offender search.",
    intro:
      "Florida jail rosters by county. The jail is not always the sheriff's here, and the notes below show how to tell who runs it.",
    system: [
      "Florida lets each county decide who operates its jail. State law allows a county detention facility to be run by the county commission, the sheriff, or another entity (F.S. 951.23), and a county may name the sheriff its chief correctional officer by ordinance (F.S. 951.061). Where the county runs the jail, the roster comes from a county corrections department and not the sheriff's website.",
      "Florida has no state agency that inspects jails. Operators must instead adopt the Florida Model Jail Standards. On sentences, the statute is short: a term that exceeds one year is served in state prison, and a misdemeanor carries up to one year in a county facility (F.S. 775.08)."
    ],
    resources: [
      {
        kind: "prison",
        name: "Florida Department of Corrections Offender Information Search",
        href: "https://pubapps.fdc.myflorida.com/offenderSearch/",
        note: "Felony offenders sentenced to state prison or state supervision. County jail inmates and county probation are not included."
      },
      {
        kind: "courts",
        name: "Florida clerks of court directory",
        href: "http://websrv.myfloridacounty.com/directory.html",
        note: "Trial court records are kept county by county. Find the clerk for the county where the case was filed and use that clerk's online search."
      },
      {
        kind: "victims",
        name: "Florida VINE",
        href: "https://www.fdc.myflorida.com/victim-services/vine-services",
        note: "Custody alerts for people in Department of Corrections custody or supervision, through vinelink.com."
      }
    ],
    notListed:
      "Start by finding out who runs that county's jail. If it is the sheriff, look for an arrest or inmate search on the sheriff's site; if it is the county, look under corrections on the county government site.",
    faq: [
      {
        question: "Why is the jail in some Florida counties run by the county and not the sheriff?",
        answer:
          "Because Florida law permits either arrangement. Under F.S. 951.23 a county detention facility may be operated by the county commission, a sheriff, or another entity, and under F.S. 951.061 the county can designate the sheriff as chief correctional officer."
      },
      {
        question: "Is there a statewide search for Florida criminal cases?",
        answer:
          "Not for trial courts. Each county's clerk of court keeps its own records and runs its own search. The state's online case system covers appellate courts."
      }
    ],
    sources: [
      {
        label: "F.S. 951.23 (county detention facilities)",
        href: "https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0951/Sections/0951.23.html"
      },
      {
        label: "F.S. 951.061 (chief correctional officer)",
        href: "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0951/Sections/0951.061.html"
      },
      {
        label: "F.S. 775.08 (felony and misdemeanor defined)",
        href: "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0775/Sections/0775.08.html"
      },
      {
        label: "Florida Department of Corrections: offender search",
        href: "https://pubapps.fdc.myflorida.com/offenderSearch/"
      }
    ],
    reviewedOn: REVIEWED
  },
  georgia: {
    state: "georgia",
    name: "Georgia",
    description:
      "Georgia county jail rosters by county, plus the GDC offender search and the difference between a county jail and a county correctional institution.",
    intro:
      "Georgia jail rosters by county. The state also has county-run prisons that are not jails, a difference explained after the list.",
    system: [
      "Georgia law names sheriffs the jailers of their counties (O.C.G.A. 42-4-1). The county jail holds people arrested in the county and waiting for court.",
      "A county correctional institution is something else: a county-operated prison that holds state-sentenced people under contract with the Georgia Department of Corrections, alongside the state prisons and a few private ones. Someone held there shows up in the state's offender search, not on the sheriff's roster."
    ],
    resources: [
      {
        kind: "prison",
        name: "Georgia Department of Corrections: Find an Offender",
        href: "https://gdc.georgia.gov/offender-info/find-offender",
        note: "People in Department of Corrections facilities. For someone in a county jail, the state directs you to the county."
      },
      {
        kind: "victims",
        name: "Georgia Victim Information Program (GA-V.I.P.)",
        href: "https://pap.georgia.gov/georgia-office-victim-services/victim-information-program-vip",
        note: "Run by the Georgia Office of Victim Services for people in state custody."
      },
      {
        kind: "oversight",
        name: "GDC Facilities Division",
        href: "https://gdc.georgia.gov/organization/about-gdc/divisions-and-org-chart/facilities-division",
        note: "Lists the state prisons, county correctional institutions, and private prisons that hold state-sentenced people."
      }
    ],
    notListed:
      "Georgia court files are kept by the clerk of court in each county, and jail custody is confirmed by the sheriff. Check both for a county that is not on JailAtlas.",
    faq: [
      {
        question: "What is a county correctional institution in Georgia?",
        answer:
          "It is a county-run prison, separate from the county jail, that houses people serving state sentences under a contract with the Georgia Department of Corrections. The department lists these facilities with its state prisons."
      },
      {
        question: "Does the Georgia offender search include county jails?",
        answer:
          "No. Find an Offender covers Department of Corrections facilities. For a person in a county jail, use that county's roster or call the sheriff."
      }
    ],
    sources: [
      {
        label: "Georgia Department of Corrections: Find an Offender",
        href: "https://gdc.georgia.gov/offender-info/find-offender"
      },
      {
        label: "GDC Facilities Division",
        href: "https://gdc.georgia.gov/organization/about-gdc/divisions-and-org-chart/facilities-division"
      },
      {
        label: "Georgia Office of Victim Services: V.I.P.",
        href: "https://pap.georgia.gov/georgia-office-victim-services/victim-information-program-vip"
      }
    ],
    reviewedOn: REVIEWED
  },
  "south-carolina": {
    state: "south-carolina",
    name: "South Carolina",
    description:
      "South Carolina county detention center rosters by county. Covers the three-month rule, the SCDC inmate search, and county court case records.",
    intro:
      "Detention center rosters for South Carolina counties, with notes on who runs these jails, the three-month rule, and the statewide searches.",
    system: [
      "By default the sheriff has custody of the county jail in South Carolina, but the law lets a sheriff turn that duty over to the county's governing body (S.C. Code 24-5-10, 24-5-12). That is why some South Carolina detention centers are county departments with a director instead of a sheriff's division. A Department of Corrections division inspects local facilities at least once a year (S.C. Code 24-9-20).",
      "The dividing line for sentences is three months. A sentence longer than that places the person in Department of Corrections custody; three months or less is served locally when the county has facilities for it (S.C. Code 24-3-20, 24-3-30)."
    ],
    resources: [
      {
        kind: "prison",
        name: "SCDC Inmate Search",
        href: "https://www.doc.sc.gov/inmate-search-disclaimer",
        note: "People currently held by the South Carolina Department of Corrections. It does not include county detention centers, released inmates, or people on probation or parole."
      },
      {
        kind: "courts",
        name: "South Carolina Judicial Branch Case Records Search",
        href: "https://www.sccourts.org/case-records-search/",
        note: "A county-by-county public index. Choose the county where the charge was filed to open its records."
      },
      {
        kind: "victims",
        name: "SC VINE",
        href: "https://scvine.sc.gov/",
        note: "The state's notification system for county detention centers, the Department of Corrections, and the probation and parole agency."
      }
    ],
    notListed:
      "The Case Records Search includes an index for each county, so a pending charge can be confirmed there. For custody, check whether the detention center belongs to the sheriff or the county and contact that office.",
    faq: [
      {
        question:
          "Who runs the detention center in a South Carolina county, the sheriff or the county?",
        answer:
          "It depends on the county. S.C. Code 24-5-10 gives the sheriff custody of the jail, and 24-5-12 allows the sheriff to hand it to the county governing body. Each county page on JailAtlas names the office that operates the facility."
      },
      {
        question:
          "When does a South Carolina sentence move someone from county custody to the state?",
        answer:
          "When it is longer than three months. Under S.C. Code 24-3-20 those sentences are served in Department of Corrections custody, while 24-3-30 keeps sentences of three months or less with the county where it has suitable facilities."
      }
    ],
    sources: [
      {
        label: "S.C. Code Title 24, ch. 5 (jails)",
        href: "https://www.scstatehouse.gov/code/t24c005.php"
      },
      {
        label: "S.C. Code Title 24, ch. 3 (state custody)",
        href: "https://www.scstatehouse.gov/code/t24c003.php"
      },
      {
        label: "S.C. Code Title 24, ch. 9 (inspections)",
        href: "https://www.scstatehouse.gov/code/t24c009.php"
      },
      { label: "South Carolina Judicial Branch", href: "https://www.sccourts.org/" }
    ],
    reviewedOn: REVIEWED
  },
  ohio: {
    state: "ohio",
    name: "Ohio",
    description:
      "Ohio county jail rosters by county, with the ODRC Offender Search, regional jails and CBCFs explained, and where Ohio court records are kept.",
    intro:
      "Ohio jail rosters by county. Regional jails and community-based facilities sit alongside county jails here, and the notes below tell them apart.",
    system: [
      "An Ohio sheriff has charge of the county jail and the people confined in it (ORC 341.01). Neighboring counties may also join in a multicounty correctional center governed by a corrections commission (ORC 307.93), so a person arrested in one county can be held at a regional jail in another.",
      "The Department of Rehabilitation and Correction's Bureau of Adult Detention inspects jails against the Minimum Standards for Jails in Ohio. The department also funds community based correctional facilities, known as CBCFs: secure residential programs for people under felony supervision. A CBCF is neither a county jail nor a state prison."
    ],
    resources: [
      {
        kind: "prison",
        name: "ODRC Offender Search",
        href: "https://drc.ohio.gov/offendersearch",
        note: "People in an Ohio prison, under Department of Rehabilitation and Correction supervision, or judicially released."
      },
      {
        kind: "victims",
        name: "ODRC Office of Victim Services",
        href: "https://drc.ohio.gov/victim-services",
        note: "Registers victims for notice of prison transfers and releases. County jail custody alerts go through Ohio VINE."
      },
      {
        kind: "oversight",
        name: "Bureau of Adult Detention",
        href: "https://drc.ohio.gov/about/about-the-odrc/division-of-parole-and-community-services/division-of-parole-and-community-services",
        note: "Inspects county and municipal jails for compliance with state minimum standards. Phone 614-387-0813."
      }
    ],
    notListed:
      "Ohio criminal cases are filed with the clerk of courts in each county. For custody in a county not listed here, check the sheriff's site and ask whether the county uses a regional jail.",
    faq: [
      {
        question: "What is a CBCF in Ohio?",
        answer:
          "A community based correctional facility is a secure residential program for people on felony supervision, usually sent there by a common pleas court. The Department of Rehabilitation and Correction funds them."
      },
      {
        question:
          "Why is someone arrested in one Ohio county held in a jail with a different name?",
        answer:
          "Several Ohio counties share a multicounty or regional jail, which state law allows under ORC 307.93. The arresting county's sheriff can tell you which facility holds its prisoners."
      }
    ],
    sources: [
      {
        label: "ORC 341.01 (sheriff in charge of jail)",
        href: "https://codes.ohio.gov/ohio-revised-code/section-341.01"
      },
      {
        label: "ORC 307.93 (multicounty correctional centers)",
        href: "https://codes.ohio.gov/ohio-revised-code/section-307.93"
      },
      {
        label: "ODRC Division of Parole and Community Services",
        href: "https://drc.ohio.gov/about/about-the-odrc/division-of-parole-and-community-services/division-of-parole-and-community-services"
      },
      {
        label: "ODRC: community sanctions",
        href: "https://drc.ohio.gov/systems-and-services/1-parole/community-sanctions"
      }
    ],
    reviewedOn: REVIEWED
  },
  illinois: {
    state: "illinois",
    name: "Illinois",
    description:
      "Illinois county jail rosters by county. Explains why rosters no longer show cash bail, plus the IDOC custody search and Illinois VINE.",
    intro:
      "Illinois jail rosters by county. Cash bail ended here in 2023, which changes what a roster shows; details follow the county list.",
    system: [
      "The sheriff is custodian of the county jail in Illinois (55 ILCS 5/3-6017). The Department of Corrections' Jail and Detention Standards Unit inspects each county jail every year and counts 92 county jails across the state's 102 counties, so some counties house their detainees in a neighbor's jail.",
      "Illinois abolished monetary bail. The change, part of what the courts call the Pretrial Fairness Act, took effect on September 18, 2023. Judges now decide whether a person is released with conditions or detained, and no dollar amount is set for pretrial release."
    ],
    resources: [
      {
        kind: "prison",
        name: "IDOC Individual in Custody Search",
        href: "https://idoc.illinois.gov/offender/inmatesearch.html",
        note: "The Illinois Department of Corrections' search for people in state prison."
      },
      {
        kind: "courts",
        name: "Illinois Courts",
        href: "https://www.illinoiscourts.gov/",
        note: "The statewide document site, re:SearchIL, gives the public free access to appellate court documents. For a county criminal case, use the circuit clerk's website for that county."
      },
      {
        kind: "victims",
        name: "Illinois VINE",
        href: "https://illinoisattorneygeneral.gov/safer-communities/supporting-victims-of-crime/victim-notification-system/",
        note: "A free service of the Attorney General, fed by county jail booking systems, the Department of Corrections, and circuit clerks. Register at vinelink.com or call 1-866-566-8439."
      },
      {
        kind: "oversight",
        name: "IDOC Jail and Detention Standards Unit",
        href: "https://idoc.illinois.gov/aboutus/jailanddetentionstandards.html",
        note: "Carries out the annual inspection of every county jail."
      }
    ],
    notListed:
      "Illinois VINE draws on county jail booking systems statewide and can be searched by name. Some counties have no jail of their own, so the person may be held in a neighboring county.",
    faq: [
      {
        question: "Why don't Illinois jail rosters show a bond amount?",
        answer:
          "Because Illinois courts stopped setting monetary bail on September 18, 2023. A judge either releases the person, with or without conditions, or orders detention after a hearing."
      },
      {
        question: "My county has no jail listed. Where are its detainees held?",
        answer:
          "The Department of Corrections counts 92 county jails for 102 counties. A county without its own jail contracts with another county, and the sheriff's office can tell you which one."
      }
    ],
    sources: [
      {
        label: "IDOC Jail and Detention Standards Unit",
        href: "https://idoc.illinois.gov/aboutus/jailanddetentionstandards.html"
      },
      {
        label: "Illinois Courts: pretrial resources",
        href: "https://www.illinoiscourts.gov/courts/additional-resources/pretrial-resources/"
      },
      {
        label: "Illinois Attorney General: victim notification",
        href: "https://illinoisattorneygeneral.gov/safer-communities/supporting-victims-of-crime/victim-notification-system/"
      },
      {
        label: "725 ILCS 5/110-1.5 (abolition of monetary bail)",
        href: "https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=072500050K110-1.5"
      }
    ],
    reviewedOn: REVIEWED
  },
  "north-carolina": {
    state: "north-carolina",
    name: "North Carolina",
    description:
      "North Carolina county jail rosters by county, with the state offender search, the eCourts Portal, NC SAVAN, and who serves sentences in local jails.",
    intro:
      "North Carolina detention rosters by county. The statewide offender search leaves county jails out entirely, so the other links below matter.",
    system: [
      "The sheriff has the care and custody of the jail in each North Carolina county (G.S. 162-22). Inspections come from an unexpected place: the Department of Health and Human Services, whose jails and detention unit inspects county, municipal, and regional jails twice a year.",
      "County jails in North Carolina hold more sentenced people than in many states. Under the Statewide Misdemeanant Confinement Program, misdemeanor sentences longer than 90 days and impaired-driving sentences are served in local confinement facilities, not in state prison (G.S. 148-32.1)."
    ],
    resources: [
      {
        kind: "prison",
        name: "Offender Public Information Search",
        href: "https://www.dac.nc.gov/dac-services/criminal-offender-searches",
        note: "State prisoners, probationers, and parolees, with records back to 1972. The Department of Adult Correction states that it does not include county jail information."
      },
      {
        kind: "courts",
        name: "North Carolina eCourts",
        href: "https://www.nccourts.gov/ecourts",
        note: "The Judicial Branch's online portal gives free public access to court records. The eCourts system reached all 100 counties on October 13, 2025."
      },
      {
        kind: "victims",
        name: "NC SAVAN",
        href: "https://www.dac.nc.gov/information-and-services/victim-support-services/NCSAVAN",
        note: "Statewide notifications covering county jails as well as state prisons, probation, and parole. Register through VINELink or call 1-877-627-2826."
      },
      {
        kind: "oversight",
        name: "NC DHHS Jails and Detention",
        href: "https://info.ncdhhs.gov/dhsr/jail/index.html",
        note: "The state unit that inspects local jails twice a year."
      }
    ],
    notListed:
      "NC SAVAN covers county jails across the state, so a name search there can confirm custody in a county that is not listed here. The eCourts Portal will show the case and the next court date.",
    faq: [
      {
        question:
          "Why is someone serving a DWI sentence in a North Carolina county jail and not in prison?",
        answer:
          "State law sends those sentences to local jails. Under G.S. 148-32.1, impaired-driving sentences and misdemeanor sentences of more than 90 days are served in local confinement facilities through the Statewide Misdemeanant Confinement Program."
      },
      {
        question: "Does the North Carolina offender search show people in county jail?",
        answer:
          "No. The Department of Adult Correction says its Offender Public Information Search does not include county jail information. Use the county roster or NC SAVAN."
      }
    ],
    sources: [
      {
        label: "NC Department of Adult Correction: offender searches",
        href: "https://www.dac.nc.gov/dac-services/criminal-offender-searches"
      },
      {
        label: "NC DHHS: jails and detention",
        href: "https://info.ncdhhs.gov/dhsr/jail/index.html"
      },
      {
        label: "G.S. 148-32.1 (local confinement)",
        href: "https://www.ncleg.gov/enactedlegislation/statutes/html/bysection/chapter_148/gs_148-32.1.html"
      },
      {
        label: "NC SAVAN",
        href: "https://www.dac.nc.gov/information-and-services/victim-support-services/NCSAVAN"
      }
    ],
    reviewedOn: REVIEWED
  },
  tennessee: {
    state: "tennessee",
    name: "Tennessee",
    description:
      "Tennessee county jail rosters by county. Explains TDOC backup and locally sentenced felons, the FOIL offender lookup, and county court clerks.",
    intro:
      "Tennessee jail rosters by county. These jails hold many people with felony sentences, and the terms used for them are explained below.",
    system: [
      "Local jails, workhouses, and lock-ups in Tennessee answer to standards set by the Tennessee Corrections Institute, whose board inspects and certifies them.",
      "Tennessee county jails hold two groups of sentenced felons that the Department of Correction counts separately in its monthly jail report. Locally sentenced felons are serving their felony time in the county jail. TDOC backup refers to people sentenced to state prison who are waiting in a county jail for a bed. Both groups can appear on a county roster long after the court case is over."
    ],
    resources: [
      {
        kind: "prison",
        name: "Felony Offender Information Lookup (FOIL)",
        href: "https://www.tn.gov/correction/agency-services/foil.html",
        note: "Felony offenders who are or were in Tennessee Department of Correction custody or under its supervision."
      },
      {
        kind: "courts",
        name: "Tennessee Courts: find a court clerk",
        href: "https://www.tncourts.gov/programs/self-help-center/find-court-clerk",
        note: "Trial court records are kept by the clerk in the county where the case began. The state's online case history covers appellate courts only."
      },
      {
        kind: "victims",
        name: "TDOC Victim Services",
        href: "https://www.tn.gov/correction/victim-services.html",
        note: "Notification through VINELink for felony offenders in Department of Correction custody. Support line (888) 868-4631."
      },
      {
        kind: "oversight",
        name: "Tennessee Corrections Institute",
        href: "https://www.tn.gov/tci.html",
        note: "Sets minimum standards for local jails and certifies the facilities that meet them."
      }
    ],
    notListed:
      "With no statewide trial court search, the county is the place to look: the sheriff for custody and the circuit, criminal, or general sessions court clerk for the case.",
    faq: [
      {
        question: "What does TDOC backup mean?",
        answer:
          "It describes a person who has been sentenced to the Tennessee Department of Correction but is still held in a county jail awaiting transfer. The department reports these people separately from locally sentenced felons, who serve their felony sentence in the county jail."
      },
      {
        question: "Is there a statewide search for Tennessee criminal court cases?",
        answer:
          "Not for trial courts. The Tennessee courts' website sends people to the clerk of the county where the case started, and its public case history covers the appellate courts."
      }
    ],
    sources: [
      { label: "Tennessee Corrections Institute", href: "https://www.tn.gov/tci.html" },
      {
        label: "TDOC: Felony Offender Information Lookup",
        href: "https://www.tn.gov/correction/agency-services/foil.html"
      },
      { label: "TDOC Victim Services", href: "https://www.tn.gov/correction/victim-services.html" },
      {
        label: "Tennessee Courts: find a court clerk",
        href: "https://www.tncourts.gov/programs/self-help-center/find-court-clerk"
      }
    ],
    reviewedOn: REVIEWED
  },
  kentucky: {
    state: "kentucky",
    name: "Kentucky",
    description:
      "Kentucky county jail rosters by county. Covers elected jailers, Class D state inmates in county jails, KOOL, CourtNet, and the ban on bail bondsmen.",
    intro:
      "Rosters for Kentucky's county detention centers. Jails here differ from most states in three ways, set out after the list.",
    system: [
      "Kentucky counties elect a jailer, and that official, not the sheriff, has custody of the county jail and everyone committed to it (KRS 71.020). The Department of Corrections' Division of Local Facilities inspects each jail twice a year (KRS 441.064).",
      "County jails also hold state prisoners. A Class D felon with a sentence of five years or less generally serves it in a county jail that has agreed to house state inmates (KRS 532.100), which is why a person with a state sentence can stay on a county roster for years."
    ],
    resources: [
      {
        kind: "prison",
        name: "Kentucky Online Offender Lookup (KOOL)",
        href: "http://kool.corrections.ky.gov/",
        note: "The Department of Corrections' search. Its results include state inmates who are housed in county jails."
      },
      {
        kind: "courts",
        name: "Kentucky Court of Justice: CourtNet",
        href: "https://www.kycourts.gov/Pages/CourtNet-Contact.aspx",
        note: "Public case information from all 120 counties. It is not updated in real time, so a same-day filing may be missing."
      },
      {
        kind: "victims",
        name: "Kentucky VINE",
        href: "https://corrections.ky.gov/public-information/kool/Pages/default.aspx",
        note: "Custody notifications covering county jails, state prisons, and juvenile detention centers, through vinelink.com."
      },
      {
        kind: "oversight",
        name: "Division of Local Facilities",
        href: "https://corrections.ky.gov/Facilities/Pages/localfacilities.aspx",
        note: "The state office that inspects county and regional jails."
      }
    ],
    notListed:
      "KOOL is worth a try even for a county jail, because it lists state-sentenced people held locally. For someone awaiting trial in a county not listed here, contact that county's jailer.",
    faq: [
      {
        question: "Can I hire a bail bondsman in Kentucky?",
        answer:
          "No. Kentucky outlawed commercial bail bonding in 1976. Bond is posted with the court, and the court system's Pretrial Services interviews people within 24 hours of arrest to help the judge decide on release."
      },
      {
        question: "Who is in charge of a Kentucky county jail?",
        answer:
          "The county jailer, an elected official. KRS 71.020 gives the jailer custody of the jail and the people held in it. Questions about a person in custody go to the jailer's office, not the sheriff."
      },
      {
        question: "Why is a person with a state prison sentence listed in a Kentucky county jail?",
        answer:
          "Under KRS 532.100, most Class D felons sentenced to five years or less serve that time in a county jail that contracts to hold state inmates. They appear on the county roster and in KOOL."
      }
    ],
    sources: [
      {
        label: "KRS 71.020 (jailer's custody of jail)",
        href: "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=24265"
      },
      {
        label: "KRS 532.100 (place of imprisonment)",
        href: "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=53983"
      },
      {
        label: "Kentucky Department of Corrections: local facilities",
        href: "https://corrections.ky.gov/Facilities/Pages/localfacilities.aspx"
      },
      {
        label: "Kentucky Court of Justice: Pretrial Services",
        href: "https://www.kycourts.gov/Court-Programs/Pretrial-Services/Pages/default.aspx"
      }
    ],
    reviewedOn: REVIEWED
  },
  indiana: {
    state: "indiana",
    name: "Indiana",
    description:
      "Indiana county jail rosters by county, plus MyCase for court cases, the IDOC incarcerated search, and where a Level 6 felony sentence is served.",
    intro:
      "Indiana jail rosters by county, with MyCase, the state incarcerated search, and an answer to the Level 6 felony question.",
    system: [
      "Taking care of the county jail and its prisoners is one of an Indiana sheriff's statutory duties (IC 36-2-13-5). The Department of Correction's Jail Services Division inspects every county jail at least once a year.",
      "Where a Level 6 felony sentence is served turns on the date of the offense. For offenses before July 1, 2022, courts generally could not commit the person to the Department of Correction, so the time was served in the county jail or on community supervision. For later offenses a court may choose the department (IC 35-38-3-3)."
    ],
    resources: [
      {
        kind: "prison",
        name: "Indiana Incarcerated Database Search",
        href: "https://offenderlocator.idoc.in.gov/",
        note: "The Department of Correction's search by name or DOC number."
      },
      {
        kind: "courts",
        name: "MyCase",
        href: "https://mycase.in.gov/",
        note: "Free search of non-confidential cases. The courts caution that not every Indiana court is included, that it is not a complete criminal history, and that it is not the official court record."
      },
      {
        kind: "victims",
        name: "Indiana SAVIN",
        href: "https://indianasavin.in.gov/",
        note: "The statewide victim notification service run by the Department of Correction."
      }
    ],
    notListed:
      "MyCase reaches many Indiana courts and can show charges and hearing dates for a county JailAtlas does not list. Custody itself is confirmed by that county's sheriff.",
    faq: [
      {
        question: "Does a Level 6 felony sentence mean county jail or state prison in Indiana?",
        answer:
          "Either is possible. IC 35-38-3-3 generally kept Level 6 sentences out of the Department of Correction for offenses before July 1, 2022. For offenses after June 30, 2022, a court may commit the person to the department."
      },
      {
        question: "Is MyCase a complete record of someone's Indiana cases?",
        answer:
          "No. The Indiana courts say MyCase does not cover every court, goes back different lengths of time in different counties, leaves out confidential cases, and should not be treated as a criminal history or the official record."
      }
    ],
    sources: [
      {
        label: "Indiana Code Title 36 (sheriff's duties)",
        href: "https://iga.in.gov/ic/2025/Title_36.html"
      },
      {
        label: "Indiana Code Title 35 (IC 35-38-3-3)",
        href: "https://iga.in.gov/ic/2026/Title_35.html"
      },
      { label: "Indiana Courts: about MyCase", href: "https://www.in.gov/courts/help/mycase/" },
      { label: "Indiana SAVIN", href: "https://indianasavin.in.gov/" }
    ],
    reviewedOn: REVIEWED
  },
  louisiana: {
    state: "louisiana",
    name: "Louisiana",
    description:
      "Louisiana parish jail rosters by parish. Explains why parish jails hold state prisoners, how to locate a state inmate, and LA VINE.",
    intro:
      "Louisiana jail rosters by parish. Parish jails also hold many people serving state sentences, which the section after the list explains.",
    system: [
      "Louisiana has parishes where other states have counties, and each sheriff is keeper of the parish jail (R.S. 15:704). A few parishes use a detention commission instead.",
      "The Department of Public Safety and Corrections says more than 30,000 people are serving state felony sentences while state facilities have room for just under 19,000. The state pays parish and private jails to hold the rest. A person on a parish roster may therefore be awaiting trial or years into a state sentence, and state-sentenced people housed locally use that jail's phone system and rules."
    ],
    resources: [
      {
        kind: "prison",
        name: "Louisiana DPS&C: locate an imprisoned person",
        href: "https://doc.la.gov/",
        note: "The department has no name search of its own; its locate link opens VINELink. An automated line at (225) 383-4580 gives a state-sentenced person's facility and release date once the time has been calculated."
      },
      {
        kind: "victims",
        name: "LA VINE",
        href: "https://doc.la.gov/public-programs-resources/victim-services/",
        note: "Custody alerts at vinelink.com or (866) 528-6748. Registering here is separate from the Louisiana Victim Outreach program, which is what sends notice of a state inmate's release date."
      },
      {
        kind: "oversight",
        name: "DPS&C frequently asked questions",
        href: "https://doc.la.gov/public-programs-resources/frequently-asked-questions/",
        note: "Explains time calculation, transfers, and how people held in local jails raise questions about their sentence."
      }
    ],
    notListed:
      "Court records in Louisiana are kept by each parish's clerk of court. For custody in a parish that is not on JailAtlas, search LA VINE by name or call the sheriff.",
    faq: [
      {
        question: "Why is someone serving a state sentence in a Louisiana parish jail?",
        answer:
          "Because the state does not have enough prison beds. The Department of Public Safety and Corrections reports more than 30,000 people serving state felony time and capacity for just under 19,000 in state facilities, so it pays parish and private jails to house many of them."
      },
      {
        question: "How do I find out where a Louisiana state inmate is held?",
        answer:
          "Call the department's automated line at (225) 383-4580, which gives the facility and release date after the sentence has been calculated, or search VINELink. The department's website does not have its own name search."
      },
      {
        question: "Is LA VINE enough to be told about a state inmate's release date?",
        answer:
          "No. The department says LA VINE registration is not the same as registering with its Louisiana Victim Outreach program, and it is the second one that provides notice of release dates for state inmates."
      }
    ],
    sources: [
      {
        label: "Louisiana DPS&C: frequently asked questions",
        href: "https://doc.la.gov/public-programs-resources/frequently-asked-questions/"
      },
      {
        label: "Louisiana DPS&C: victim services",
        href: "https://doc.la.gov/public-programs-resources/victim-services/"
      },
      {
        label: "Louisiana State Legislature: Revised Statutes",
        href: "https://legis.la.gov/legis/Laws_Toc.aspx?folder=75&level=Parent"
      }
    ],
    reviewedOn: REVIEWED
  },
  wisconsin: {
    state: "wisconsin",
    name: "Wisconsin",
    description:
      "Wisconsin county jail rosters by county. Covers Huber release, the one-year rule, the DOC Offender Locator, and CCAP court records.",
    intro:
      "Wisconsin jail rosters by county. A few roster terms, Huber among them, are explained in the notes below.",
    system: [
      "A Wisconsin sheriff takes the charge and custody of the county jail (Wis. Stat. 59.27). The Department of Corrections' Office of Detention Facilities inspects each jail annually (Wis. Stat. 301.37).",
      "Sentence length is the sorting rule, with one wrinkle. Less than a year is served in the county jail and more than a year in state prison, while a sentence of exactly one year can go to either (Wis. Stat. 973.02). A person serving jail time may also be granted Huber privileges, which let them leave for work and certain other purposes if the court allows it (Wis. Stat. 303.08)."
    ],
    resources: [
      {
        kind: "prison",
        name: "Wisconsin DOC Offender Locator",
        href: "https://doc.wi.gov/Pages/OffenderInformation/AdultInstitutions/GeneralInformation.aspx",
        note: "People sentenced to state prison who are in a Department of Corrections facility. It leaves out people sentenced to county jail."
      },
      {
        kind: "courts",
        name: "Wisconsin Circuit Court Access",
        href: "https://wcca.wicourts.gov",
        note: "The statewide circuit court case search, often called CCAP. It shows open records only, and the documents in a case file must be requested from the courthouse."
      },
      {
        kind: "victims",
        name: "Wisconsin VINE for county jails",
        href: "https://doc.wi.gov/Pages/VictimServices/WIVINECountyJails.aspx",
        note: "Custody alerts for county jails. The Department of Corrections uses a separate system, DOC NOTIS, for people in state custody."
      }
    ],
    notListed:
      "Wisconsin Circuit Court Access covers every county's circuit court, and Wisconsin VINE covers county jails, so between them you can usually confirm a case and custody for a county not listed here.",
    faq: [
      {
        question: "What does Huber mean on a Wisconsin jail roster?",
        answer:
          "It refers to Wis. Stat. 303.08, known as the Huber Law. A person sentenced to county jail can be allowed to leave for work, job searches, school, and similar reasons, returning to the jail afterward. The privilege exists only if the court grants it."
      },
      {
        question: "Can I use a bail bond company in Wisconsin?",
        answer:
          "No. Wis. Stat. 969.12 requires a surety to be a natural person who is not paid for acting as surety, which rules out commercial bail bonds. Ask the jail or the clerk of circuit court how to post bail directly."
      },
      {
        question: "Does a one-year sentence in Wisconsin mean jail or prison?",
        answer:
          "It can be either. Under Wis. Stat. 973.02, less than one year means county jail, more than one year means state prison, and a sentence of exactly one year may be served in either."
      }
    ],
    sources: [
      {
        label: "Wis. Stat. 59.27 (sheriff's duties)",
        href: "https://docs.legis.wisconsin.gov/statutes/statutes/59/iv/27"
      },
      {
        label: "Wis. Stat. 973.02 (place of imprisonment)",
        href: "https://docs.legis.wisconsin.gov/statutes/statutes/973/02"
      },
      {
        label: "Wis. Stat. 303.08 (Huber Law)",
        href: "https://docs.legis.wisconsin.gov/statutes/statutes/303/08"
      },
      {
        label: "Wis. Stat. 969.12 (sureties)",
        href: "https://docs.legis.wisconsin.gov/statutes/statutes/969/12"
      },
      {
        label: "Wisconsin DOC: detention facilities",
        href: "https://doc.wi.gov/Pages/AboutDOC/DetentionFacilities.aspx"
      }
    ],
    reviewedOn: REVIEWED
  }
};

export function stateGuide(state: CoverageState): StateGuide {
  return stateGuides[state];
}
