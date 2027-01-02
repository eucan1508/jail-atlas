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
const sc243 = {
  label: "South Carolina Code of Laws, Title 24, Chapter 3",
  href: "https://www.scstatehouse.gov/code/t24c003.php"
};
const texasPenal12 = {
  label: "Texas Penal Code, chapter 12",
  href: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.12.htm"
};
const illinoisCashBail = {
  label: "Illinois Courts: preparations for the end of cash bail",
  href: "https://www.illinoiscourts.gov/News/1279/Illinois-Supreme-Courts-comprehensive-preparations-for-the-end-of-cash-bail/news-detail/"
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
      "Start with the jail in the county where the arrest happened, because county jails are where people are held while they wait for court, according to the Bureau of Justice Statistics. If the name is not on that roster, the person may not be booked yet, may already be out, or may be held by someone else. Each of those has its own place to check.",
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
            text: "Open the roster for the county where the arrest happened. The Bureau of Justice Statistics describes jails as locally run facilities that hold people awaiting trial or sentencing."
          },
          {
            type: "paragraph",
            text: "Search by last name only to begin with. A shorter search leaves less to mistype; Alameda County's advice below is to recheck what you entered."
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
            text: "Search the county where the arrest took place, not the county where the person lives. If you are not sure which county made the arrest, try the counties next to it."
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
              "The roster has not caught up; see [how often jail rosters are updated](/guides/how-often-jail-rosters-update/)."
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
            type: "paragraph",
            text: "A county roster covers only that county's jail. State prisons, federal prisons, and immigration detention each keep a separate list."
          },
          {
            type: "list",
            items: [
              "State prison. Each state's corrections department runs an offender search for people serving state sentences. The state pages on this site link the official one, for example [Texas](/coverage/texas/) or [Iowa](/coverage/iowa/).",
              "Federal prison. The Bureau of Prisons locator finds federal inmates held from 1982 to the present, by Bureau of Prisons register number or by DCDC, FBI, or INS number. A result of Released or Not in BOP Custody means the bureau no longer holds the person.",
              "Immigration detention. ICE's Online Detainee Locator System searches by A-number and country of birth, or by name and country of birth. ICE says it covers people now in its custody or released in the last 60 days, that people under 18 do not appear, and that someone newly detained may not show up right away."
            ]
          },
          {
            type: "paragraph",
            text: "A person facing federal charges can still be in a county jail, held for the U.S. Marshals; see [who holds whom](/guides/county-jail-vs-state-prison/)."
          }
        ]
      },
      {
        id: "confirm",
        heading: "Confirming custody when the websites disagree",
        blocks: [
          {
            type: "paragraph",
            text: "A jail's own roster can be out of date: Union County, New Jersey, warns that its lookup may not reflect a person's current location or status. When it matters, call the jail's booking or records line and ask whether the person is in custody."
          },
          {
            type: "paragraph",
            text: "Victim notification services are another route. The federal Office for Victims of Crime describes VINE as a way to get an offender's custody status by phone, email, text, or app. Not every jail may take part, so treat a blank result as unknown, not as proof of release."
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
      "Before paying bond, ask the jail whether the person has a hold from another jurisdiction."
    ],
    sections: [
      {
        id: "fields",
        heading: "What a roster usually shows",
        blocks: [
          {
            type: "paragraph",
            text: "There is no national format. What a roster shows differs from county to county. A small county may post a plain list; a large one may offer a search with a page for each person."
          },
          {
            type: "example",
            place: "Keokuk County, Iowa",
            text: "Each entry on the sheriff's list gives the booking date, name, age, sex, charges, and bond amount.",
            source: keokuk
          },
          {
            type: "paragraph",
            text: "Behind that public list is a fuller booking record; [what happens after an arrest](/guides/what-happens-after-an-arrest/) shows one county's. This site leaves out photographs, birth dates, and home addresses even where the source publishes them."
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
            text: "Roster charges are often abbreviated. The [charge terms glossary](/charge-terms/) decodes the common shorthand, and each state's page explains its offense classes."
          },
          {
            type: "paragraph",
            text: "Ottawa County, Michigan, adds two cautions: an arrest does not establish a conviction, and a name match is not an identification, because only fingerprints confirm who a person is. Two people can share a name and a county."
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
            text: "It is not a court case number. King County's jail department says that it has no information about court cases or hearings and sends people to the court for that. To follow the case, see [how to find a court date](/guides/find-a-court-date/)."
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
            text: "Where a roster shows a bond amount, it is a snapshot. The Lassen County, California, Superior Court notes that a judge can set, raise, or lower bail at arraignment, so the roster figure may be out of date. Illinois ended cash bail on September 18, 2023, its courts say. The terms are explained in [bail and bond](/guides/bail-vs-bond/)."
          },
          {
            type: "paragraph",
            text: "A roster can also list people held for other jurisdictions, as Yavapai County's disclaimer notes. Before paying bond, ask the jail whether the person has a hold; [what a hold means](/guides/jail-holds-and-detainers/) goes through the kinds."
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
            text: "Rosters also have stated limits; see [how often jail rosters are updated](/guides/how-often-jail-rosters-update/). A roster answers one question well, whether the jail listed this person when the list was made, and leaves the rest to the jail and the court."
          }
        ]
      }
    ],
    related: ["jail-holds-and-detainers", "how-often-jail-rosters-update", "find-a-court-date"],
    sources: [keokuk, yavapai, ottawa, kingCounty, bopLocator, lassen, illinoisCashBail],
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
      "People with federal cases can be held in county jails, so the building does not tell you whose prisoner someone is.",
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
            text: "Mostly people who have not been tried. The bureau's Jail Inmates in 2023 report counted 664,200 people in local jails at midyear 2023. Seventy percent, about 467,600, were unconvicted; the other 30 percent had been convicted."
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
            place: "South Carolina",
            text: "The line sits lower. A sentence of more than three months goes to the state Department of Corrections, and one of three months or less is served locally where the county has facilities.",
            source: sc243
          },
          {
            type: "example",
            place: "Pennsylvania",
            text: "The line sits higher. A sentence with a maximum under two years is served in a county prison; two years to under five goes to the state by default; five years or more goes to the state.",
            source: pa9762
          },
          {
            type: "paragraph",
            text: "Texas adds a third kind of place. It sends people convicted of a state jail felony to a state jail for 180 days to 2 years; the [Texas](/coverage/texas/) page on this site has more."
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
            text: "Six states skip the distinction. Alaska, Connecticut, Delaware, Hawaii, Rhode Island, and Vermont run combined jail and prison systems under the state, so the bureau's jail surveys cover local jails in the other 45 and leave those six out."
          }
        ]
      },
      {
        id: "search",
        heading: "What this means for a search",
        blocks: [
          {
            type: "paragraph",
            text: "Which system holds a person decides where to search; [how to find someone in jail](/guides/find-someone-in-jail/) lists each search. For a move from one system to the next, see [release and transfers](/guides/jail-release-and-transfers/)."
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
      "The steps after an arrest, in order: booking at the jail, the first court appearance and its deadlines, the release decision, and when a lawyer is appointed.",
    summary:
      "After an arrest a person is booked into jail, brought before a judge, told the charges and their rights, and either released under conditions or held. The Constitution and each state's rules put a clock on the first steps.",
    keyPoints: [
      "After an arrest without a warrant, a judge must decide whether there was probable cause within 48 hours, under a 1991 Supreme Court ruling.",
      "The first appearance is where charges are read, rights are explained, and release is decided.",
      "The Sixth Amendment right to counsel attaches at the first appearance before a magistrate (Rothgery v. Gillespie County), and the federal rules provide an appointed lawyer from that hearing on.",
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
            text: "The sheriff's records policy lists what a booking record contains: photograph, booking number, names, charges, physical description, fingerprints, and property receipts. People who are not approved for a quick release go on to classification, which decides where they are housed.",
            source: orangeBooking
          },
          {
            type: "paragraph",
            text: "We found no official source that says how long booking takes. A person can be in the building for a while before the public roster shows them."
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
            text: "The Lassen County Superior Court explains that a defendant in custody must be arraigned within 48 hours of arrest under Penal Code 825, not counting Sundays and court holidays. At that hearing, the court says, the judge can set, raise, or lower bail.",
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
            text: "Courts call this hearing a first appearance, an initial appearance, or an arraignment. The federal rule gives a fair picture of the content. In a felony case the judge must tell the defendant what the complaint says, that they may hire a lawyer or ask for one to be appointed, how release before trial may be secured, whether they have a right to a preliminary hearing, and that they need not make a statement."
          },
          {
            type: "paragraph",
            text: "Arraignment is a separate step under federal Rule 10. A preliminary hearing, where one is held, must take place within 14 days of the initial appearance if the person is in custody and 21 days if not."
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
            text: "At or soon after the first appearance, the judge decides whether the person goes home while the case is pending and on what terms. In federal court a pretrial services officer investigates the person's background and recommends release or detention. Conditions can include drug testing, location monitoring, a curfew, travel limits, and orders not to contact certain people."
          },
          {
            type: "paragraph",
            text: "State courts have their own release rules; [bail and bond](/guides/bail-vs-bond/) explains the terms. To follow the case from there, see [how to find a court date](/guides/find-a-court-date/)."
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
      "A hold, sometimes written as a detainer, means an authority other than the local court has asked the jail to keep a person or to hand them over. Bond posted on a local charge does not cancel it. The word covers several different things, and the rules for each are different.",
    keyPoints: [
      "A hold is not a new charge. It is a claim on the person by another agency or court.",
      "An ICE detainer is a request, and ICE says it asks a jail to hold a person for no more than 48 hours past their release time.",
      "When a person already serving a sentence has untried charges in another state, the Interstate Agreement on Detainers sets trial deadlines.",
      "Only the jail or the agency that placed the hold can say whether it is still active."
    ],
    sections: [
      {
        id: "what",
        heading: "What the word covers",
        blocks: [
          {
            type: "paragraph",
            text: "Rosters often show the word hold without explaining it. Yavapai County, Arizona, notes only that people on its list may be held for other jurisdictions. The [charge terms glossary](/charge-terms/) lists common roster abbreviations."
          }
        ]
      },
      {
        id: "other-jurisdictions",
        heading: "Holds for another county or state",
        blocks: [
          {
            type: "paragraph",
            text: "The plainest kind is a warrant from another county or state."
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
            text: "Rules for parole and probation holds are set by each state."
          },
          {
            type: "example",
            place: "California",
            text: "The Judicial Council's guidance on parole revocation says a parole agent may place a hold on a parolee pending an alleged violation, and that such a hold does not involve the courts. Once a revocation petition is before the court, the court can set bail or release the person.",
            source: caParoleFaq
          },
          {
            type: "paragraph",
            text: "No official source we found describes probation holds for the whole country. The person's probation or parole office is the one to ask."
          }
        ]
      },
      {
        id: "federal",
        heading: "Federal holds",
        blocks: [
          {
            type: "paragraph",
            text: "A person held for the U.S. Marshals is in federal custody, even in a county jail; [who holds whom](/guides/county-jail-vs-state-prison/) explains the arrangement."
          },
          {
            type: "paragraph",
            text: "An immigration detainer comes from ICE. The agency describes it as a request to a law enforcement agency to tell ICE before releasing a person it believes is removable, and to keep that person for up to 48 hours beyond the time they would otherwise be released. ICE's own page says detainers are only requests, and that if it does not take custody within 48 hours the agency must release the person."
          },
          {
            type: "paragraph",
            text: "Whether a given jail honors those requests is decided by state law and local policy. To look for someone in ICE custody, see [how to find someone in jail](/guides/find-someone-in-jail/) for the ICE locator."
          }
        ]
      },
      {
        id: "bond",
        heading: "What a hold does to bond and release",
        blocks: [
          {
            type: "paragraph",
            text: "Bond applies to the case it was set in. Posting bond on the local charge does not cancel another agency's request. ICE, for example, asks jails to hold a person up to 48 hours past the time they would otherwise be released."
          },
          {
            type: "paragraph",
            text: "Before paying anything, ask the jail two questions: is there any hold, and is it still active. Rosters lag, and a hold that was lifted yesterday may still be printed today. [Release and transfers](/guides/jail-release-and-transfers/) covers what happens when another agency takes custody."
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
      "Jail rosters refresh on very different schedules, from continuously to once a day. How to tell how old a roster is and what to do when timing matters.",
    summary:
      "There is no standard schedule. Official rosters range from continuously updated lists to lists posted once a day, and a copy on any other website is older still. The safe habit is to find the time printed on the page and assume nothing after it is shown.",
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
            text: "These official pages state their schedules."
          },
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
            text: "A roster publishes what has been entered into the jail's records system, so it can trail a booking or a release that is still in progress. A list that refreshes often shortens the gap but cannot remove it."
          },
          {
            type: "paragraph",
            text: "Some changes never reach the page. Union County notes that work release is not necessarily reflected, and that its records are not updated after a person is released."
          }
        ]
      },
      {
        id: "copies",
        heading: "Copies are older than the original",
        blocks: [
          {
            type: "paragraph",
            text: "Any site that republishes a roster, this one included, shows a copy taken at some earlier moment. JailAtlas reads each official source twice a day and prints the capture time at the top of the county page. When a source cannot be read and the last copy is more than 30 hours old, the county page stops showing the list and says so. The [methodology page](/methodology/) has the rest."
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
              "Safety concerns about a release: register with the victim notification service your state uses. The federal Office for Victims of Crime describes VINE as giving custody status by phone, email, text, or app."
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
