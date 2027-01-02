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
const texas1517 = {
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
const pretrialServices = {
  label: "U.S. Courts: pretrial services",
  href: "https://www.uscourts.gov/services-forms/probation-and-pretrial-services/pretrial-services"
};
const justice101 = {
  label: "U.S. Department of Justice: Justice 101, initial hearing",
  href: "https://www.justice.gov/usao/justice-101/initial-hearing"
};
const iad = {
  label: "Interstate Agreement on Detainers, 18 U.S.C. App. 2",
  href: "https://www.govinfo.gov/content/pkg/USCODE-2023-title18/html/USCODE-2023-title18-app-interstat.htm"
};
const caParoleFaq = {
  label: "Judicial Council of California: parole revocation FAQ",
  href: "https://courts.ca.gov/sites/default/files/courts/default/2024-12/faqs-parole-revocation-proceedings_0.pdf"
};
const pa9762 = {
  label: "Pennsylvania Consolidated Statutes, 42 Pa.C.S. 9762",
  href: "https://www.legis.state.pa.us/WU01/LI/LI/CT/HTM/42/00.097.062.000..HTM"
};
const iowa9034 = {
  label: "Iowa Code 903.4",
  href: "https://www.legis.iowa.gov/docs/code/903.4.pdf"
};
const wisconsin97302 = {
  label: "Wisconsin Statutes 973.02",
  href: "https://docs.legis.wisconsin.gov/statutes/statutes/973/02"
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
      "Start with the jail in the county where the arrest happened, because a person arrested by local police or deputies is almost always booked there first. If the name is not on that roster, the person may not be booked yet, may already be out, or may be held by someone else. Each of those has its own place to check.",
    keyPoints: [
      "Search the roster for the county of arrest first, then neighboring counties. Open a county from the [coverage list](/coverage/) or go to that sheriff's website.",
      "A roster usually lists only people in custody right now. Someone released this morning may already be gone from it.",
      "State prisons, federal prisons, and immigration detention each have a separate search. A county roster does not cover them.",
      "When the searches come up empty, call the jail. Staff can confirm custody that a website does not show."
    ],
    sections: [
      {
        id: "county",
        heading: "Start with the county where the arrest happened",
        blocks: [
          {
            type: "paragraph",
            text: "The Bureau of Justice Statistics describes jails as locally run, short-term facilities that hold people awaiting trial or sentencing and people serving short sentences. That is where an arrest leads first, so the county's own roster is the first search to run."
          },
          {
            type: "paragraph",
            text: "Search by last name only to begin with. Rosters match what the booking officer typed, so a middle name, a hyphen, or a nickname can hide a record that a shorter search would find."
          },
          {
            type: "example",
            place: "Alameda County, California",
            text: "The sheriff's inmate locator tells people who get no match to check what they entered, and offers a sound-alike search for names whose spelling is uncertain.",
            source: {
              label: "Alameda County Sheriff's Office: inmate locator questions",
              href: "https://www.alamedacountyca.gov/sheriff_app/inmateQuestion.do"
            }
          },
          {
            type: "paragraph",
            text: "If you are not sure which county made the arrest, try the counties next to it. An arrest by a city police department still usually ends at the county jail, but the county is the one where the arrest took place, not the one where the person lives."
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
              "The list shows current custody only. Ottawa County, Michigan, and Yavapai County, Arizona, both say their searches return only people in custody at that moment, so a released person drops off.",
              "The person is held somewhere else. King County, Washington, tells searchers that someone who is not found may be in another facility and points them to other jails in the region and to the state prison system.",
              "The person is under 18. King County's lookup covers adults only and gives a phone number for youth detention.",
              "The roster has not caught up. Some rosters refresh every few minutes and others once a day; see [how often jail rosters are updated](/guides/how-often-jail-rosters-update/)."
            ]
          },
          {
            type: "paragraph",
            text: "Some counties also show people who left recently. Thurston County, Washington, splits its roster into In Custody and Recently Released, which answers the question of whether someone got out without a phone call."
          }
        ]
      },
      {
        id: "elsewhere",
        heading: "Searches beyond the county jail",
        blocks: [
          {
            type: "paragraph",
            text: "A county roster stops at the county line and at the jail door. Three other systems keep their own lists."
          },
          {
            type: "list",
            items: [
              "State prison. Each state's corrections department runs an offender search for people serving state sentences. The state pages on this site link the official one, for example [Texas](/coverage/texas/) or [Iowa](/coverage/iowa/).",
              "Federal prison. The Bureau of Prisons locator finds federal inmates held from 1982 to the present, by name or by register number. A result of Released or Not in BOP Custody means the bureau no longer holds the person.",
              "Immigration detention. ICE's Online Detainee Locator System searches by A-number and country of birth, or by name and country of birth. ICE says it covers people now in its custody or released in the last 60 days, that people under 18 do not appear, and that someone newly detained may not show up right away."
            ]
          },
          {
            type: "paragraph",
            text: "A person facing federal charges can still be sitting in a county jail. The U.S. Marshals Service does not run its own detention facilities; it houses people awaiting federal trial in state and local jails under agreements with them. Whether such a person appears on the county's public roster is up to that jail."
          }
        ]
      },
      {
        id: "confirm",
        heading: "Confirming custody when the websites disagree",
        blocks: [
          {
            type: "paragraph",
            text: "A roster is a convenience copy of the jail's records, and the jails say so themselves. Union County, New Jersey, warns that its lookup may not reflect a person's true current location or status. When it matters, call the jail's booking or records line and ask whether the person is in custody."
          },
          {
            type: "paragraph",
            text: "Victim notification services are another route. The federal Office for Victims of Crime describes VINE as a way to get an offender's custody status around the clock by phone, email, text, or app. Which jails feed it varies by state, so treat a blank result as unknown, not as proof of release."
          },
          {
            type: "paragraph",
            text: "Once you have found the right record, [how to read a jail roster](/guides/how-to-read-a-jail-roster/) explains what its lines mean."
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
      {
        label: "Alameda County Sheriff's Office: inmate locator questions",
        href: "https://www.alamedacountyca.gov/sheriff_app/inmateQuestion.do"
      },
      ottawa,
      yavapai,
      kingCounty,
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
      "Charges on a roster are booking charges. They can change, and a roster entry is not a conviction.",
      "A booking number belongs to the jail. A court case number belongs to the court. They are not interchangeable.",
      "Bond on a roster is the amount recorded at the jail when the list was made; the court can change it.",
      "A line that says hold, detainer, or warrant may mean the person cannot be released even if bond is paid."
    ],
    sections: [
      {
        id: "fields",
        heading: "What a roster usually shows",
        blocks: [
          {
            type: "paragraph",
            text: "There is no national format. Each sheriff or county decides what to publish, and the software vendor decides how it looks. A small county may post a plain list; a large one may offer a search with a page for each person."
          },
          {
            type: "example",
            place: "Keokuk County, Iowa",
            text: "Each entry on the sheriff's list gives the booking date, name, age, sex, charges, and bond amount.",
            source: keokuk
          },
          {
            type: "paragraph",
            text: "Behind that public list is a fuller booking record. An Orange County, California, sheriff's policy describes what its booking record holds: a photograph, the booking number, true and alias names, charges, a physical description, fingerprints, and itemized receipts for cash and property. Only part of that is shown to the public, and this site leaves out photographs, birth dates, and home addresses even where the source publishes them."
          }
        ]
      },
      {
        id: "charges",
        heading: "Charges on a roster are not the charges in court",
        blocks: [
          {
            type: "paragraph",
            text: "The charge line records why the jail accepted the person. A prosecutor decides later what to file, and that can be more, less, or different. Yavapai County, Arizona, says it directly on its inmate search: the people listed may be sentenced, held for another jurisdiction, or accused and not convicted, and the charges shown may not be the ones a person is eventually convicted of."
          },
          {
            type: "paragraph",
            text: "Rosters also compress. A booking system has a short field for each charge, so offenses are abbreviated and often start with a statute number. The [charge terms glossary](/charge-terms/) decodes the common shorthand, and each state's page explains its offense classes."
          },
          {
            type: "paragraph",
            text: "Ottawa County, Michigan, adds two cautions worth keeping in mind everywhere: an arrest does not establish a conviction, and a name match is not an identification, because only fingerprints confirm who a person is. Two people can share a name and a county."
          }
        ]
      },
      {
        id: "numbers",
        heading: "Booking numbers and the other numbers",
        blocks: [
          {
            type: "paragraph",
            text: "The booking number is the jail's reference for one stay in custody. King County, Washington, notes that its lookup gives the booking number, which it says is sometimes called a Book of Arrest or B/A number, and that you may need it to contact the person or send money."
          },
          {
            type: "paragraph",
            text: "It is not a court case number. King County's jail department says plainly that it has no information about court cases or hearings and sends people to the court for that. To follow the case, see [how to find a court date](/guides/find-a-court-date/)."
          },
          {
            type: "paragraph",
            text: "Prison systems use different numbers again. The federal Bureau of Prisons searches by its own register number, for instance. A county booking number will not work in a state or federal search."
          }
        ]
      },
      {
        id: "bond",
        heading: "Bond amounts and holds",
        blocks: [
          {
            type: "paragraph",
            text: "Where a roster shows a bond amount, it is a snapshot. A judge can raise it, lower it, or release the person without payment at the first hearing, and the roster may lag behind the courtroom. Some states do not use money bond at all; [Illinois](/coverage/illinois/) rosters show none. The terms are explained in [bail and bond](/guides/bail-vs-bond/)."
          },
          {
            type: "paragraph",
            text: "A hold means another authority has a claim on the person: another county, a parole office, a federal agency. Paying bond on the local charge does not release someone who has a hold. [What a hold means](/guides/jail-holds-and-detainers/) goes through the kinds."
          }
        ]
      },
      {
        id: "trust",
        heading: "How far to trust what you see",
        blocks: [
          {
            type: "paragraph",
            text: "Read the date first. Every roster on this site shows when its copy was captured, and some official rosters print their own update time. Anything that happened after that moment is not on the page."
          },
          {
            type: "paragraph",
            text: "Then read the limits. Union County, New Jersey, notes that work release and furlough are not necessarily reflected on its lookup and that a record is not updated after release. A roster answers one question well, whether the jail listed this person when the list was made, and leaves the rest to the jail and the court."
          }
        ]
      }
    ],
    related: ["jail-holds-and-detainers", "how-often-jail-rosters-update", "find-a-court-date"],
    sources: [keokuk, orangeBooking, yavapai, ottawa, kingCounty, bopLocator, unionNj],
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
      "The usual dividing line is a one-year sentence, but states draw it in different places.",
      "People with state or federal cases are often held in county jails, so the building does not tell you whose prisoner someone is.",
      "Six states run jails and prisons as one state system."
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
            text: "Prisons, in the bureau's description, confine people after conviction, typically on sentences of more than a year, under a state department of corrections or the Federal Bureau of Prisons. The bureau adds that the definitions vary by state, which is the part that trips people up."
          },
          {
            type: "paragraph",
            text: "A regional jail is still a jail. The bureau uses the term for two or more local jurisdictions that run one facility by formal agreement, which is why a person arrested in one county can be held in a building named for another."
          }
        ]
      },
      {
        id: "who",
        heading: "Who is actually in a county jail",
        blocks: [
          {
            type: "paragraph",
            text: "Mostly people who have not been tried. The bureau's Jail Inmates in 2023 report counted 664,200 people in local jails at midyear 2023. Seventy percent, about 467,600, were unconvicted; the other 30 percent were serving a sentence or waiting to be sentenced."
          },
          {
            type: "paragraph",
            text: "Jail stays are also short and frequent. The same report recorded 7.6 million jail admissions in the year ending June 2023 and an average of 32 days in custody before release. A roster therefore changes daily in a way a prison list does not."
          }
        ]
      },
      {
        id: "line",
        heading: "The one-year line, and the states that move it",
        blocks: [
          {
            type: "paragraph",
            text: "Many states send a sentence of a year or less to the county and anything longer to the state. The rule is set by each state's own law, and the details differ."
          },
          {
            type: "example",
            place: "Iowa",
            text: "Confinement of one year or less is served in a county facility, and a longer term is a commitment to the state Department of Corrections.",
            source: iowa9034
          },
          {
            type: "example",
            place: "Wisconsin",
            text: "Less than a year is served in the county jail and more than a year in state prison, while a sentence of exactly one year may be served in either.",
            source: wisconsin97302
          },
          {
            type: "example",
            place: "Pennsylvania",
            text: "The line sits higher. A sentence with a maximum under two years is served in a county prison; two years to under five goes to the state by default; five years or more goes to the state.",
            source: pa9762
          },
          {
            type: "paragraph",
            text: "Other states add a third kind of place. Texas has state jails for its lowest felony level, and Kentucky houses many lower-level state inmates in county jails. The state pages on this site, such as [Texas](/coverage/texas/) and [Kentucky](/coverage/kentucky/), describe those arrangements with the statutes behind them."
          }
        ]
      },
      {
        id: "overlap",
        heading: "When a county jail holds someone else's prisoner",
        blocks: [
          {
            type: "paragraph",
            text: "The name on the building and the agency with legal custody are often different. The U.S. Marshals Service holds people awaiting federal trial, yet it owns no detention facilities of its own. It places them in state and local jails under agreements, in Bureau of Prisons facilities, and in private ones."
          },
          {
            type: "paragraph",
            text: "States do the same. Someone sentenced to state prison may wait in the county jail for transfer, and some states pay counties to house state inmates for the whole sentence. On a roster, that person looks like any other entry."
          },
          {
            type: "paragraph",
            text: "Six states skip the distinction. Alaska, Connecticut, Delaware, Hawaii, Rhode Island, and Vermont run combined jail and prison systems under the state, so the bureau's jail surveys cover local jails in the other 45 and leave those six out."
          }
        ]
      },
      {
        id: "search",
        heading: "What this means for a search",
        blocks: [
          {
            type: "list",
            items: [
              "Arrested recently or awaiting trial: the county roster.",
              "Sentenced to state prison: the state corrections department's search, though the person may stay on the county roster until moved.",
              "Federal sentence: the Bureau of Prisons locator.",
              "Federal charges, not yet sentenced: possibly a county jail, held for the Marshals."
            ]
          },
          {
            type: "paragraph",
            text: "[How to find someone in jail](/guides/find-someone-in-jail/) walks through those searches in order, and [release and transfers](/guides/jail-release-and-transfers/) covers the move from one system to the next."
          }
        ]
      }
    ],
    related: ["find-someone-in-jail", "jail-release-and-transfers", "what-happens-after-an-arrest"],
    sources: [bjsInstitutions, bjsJail2023, iowa9034, wisconsin97302, pa9762, marshals],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "what-happens-after-an-arrest",
    topic: "court",
    title: "What happens after an arrest: booking, first appearance, and release",
    metaTitle: "What Happens After an Arrest: Booking to First Hearing",
    description:
      "The steps after an arrest, in order: booking at the jail, the first court appearance and its deadlines, the release decision, and when a lawyer is appointed.",
    summary:
      "After an arrest a person is booked into jail, brought before a judge, told the charges and their rights, and either released under conditions or held. The Constitution and each state's rules put a clock on the first steps. The timing is set by law, but the details depend on the state and the court.",
    keyPoints: [
      "After an arrest without a warrant, a judge must decide whether there was probable cause within 48 hours, under a 1991 Supreme Court ruling.",
      "The first appearance is where charges are read, rights are explained, and release is decided.",
      "A person who cannot afford a lawyer is entitled to an appointed one, and that right attaches at the first appearance.",
      "A roster may show the booking hours before any of this has happened."
    ],
    sections: [
      {
        id: "booking",
        heading: "Booking",
        blocks: [
          {
            type: "paragraph",
            text: "Booking is the jail's intake. Staff record who the person is and why they were brought in, take property for safekeeping, and create the record that later appears on the roster."
          },
          {
            type: "example",
            place: "Orange County, California",
            text: "The sheriff's records policy lists what a booking record contains: photograph, booking number, names and aliases, charges, physical description, fingerprints, and itemized receipts for cash and property. Everyone booked is photographed. People who are not approved for a quick release go on to classification, which decides where they are housed.",
            source: orangeBooking
          },
          {
            type: "paragraph",
            text: "How long booking takes is not something official sources put a number on, and it varies with how busy the jail is. A person can be in the building for a while before the public roster shows them."
          }
        ]
      },
      {
        id: "clock",
        heading: "The clock on the first hearing",
        blocks: [
          {
            type: "paragraph",
            text: "When police arrest someone without a warrant, a judge has to review whether there was probable cause. In County of Riverside v. McLaughlin, the Supreme Court held that this must happen as soon as is reasonably feasible and no later than 48 hours after the arrest. Past 48 hours, the government has to show an emergency or other extraordinary circumstance, and the Court said an intervening weekend is not one."
          },
          {
            type: "paragraph",
            text: "States write their own deadlines on top of that floor."
          },
          {
            type: "example",
            place: "Texas",
            text: "The Code of Criminal Procedure requires that an arrested person be taken before a magistrate without unnecessary delay and no later than 48 hours after arrest.",
            source: texas1517
          },
          {
            type: "example",
            place: "California",
            text: "The Lassen County Superior Court explains that a defendant in custody must be arraigned within 48 hours of arrest under Penal Code 825, not counting Sundays and court holidays.",
            source: lassen
          },
          {
            type: "paragraph",
            text: "In federal cases the rule is that the person be brought before a magistrate judge without unnecessary delay, and the Justice Department says the initial hearing is held the same day or the day after arrest and charging."
          }
        ]
      },
      {
        id: "first-appearance",
        heading: "What happens at the first appearance",
        blocks: [
          {
            type: "paragraph",
            text: "The names differ, first appearance, initial appearance, magistration, arraignment, and in some courts two of these are combined. The federal rule gives a fair picture of the content. In a felony case the judge must tell the defendant what the complaint says, that they may hire a lawyer or ask for one to be appointed, how release before trial may be secured, whether they have a right to a preliminary hearing, and that they need not make a statement."
          },
          {
            type: "paragraph",
            text: "An arraignment, under the federal rules, is the hearing in open court where the defendant receives the formal charge and is asked to plead. A preliminary hearing, where one is held, must take place within 14 days of the initial appearance if the person is in custody and 21 days if not."
          }
        ]
      },
      {
        id: "lawyer",
        heading: "When a lawyer comes in",
        blocks: [
          {
            type: "paragraph",
            text: "In Rothgery v. Gillespie County, the Supreme Court held that the first appearance before a magistrate, where a person learns the charge and their liberty is restricted, is the point at which the Sixth Amendment right to counsel attaches. The federal rules entitle a defendant who cannot obtain a lawyer to an appointed one at every stage from the initial appearance through appeal."
          },
          {
            type: "paragraph",
            text: "How a lawyer is requested and how soon one is assigned is local. The court clerk or the public defender's office in the county where the case is filed can say how it works there."
          }
        ]
      },
      {
        id: "release",
        heading: "How release is decided",
        blocks: [
          {
            type: "paragraph",
            text: "At or soon after the first appearance, the judge decides whether the person goes home while the case is pending and on what terms. In federal court a pretrial services officer looks into the person's residence, family ties, employment, and record, and recommends release or detention without discussing guilt. Conditions can include drug testing, location monitoring, a curfew, travel limits, and orders not to contact certain people."
          },
          {
            type: "paragraph",
            text: "State courts use money bond, release on a promise to appear, supervised release, or detention, in proportions that depend on the state. [Bail and bond](/guides/bail-vs-bond/) explains the terms, and [how to find a court date](/guides/find-a-court-date/) covers following the case from there."
          }
        ]
      }
    ],
    related: ["bail-vs-bond", "find-a-court-date", "how-to-read-a-jail-roster"],
    sources: [
      orangeBooking,
      mclaughlin,
      texas1517,
      lassen,
      federalRules,
      justice101,
      rothgery,
      pretrialServices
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
      "A hold on a jail roster means another authority wants the person: another county or state, a parole office, federal marshals, or ICE. What each kind means.",
    summary:
      "A hold, sometimes written as a detainer, means an authority other than the local court has asked the jail to keep a person or to hand them over. It is why someone can post bond on a local charge and still not walk out. The word covers several different things, and the rules for each are different.",
    keyPoints: [
      "A hold is not a new charge. It is a claim on the person by another agency or court.",
      "An ICE detainer is a request, and ICE says it asks a jail to hold a person for no more than 48 hours past their release time.",
      "A hold for another state with untried charges runs under the Interstate Agreement on Detainers, which sets trial deadlines.",
      "Only the jail or the agency that placed the hold can say whether it is still active."
    ],
    sections: [
      {
        id: "what",
        heading: "What the word covers",
        blocks: [
          {
            type: "paragraph",
            text: "Jails use hold for almost any reason to keep a person that does not come from the local case. Official rosters rarely explain it. Yavapai County, Arizona, notes only that people on its list may be held for other jurisdictions."
          },
          {
            type: "paragraph",
            text: "On a roster the hold may appear as its own line, as a charge such as hold for another agency, or as a note beside the bond. It may name the agency or give only an abbreviation. The [charge terms glossary](/charge-terms/) lists the common ones."
          }
        ]
      },
      {
        id: "other-jurisdictions",
        heading: "Holds for another county or state",
        blocks: [
          {
            type: "paragraph",
            text: "The plainest kind is a warrant from somewhere else. A person arrested in one county who is wanted in another is held until the second county collects them or lifts its warrant. Between counties of the same state this is usually a matter of days and transport."
          },
          {
            type: "paragraph",
            text: "Between states, when the person is already serving a sentence and the other state has charges that have not been tried, the Interstate Agreement on Detainers applies. It gives the prisoner a way to force the issue: after a prisoner asks for final disposition, the other state must bring them to trial within 180 days. If the other state is the one that asks for the prisoner, trial must begin within 120 days of arrival."
          }
        ]
      },
      {
        id: "supervision",
        heading: "Parole and probation holds",
        blocks: [
          {
            type: "paragraph",
            text: "A person on supervision who is arrested, or accused of breaking a condition, can be held at the request of the supervising agency. How that works is set by each state."
          },
          {
            type: "example",
            place: "California",
            text: "The Judicial Council's guidance on parole revocation says a parole agent may place a hold on a parolee pending an alleged violation, and that such a hold does not involve the courts. Once a revocation petition is before the court, the court can set bail or release the person.",
            source: caParoleFaq
          },
          {
            type: "paragraph",
            text: "No official source we found describes probation holds in one place for the whole country, so this guide does not generalize. The probation or parole office named on the roster is the one to ask."
          }
        ]
      },
      {
        id: "federal",
        heading: "Federal holds",
        blocks: [
          {
            type: "paragraph",
            text: "A hold for the U.S. Marshals means the person has a federal case. The Marshals Service keeps people who are awaiting federal trial and, having no jails of its own, places them in state and local ones under agreements. A county jail may therefore hold someone who has no local charge at all."
          },
          {
            type: "paragraph",
            text: "An immigration detainer comes from ICE. The agency describes it as a request to a law enforcement agency to tell ICE before releasing a person it believes is removable, and to keep that person for up to 48 hours beyond the time they would otherwise be released. ICE's own page says detainers are only requests, and that if it does not take custody within 48 hours the agency must release the person."
          },
          {
            type: "paragraph",
            text: "Whether a given jail honors those requests is decided by state law and local policy, which this guide does not try to summarize. Someone taken into ICE custody no longer appears on the county roster; see [how to find someone in jail](/guides/find-someone-in-jail/) for the ICE locator."
          }
        ]
      },
      {
        id: "bond",
        heading: "What a hold does to bond and release",
        blocks: [
          {
            type: "paragraph",
            text: "Bond applies to the case it was set in. Paying it satisfies the local court and nothing else, so a person with an active hold stays in custody, or is handed to the other agency, after the local bond is posted."
          },
          {
            type: "paragraph",
            text: "Before paying anything, ask the jail two questions: is there any hold, and is it still active. Rosters lag, and a hold that was lifted yesterday may still be printed today. [Bail and bond](/guides/bail-vs-bond/) covers the money side, and [release and transfers](/guides/jail-release-and-transfers/) covers what happens when another agency takes custody."
          }
        ]
      }
    ],
    related: ["bail-vs-bond", "jail-release-and-transfers", "how-to-read-a-jail-roster"],
    sources: [yavapai, iad, caParoleFaq, marshals, iceDetainers],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "how-often-jail-rosters-update",
    topic: "records",
    title: "How often jail rosters are updated",
    metaTitle: "How Often Are Jail Rosters Updated?",
    description:
      "Jail rosters refresh on very different schedules, from every 15 minutes to once a day. How to tell how old a roster is and what to do when timing matters.",
    summary:
      "There is no standard schedule. Official rosters range from lists that refresh every few minutes to lists posted once or twice a day, and a copy on any other website is older still. The safe habit is to find the time printed on the page and assume nothing after it is shown.",
    keyPoints: [
      "Look for a last-updated time. If a roster does not print one, assume it may be a day old.",
      "A refresh shows what the jail's system held at that moment; it can still trail a booking or release in progress.",
      "JailAtlas reads each official roster twice a day and prints the capture time on every county page.",
      "For a release happening today, the jail's phone line is faster than any website."
    ],
    sections: [
      {
        id: "range",
        heading: "The range, with examples",
        blocks: [
          {
            type: "paragraph",
            text: "The schedule is chosen by each sheriff's office and its software. These official pages state theirs."
          },
          {
            type: "example",
            place: "Deschutes County, Oregon",
            text: "The sheriff's office describes its inmate list as updated continuously and available at all hours.",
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
            text: "The inmate lookup is updated daily, with a warning that information may change quickly and may not reflect a person's current status.",
            source: unionNj
          },
          {
            type: "paragraph",
            text: "Other pages give no interval and show a timestamp. Ottawa County, Michigan, prints a Data Last Updated line on its lookup. Yavapai County, Arizona, says only that its list is periodically updated daily."
          }
        ]
      },
      {
        id: "lag",
        heading: "Why even a fast roster lags",
        blocks: [
          {
            type: "paragraph",
            text: "A roster publishes what has been entered into the jail's records system. A person still being booked is not in it yet, and a person being released stays on it until staff close the record. A list that refreshes every few minutes shortens the gap but cannot remove it."
          },
          {
            type: "paragraph",
            text: "Some changes never reach the page. Union County notes that work release and furlough are not necessarily reflected, and that its records are not updated after a person is released."
          }
        ]
      },
      {
        id: "copies",
        heading: "Copies are older than the original",
        blocks: [
          {
            type: "paragraph",
            text: "Any site that republishes a roster, this one included, shows a copy taken at some earlier moment. JailAtlas reads each official source twice a day and prints the capture time at the top of the county page. If a source cannot be read, the page says the roster is paused and stops showing the old list; it does not keep presenting yesterday's names as current. The [methodology page](/methodology/) describes those checks."
          },
          {
            type: "paragraph",
            text: "So the order of freshness is: the jail's staff, then the official roster, then any copy. Each county page here links the official source so you can step up a level."
          }
        ]
      },
      {
        id: "timing",
        heading: "When timing matters",
        blocks: [
          {
            type: "list",
            items: [
              "Waiting for someone to be released: call the jail. Release processing happens off the roster; see [release and transfers](/guides/jail-release-and-transfers/).",
              "Checking whether someone was just arrested: look again in a few hours, then call. Booking comes before the roster entry.",
              "Safety concerns about a release: register with the victim notification service your state uses. The federal Office for Victims of Crime describes VINE as giving custody status by phone, email, text, or app at any hour."
            ]
          },
          {
            type: "paragraph",
            text: "If a name is missing altogether, timing is only one of the possible reasons. [How to find someone in jail](/guides/find-someone-in-jail/) lists the others."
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
