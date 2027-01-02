import type { Guide } from "./guides";

const READ = "2027-01-02";

const glossary = {
  label: "U.S. Courts: glossary of legal terms",
  href: "https://www.uscourts.gov/glossary"
};
const usc3142 = {
  label: "18 U.S.C. 3142, release or detention of a defendant pending trial",
  href: "https://www.govinfo.gov/content/pkg/USCODE-2023-title18/html/USCODE-2023-title18-partII-chap207-sec3142.htm"
};
const delawareBail = {
  label: "Delaware Courts: bail",
  href: "https://www.courts.delaware.gov/help/bail/"
};
const washingtonTerms = {
  label: "Washington Courts: guide to terms",
  href: "https://www.courts.wa.gov/newsinfo/resources/?fa=newsinfo_jury.termguide"
};
const illinoisCashBail = {
  label: "Illinois Courts: preparations for the end of cash bail",
  href: "https://www.illinoiscourts.gov/News/1279/Illinois-Supreme-Courts-comprehensive-preparations-for-the-end-of-cash-bail/news-detail/"
};
const florida903286 = {
  label: "Florida Statutes 903.286",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/903.286"
};
const justice101 = {
  label: "U.S. Department of Justice: Justice 101, initial hearing",
  href: "https://www.justice.gov/usao/justice-101/initial-hearing"
};
const kingBail = {
  label: "King County, Washington: pay bail",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/pay-bail"
};
const tarrantBond = {
  label: "Tarrant County, Texas, Sheriff: bond information",
  href: "https://www.tarrantcountytx.gov/en/sheriff/detention-bureau/bond-information.html"
};
const kingMoney = {
  label: "King County, Washington: send money",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/send-money"
};
const jeffcoMoney = {
  label: "Jefferson County, Colorado, Sheriff: send money",
  href: "https://www.jeffcosheriffco.gov/jail/send-money"
};
const multnomahJails = {
  label: "Multnomah County, Oregon, Sheriff: jails",
  href: "https://www.mcso.us/corrections-facilities-division/jails"
};
const columbiaServices = {
  label: "Columbia County, Oregon, Sheriff: inmate services",
  href: "https://sheriff.columbiacountyor.gov/departments/Corrections/inmateservices"
};
const clarkMoney = {
  label: "Clark County, Washington: inmate money",
  href: "https://clark.wa.gov/jail-services/inmate-money"
};
const cattaraugusMail = {
  label: "Cattaraugus County, New York, Sheriff: inmate mail",
  href: "https://cattco.gov/sheriffs-office/jail-division/inmate-mail"
};
const bopCommunications = {
  label: "Federal Bureau of Prisons: stay in touch",
  href: "https://www.bop.gov/inmates/communications.jsp"
};
const cfr646030 = {
  label: "47 CFR 64.6030, rate caps for incarcerated people's communications services (eCFR)",
  href: "https://www.ecfr.gov/current/title-47/section-64.6030"
};
const cfr646020 = {
  label: "47 CFR 64.6020, ancillary service charges (eCFR)",
  href: "https://www.ecfr.gov/current/title-47/section-64.6020"
};
const cfr646080 = {
  label: "47 CFR 64.6080, per-call or per-connection charges (eCFR)",
  href: "https://www.ecfr.gov/current/title-47/section-64.6080"
};
const fr2025 = {
  label: "Federal Register, Dec. 5, 2025: incarcerated people's communications services",
  href: "https://www.govinfo.gov/content/pkg/FR-2025-12-05/html/2025-22125.htm"
};
const fcc2024Caps = {
  label: "FCC: July 18, 2024, news release on incarcerated people's communications rates",
  href: "https://docs.fcc.gov/public/attachments/DOC-404087A1.txt"
};
const fcc2025Waiver = {
  label: "FCC Wireline Competition Bureau: June 30, 2025, order waiving the 2024 deadlines",
  href: "https://docs.fcc.gov/public/attachments/DA-25-565A1.txt"
};
const fcc2025Order = {
  label:
    "FCC: October 28, 2025, action on incarcerated people's communications rate caps (FCC 25-75)",
  href: "https://docs.fcc.gov/public/attachments/DOC-415141A1.pdf"
};
const fcc2026Waiver = {
  label: "FCC: April 3, 2026, waiver of video per-minute pricing rules for one provider",
  href: "https://docs.fcc.gov/public/attachments/DA-26-319A1.txt"
};
const fccGuide = {
  label: "FCC consumer guide (complaint line only; its rate table predates the current caps)",
  href: "https://www.fcc.gov/consumers/guides/telephone-service-incarcerated-individuals"
};
const kingPhone = {
  label: "King County, Washington: phone calls",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/contact-visit-adult/phone"
};
const jeffcoMailPhone = {
  label: "Jefferson County, Colorado, Sheriff: mail and phone",
  href: "https://www.jeffcosheriffco.gov/jail/mail-phone"
};
const columbiaAttorneyCalls = {
  label: "Columbia County, Oregon, Sheriff: attorney phone calls",
  href: "https://sheriff.columbiacountyor.gov/departments/Corrections/attorney-phone-calls"
};
const clarkVisitors = {
  label: "Clark County, Washington: personal visitors",
  href: "https://clark.wa.gov/jail-services/personal-visitors"
};
const tarrantPhone = {
  label: "Tarrant County, Texas, Sheriff: inmate phone service",
  href: "https://www.tarrantcountytx.gov/en/sheriff/detention-bureau/inmate-phone-service.html"
};
const kingVideo = {
  label: "King County, Washington: video visits",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/contact-visit-adult/video-visit"
};
const fairfaxVideo = {
  label: "Fairfax County, Virginia, Sheriff: scheduling an inmate video visit",
  href: "https://www.fairfaxcounty.gov/sheriff/adult-detention-center-scheduling-inmate-video-visit"
};
const kingVisit = {
  label: "King County, Washington: visiting",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/contact-visit-adult/visit"
};
const tarrantVisit = {
  label: "Tarrant County, Texas, Sheriff: visitation",
  href: "https://www.tarrantcountytx.gov/en/sheriff/detention-bureau/visitation.html"
};
const jeffcoVisit = {
  label: "Jefferson County, Colorado, Sheriff: visitation",
  href: "https://www.jeffcosheriffco.gov/jail/visitation"
};
const columbiaVisit = {
  label: "Columbia County, Oregon, Sheriff: inmate visitation",
  href: "https://sheriff.columbiacountyor.gov/departments/Corrections/inmatevisitation"
};
const columbiaVisitRules = {
  label: "Columbia County, Oregon, Sheriff: rules for all jail visitors",
  href: "https://sheriff.columbiacountyor.gov/departments/Corrections/RulesForAllJailVisitors"
};
const uspsDmm = {
  label: "U.S. Postal Service: Domestic Mail Manual 508, recipient services",
  href: "https://pe.usps.com/text/dmm300/508.htm"
};
const uspsRuling = {
  label: "U.S. Postal Service: Customer Support Ruling PS-206",
  href: "https://pe.usps.com/text/csr/ps-206.htm"
};
const maricopaMail = {
  label: "Maricopa County, Arizona, Sheriff's Office: policy DK-1, inmate mail",
  href: "https://mcso.org/Documents/DetentionPoliciesandProcedures/DK-1.pdf"
};
const kingMail = {
  label: "King County, Washington: mail",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/contact-visit-adult/mail"
};
const clarkMail = {
  label: "Clark County, Washington: mail",
  href: "https://clark.wa.gov/jail-services/mail"
};
const tarrantMail = {
  label: "Tarrant County, Texas, Sheriff: inmate correspondence",
  href: "https://www.tarrantcountytx.gov/en/sheriff/detention-bureau/inmate-correspondence.html"
};
const columbiaMail = {
  label: "Columbia County, Oregon, Sheriff: inmate mail",
  href: "https://sheriff.columbiacountyor.gov/departments/Corrections/InmateMail"
};
const tcjsMemo = {
  label: "Texas Commission on Jail Standards: memo 23-11, inmate correspondence",
  href: "https://www.tcjs.state.tx.us/wp-content/uploads/2023/10/TA_Memo-23-11_Inmate_Correspondence.pdf"
};
const courtRecords = {
  label: "U.S. Courts: court records",
  href: "https://www.uscourts.gov/court-records"
};
const pacerFees = {
  label: "PACER: pricing and how fees work",
  href: "https://pacer.uscourts.gov/pacer-pricing-how-fees-work"
};
const washingtonSearch = {
  label: "Washington Courts: search case records",
  href: "https://dw.courts.wa.gov/"
};
const iowaCourtsOnline = {
  label: "Iowa Courts Online",
  href: "https://www.iowacourts.state.ia.us/ESAWebApp/DefaultFrame"
};
const coloradoDockets = {
  label: "Colorado Judicial Branch: docket search",
  href: "https://www.coloradojudicial.gov/dockets"
};
const dcCases = {
  label: "District of Columbia Courts: cases online",
  href: "https://www.dccourts.gov/superior-court/cases-online"
};
const hawaiiRecords = {
  label: "Hawaii State Judiciary: eCourt Kokua",
  href: "https://www.courts.state.hi.us/legal_references/records/jims_system_availability"
};
const kingCourt = {
  label: "King County, Washington: court information for people in jail",
  href: "https://kingcounty.gov/en/dept/dajd/courts-jails-legal-system/information-services-jail-detention/court"
};
const clarkRelease = {
  label: "Clark County, Washington: inmate release information",
  href: "https://clark.wa.gov/jail-services/inmate-release-information"
};
const clarkProperty = {
  label: "Clark County, Washington: inmate property release",
  href: "https://clark.wa.gov/jail-services/inmate-property-release"
};
const tarrantProperty = {
  label: "Tarrant County, Texas, Sheriff: property and money release",
  href: "https://www.tarrantcountytx.gov/en/sheriff/detention-bureau/property-and-money-release.html"
};
const marshalsPrisoners = {
  label: "U.S. Marshals Service: prisoner operations fact sheet",
  href: "https://prod.usmarshals.gov/sites/default/files/media/document/2026-Prisoner-Operations.pdf"
};
const bopDesignations = {
  label: "Federal Bureau of Prisons: designations",
  href: "https://www.bop.gov/inmates/custody_and_care/designations.jsp"
};
const clarkVine = {
  label: "Clark County, Washington: VINE notifications",
  href: "https://clark.wa.gov/jail-services/vine-victim-information-and-inmate-status-notifications"
};
const dojVns = {
  label: "U.S. Department of Justice: Victim Notification System",
  href: "https://www.justice.gov/criminal/vns"
};

export const guideArticlesB: readonly Guide[] = [
  {
    slug: "bail-vs-bond",
    topic: "court",
    title: "Bail and bond: what the words mean and how cash bail is refunded",
    metaTitle: "Bail vs. Bond: What Each Means and How Cash Bail Is Refunded",
    description:
      "What bail is, how a bond differs, the kinds of release a court can order, and who refunds cash bail when the case is over. With rules from named courts.",
    summary:
      "Bail is the security a court sets so that a person can be released and still come back to court. A bond is the written promise that goes with it, signed by the defendant or by someone who agrees to pay if the defendant does not appear. The words overlap in everyday use, and the rules behind them are set state by state.",
    keyPoints: [
      "A bond amount on a roster is what the court or jail has recorded for that charge. It can change at the next hearing.",
      "Release does not always cost money. Courts also release people on a signed promise to return.",
      "Cash paid in full to the court can come back when the case ends, sometimes with court costs taken out. Ask a bonding company in writing what its fee covers and whether any of it is returned.",
      "Ask the jail how and when it accepts payment before you go. Hours and accepted forms of payment differ."
    ],
    sections: [
      {
        id: "words",
        heading: "What courts mean by bail and by bond",
        blocks: [
          {
            type: "paragraph",
            text: "The federal courts define bail as security, usually money, given for a defendant's release to secure their appearance on the day the court sets. State courts use close variants. Washington's courts describe bail as money set by the judge and posted with the court clerk, and a bail bond as a third party's agreement to pay if the defendant fails to appear."
          },
          {
            type: "example",
            place: "Delaware",
            text: "The state courts call bail the money a defendant must post to be released until trial, and a bail bond the written promise that the defendant will attend all further court proceedings.",
            source: delawareBail
          },
          {
            type: "paragraph",
            text: "On a roster the two words are often used for the same line. What matters to a family is the type of release the court ordered, covered below, and whether a [hold](/guides/jail-holds-and-detainers/) would keep the person in custody even after the amount is paid."
          }
        ]
      },
      {
        id: "types",
        heading: "The kinds of release a court can order",
        blocks: [
          {
            type: "paragraph",
            text: "Delaware's courts publish a plain list of four types, and it is a useful map for the terms other states use:"
          },
          {
            type: "list",
            items: [
              "Own recognizance: no money is posted. The defendant signs a bond promising to appear.",
              "Unsecured, or signature: the defendant signs and owes a set amount only if they fail to appear.",
              "Secured: cash or property is posted by the defendant or by someone else, such as a relative or a bail bondsman.",
              "Cash only: the full amount has to be paid in cash."
            ]
          },
          {
            type: "paragraph",
            text: "In federal court the law starts from release without money. A federal judge must order release on personal recognizance or an unsecured appearance bond unless that will not reasonably assure the person's appearance or the safety of others, and the statute says a judge may not set a financial condition that results in the person's detention. The Justice Department says a federal defendant who cannot post bail may be held by the U.S. Marshals until trial."
          },
          {
            type: "paragraph",
            text: "Your state may use other names, and it may not use money bail in the same way. Read the release type as the court wrote it and ask the court clerk or the defense lawyer what it requires."
          }
        ]
      },
      {
        id: "states",
        heading: "Not every state uses cash bail or bondsmen",
        blocks: [
          {
            type: "example",
            place: "Illinois",
            text: "The state's courts say Illinois abolished bail bondsmen in 1963 and became the first state to abolish cash bail on September 18, 2023.",
            source: illinoisCashBail
          },
          {
            type: "paragraph",
            text: "King County, Washington, says on its bail page that bail bond agencies are privately run and separate from the jail. JailAtlas does not list or recommend bonding companies."
          }
        ]
      },
      {
        id: "paying",
        heading: "Paying bail at the jail",
        blocks: [
          {
            type: "paragraph",
            text: "King County's jail accepts bail on behalf of the courts; other jails set their own terms."
          },
          {
            type: "example",
            place: "King County, Washington",
            text: "Bail is accepted from 7 a.m. to 10 p.m. every day, by cash, cashier's check, or money order. Personal checks are not taken. Checks and money orders have to be verified first, which may delay release.",
            source: kingBail
          },
          {
            type: "example",
            place: "Tarrant County, Texas",
            text: "Bonds can be posted 24 hours a day at the Bond Desk. A person paying the bond without a bonding company is required to pay the full amount.",
            source: tarrantBond
          },
          {
            type: "paragraph",
            text: "Before you travel, call the jail listed on the county's page and ask three things: the total for all charges, the forms of payment accepted, and the hours. Release after payment is not immediate; see [how release works](/guides/jail-release-and-transfers/)."
          }
        ]
      },
      {
        id: "refund",
        heading: "Who gets the money back",
        blocks: [
          {
            type: "paragraph",
            text: "Delaware's courts state the general rule for cash paid to the court: once the defendant's trial has concluded, the bail is returned to the individual who posted it, and it may be forfeited if the defendant fails to appear. Two details vary by place and are worth asking about when you pay."
          },
          {
            type: "list",
            items: [
              "Who issues the refund. King County says the courts, not the jail, are responsible for refunding cash or check payments after a case is resolved.",
              "What can be taken out first. Florida law requires the clerk to withhold unpaid costs of prosecution, court fees and costs, and criminal penalties from a cash bond before returning it, unless a licensed bail bond agent posted it, and requires cash bond forms to carry that warning."
            ]
          },
          {
            type: "paragraph",
            text: "Keep the receipt and the case number. Under Delaware's rule the refund goes to the individual who posted the money, so the name on the payment matters."
          }
        ]
      }
    ],
    related: ["what-happens-after-an-arrest", "jail-release-and-transfers", "find-a-court-date"],
    sources: [
      glossary,
      washingtonTerms,
      delawareBail,
      usc3142,
      justice101,
      illinoisCashBail,
      kingBail,
      tarrantBond,
      florida903286
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "send-money-to-someone-in-jail",
    topic: "contact",
    title: "How to send money to someone in jail",
    metaTitle: "How to Send Money to Someone in Jail",
    description:
      "How jail accounts are funded: online vendors, lobby kiosks, and money orders, what jails refuse, what fees and deductions to expect, and a scam to watch for.",
    summary:
      "Each jail chooses how money reaches a person's account, and the choices are not interchangeable. One jail takes money orders by mail and the next refuses them. Look up the jail's own deposit page before sending anything, and have the person's name and jail ID ready.",
    keyPoints: [
      "Common routes are a vendor's website or app, a phone line, a kiosk in the jail lobby, and in some places a mailed money order.",
      "Deposits usually carry a processing fee set by the vendor. The fee should be shown before you confirm.",
      "Money on the account may go to the jail's own charges first, and it belongs to the person in custody once deposited.",
      "King County and Jefferson County, Colorado, both warn that jail staff will not call asking for money for release. Treat such a call as a scam."
    ],
    sections: [
      {
        id: "what-you-need",
        heading: "What you need before you send money",
        blocks: [
          {
            type: "paragraph",
            text: "Deposits are matched to a person by name and by the jail's own ID number. The number has different names in different places. King County, Washington, calls it the booking or B/A number; Clark County, Washington, uses a CFN; Multnomah County, Oregon, uses a SWIS ID. The jail's lookup or staff can give it to you. [How to read a jail roster](/guides/how-to-read-a-jail-roster/) explains booking numbers."
          },
          {
            type: "paragraph",
            text: "Then open the deposit page on the sheriff's or county's website. JailAtlas county pages link to it under the money section where the county publishes one."
          }
        ]
      },
      {
        id: "methods",
        heading: "The usual ways to deposit",
        blocks: [
          {
            type: "list",
            items: [
              "Online or by app, through the company the jail has hired.",
              "By phone, through the same company.",
              "At a kiosk in the jail lobby. Some take cash only, as in Clark County, Washington; others also take cards.",
              "By mail, with a money order or cashier's check, where the jail allows it.",
              "With cash at a participating retailer, which King County offers after you register."
            ]
          },
          {
            type: "example",
            place: "King County, Washington",
            text: "Mailed money orders and cashier's checks are accepted, with the person's name and booking number on them. Cash and personal checks are not. The county says to allow 10 business days for items of $50 or more.",
            source: kingMoney
          },
          {
            type: "example",
            place: "Multnomah County, Oregon",
            text: "The Sheriff does not accept cash, personal checks, cashier's checks, or money orders for accounts. Deposits go through a kiosk, online, or by phone, and every transaction carries a processing fee.",
            source: multnomahJails
          },
          {
            type: "paragraph",
            text: "Those two counties sit in neighboring states and have opposite rules on money orders. Columbia County, Oregon, also refuses money orders and cash by mail, and Cattaraugus County, New York, accepts money orders but holds them 10 days before the deposit posts. Mailing a money order to a jail that does not take them costs days when someone needs money for a phone call."
          }
        ]
      },
      {
        id: "fees",
        heading: "Fees, and where the money goes first",
        blocks: [
          {
            type: "paragraph",
            text: "The deposit company sets the fee. King County says the vendor will notify you of potential fees before the payment is final. Compare the fee across methods on that screen."
          },
          {
            type: "example",
            place: "Jefferson County, Colorado",
            text: "Deposits are applied first to outstanding fees, such as medical co-pays, booking fees, and garnishments, before the money is available for commissary. Once deposited, the funds belong to the inmate and are not returned to the person who sent them.",
            source: jeffcoMoney
          },
          {
            type: "paragraph",
            text: "If the person is about to be released or moved, ask the jail what happens to the balance before you add more."
          }
        ]
      },
      {
        id: "leftover",
        heading: "What happens to the balance at release",
        blocks: [
          {
            type: "paragraph",
            text: "The balance leaves with the person, in a form the jail chooses. Multnomah County says people receive the balance of their account on release. Clark County, Washington, says all remaining funds are received on a debit card, and that cash a person was carrying at booking is placed in the same account. In Multnomah County, a person still in custody can also release funds to someone outside, up to $500 twice in 30 days."
          },
          {
            type: "paragraph",
            text: "State and federal prisons run separate systems. The Federal Bureau of Prisons, for example, lists MoneyGram, Western Union, and mail through the Postal Service for people in its facilities. For the difference between the systems, see [county jail, state prison, and federal custody](/guides/county-jail-vs-state-prison/)."
          }
        ]
      },
      {
        id: "scams",
        heading: "A scam that targets families",
        blocks: [
          {
            type: "paragraph",
            text: "King County and Jefferson County both post the same warning: no one from the jail will call you asking for money to release someone or to pay for electronic monitoring. If you get that call, hang up and call the jail at the number on its official website."
          }
        ]
      }
    ],
    related: ["jail-phone-calls", "mail-to-someone-in-jail", "how-to-read-a-jail-roster"],
    sources: [
      kingMoney,
      multnomahJails,
      columbiaServices,
      cattaraugusMail,
      clarkMoney,
      clarkMail,
      jeffcoMoney,
      bopCommunications
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "jail-phone-calls",
    topic: "contact",
    title: "How phone and video calls from jail work, and what they can cost",
    metaTitle: "Jail Phone Calls: How They Work and What They Cost",
    description:
      "Why you cannot call into a jail, how calls out are paid for, the federal per-minute caps providers have had to meet since April 6, 2026, and what is recorded.",
    summary:
      "Calls go one way: the person in custody calls you. They are placed through a company the jail has hired, paid by the minute, and recorded unless the call is to a lawyer whose number the jail has exempted. Federal rules cap the per-minute price, and the cap depends on the size of the jail.",
    keyPoints: [
      "You cannot call a person in jail. To pass on an urgent message, call the jail's main number and ask what it allows.",
      "Federal caps on audio calls from jails run from 8 to 17 cents a minute by jail size, plus up to 2 cents for facility costs.",
      "Providers may not add a connection charge or separate service fees on top of the per-minute rate.",
      "Personal calls are recorded. Do not discuss the case on a jail phone."
    ],
    sections: [
      {
        id: "one-way",
        heading: "Calls go out, not in",
        blocks: [
          {
            type: "paragraph",
            text: "Jails that publish phone rules say the same thing in different words. Jefferson County, Colorado: all calls are collect and inmates cannot receive incoming calls. Multnomah County, Oregon: the public cannot call in. Clark County, Washington, adds one exception of its own, a three-minute voicemail that can be left for a fee. Calls are also timed; Jefferson, Multnomah, and Clark counties each cap a call at 15 minutes."
          },
          {
            type: "paragraph",
            text: "Tarrant County, Texas, gives free local calls from the holding cells during booking, so a person can arrange bail or reach family or a lawyer; after that its calls are collect. If you have not heard from someone, the [arrest timeline](/guides/what-happens-after-an-arrest/) explains where in the process they may be."
          }
        ]
      },
      {
        id: "caps",
        heading: "The federal price caps",
        blocks: [
          {
            type: "paragraph",
            text: "The Federal Communications Commission sets a ceiling on what a provider can charge per minute, for calls within a state and between states. The current figures were published on December 5, 2025, and providers had to comply by April 6, 2026. For audio calls from jails the cap depends on the jail's average daily population:"
          },
          {
            type: "list",
            items: [
              "1,000 or more people: 8 cents a minute",
              "350 to 999: 10 cents",
              "100 to 349: 11 cents",
              "50 to 99: 13 cents",
              "Fewer than 50: 17 cents"
            ]
          },
          {
            type: "paragraph",
            text: "A provider may add up to 2 cents a minute to cover the facility's costs. Video calls have separate caps, from 17 cents a minute at the largest jails to 42 cents at the smallest. Prisons are capped at 9 cents for audio and 23 cents for video."
          },
          {
            type: "paragraph",
            text: "The same rules bar providers from charging per call or per connection and from adding ancillary service charges. A jail may charge less than the cap. King County, Washington, gives two free calls a week and charges 5 cents a minute after that."
          },
          {
            type: "paragraph",
            text: "The FCC adopted caps in July 2024, delayed them in June 2025, and replaced them in October 2025, and in April 2026 it gave one provider a temporary waiver on video pricing. Treat the numbers above as the rule on the day the sources were read. To report a rate above the cap, the FCC's consumer line is 1-888-225-5322."
          }
        ]
      },
      {
        id: "recording",
        heading: "What is recorded",
        blocks: [
          {
            type: "paragraph",
            text: "Personal calls are monitored and recorded, and the jails say so on their phone pages. Calls to a lawyer are treated differently, but only after a step is taken."
          },
          {
            type: "example",
            place: "Columbia County, Oregon",
            text: "All calls are recorded unless an attorney's request to exempt a phone number has been approved. Entering the number can take up to five days, and calls to it are recorded until the attorney has been notified.",
            source: columbiaAttorneyCalls
          },
          {
            type: "paragraph",
            text: "King County keeps a Do Not Record list that a defense team registers with, and Jefferson County says calls to attorneys are subject to monitoring unless an exemption is filed. The practical point for families is narrower: a call to you is never exempt."
          }
        ]
      },
      {
        id: "video",
        heading: "Video calls",
        blocks: [
          {
            type: "paragraph",
            text: "Each jail sets its own video prices, within the federal caps, and its own limits on how many visits a person gets."
          },
          {
            type: "example",
            place: "Fairfax County, Virginia",
            text: "A video visit from home costs 10 cents a minute. The same visit from a kiosk in the jail lobby is free. Visits are booked at least 24 hours ahead.",
            source: fairfaxVideo
          },
          {
            type: "paragraph",
            text: "King County allows up to six free video visits a week and records the ones with family and friends. Some jails, such as Clark County, Washington, have replaced in-person personal visits with video; see [how jail visits work](/guides/jail-visitation/)."
          }
        ]
      },
      {
        id: "blocking",
        heading: "Stopping calls you do not want",
        blocks: [
          {
            type: "paragraph",
            text: "Some phone systems let you block a jail's calls from the keypad. In Multnomah County, Oregon, pressing 6 blocks them. Where a jail's page describes no such option, ask the jail how to have your number blocked."
          }
        ]
      }
    ],
    related: ["jail-visitation", "send-money-to-someone-in-jail", "mail-to-someone-in-jail"],
    sources: [
      cfr646030,
      fr2025,
      fcc2024Caps,
      fcc2025Waiver,
      fcc2025Order,
      fcc2026Waiver,
      cfr646020,
      cfr646080,
      fccGuide,
      jeffcoMailPhone,
      multnomahJails,
      clarkVisitors,
      tarrantPhone,
      kingPhone,
      columbiaAttorneyCalls,
      fairfaxVideo,
      kingVideo
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "jail-visitation",
    topic: "contact",
    title: "How jail visits work: scheduling, ID, and video visits",
    metaTitle: "How Jail Visitation Works: Scheduling, ID, Video",
    description:
      "What to check before visiting someone in jail: whether visits are in person or by video, how to get on the schedule, ID and dress rules, and children.",
    summary:
      "Visiting rules are written by each jail, and they differ on the basics: whether you sit across a window or in front of a screen, whether you book ahead or line up, and how many visits a week are allowed. Read the jail's visiting page the day before you go, because one missed rule can mean being turned away at the door.",
    keyPoints: [
      "Some jails offer only video visits. Check before assuming you can see the person face to face.",
      "Bring government photo ID. A photo of your ID on a phone may not be accepted.",
      "New arrivals may not be allowed visits for the first days in custody.",
      "Lawyers visit under separate, wider rules than family."
    ],
    sections: [
      {
        id: "kind",
        heading: "First, find out what kind of visit the jail offers",
        blocks: [
          {
            type: "paragraph",
            text: "There are three arrangements in use: in person through a window, video from a terminal in the jail lobby, and video from your own phone or computer. A jail may offer one, two, or all three."
          },
          {
            type: "example",
            place: "Clark County, Washington",
            text: "All personal visiting is online, either from a kiosk in the lobby or from home. Visits need an account, are arranged in advance, and may carry a fee. No visits are allowed during a person's first 72 hours in custody.",
            source: clarkVisitors
          },
          {
            type: "example",
            place: "King County, Washington",
            text: "Both county jails hold in-person visits, on different terms. The Seattle jail allows one one-hour visiting period a week, first come, first served, with up to four visitors. The Kent jail allows two window visits a week with up to three visitors and no advance scheduling.",
            source: kingVisit
          },
          {
            type: "paragraph",
            text: "Jefferson County, Colorado, is also video-only: visits take place from terminals at the jail or, for a fee, from home."
          }
        ]
      },
      {
        id: "schedule",
        heading: "Getting on the schedule",
        blocks: [
          {
            type: "paragraph",
            text: "Who makes the booking depends on the jail. In some it is the visitor, through a vendor's website. In others it is the person in custody."
          },
          {
            type: "example",
            place: "Columbia County, Oregon",
            text: "Each person keeps an approved visiting list of up to five people and signs visitors up, which requires the visitor's full name and date of birth. One visit a week is allowed. People serving 72 hours or less do not receive public visits.",
            source: columbiaVisit
          },
          {
            type: "example",
            place: "Tarrant County, Texas",
            text: "Visiting days are split by the first letter of the inmate's last name. A person may have one 30-minute visit a day and no more than three a week, with at most two adults and two children at a time. Visitors who live more than 150 miles away get 40 minutes.",
            source: tarrantVisit
          },
          {
            type: "paragraph",
            text: "If the jail asks visitors to book, do it as early as the system allows. Jefferson County requires remote video visits to be scheduled 24 hours ahead and allows one to three on-site visits a week, depending on the person's classification. King County's Kent jail stops processing visitors after 8:30 p.m."
          }
        ]
      },
      {
        id: "door",
        heading: "At the door: ID, clothing, and what to leave in the car",
        blocks: [
          {
            type: "list",
            items: [
              "Photo ID. King County asks for valid government-issued photo ID. Jefferson County requires it of visitors 18 and older and does not accept digital ID.",
              "Clothing. King County and Tarrant County both publish dress codes; read the jail's list before you go.",
              "Belongings. Columbia County has visitors leave their things in a vehicle or a lobby locker.",
              "Timing. Columbia County asks visitors to arrive 10 to 15 minutes early and does not admit late arrivals."
            ]
          },
          {
            type: "paragraph",
            text: "Some jails bar recent inmates from visiting. Tarrant County turns away anyone who was held in its jail during the past six months."
          }
        ]
      },
      {
        id: "children",
        heading: "Bringing children",
        blocks: [
          {
            type: "paragraph",
            text: "Children are generally admitted with an adult, under limits each jail sets. King County requires anyone under 18 to be directly supervised by an adult. Tarrant County requires children 17 and under to be with an adult and allows two children per visit."
          }
        ]
      },
      {
        id: "lawyers",
        heading: "Lawyer visits",
        blocks: [
          {
            type: "paragraph",
            text: "Attorney visits are outside the family schedule. King County places no restrictions on professional visitors, and Tarrant County says attorneys may visit whenever needed."
          }
        ]
      },
      {
        id: "denied",
        heading: "If a visit is refused",
        blocks: [
          {
            type: "paragraph",
            text: "If you are turned away or your visits are suspended, ask whether the jail has an appeal. Columbia County accepts a written appeal within 72 hours. When a visit is not possible, [mail](/guides/mail-to-someone-in-jail/) still is."
          }
        ]
      }
    ],
    related: ["jail-phone-calls", "mail-to-someone-in-jail", "find-someone-in-jail"],
    sources: [
      clarkVisitors,
      kingVisit,
      jeffcoVisit,
      columbiaVisit,
      columbiaVisitRules,
      tarrantVisit
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "mail-to-someone-in-jail",
    topic: "contact",
    title: "How to write to someone in jail without the letter coming back",
    metaTitle: "How to Send Mail to Someone in Jail",
    description:
      "How to address a letter to a person in jail, the outside addresses where some jails have mail scanned, what gets rejected, and how books and legal mail differ.",
    summary:
      "A letter reaches a person in jail only if it goes to the address the jail has chosen and carries the details the jail requires. Some jails no longer hand over paper at all: letters go to a scanning company and are read on a tablet. The address on the jail's mail page, not the street address of the building, is the one to use.",
    keyPoints: [
      "Check the jail's mail page for the address. It may be a post office box in another state.",
      "Put the person's full booked name, their jail ID number, and your own name and return address on the envelope.",
      "Plain white paper and blue or black ink are the safest choice where letters are allowed. Stickers, crayon, and extras get mail rejected.",
      "Books usually have to come straight from a publisher or bookseller. Legal mail has its own address and rules."
    ],
    sections: [
      {
        id: "address",
        heading: "Where the letter goes",
        blocks: [
          {
            type: "paragraph",
            text: "The Postal Service delivers mail addressed to an inmate to the institution's authorities, not to the person, and the institution decides what happens next. In some jails the next step is a scanner. The Texas Commission on Jail Standards wrote in 2023 that mail scanning was becoming a common practice in that state's county jails."
          },
          {
            type: "example",
            place: "Jefferson County, Colorado",
            text: "General mail is sent to a vendor's mail center in Tampa, Florida. The county states that original mail is not given to inmates; they read the scanned copy.",
            source: jeffcoMailPhone
          },
          {
            type: "example",
            place: "Clark County, Washington",
            text: "Personal mail sent directly to the jail is returned. It has to go to the scanning vendor's address with the inmate's name and jail ID number and the sender's full name and return address.",
            source: clarkMail
          },
          {
            type: "paragraph",
            text: "Other jails still deliver paper. Columbia County, Oregon, says its general policy is not to limit the volume, content, format, or source of mail. Maricopa County, Arizona, goes the other way and requires personal mail to be a postcard no larger than 4.25 by 6 inches. None of this can be guessed from the outside, which is why the mail page comes first."
          }
        ]
      },
      {
        id: "envelope",
        heading: "What to put on the envelope",
        blocks: [
          {
            type: "steps",
            items: [
              "The person's name exactly as the jail booked it. The roster shows that spelling.",
              "The jail ID number, if the jail asks for one. King County, Washington, returns mail that lacks the full 10-digit booking number.",
              "The address from the jail's mail page, copied line for line.",
              "Your full name and return address. Multnomah County, Oregon, requires a return address for mail to be delivered."
            ]
          },
          {
            type: "paragraph",
            text: "Inside, keep it plain. King County asks for white paper, blue or black ink, and a white envelope. Maricopa County rejects mail that is wrapped, or marked with paint, crayon, marker, or stickers. Where mail is scanned, the paper is not kept: King County destroys it 60 days after scanning, so do not send an original you want back."
          }
        ]
      },
      {
        id: "photos-books",
        heading: "Photos, books, and magazines",
        blocks: [
          {
            type: "paragraph",
            text: "Publications follow a separate rule at nearly every jail that publishes one: they must arrive from the seller, not from you. The details of which sellers count are where jails disagree."
          },
          {
            type: "example",
            place: "Tarrant County, Texas",
            text: "New soft-cover books are accepted when shipped directly from an established publisher by UPS or the Postal Service. Packages from Amazon and from distributors such as Barnes and Noble are not accepted.",
            source: tarrantMail
          },
          {
            type: "paragraph",
            text: "King County, by contrast, accepts paperbacks and magazines from a publisher, a distributor, or an online bookseller, and refuses hardcovers. Jefferson County requires staff approval before a book is ordered. For photos, Cattaraugus County, New York, accepts only prints sent by a photo-printing company. Order nothing until you have read the jail's list."
          }
        ]
      },
      {
        id: "legal-mail",
        heading: "Legal mail is handled separately",
        blocks: [
          {
            type: "paragraph",
            text: "Mail between a person and their lawyer does not go to the scanning address. King County warns that legal mail sent to the scanning box will be opened and processed. King County, Jefferson County, Tarrant County, and Cattaraugus County direct legal mail to the facility itself, and Clark County sends it to a separate local P.O. box. Jefferson County requires it to be marked as legal mail with the attorney's name, bar number, and firm address. Maricopa County and Multnomah County open legal mail only in the recipient's presence. In Texas, the jail standards commission has told jails that privileged mail may not be scanned off site."
          }
        ]
      },
      {
        id: "returned",
        heading: "If the letter comes back, or the person has moved",
        blocks: [
          {
            type: "paragraph",
            text: "A jail may refuse a piece of mail, and the Postal Service then returns unopened First-Class Mail to the sender without new postage. If the person is no longer at the institution, postal rules require the mail to be redirected or returned. Look up where the person is now with [how to find someone in jail](/guides/find-someone-in-jail/) before writing again."
          },
          {
            type: "paragraph",
            text: "Some jails let the sender contest a rejection. Columbia County gives senders 15 days to appeal. Money is a separate matter with rules of its own; see [sending money](/guides/send-money-to-someone-in-jail/) before enclosing a money order."
          }
        ]
      }
    ],
    related: ["send-money-to-someone-in-jail", "jail-visitation", "jail-phone-calls"],
    sources: [
      uspsDmm,
      uspsRuling,
      tcjsMemo,
      jeffcoMailPhone,
      clarkMail,
      columbiaMail,
      maricopaMail,
      kingMail,
      multnomahJails,
      tarrantMail,
      cattaraugusMail
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "find-a-court-date",
    topic: "court",
    title: "How to find a court date and case record for someone in jail",
    metaTitle: "How to Find a Court Date for Someone in Jail",
    description:
      "Where court dates are kept, how to get from a jail roster entry to the right court, how four states' case searches work, and what federal records cost on PACER.",
    summary:
      "The jail holds the person; the court holds the schedule. The court's own record is the one that counts, and it is searched by the person's name or by a case number that is different from the booking number. Figure out which court has the case, then use that court's search or call its clerk.",
    keyPoints: [
      "A booking number identifies a jail stay. A case number identifies a court case. Court searches want the second.",
      "Iowa's statewide docket search is free; Hawaii charges for documents online.",
      "Federal cases are on PACER, which charges 12 cents a page and waives small quarterly totals.",
      "When the online record and the roster disagree, the court clerk's office has the current answer."
    ],
    sections: [
      {
        id: "which-court",
        heading: "Find out which court has the case",
        blocks: [
          {
            type: "paragraph",
            text: "Start with what the roster gives you, such as the name, booking date, and charges. [How to read a jail roster](/guides/how-to-read-a-jail-roster/) explains those lines. A county can have several courts, and a person with more than one charge can have cases in more than one of them."
          },
          {
            type: "example",
            place: "King County, Washington",
            text: "The county says the jail does not have information about court cases or hearings. It tells families to find the person in the jail lookup, open the record, and select the court cases link to see which court has the case, then contact that court.",
            source: kingCourt
          },
          {
            type: "paragraph",
            text: "Where the roster names no court, JailAtlas county pages list the courts that hear cases from that jail when the county or state publishes them. For the deadlines on the first hearing, see [what happens after an arrest](/guides/what-happens-after-an-arrest/)."
          }
        ]
      },
      {
        id: "state-search",
        heading: "Search the state or county court record",
        blocks: [
          {
            type: "paragraph",
            text: "A court's public record of a case is its docket, which the federal courts define as a log of the case's history in brief chronological entries. How much of it is online, and at what price, is a state decision."
          },
          {
            type: "list",
            items: [
              "Iowa: anyone can view the public docket on Iowa Courts Online without registering or subscribing. Documents are read at courthouse public terminals.",
              "Washington: the state courts' search covers municipal, district, superior, and appellate cases and includes a Find My Court Date tool for district and municipal courts.",
              "Colorado: the Judicial Branch's docket search finds hearings by county or court, date range, case number, or the name of a party or attorney.",
              "Hawaii: documents of up to 30 pages cost a flat $3 online, and courthouse terminals show them at no charge."
            ]
          },
          {
            type: "paragraph",
            text: "For the states JailAtlas covers, each state page under [coverage](/coverage/) links the official court search where one exists. Search by full legal name and check the date of birth or case details before relying on a match, because common names return several people."
          }
        ]
      },
      {
        id: "limits",
        heading: "What an online search can miss",
        blocks: [
          {
            type: "paragraph",
            text: "Some case types are left out by design. The District of Columbia's Superior Court, for example, does not put criminal citation cases in its online search and sends people to the police district for the court date."
          },
          {
            type: "paragraph",
            text: "The systems also carry their own cautions. Washington's search warns that some data may be inaccurate and points users to the court of record. If a hearing matters, confirm the date, time, and courtroom with the clerk's office the day before, or with the defense lawyer."
          }
        ]
      },
      {
        id: "federal",
        heading: "Federal cases and PACER",
        blocks: [
          {
            type: "paragraph",
            text: "A person arrested on federal charges may sit in a county jail, but the case is in a U.S. district court and will not appear in a state search. Federal case files are available through PACER, the federal courts' online system, or at the clerk's office where the case was filed."
          },
          {
            type: "paragraph",
            text: "PACER charges 12 cents a page, with a cap of $3.60 for a single document, and waives the bill for anyone who spends $40 or less in a quarter. Those figures took effect on January 1, 2027, when the per-page fee rose from 10 cents. Court opinions are free, and so is viewing records at a federal courthouse. The PACER Service Center answers account questions at 1-800-676-6856."
          }
        ]
      },
      {
        id: "numbers",
        heading: "Keep the two numbers apart",
        blocks: [
          {
            type: "paragraph",
            text: "Jail numbers are explained in [how to read a jail roster](/guides/how-to-read-a-jail-roster/); none of them will find a case in a court search."
          },
          {
            type: "paragraph",
            text: "Write both down once you have them: the jail number for calls, mail, and deposits, and the court case number for hearings and for anything you ask the clerk."
          }
        ]
      }
    ],
    related: ["what-happens-after-an-arrest", "how-to-read-a-jail-roster", "bail-vs-bond"],
    sources: [
      kingCourt,
      glossary,
      iowaCourtsOnline,
      washingtonSearch,
      coloradoDockets,
      hawaiiRecords,
      dcCases,
      courtRecords,
      pacerFees
    ],
    publishedOn: READ,
    reviewedOn: READ
  },
  {
    slug: "jail-release-and-transfers",
    topic: "court",
    title: "How release from jail works, and what a transfer means",
    metaTitle: "Jail Release and Transfers: Timing, Property, Notice",
    description:
      "What has to happen before a jail releases someone, how long it can take after bail is paid, what happens to property, and where a person goes on transfer.",
    summary:
      "A person leaves jail in one of a few ways: bail is paid, a court orders release, the sentence ends, or another agency takes custody. Release is a process with its own paperwork, and Clark County, Washington, for one, tells families to expect hours. A transfer is not a release.",
    keyPoints: [
      "Bail has to be paid on every charge, and a charge with no bail set keeps the person in until court.",
      "One jail that publishes a timetable, Clark County, Washington, gives two to four hours after bail is paid, as a guideline only.",
      "Property and account balances are returned at release. After a transfer there is a deadline to collect them.",
      "In Washington, anyone can sign up for VINE release notices at no cost; other states run their own services."
    ],
    sections: [
      {
        id: "conditions",
        heading: "What has to be true before release",
        blocks: [
          {
            type: "example",
            place: "Clark County, Washington",
            text: "Eligibility for release depends on the charges, whether bail is available, a release ordered by the court, or completion of a sentence. Full bail on all charges has to be paid first, and a charge marked no bail means no release before a court appearance.",
            source: clarkRelease
          },
          {
            type: "paragraph",
            text: "A hold from another agency is a separate matter; [holds and detainers](/guides/jail-holds-and-detainers/) explains the kinds. For the ways a court can order release without money, see [bail and bond](/guides/bail-vs-bond/)."
          }
        ]
      },
      {
        id: "timing",
        heading: "How long release takes",
        blocks: [
          {
            type: "paragraph",
            text: "Clark County publishes a timetable and labels it as guidelines only:"
          },
          {
            type: "list",
            items: [
              "Bail posted or fines paid: two to four hours after payment.",
              "Released by the court between 8 a.m. and noon: late afternoon.",
              "Released by the court between noon and 5 p.m.: early evening.",
              "Sentence complete: between 7 and 8 a.m. on the release date."
            ]
          },
          {
            type: "paragraph",
            text: "Those hours are one county's, and another jail's may be longer or shorter. They do show the pattern: a court order in the morning does not mean a release in the morning. How bail is paid can add time; see [paying bail at the jail](/guides/bail-vs-bond/)."
          },
          {
            type: "paragraph",
            text: "A sentence end date can move. Clark County notes that good time or worker time adjusts it, so ask the jail for the current date instead of counting days yourself."
          }
        ]
      },
      {
        id: "property",
        heading: "Property and money",
        blocks: [
          {
            type: "paragraph",
            text: "Personal property taken at booking is returned when the person is released. Getting it out earlier, or after a transfer, takes the inmate's authorization and has a deadline."
          },
          {
            type: "list",
            items: [
              "Clark County, Washington: during the first 72 hours, small items can be released to a person the inmate authorizes, who must show photo ID. After a transfer, property not collected within 60 days may be disposed of or donated.",
              "Tarrant County, Texas: a person sentenced to state prison names someone to collect their property, and that person has 30 days from the transfer date to claim it.",
              "Columbia County, Oregon: property is released by appointment, after the inmate submits a request naming the person, who needs a driver's license or state ID."
            ]
          },
          {
            type: "paragraph",
            text: "Money left on the jail account is returned as well, by a method the jail chooses; [sending money](/guides/send-money-to-someone-in-jail/) covers what the jails in these examples do."
          }
        ]
      },
      {
        id: "transfers",
        heading: "When the person is moved instead of released",
        blocks: [
          {
            type: "paragraph",
            text: "A roster entry can disappear because the person was handed to another agency. The common destinations are another county with a warrant, the state prison system after sentencing, federal custody, and immigration authorities. Each keeps its own records; [how to find someone in jail](/guides/find-someone-in-jail/) lists where to search."
          },
          {
            type: "paragraph",
            text: "Federal moves are hard to follow from outside. The U.S. Marshals Service says that after conviction it generally delivers prisoners to the Bureau of Prisons institution they are designated to. The Bureau alone chooses that institution, tries to place a person within 500 driving miles of where they will live on release, and does not give out the designation or the transfer date ahead of time."
          },
          {
            type: "paragraph",
            text: "Immigration detainers are explained in [holds and detainers](/guides/jail-holds-and-detainers/)."
          }
        ]
      },
      {
        id: "notice",
        heading: "Getting told when it happens",
        blocks: [
          {
            type: "paragraph",
            text: "VINE is a notification service people register with to be told when a person's custody status changes. Washington's, for example, is run by the state's association of sheriffs and police chiefs, is open to anyone at no cost, and covers all city and county jails and the state prison system. It notifies after the change; Clark County's page states that it does not provide advance release notifications."
          },
          {
            type: "paragraph",
            text: "Federal cases use a separate system. The Justice Department's Victim Notification System is free and gives registered victims of federal crimes the court events and the custody status of the offender. Using it requires a Victim ID and PIN. For everyone else, check the county roster, note [when it was last updated](/guides/how-often-jail-rosters-update/), and call the jail to confirm."
          }
        ]
      }
    ],
    related: ["bail-vs-bond", "jail-holds-and-detainers", "county-jail-vs-state-prison"],
    sources: [
      clarkRelease,
      clarkProperty,
      tarrantProperty,
      columbiaServices,
      marshalsPrisoners,
      bopDesignations,
      clarkVine,
      dojVns
    ],
    publishedOn: READ,
    reviewedOn: READ
  }
];
