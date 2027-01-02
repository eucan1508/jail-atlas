import type { Guide } from "./guides";

const READ = "2027-01-02";

const bjsInstitutions = {
  label: "Bureau of Justice Statistics: correctional institutions",
  href: "https://bjs.ojp.gov/topics/corrections/correctional-institutions"
};
const bjsJail2023 = {
  label: "Bureau of Justice Statistics: Jail Inmates in 2023",
  href: "https://bjs.ojp.gov/library/publications/jail-inmates-2023-statistical-tables"
};
const marshals = {
  label: "U.S. Marshals Service: overview fact sheet",
  href: "https://prod.usmarshals.gov/sites/default/files/media/document/2026-Overview.pdf"
};
const kingCounty = {
  label: "King County, Washington: locate a person in jail",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/locate-person-jail"
};
const yavapai = {
  label: "Yavapai County, Arizona, Sheriff's Office: inmate search disclaimer",
  href: "https://www.ycsoaz.gov/Disclaimer"
};
const ottawa = {
  label: "Ottawa County, Michigan: inmate lookup",
  href: "https://app.miottawa.org/InmateLookup/"
};
const unionNj = {
  label: "Union County, New Jersey: inmate lookup disclaimer",
  href: "https://ucnj.org/sheriff/corrections/inmate-look-up-disclaimer/"
};
const keokuk = {
  label: "Keokuk County, Iowa, Sheriff: who's in jail",
  href: "https://keokukcounty.iowa.gov/sheriff/whos_in_jail/"
};
const deschutes = {
  label: "Deschutes County, Oregon, Sheriff: inmate search",
  href: "https://sheriff.deschutescounty.gov/services/jail/inmate-search/"
};
const thurston = {
  label: "Thurston County, Washington: corrections facility roster search",
  href: "https://www.thurstoncountywa.gov/departments/sheriff/corrections-bureau/corrections-bureau-corrections-facility-roster-search"
};
const bopLocator = {
  label: "Federal Bureau of Prisons: find an inmate",
  href: "https://www.bop.gov/inmateloc/"
};
const iceLocator = {
  label: "ICE: locating individuals in detention",
  href: "https://www.ice.gov/factsheets/locating-individuals-in-detention"
};
const iceAttorney = {
  label: "ICE: attorney information and resources",
  href: "https://www.ice.gov/detain/attorney-information-resources"
};
const iceDetainers = {
  label: "ICE: immigration detainers",
  href: "https://www.ice.gov/immigration-detainers"
};
const ovcVine = {
  label: "Office for Victims of Crime: victim notification",
  href: "https://ovc.ojp.gov/topics/victim-notification"
};
const federalRules = {
  label: "Federal Rules of Criminal Procedure (U.S. Courts)",
  href: "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-criminal-procedure.pdf"
};
const mclaughlin = {
  label: "County of Riverside v. McLaughlin, 500 U.S. 44 (1991), U.S. Reports",
  href: "https://tile.loc.gov/storage-services/service/ll/usrep/usrep500/usrep500044/usrep500044.pdf"
};
const rothgery = {
  label: "Rothgery v. Gillespie County, 554 U.S. 191 (2008), U.S. Reports",
  href: "https://tile.loc.gov/storage-services/service/ll/usrep/usrep554/usrep554191/usrep554191.pdf"
};
const texas15 = {
  label: "Texas Code of Criminal Procedure, chapter 15",
  href: "https://tcss.legis.texas.gov/resources/CR/htm/CR.15.htm"
};
const lassen = {
  label: "Superior Court of California, County of Lassen: criminal division",
  href: "https://www.lassen.courts.ca.gov/divisions/criminal"
};
const orangeBooking = {
  label: "Orange County, California, Sheriff: Policy 2500, inmate records",
  href: "https://ocsheriff.gov/sites/ocsd/files/2021-03/Redacted-Policy%202500%20-%20Inmate%20Records.pdf"
};
const pa9762 = {
  label: "Pennsylvania Consolidated Statutes, 42 Pa.C.S. 9762",
  href: "https://www.legis.state.pa.us/WU01/LI/LI/CT/HTM/42/00.097.062.000..HTM"
};
const iowa9034 = {
  label: "Iowa Code 903.4",
  href: "https://www.legis.iowa.gov/docs/code/903.4.pdf"
};
const sc243 = {
  label: "South Carolina Code of Laws, Title 24, Chapter 3",
  href: "https://www.scstatehouse.gov/code/t24c003.php"
};
const texasPenal12 = {
  label: "Texas Penal Code, chapter 12",
  href: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.12.htm"
};

const alameda = {
  label: "Alameda County Sheriff's Office: inmate locator questions",
  href: "https://www.alamedacountyca.gov/sheriff_app/inmateQuestion.do"
};
const washingtonArFaq = {
  label: "Washington County, Arkansas, Sheriff: detention center FAQs",
  href: "https://www.washingtoncountyar.gov/government/departments-f-z/sheriff/faqs/detention-center-faqs"
};
const utahBooking = {
  label: "Utah County, Utah, Sheriff: booking process",
  href: "https://sheriff.utahcounty.gov/corrections/bookingProcess"
};
const anokaPhone = {
  label: "Anoka County, Minnesota, Sheriff: phone calls and messages",
  href: "https://www.anokacountymn.gov/2216/Phone-Calls-Messages"
};
const tarrantPhone = {
  label: "Tarrant County, Texas, Sheriff: inmate phone service",
  href: "https://www.tarrantcountytx.gov/en/sheriff/detention-bureau/inmate-phone-service.html"
};
const mnRule4 = {
  label: "Minnesota Rules of Criminal Procedure, Rule 4",
  href: "https://www.revisor.mn.gov/court_rules/cr/id/4/"
};
const sc225510 = {
  label: "South Carolina Code of Laws, Title 22, Chapter 5 (section 22-5-510)",
  href: "https://www.scstatehouse.gov/code/t22c005.php"
};
const iowa80422 = {
  label: "Iowa Code 804.22",
  href: "https://www.legis.iowa.gov/docs/code/804.22.pdf"
};
const ks222901 = {
  label: "Kansas Statutes 22-2901",
  href: "https://ksrevisor.gov/statutes/chapters/ch22/022_029_0001.html"
};
const tnRule5 = {
  label: "Tennessee Rules of Criminal Procedure, Rule 5: initial appearance",
  href: "https://www.tncourts.gov/courts/rules-criminal-procedure/rules/rules-criminal-procedure-rules/rule-5-initial-appearance"
};
const mnHouseBail = {
  label:
    "Minnesota House Research Department: Bail and Pretrial Release in Minnesota (August 2024)",
  href: "https://www.house.mn.gov/hrd/pubs/ss/ssbailmn.pdf"
};
const iowa8112 = {
  label: "Iowa Code 811.2",
  href: "https://www.legis.iowa.gov/docs/code/811.2.pdf"
};
const washingtonMn = {
  label: "Washington County, Minnesota, Sheriff: inmate information",
  href: "https://www.washingtoncountymn.gov/3214/Inmate-Information"
};
const iowa82015 = {
  label: "Iowa Code 820.15",
  href: "https://www.legis.iowa.gov/docs/code/820.15.pdf"
};
const iowa82017 = {
  label: "Iowa Code 820.17",
  href: "https://www.legis.iowa.gov/docs/code/820.17.pdf"
};
const mn62915 = {
  label: "Minnesota Statutes 629.15",
  href: "https://www.revisor.mn.gov/statutes/cite/629.15"
};
const mn62917 = {
  label: "Minnesota Statutes 629.17",
  href: "https://www.revisor.mn.gov/statutes/cite/629.17"
};
const fl94115 = {
  label: "Florida Statutes 941.15",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/941.15"
};
const fl94117 = {
  label: "Florida Statutes 941.17",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/941.17"
};
const ks222715 = {
  label: "Kansas Statutes 22-2715",
  href: "https://ksrevisor.gov/statutes/chapters/ch22/022_027_0015.html"
};
const texas51 = {
  label: "Texas Code of Criminal Procedure, chapter 51 (article 51.13)",
  href: "https://tcss.legis.texas.gov/resources/CR/htm/CR.51.htm"
};
const mn2441951 = {
  label: "Minnesota Statutes 244.1951",
  href: "https://www.revisor.mn.gov/statutes/cite/244.1951"
};
const texasGov508 = {
  label: "Texas Government Code, chapter 508",
  href: "https://tcss.legis.texas.gov/resources/GV/htm/GV.508.htm"
};
const ks223716 = {
  label: "Kansas Statutes 22-3716",
  href: "https://ksrevisor.gov/statutes/chapters/ch22/022_037_0016.html"
};
const fl94806 = {
  label: "Florida Statutes 948.06",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/948.06"
};
const iowa9081 = {
  label: "Iowa Code 908.1",
  href: "https://www.legis.iowa.gov/docs/code/908.1.pdf"
};

export const guideArticlesA: readonly Guide[] = [
  {
    slug: "find-someone-in-jail",
    topic: "finding",
    title: "How to find someone in jail, and what to do when the name is not there",
    metaTitle: "How to Find Someone in Jail (and When They're Not Listed)",
    description:
      "Where to search for a person in custody: the county roster, the state prison search, and the federal and ICE locators, and why a name may be missing.",
    summary:
      "Start with the jail in the county where the arrest happened, because county jails are where people are held while they wait for court, according to the Bureau of Justice Statistics. If the name is not on that roster, the person may still be in booking, may already be out, or may be held somewhere else.",
    keyPoints: [
      "Search the roster for the county of arrest first, then the counties next to it. Open a county from the [coverage list](/coverage/) or go to that sheriff's website.",
      "Some rosters list only people in custody at that moment. Ottawa County, Michigan, says so of its lookup, which means a person released this morning is already gone from it.",
      "State prisons, federal prisons, and immigration detention each have a separate search.",
      "When the searches come up empty, call the jail's booking or records line and ask whether the person is in custody."
    ],
    sections: [
      {
        id: "county",
        heading: "Start with the county where the arrest happened",
        blocks: [
          {
            type: "paragraph",
            text: "Open the roster for the county where the arrest happened. The Bureau of Justice Statistics describes jails as locally run facilities that hold people awaiting trial or sentencing."
          },
          {
            type: "paragraph",
            text: "Search by last name alone to begin with, and if nothing comes up, recheck the spelling."
          },
          {
            type: "example",
            place: "Alameda County, California",
            text: "The sheriff's inmate locator tells people who get no match to check what they entered, and offers a sound-alike search for names whose spelling is uncertain.",
            source: alameda
          },
          {
            type: "paragraph",
            text: "If you are not sure which county made the arrest, try the counties next to it."
          }
        ]
      },
      {
        id: "missing",
        heading: "Why a name may be missing from the roster",
        blocks: [
          {
            type: "list",
            items: [
              "The list shows current custody only. Ottawa County, Michigan, says its lookup returns only people in custody at that moment, so a released person drops off.",
              "The person is held somewhere else. King County, Washington, tells searchers that someone who is not found may be in another facility.",
              "The person is under 18. King County's lookup covers adults only and gives a phone number for youth detention.",
              "Booking is still under way, or the list has not refreshed. Washington County, Arkansas, says only that booking times vary, and [rosters refresh on schedules](/guides/how-often-jail-rosters-update/) that run from continuous to once a day."
            ]
          },
          {
            type: "paragraph",
            text: "Some counties also show people who left recently. Thurston County, Washington, splits its roster into In Custody and Recently Released, so you can see that someone was released without calling the jail."
          }
        ]
      },
      {
        id: "elsewhere",
        heading: "Searches beyond the county jail",
        blocks: [
          {
            type: "list",
            items: [
              "State prison. The state pages on this site, such as [Texas](/coverage/texas/) and [Iowa](/coverage/iowa/), link the corrections department's official offender search.",
              "Federal prison. The Bureau of Prisons locator finds federal inmates held from 1982 to the present, by Bureau of Prisons register number or by DCDC, FBI, or INS number. A result of Released or Not in BOP Custody means the bureau no longer holds the person.",
              "Immigration detention. ICE's Online Detainee Locator System searches by A-number and country of birth, or by name and country of birth. ICE says it covers people now in its custody or released in the last 60 days, that people under 18 do not appear, and that someone newly detained may not show up right away."
            ]
          },
          {
            type: "paragraph",
            text: "A person awaiting federal trial may be in a county jail all the same. The U.S. Marshals Service owns no detention facilities and houses its prisoners in state and local jails under agreements."
          }
        ]
      },
      {
        id: "confirm",
        heading: "Confirming custody when the websites disagree",
        blocks: [
          {
            type: "paragraph",
            text: "A jail's own roster can be out of date. Union County, New Jersey, warns that its lookup may not reflect a person's current location or status. When it matters, call the jail's booking or records line and ask whether the person is in custody."
          },
          {
            type: "paragraph",
            text: "Victim notification services are another route. The federal Office for Victims of Crime describes VINE as a way to get an offender's custody status by phone, email, text, or app. A blank result there is not proof of release, so confirm it with the jail."
          }
        ]
      }
    ],
    related: [
      "how-to-read-a-jail-roster",
      "county-jail-vs-state-prison",
      "jail-holds-and-detainers"
    ],
    sources: [
      bjsInstitutions,
      alameda,
      ottawa,
      kingCounty,
      washingtonArFaq,
      thurston,
      bopLocator,
      iceLocator,
      iceAttorney,
      marshals,
      unionNj,
      ovcVine
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "how-to-read-a-jail-roster",
    topic: "records",
    title: "How to read a jail roster and a booking record",
    metaTitle: "How to Read a Jail Roster and Booking Record",
    description:
      "What the lines on a jail roster mean: booking date, booking number, charges, bond, and holds, and why a roster entry is not a conviction or a court record.",
    summary:
      "A jail roster is the jail's list of who it is holding, with a few facts about each booking. It tells you that a person is in custody and what they were booked on. It does not tell you what a prosecutor has filed, what a court has decided, or whether the person did anything.",
    keyPoints: [
      "Find the date and time on the page before anything else. Nothing that happened after that moment is shown.",
      "Charges on a roster are booking charges. Yavapai County, Arizona, warns that they may not be the charges a person is eventually convicted of.",
      "The booking number is the jail's own number. It is not the court case number.",
      "A bond figure can change in court. The Lassen County, California, Superior Court notes that a judge can set, raise, or lower bail at the first hearing.",
      "Before paying bond, ask the jail whether the person is also held for another jurisdiction."
    ],
    sections: [
      {
        id: "fields",
        heading: "What a roster shows",
        blocks: [
          {
            type: "example",
            place: "Keokuk County, Iowa",
            text: "Each entry on the sheriff's list gives the booking date, name, age, sex, charges, and bond amount.",
            source: keokuk
          },
          {
            type: "paragraph",
            text: "Other jails publish more or less than that. Washington County, Arkansas, publishes charges, bond amounts, and court dates for each detainee. King County, Washington, offers a lookup that shows whether an adult is in custody, where, and under what booking number."
          },
          {
            type: "paragraph",
            text: "Read the date first. Every roster on this site shows when its copy was captured, and some official rosters print their own update time, as Ottawa County, Michigan, does with a Data Last Updated line. This site leaves out photographs, birth dates, and home addresses even where the source publishes them."
          }
        ]
      },
      {
        id: "charges",
        heading: "Charges on a roster are not the charges in court",
        blocks: [
          {
            type: "paragraph",
            text: "The charge line shows what the person was booked on. Yavapai County, Arizona, says on its inmate search that the people listed may be sentenced, held for another jurisdiction, or accused and not convicted, and that the charges shown may not be the ones a person is eventually convicted of."
          },
          {
            type: "paragraph",
            text: "Ottawa County, Michigan, adds two cautions: an arrest does not establish a conviction, and a name match is not an identification, because only fingerprints confirm who a person is."
          },
          {
            type: "paragraph",
            text: "Where a charge line is abbreviated, the [charge terms glossary](/charge-terms/) decodes the common shorthand, and each state's page explains its offense classes."
          }
        ]
      },
      {
        id: "numbers",
        heading: "Booking numbers and the other numbers",
        blocks: [
          {
            type: "paragraph",
            text: "King County, Washington, notes that its lookup gives the booking number, which it says is sometimes called a Book of Arrest or B/A number, and that you may need it to contact the person or send money."
          },
          {
            type: "paragraph",
            text: "It is not a court case number. King County's jail department says that it has no information about court cases or hearings and sends people to the court for that. [How to find a court date](/guides/find-a-court-date/) goes from the jail record to the court's."
          },
          {
            type: "paragraph",
            text: "Prison systems use numbers of their own. The federal Bureau of Prisons locator searches by its register number."
          }
        ]
      },
      {
        id: "bond",
        heading: "Bond amounts and holds",
        blocks: [
          {
            type: "paragraph",
            text: "A bond amount on a roster can be out of date. The Lassen County, California, Superior Court notes that a judge can set, raise, or lower bail at arraignment, the first hearing there. Which payments come back afterward, and which do not, is the subject of [bail and bond](/guides/bail-vs-bond/)."
          },
          {
            type: "paragraph",
            text: "A roster can also list people held for other jurisdictions, as Yavapai County's disclaimer notes. Before paying bond, ask the jail whether the person has a hold. [What a hold means](/guides/jail-holds-and-detainers/) covers warrants from other counties and states, probation and parole holds, and immigration detainers."
          }
        ]
      }
    ],
    related: ["jail-holds-and-detainers", "how-often-jail-rosters-update", "find-a-court-date"],
    sources: [keokuk, washingtonArFaq, kingCounty, ottawa, yavapai, bopLocator, lassen],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "county-jail-vs-state-prison",
    topic: "records",
    title: "County jail, state prison, and federal custody: who holds whom",
    metaTitle: "County Jail vs. State Prison vs. Federal Custody",
    description:
      "The difference between a county jail, a state prison, and federal custody: who runs each, who is held there, and where the one-year line does not apply.",
    summary:
      "A jail is local and short-term: it holds people waiting for court and people serving short sentences. A prison is run by a state or by the federal government and holds people after conviction, usually for more than a year. Which one a person is in decides which website can find them.",
    keyPoints: [
      "At midyear 2023, 70 percent of people in local jails had not been convicted, according to the Bureau of Justice Statistics.",
      "A one-year sentence is the usual dividing line between jail and prison. South Carolina draws it at three months and Pennsylvania at two years.",
      "People with federal cases can be held in county jails, so the building does not tell you whose prisoner someone is."
    ],
    sections: [
      {
        id: "definitions",
        heading: "What each one is",
        blocks: [
          {
            type: "paragraph",
            text: "The Bureau of Justice Statistics, the federal agency that counts both, describes jails as locally operated, short-term facilities, usually run by a sheriff, a police chief, or a county or city administrator. They hold people awaiting trial or sentencing and people usually sentenced to a year or less."
          },
          {
            type: "paragraph",
            text: "Prisons, in the bureau's description, confine people after conviction, typically on sentences of more than a year, under a state department of corrections or the Federal Bureau of Prisons. The bureau adds that the definitions vary by state."
          },
          {
            type: "paragraph",
            text: "A regional jail is still a jail. The bureau uses the term for two or more local jurisdictions that run one facility by formal agreement, which is why a person arrested in one county can be held in a building named for another."
          }
        ]
      },
      {
        id: "who",
        heading: "Who is held in a county jail",
        blocks: [
          {
            type: "paragraph",
            text: "Mostly people who have not been tried. The bureau's Jail Inmates in 2023 report counted 664,200 people in local jails at midyear 2023, and 70 percent of them had not been convicted. The average time in custody before release was 32 days."
          }
        ]
      },
      {
        id: "line",
        heading: "The one-year line, and the states that move it",
        blocks: [
          {
            type: "example",
            place: "Iowa",
            text: "Confinement of one year or less is served in a county facility, and a longer term is a commitment to the state Department of Corrections.",
            source: iowa9034
          },
          {
            type: "example",
            place: "South Carolina",
            text: "A sentence of more than three months goes to the state Department of Corrections, and one of three months or less is served locally where the county has facilities.",
            source: sc243
          },
          {
            type: "example",
            place: "Pennsylvania",
            text: "A sentence with a maximum under two years is served in a county prison. Two years to under five goes to the state by default, and five years or more goes to the state.",
            source: pa9762
          },
          {
            type: "paragraph",
            text: "Texas has a third kind of place: a person convicted of a state jail felony serves 180 days to 2 years in a state jail. The [Texas](/coverage/texas/) page on this site has more."
          }
        ]
      },
      {
        id: "overlap",
        heading: "When a county jail holds someone else's prisoner",
        blocks: [
          {
            type: "paragraph",
            text: "The name on the building does not always say which agency has legal custody. The U.S. Marshals Service holds people awaiting federal trial, yet it owns no detention facilities of its own. It places them in state and local jails under agreements, in Bureau of Prisons facilities, and in private ones."
          },
          {
            type: "paragraph",
            text: "In six states there is no separate local jail system. Alaska, Connecticut, Delaware, Hawaii, Rhode Island, and Vermont run combined jail and prison systems under the state, so the bureau's jail surveys leave those six out."
          },
          {
            type: "paragraph",
            text: "County jails, state prisons, federal prisons, and immigration detention are searched in different places, and [how to find someone in jail](/guides/find-someone-in-jail/) lists each one."
          }
        ]
      }
    ],
    related: ["find-someone-in-jail", "jail-release-and-transfers", "what-happens-after-an-arrest"],
    sources: [bjsInstitutions, bjsJail2023, iowa9034, sc243, pa9762, texasPenal12, marshals],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "what-happens-after-an-arrest",
    topic: "court",
    title: "What happens after an arrest: booking, first appearance, and release",
    metaTitle: "What Happens After an Arrest: Booking to First Hearing",
    description:
      "The steps after an arrest, in order: booking at the jail, the first hearing and each state's deadline for it, when the right to a lawyer begins, and release.",
    summary:
      "After an arrest a person is booked into the jail and then brought before a judge or magistrate, who decides whether they are released and on what terms. State law sets how soon that hearing must happen: 48 hours in Texas and 36 hours in Minnesota, with some days left out of the count. Those are deadlines for a hearing, and release depends on what the judge orders there.",
    keyPoints: [
      "Booking comes first. Utah County, Utah, says it may take several hours, and that release, bail, and visits cannot begin until it is finished.",
      "The deadline for the first hearing is set state by state. Texas: 48 hours after arrest. Minnesota: 36 hours, leaving out the day of arrest, Sundays, and legal holidays. South Carolina: a bond hearing within 24 hours for a bailable offense.",
      "Iowa, Kansas, and Tennessee say only that the person must be taken before a magistrate without unnecessary delay.",
      "A deadline for a hearing is not a release date. The judge decides release at the hearing.",
      "The right to a lawyer begins at the first appearance before a magistrate, under the Supreme Court's ruling in Rothgery v. Gillespie County."
    ],
    sections: [
      {
        id: "booking",
        heading: "Booking, and the first phone call",
        blocks: [
          {
            type: "example",
            place: "Orange County, California",
            text: "The sheriff's records policy lists what a booking record contains: photograph, booking number, names, charges, physical description, fingerprints, and property receipts. People who are not approved for a quick release go on to classification, which decides where they are housed.",
            source: orangeBooking
          },
          {
            type: "paragraph",
            text: "No official page read for this guide gives booking a fixed length. Washington County, Arkansas, tells people that booking and release processing times vary. Utah County, Utah, says booking may take several hours depending on workload, and that eligibility for release, bail, and visitation cannot begin until it is complete."
          },
          {
            type: "paragraph",
            text: "Two jails say when the first call home can be made. Anoka County, Minnesota, gives each person a free telephone call when they are booked. Tarrant County, Texas, has phones in its holding cells for free local calls during booking, so a person can arrange bail or reach family or a lawyer. After that, calls have to be paid for, as [phone calls from jail](/guides/jail-phone-calls/) explains."
          }
        ]
      },
      {
        id: "clock",
        heading: "How soon the first hearing has to happen",
        blocks: [
          {
            type: "example",
            place: "Texas",
            text: "The Code of Criminal Procedure requires that an arrested person be taken before a magistrate without unnecessary delay and no later than 48 hours after arrest.",
            source: texas15
          },
          {
            type: "example",
            place: "Minnesota",
            text: 'The court rules require that a person in custody be brought before a judge without unnecessary delay and not more than 36 hours after the arrest, "or as soon as a judge is available." The day of arrest, Sundays, and legal holidays are left out of the 36 hours. In a misdemeanor case, a person not brought before a judge within that limit must be released on a citation.',
            source: mnRule4
          },
          {
            type: "example",
            place: "South Carolina",
            text: "State law says a person charged with a bailable offense must have a bond hearing within 24 hours of arrest.",
            source: sc225510
          },
          {
            type: "paragraph",
            text: "Iowa, Kansas, and Tennessee put no number of hours in the provisions read for this guide. Each says the arrested person must be taken before a magistrate without unnecessary delay."
          },
          {
            type: "paragraph",
            text: "The Supreme Court has also set a limit for arrests made without a warrant. In County of Riverside v. McLaughlin it held that a judge must review whether there was probable cause for the arrest as soon as is reasonably feasible and no later than 48 hours afterward. Past 48 hours, the government has to show an emergency or other extraordinary circumstance, and the Court said a weekend is not one. That limit is on how long a judge's review of the arrest can wait. It does not say the person goes home at 48 hours."
          }
        ]
      },
      {
        id: "first-appearance",
        heading: "What happens at the first hearing",
        blocks: [
          {
            type: "paragraph",
            text: "The hearing has more than one name. Texas law speaks of taking the person before a magistrate, South Carolina's statute calls it a bond hearing, and the Lassen County, California, Superior Court calls the first hearing for a person in custody an arraignment."
          },
          {
            type: "paragraph",
            text: "Minnesota's House Research Department puts the purpose in two sentences: a person arrested and held in custody must be given a hearing, and at that hearing a judge determines the conditions of release."
          },
          {
            type: "paragraph",
            text: "The federal rules, which govern federal cases only, list what a judge must tell a felony defendant at this stage: what the complaint says, that they may hire a lawyer or ask for one to be appointed, how release before trial may be secured, whether they have a right to a preliminary hearing, and that they need not make a statement. State rules on this point were not read for this guide."
          },
          {
            type: "paragraph",
            text: "In Rothgery v. Gillespie County, the Supreme Court held that the first appearance before a magistrate is the point at which the Sixth Amendment right to a lawyer begins. How a lawyer is requested, and how soon one is assigned, is a question for the court clerk or the public defender's office in the county where the case is filed."
          }
        ]
      },
      {
        id: "release",
        heading: "How release is decided",
        blocks: [
          {
            type: "paragraph",
            text: "In Minnesota, the House Research Department explains, a judge has three choices: release with no conditions, known as OR or PR for the person's own or personal recognizance; an amount of bail that must be posted; or release with specific conditions. [Bail and bond](/guides/bail-vs-bond/) explains which payments come back when the case ends and which do not."
          },
          {
            type: "paragraph",
            text: "Iowa law starts from release without money. A bailable defendant is to be released on personal recognizance or on an unsecured appearance bond unless the magistrate finds that this will not reasonably assure the person's appearance or will put another person's safety at risk."
          }
        ]
      }
    ],
    related: ["bail-vs-bond", "find-a-court-date", "how-to-read-a-jail-roster"],
    sources: [
      orangeBooking,
      washingtonArFaq,
      utahBooking,
      anokaPhone,
      tarrantPhone,
      texas15,
      mnRule4,
      sc225510,
      iowa80422,
      ks222901,
      tnRule5,
      mclaughlin,
      lassen,
      mnHouseBail,
      federalRules,
      rothgery,
      iowa8112
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "jail-holds-and-detainers",
    topic: "records",
    title: "What a hold or detainer means on a jail roster",
    metaTitle: "What a Hold or Detainer Means on a Jail Roster",
    description:
      "What a hold on a jail roster can stand for: a warrant from another county or state, a probation or parole violation, or an ICE detainer, with state time limits.",
    summary:
      "No official page read for this guide defines the word hold as a roster uses it. Yavapai County, Arizona, says only that people on its list may be held for other jurisdictions. What state laws do spell out are the situations in which a jail keeps a person for someone else: a warrant from another county or another state, a probation or parole violation, and an immigration detainer.",
    keyPoints: [
      "Ask the jail which agency the hold is for and whether it is still active. The time limits depend on the answer.",
      "In Texas, another Texas county that wants the person has to take charge of them before the 11th day after they were jailed. If it does not, a magistrate must release the person on a personal bond.",
      "On a warrant from another state, Iowa, Minnesota, Florida, Kansas, and Texas allow up to 30 days in jail while the governor's warrant is awaited, and a judge in four of them can add up to 60 more. Day 30 is not a release date.",
      "A Minnesota probation agency can order a person held for up to 72 hours, leaving out weekends and holidays, pending a hearing."
    ],
    sections: [
      {
        id: "what",
        heading: "What the word covers on a roster",
        blocks: [
          {
            type: "paragraph",
            text: "Yavapai County, Arizona, notes that people on its inmate list may be held for other jurisdictions. That is as far as the official pages read for this guide go in explaining the word. What follows is what state law says about each situation in which one county's jail keeps a person for another authority."
          },
          {
            type: "paragraph",
            text: "Two questions for the jail come first: which agency the hold is for, and whether it is still active. The [charge terms glossary](/charge-terms/) lists common roster abbreviations."
          }
        ]
      },
      {
        id: "other-county",
        heading: "A warrant from another county",
        blocks: [
          {
            type: "example",
            place: "Texas",
            text: "A person arrested in one county for an offense alleged in another, who does not give bail, is committed to the jail of the county where they were arrested. The magistrate must immediately notify the sheriff of the county where the offense is alleged, and that sheriff must go or send for the person. If that county does not take charge of the person before the 11th day after they were committed to jail, a magistrate in the county of arrest must release them on a personal bond, with no sureties or other security.",
            source: texas15
          },
          {
            type: "paragraph",
            text: "Bail on the other county's case can be paid where the person is held in at least one Minnesota jail. Washington County, Minnesota, takes bail for out-of-county warrants at its jail administration window 24 hours a day, for people in its own custody only, and does not accept bail for out-of-state warrants."
          }
        ]
      },
      {
        id: "other-state",
        heading: "A warrant from another state",
        blocks: [
          {
            type: "paragraph",
            text: "A person wanted in another state is held while that state's governor sends a formal request and the governor of the state holding the person issues a warrant. Iowa, Minnesota, Florida, Kansas, and Texas law each let a judge commit the person to the county jail for up to 30 days, the exact time being named in the judge's warrant, to allow for that."
          },
          {
            type: "paragraph",
            text: "If the governor's warrant has not come when that time runs out, a judge in Iowa, Minnesota, Florida, or Texas may discharge the person or recommit them for up to 60 more days. Iowa and Florida law also provide for bail during the wait."
          },
          {
            type: "paragraph",
            text: "These limits cover the wait for the governor's warrant. They are not a release date, because a judge may recommit the person, and the sections read for this guide do not say how quickly the other state must come once the governor's warrant is issued."
          }
        ]
      },
      {
        id: "supervision",
        heading: "Probation and parole holds",
        blocks: [
          {
            type: "list",
            items: [
              "Minnesota: a probation agency may issue a written order to detain a person for no more than 72 hours, leaving out Saturdays, Sundays, and holidays, pending a hearing before the court or the commissioner. The agency may also order the person released within that time without a court appearance.",
              "Texas: a person arrested on a parole violation warrant stays confined pending a hearing, though a magistrate may release certain people on bond. The charges must be disposed of before the 41st day after the warrant is executed, with exceptions.",
              "Kansas: a written statement delivered to the official in charge of a county jail is sufficient warrant to detain a person for an alleged violation, and the rules on release on bail for people charged with a crime apply.",
              "Florida: at the first appearance on a violation, the court may commit the person or release them, with or without bail, to await a further hearing. The statute bars release for certain offenders.",
              "Iowa: a parole officer with probable cause to believe a person has violated parole may arrest that person. The section read for this guide does not address bond or time limits."
            ]
          }
        ]
      },
      {
        id: "federal",
        heading: "Immigration detainers and federal prisoners",
        blocks: [
          {
            type: "paragraph",
            text: "An immigration detainer comes from ICE. The agency describes it as a request to a law enforcement agency to tell ICE before releasing a person it believes is removable, and to keep that person for up to 48 hours beyond the time they would otherwise be released. ICE's own page says detainers are only requests, and that if it does not take custody within 48 hours the agency must release the person."
          },
          {
            type: "paragraph",
            text: "A person held for the U.S. Marshals is a federal prisoner in a local building. The Marshals Service owns no detention facilities and houses people awaiting federal trial in state and local jails under agreements. [How to find someone in jail](/guides/find-someone-in-jail/) gives the ICE and federal prison locators."
          }
        ]
      }
    ],
    related: ["bail-vs-bond", "jail-release-and-transfers", "how-to-read-a-jail-roster"],
    sources: [
      yavapai,
      texas15,
      washingtonMn,
      iowa82015,
      iowa82017,
      mn62915,
      mn62917,
      fl94115,
      fl94117,
      ks222715,
      texas51,
      mn2441951,
      texasGov508,
      ks223716,
      fl94806,
      iowa9081,
      iceDetainers,
      marshals
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "how-often-jail-rosters-update",
    topic: "records",
    title: "How often jail rosters are updated",
    metaTitle: "How Often Are Jail Rosters Updated?",
    description:
      "Jail rosters refresh on very different schedules, from continuously to once a day. How to tell how old a roster is and what to do when timing matters.",
    summary:
      "There is no standard schedule. The official rosters read for this guide range from a continuously updated list to lists posted once a day, and a copy on any other website is older still. Find the time printed on the page and assume nothing after it is shown.",
    keyPoints: [
      "Look for a last-updated time on the roster, such as the Data Last Updated line that Ottawa County, Michigan, prints.",
      "JailAtlas reads each official roster twice a day and prints the capture time on every county page.",
      "For a release happening today, call the jail instead of waiting for a website to change."
    ],
    sections: [
      {
        id: "range",
        heading: "The range, with examples",
        blocks: [
          {
            type: "example",
            place: "Deschutes County, Oregon",
            text: "The sheriff's office describes its inmate list as updated continuously.",
            source: deschutes
          },
          {
            type: "example",
            place: "Keokuk County, Iowa",
            text: "The list is updated twice a day, after 3 a.m. and after 3 p.m.",
            source: keokuk
          },
          {
            type: "example",
            place: "Union County, New Jersey",
            text: "The inmate lookup is updated daily, with a warning that it may not reflect a person's current location or status.",
            source: unionNj
          },
          {
            type: "paragraph",
            text: "Other pages are less specific. Ottawa County, Michigan, prints a Data Last Updated line on its lookup and warns that the information changes quickly. Yavapai County, Arizona, says only that its list is periodically updated daily."
          }
        ]
      },
      {
        id: "lag",
        heading: "What a roster can miss between updates",
        blocks: [
          {
            type: "paragraph",
            text: "Some changes never reach the page. Union County notes that work release is not necessarily reflected, and that its records are not updated after a person is released."
          },
          {
            type: "paragraph",
            text: "No official page read for this guide says how soon after booking a name appears on a roster. If someone was arrested in the last few hours and is not listed, look again later, then call the jail."
          }
        ]
      },
      {
        id: "copies",
        heading: "Copies are older than the original",
        blocks: [
          {
            type: "paragraph",
            text: "Any site that republishes a roster, this one included, shows a copy taken at some earlier moment. JailAtlas reads each official source twice a day and prints the capture time at the top of the county page. When a source cannot be read and the last copy is more than 30 hours old, the county page stops showing the list and says so."
          },
          {
            type: "paragraph",
            text: "Each county page here links the official source, which is the fresher of the two."
          }
        ]
      },
      {
        id: "timing",
        heading: "When timing matters",
        blocks: [
          {
            type: "paragraph",
            text: "When someone is due out today, call the jail. The jails that publish estimates count [release processing](/guides/jail-release-and-transfers/) in hours."
          },
          {
            type: "paragraph",
            text: "For safety concerns about a release, the federal Office for Victims of Crime points to VINE, which reports custody status by phone, email, text, or app."
          }
        ]
      }
    ],
    related: ["find-someone-in-jail", "how-to-read-a-jail-roster", "jail-release-and-transfers"],
    sources: [deschutes, keokuk, unionNj, ottawa, yavapai, ovcVine],
    publishedOn: READ,
    reviewedOn: READ
  }
];
