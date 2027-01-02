import type { Guide } from "./guides";

const READ = "2027-01-02";

const glossary = {
  label: "U.S. Courts: glossary of legal terms",
  href: "https://www.uscourts.gov/glossary"
};
const illinoisCashBail = {
  label: "Illinois Courts: preparations for the end of cash bail",
  href: "https://www.illinoiscourts.gov/News/1279/Illinois-Supreme-Courts-comprehensive-preparations-for-the-end-of-cash-bail/news-detail/"
};
const florida903286 = {
  label: "Florida Statutes 903.286",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/903.286"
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
const iowaCourtsOnline = {
  label: "Iowa Courts Online",
  href: "https://www.iowacourts.state.ia.us/ESAWebApp/DefaultFrame"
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
const clarkVine = {
  label: "Clark County, Washington: VINE notifications",
  href: "https://clark.wa.gov/jail-services/vine-victim-information-and-inmate-status-notifications"
};

const mnHouseBail = {
  label:
    "Minnesota House Research Department: Bail and Pretrial Release in Minnesota (August 2024)",
  href: "https://www.house.mn.gov/hrd/pubs/ss/ssbailmn.pdf"
};
const olmstedBail = {
  label: "Olmsted County, Minnesota, Sheriff: posting bail",
  href: "https://olmstedcounty.gov/government/county-departments/sheriffs-office/adult-detention-center-adc/posting-bail"
};
const fultonBond = {
  label: "Fulton County, Georgia, Sheriff: Bond Administration Unit",
  href: "https://www.fultoncountyga.gov/inside-fulton-county/fulton-county-departments/sheriff/law-enforcement/bond-administration-unit"
};
const gaBenchCard = {
  label: "Judicial Council of Georgia: misdemeanor bail practices bench card (marked draft)",
  href: "https://assets.georgiacourts.gov/2/wp-content/uploads/2024/05/19110848/Misdemeanor-Bail-Practices-Bench-card.pdf"
};
const iowaCriminalFaq = {
  label: "Iowa Judicial Branch: criminal cases FAQ",
  href: "https://www.iowacourts.gov/faq/criminal-cases/"
};
const iowa8112 = {
  label: "Iowa Code 811.2",
  href: "https://www.legis.iowa.gov/docs/code/811.2.pdf"
};
const ks222802 = {
  label: "Kansas Statutes 22-2802",
  href: "https://ksrevisor.gov/statutes/chapters/ch22/022_028_0002.html"
};
const texas17 = {
  label: "Texas Code of Criminal Procedure, chapter 17",
  href: "https://tcss.legis.texas.gov/resources/CR/htm/CR.17.htm"
};
const fl907041 = {
  label: "Florida Statutes 907.041",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/907.041"
};
const fl903105 = {
  label: "Florida Statutes 903.105",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/903.105"
};
const sc3853 = {
  label: "South Carolina Code of Laws, Title 38, Chapter 53 (section 38-53-170)",
  href: "https://www.scstatehouse.gov/code/t38c053.php"
};
const fl64833 = {
  label: "Florida Statutes 648.33",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/648.33"
};
const fl648442 = {
  label: "Florida Statutes 648.442",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/648.442"
};
const fl648571 = {
  label: "Florida Statutes 648.571",
  href: "https://www.flsenate.gov/Laws/Statutes/2024/648.571"
};
const texasOcc1704 = {
  label: "Texas Occupations Code, chapter 1704",
  href: "https://tcss.legis.texas.gov/resources/OC/htm/OC.1704.htm"
};
const washingtonMn = {
  label: "Washington County, Minnesota, Sheriff: inmate information",
  href: "https://www.washingtoncountymn.gov/3214/Inmate-Information"
};
const washingtonArFaq = {
  label: "Washington County, Arkansas, Sheriff: detention center FAQs",
  href: "https://www.washingtoncountyar.gov/government/departments-f-z/sheriff/faqs/detention-center-faqs"
};
const anokaPhone = {
  label: "Anoka County, Minnesota, Sheriff: phone calls and messages",
  href: "https://www.anokacountymn.gov/2216/Phone-Calls-Messages"
};
const fultonPhoneFlyer = {
  label: "Fulton County, Georgia, Sheriff: phone service flyer for family and friends",
  href: "https://www.fultoncountyga.gov/-/media/Departments/Sheriff/ICSolutionsFamily--Friends-1.pdf"
};
const manitowocMoney = {
  label: "Manitowoc County, Wisconsin, Jail: inmate financials",
  href: "https://manitowoccountywi.gov/departments/jail/inmate-financials"
};
const mnMcro = {
  label: "Minnesota Judicial Branch: Minnesota Court Records Online (MCRO)",
  href: "https://mncourts.gov/access-case-records/mcro"
};
const mnAccessRecords = {
  label: "Minnesota Judicial Branch: access case records",
  href: "https://mncourts.gov/access-case-records"
};
const scCaseRecords = {
  label: "South Carolina Judicial Branch: case records search",
  href: "https://www.sccourts.org/case-records-search/"
};
const tnCourtClerk = {
  label: "Tennessee Administrative Office of the Courts: find a court clerk",
  href: "https://www.tncourts.gov/programs/self-help-center/find-court-clerk"
};
const ksCourts = {
  label: "Kansas Judicial Branch",
  href: "https://kscourts.gov/"
};
const texasLawLibrary = {
  label: "Texas State Law Library: court records",
  href: "https://guides.sll.texas.gov/court-records"
};
const ovcVine = {
  label: "Office for Victims of Crime: victim notification",
  href: "https://ovc.ojp.gov/topics/victim-notification"
};

export const guideArticlesB: readonly Guide[] = [
  {
    slug: "bail-vs-bond",
    topic: "court",
    title: "Bail and bond: what the words mean and how cash bail is refunded",
    metaTitle: "Bail vs. Bond: What Each Means and How Cash Bail Is Refunded",
    description:
      "What bail is, why a bail bond company's fee is not refunded, what collateral is, and who returns cash bail when a case ends. With rules from named states.",
    summary:
      "Bail is security, usually money, given to a court so that a person can be released and will come back for court dates. A bail bond company can post it for a fee. The two payments end differently: cash bail paid in full can be refunded when the case is over, and the company's fee is not, according to Minnesota's House Research Department and sheriff's pages in Minnesota and Georgia.",
    keyPoints: [
      "Cash bail paid in full can be refunded after the case ends. In Iowa and Kansas law the refund depends on the person making the required court appearances.",
      "A bail bond company's fee is its charge for posting the bond. Minnesota's House Research Department, the Olmsted County, Minnesota, Sheriff, and the Fulton County, Georgia, Sheriff each say it is not refundable.",
      "Collateral is separate from the fee. Florida, Texas, and South Carolina law set deadlines for a bond company to return it.",
      "A court can take money out of a cash refund. Florida withholds unpaid court costs and penalties, and Texas an administrative fee.",
      "Release does not always cost money. Iowa, Minnesota, and Kansas each provide for release on the person's own recognizance, without posting money."
    ],
    sections: [
      {
        id: "words",
        heading: "What bail is, and the ways a court can release someone",
        blocks: [
          {
            type: "paragraph",
            text: "The federal courts' glossary defines bail as security, usually money, given for a defendant's release to secure their appearance on the day the court sets. Money is one of several options a judge has."
          },
          {
            type: "paragraph",
            text: "Minnesota's House Research Department lists a judge's choices in that state: release without any conditions (called OR or PR, for own or personal recognizance), an amount of bail the person must post, or release with specific conditions. Other states' laws read this way:"
          },
          {
            type: "list",
            items: [
              "Iowa: a bailable defendant is to be released on personal recognizance or an unsecured appearance bond, unless the magistrate decides that will not reasonably assure their appearance or will jeopardize another person's safety.",
              "Kansas: a court may release a person on their own recognizance, and that kind of release cannot require a cash deposit.",
              "Texas: a magistrate may release a defendant on a personal bond, with no sureties or other security.",
              "Florida: the law presumes release on nonmonetary conditions for a person granted pretrial release, unless the charge is a dangerous crime.",
              "Illinois: the state's courts say Illinois abolished bail bondsmen in 1963 and ended cash bail on September 18, 2023."
            ]
          }
        ]
      },
      {
        id: "bondsman",
        heading: "A bail bond company's fee does not come back",
        blocks: [
          {
            type: "paragraph",
            text: "A bail bond company posts a bond on the defendant's behalf. Iowa's Judicial Branch describes the arrangement: where the judge has allowed a surety bond, you enter into an agreement with a bonding company, which posts the bond for a fee."
          },
          {
            type: "example",
            place: "Minnesota",
            text: "The House Research Department writes that cash bail is deposited with the court and can be refunded, while bail bond companies charge a premium for posting a bond on the defendant's behalf. Minnesota allows a charge of up to 10 percent of the bail amount. The department's next sentence: \"The premium is not refundable.\"",
            source: mnHouseBail
          },
          {
            type: "paragraph",
            text: "Two sheriffs say the same on their own pages. The Olmsted County, Minnesota, Sheriff says bail bond agents charge a fee, usually 10 percent of the bail, for fronting the money to the court, and that the fee is not refundable. The Fulton County, Georgia, Sheriff calls a bonding company's fee non-refundable. A bench card on misdemeanor bail written for Georgia judges, which is marked as a draft, uses the word nonrefundable as well."
          },
          {
            type: "paragraph",
            text: "Some states limit the charge. South Carolina caps the premium at 15 percent of the bond. Florida requires a bail bond agent to charge the premium rate filed with and approved by the state, no more and no less."
          },
          {
            type: "paragraph",
            text: "The one refund rule read for this guide is narrow. In Texas, if a bondsman surrenders a client back to custody and the court finds there was no reasonable cause, the court may order all or part of the fee refunded. Get the fee and any refund terms in writing before you sign."
          }
        ]
      },
      {
        id: "collateral",
        heading: "Collateral",
        blocks: [
          {
            type: "paragraph",
            text: "A bond company may also hold collateral. Texas law describes it as security held for payment of the bail bond fee or to assure the person's appearance in court. These three states set rules for getting it back:"
          },
          {
            type: "list",
            items: [
              "Florida: collateral must be reasonable in relation to the amount of the bond, and the agent must give a written, numbered receipt for it. It is returned when liability on the bond ends, within 21 days after the discharge is provided. A quitclaim deed for property may not be taken as collateral.",
              "Texas: a bondsman may not hold the security more than 30 days after the owner asks for it back in writing and gives written evidence that the payment agreement, or every criminal case it was given for, has concluded.",
              "South Carolina: collateral must be returned within ten days after liability on the bond ends, unless a bench warrant has been issued."
            ]
          }
        ]
      },
      {
        id: "paying",
        heading: "Paying cash bail at a jail",
        blocks: [
          {
            type: "example",
            place: "Tarrant County, Texas",
            text: "Bonds can be posted 24 hours a day at the Bond Desk. A person paying the bond without a bonding company is required to pay the full amount.",
            source: tarrantBond
          },
          {
            type: "example",
            place: "Olmsted County, Minnesota",
            text: "The Adult Detention Center cannot make change, so cash bail has to be the exact amount. The receipt is required to get the person released.",
            source: olmstedBail
          },
          {
            type: "paragraph",
            text: "Iowa's courts say checks are not accepted for bond, and that where a judge allows 10 percent to be posted, it is paid to the clerk of court or to the jail, depending on the county. Washington County, Minnesota, says verifying a bail payment made at its kiosk could take up to a couple of hours, and that comes before the [release processing](/guides/jail-release-and-transfers/) itself."
          }
        ]
      },
      {
        id: "refund",
        heading: "Getting cash bail back",
        blocks: [
          {
            type: "list",
            items: [
              "Iowa: a cash bond is released only on a judge's order or when the charges are dismissed, and only to the person who posted it. The clerk may hold it to cover anything that person owes the State of Iowa.",
              "Kansas: a person who deposits the full amount of the bond in cash is entitled to a refund on final disposition if the required appearances were made, after deductions.",
              "Texas: on the court's order, the deposit is refunded in the amount shown on the face of the receipt, less an administrative fee.",
              "Florida: the clerk must withhold unpaid costs of prosecution, court fees and costs, and criminal penalties from a cash bond before returning it, unless a licensed bail bond agent posted it. Where a 10 percent deposit is made with the clerk, the clerk keeps 25 percent of that deposit as bail costs.",
              "Georgia: the Fulton County Sheriff says a cash bond may be refunded only after the court case has been completed, and that the only person who can receive the refund is the surety."
            ]
          },
          {
            type: "paragraph",
            text: "In Iowa the refund goes only to the person who posted the bond, so the name on the payment matters. Keep the receipt."
          }
        ]
      }
    ],
    related: ["what-happens-after-an-arrest", "jail-release-and-transfers", "find-a-court-date"],
    sources: [
      glossary,
      mnHouseBail,
      iowa8112,
      ks222802,
      texas17,
      fl907041,
      illinoisCashBail,
      iowaCriminalFaq,
      olmstedBail,
      fultonBond,
      gaBenchCard,
      sc3853,
      fl64833,
      texasOcc1704,
      fl648442,
      fl648571,
      tarrantBond,
      washingtonMn,
      florida903286,
      fl903105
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
      "Money reaches a person's jail account only by the routes that jail accepts. King County, Washington, takes money orders by mail, and Multnomah County, Oregon, refuses them. Look up the jail's own deposit page before sending anything, and have the person's name and jail ID ready.",
    keyPoints: [
      "The routes listed by the jails read for this guide are a vendor's website or app, a phone line, a kiosk in the jail lobby, and in some places a mailed money order.",
      "Expect a processing fee. Multnomah County, Oregon, charges one on every transaction, and King County, Washington, says the vendor shows potential fees before the payment is final.",
      "In Jefferson County, Colorado, a deposit goes to the person's outstanding jail fees first, and the money belongs to the person in custody once it is deposited.",
      "King County and Jefferson County both warn that jail staff will not call asking for money for release. Treat such a call as a scam."
    ],
    sections: [
      {
        id: "what-you-need",
        heading: "What you need before you send money",
        blocks: [
          {
            type: "paragraph",
            text: "Deposits are matched to a person by name and by the jail's own ID number, which goes by different names. King County, Washington, calls it the booking or B/A number. Clark County, Washington, uses a CFN, and Multnomah County, Oregon, a SWIS ID. King County's jail lookup shows the number."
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
              "At a kiosk in the jail lobby. Clark County's takes cash only, and Multnomah County's takes cash, debit, and credit cards.",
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
            text: "Columbia County, Oregon, also refuses money orders and cash by mail. Cattaraugus County, New York, accepts money orders but holds them 10 days before the deposit posts."
          }
        ]
      },
      {
        id: "fees",
        heading: "Fees, deductions, and the balance at release",
        blocks: [
          {
            type: "paragraph",
            text: "King County says the vendor will notify you of potential fees before the payment is final, so that screen is the place to compare one method with another."
          },
          {
            type: "example",
            place: "Jefferson County, Colorado",
            text: "Deposits are applied first to outstanding fees, such as medical co-pays, booking fees, and garnishments, before the money is available for commissary. Once deposited, the funds belong to the inmate and are not returned to the person who sent them.",
            source: jeffcoMoney
          },
          {
            type: "paragraph",
            text: "Three counties describe what happens to the balance. Multnomah County and Manitowoc County, Wisconsin, each say people receive the balance of their account on release. Clark County says all remaining funds are received on a debit card, and that cash a person was carrying at booking is placed in the same account. In Multnomah County, a person still in custody can also release funds to someone outside, up to $500 twice in 30 days."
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
      manitowocMoney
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
      "Why you cannot call into a jail, how to set up and pay for calls out, the federal per-minute caps providers have had to meet since April 6, 2026, and recording.",
    summary:
      "Calls go one way: the person in custody calls you, through a phone company the jail has hired. The jails read for this guide describe two ways to pay, a prepaid account that a family member opens for their own number or phone time the person buys from their jail account. Federal rules cap the per-minute price, and the cap depends on the size of the jail.",
    keyPoints: [
      "You cannot call a person in jail, and Washington County, Arkansas, says its staff will not pass on a message or a phone number.",
      "If you cannot accept collect calls, open a prepaid account with the jail's phone company. Anoka County, Minnesota, and Fulton County, Georgia, both describe one.",
      "Federal caps on audio calls from jails run from 8 to 17 cents a minute by jail size, plus up to 2 cents for facility costs.",
      "Providers may not add a connection charge or separate service fees on top of the per-minute rate.",
      "The jails read for this guide record personal calls. Do not discuss the case on a jail phone."
    ],
    sections: [
      {
        id: "one-way",
        heading: "Calls go out, not in",
        blocks: [
          {
            type: "paragraph",
            text: "Washington County, Arkansas, says detainees cannot receive incoming calls and can make outgoing collect calls from the housing area. Asked whether staff will give a detainee a message or a phone number, its answer is no. Anoka County, Minnesota, says people in its jail are in general not allowed to receive incoming calls or messages. Clark County, Washington, has one exception of its own, a three-minute voicemail that can be left for a fee."
          },
          {
            type: "paragraph",
            text: "The first call may be free. Anoka County provides an initial free call at booking, and Tarrant County, Texas, gives free local calls from the holding cells during booking and collect calls after that. Calls are also timed: Jefferson County, Colorado, Multnomah County, Oregon, and Clark County each cap a call at 15 minutes."
          }
        ]
      },
      {
        id: "setup",
        heading: "Getting set up to receive and pay for calls",
        blocks: [
          {
            type: "paragraph",
            text: "A flyer the Fulton County, Georgia, Sheriff publishes from its phone company describes two kinds of account."
          },
          {
            type: "list",
            items: [
              "A prepaid account lets anyone buy prepaid phone service to receive calls from the person, on one specific number that the buyer designates.",
              "A debit account lets the person in custody call any number the facility has not blocked, using phone time bought from their commissary account."
            ]
          },
          {
            type: "paragraph",
            text: "To open a prepaid account under that flyer, you give the name and address of the person who will be called, the designated telephone number, and the name of the facility. Visa, MasterCard, debit cards, and Western Union are taken online or by phone, and money orders and cashier's checks by mail."
          },
          {
            type: "paragraph",
            text: "Anoka County says family members may set up a prepaid account by telephone or on its phone company's website, and that every call from the jail begins with a recorded message on how to accept or decline it. Washington County, Arkansas, points people who cannot accept collect calls to a service that sells prepaid minutes for home phones and cell phones. In Washington County, Minnesota, people in the jail are unable to make collect calls at all. Anoka County and Washington County, Arkansas, each print the phone company's number on the page."
          },
          {
            type: "paragraph",
            text: "A debit account draws on the person's commissary money, which family can add to by [sending money](/guides/send-money-to-someone-in-jail/)."
          },
          {
            type: "paragraph",
            text: "To stop calls you do not want, Washington County, Arkansas, will block your number from one detainee or from all of them, and in Multnomah County, Oregon, pressing 6 blocks the jail's calls."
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
            text: "The same rules bar providers from charging per call or per connection and from adding ancillary service charges. A jail may charge less than the cap: King County, Washington, gives two free calls a week and charges 5 cents a minute after that."
          },
          {
            type: "paragraph",
            text: "These figures are the federal rule as it read on the day this guide's sources were checked. To report a rate above the cap, the FCC's consumer line is 1-888-225-5322."
          }
        ]
      },
      {
        id: "recording",
        heading: "What is recorded",
        blocks: [
          {
            type: "paragraph",
            text: "The Fulton County flyer says all inmate telephone calls, messages, and visits are subject to monitoring and recording, with the exception of registered attorneys. None of the pages read for this guide exempts a call to family."
          },
          {
            type: "example",
            place: "Columbia County, Oregon",
            text: "All calls are recorded unless an attorney's request to exempt a phone number has been approved. Entering the number can take up to five days, and calls to it are recorded until the attorney has been notified.",
            source: columbiaAttorneyCalls
          },
          {
            type: "paragraph",
            text: "King County keeps a Do Not Record list that a defense team registers with, and Jefferson County says calls to attorneys are subject to monitoring unless an exemption is filed."
          }
        ]
      },
      {
        id: "video",
        heading: "Video calls",
        blocks: [
          {
            type: "example",
            place: "Fairfax County, Virginia",
            text: "A video visit from home costs 10 cents a minute. The same visit from a kiosk in the jail lobby is free. Visits are booked at least 24 hours ahead.",
            source: fairfaxVideo
          },
          {
            type: "paragraph",
            text: "King County allows up to six free video visits a week and records the ones with family and friends. In Clark County, video is the only kind of personal visit, one of the arrangements described in [how jail visits work](/guides/jail-visitation/)."
          }
        ]
      }
    ],
    related: ["jail-visitation", "send-money-to-someone-in-jail", "mail-to-someone-in-jail"],
    sources: [
      cfr646030,
      fr2025,
      cfr646020,
      cfr646080,
      fccGuide,
      washingtonArFaq,
      anokaPhone,
      fultonPhoneFlyer,
      washingtonMn,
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
      "Before a visit, find out from the jail's visiting page whether visits are in person or by video, whether you book ahead or line up, and what ID it wants. The five jails whose visiting pages were read for this guide answer each of those questions differently, and Columbia County, Oregon, does not admit a visitor who arrives late.",
    keyPoints: [
      "Clark County, Washington, and Jefferson County, Colorado, offer only video visits. Check before assuming you can see the person face to face.",
      "Bring government photo ID. Jefferson County does not accept digital ID.",
      "Clark County allows no visits during a person's first 72 hours in custody."
    ],
    sections: [
      {
        id: "kind",
        heading: "First, find out what kind of visit the jail offers",
        blocks: [
          {
            type: "paragraph",
            text: "The jails read for this guide use three arrangements: in-person visits, video from a terminal in the jail lobby, and video from your own phone or computer."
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
            text: "Jefferson County, Colorado, is also video-only: visits take place from terminals at the jail or, for a fee, from home. A flyer published by the Fulton County, Georgia, Sheriff says visits are subject to monitoring and recording, except those of registered attorneys."
          }
        ]
      },
      {
        id: "schedule",
        heading: "Getting on the schedule",
        blocks: [
          {
            type: "example",
            place: "Columbia County, Oregon",
            text: "The person in custody does the booking. Each keeps an approved visiting list of up to five people and signs visitors up, which requires the visitor's full name and date of birth. One visit a week is allowed. People serving 72 hours or less do not receive public visits.",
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
            text: "Jefferson County requires remote video visits to be scheduled 24 hours ahead and allows one to three on-site visits a week, depending on the person's classification. King County's Kent jail stops processing visitors after 8:30 p.m."
          }
        ]
      },
      {
        id: "door",
        heading: "At the door: ID, clothing, and what to leave in the car",
        blocks: [
          {
            type: "paragraph",
            text: "King County asks for valid government-issued photo ID. Jefferson County requires photo ID of visitors 18 and older and does not accept digital ID. King County and Tarrant County both publish dress codes."
          },
          {
            type: "paragraph",
            text: "Columbia County has visitors leave their belongings in a vehicle or a lobby locker, asks them to arrive 10 to 15 minutes early, and does not admit late arrivals. If you are turned away there, or your visits are suspended, the county accepts a written appeal within 72 hours."
          }
        ]
      },
      {
        id: "who",
        heading: "Children, former inmates, and lawyers",
        blocks: [
          {
            type: "paragraph",
            text: "King County requires anyone under 18 to be directly supervised by an adult. Tarrant County requires children 17 and under to be with an adult and allows two children per visit. Tarrant County also turns away any visitor who was held in its jail during the past six months."
          },
          {
            type: "paragraph",
            text: "Lawyers are outside the family schedule in the two counties that address them. King County places no restrictions on professional visitors, and Tarrant County says attorneys may visit whenever needed."
          }
        ]
      }
    ],
    related: ["jail-phone-calls", "mail-to-someone-in-jail", "find-someone-in-jail"],
    sources: [
      clarkVisitors,
      kingVisit,
      jeffcoVisit,
      fultonPhoneFlyer,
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
            text: "At the jails read for this guide, publications must arrive from the seller, not from you. The details of which sellers count are where jails disagree."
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
      "Where court dates are kept, how to get from a jail roster entry to the right court, how case searches work in six states, and what federal records cost.",
    summary:
      "Court dates are kept by the court. King County, Washington, says plainly that its jail does not have information about court cases or hearings. Work out which court has the case, then use that court's online search or call its clerk.",
    keyPoints: [
      "Search the court's record by the person's name or by the court case number. The jail's booking number is a separate number.",
      "Iowa's statewide docket search needs no registration or subscription, and Minnesota's court records site charges nothing for documents.",
      "Tennessee's courts send people with a question about a court date to the court clerk of the county where the case began."
    ],
    sections: [
      {
        id: "which-court",
        heading: "Find out which court has the case",
        blocks: [
          {
            type: "paragraph",
            text: "Start with what the roster gives you: the name, the booking date, and the charges. A roster may give the date itself. Washington County, Arkansas, says a list of each detainee's charges, bond amounts, and court dates is on its website."
          },
          {
            type: "example",
            place: "King County, Washington",
            text: "The county says the jail does not have information about court cases or hearings. It tells families to find the person in the jail lookup, open the record, and select the court cases link to see which court has the case, then contact that court.",
            source: kingCourt
          },
          {
            type: "paragraph",
            text: "Where the roster names no court, JailAtlas county pages list the courts that hear cases from that jail when the county or state publishes them."
          }
        ]
      },
      {
        id: "state-search",
        heading: "Search the state or county court record",
        blocks: [
          {
            type: "paragraph",
            text: "A court's public record of a case is its docket, which the federal courts define as a log of the case's history in brief chronological entries. What a person can search online depends on the state."
          },
          {
            type: "list",
            items: [
              "Iowa: anyone can view the public docket on Iowa Courts Online without registering or subscribing. The Judicial Branch says to click Case Search under Trial Court. Documents are read at courthouse public terminals.",
              "Minnesota: Minnesota Court Records Online has a Hearing Search that finds scheduled hearings by person name, case number, judicial officer, or attorney. There is no charge for documents downloaded through it.",
              "South Carolina: the Judicial Branch's Case Records Search is a list of counties, each with its own View Case Records link. The browser has to allow cookies and JavaScript.",
              "Tennessee: the state courts' page offers no statewide search of trial courts. It tells people with a question about a court date, a warrant, or an arrest to contact the court clerk for the county in which the case originated.",
              "Kansas: the Judicial Branch home page links to a Search Public Case Records site. That site was not read for this guide.",
              "Texas: there is no single statewide database of court records, according to the State Law Library."
            ]
          },
          {
            type: "paragraph",
            text: "For the other states JailAtlas covers, each state page under [coverage](/coverage/) links the official court search where one exists."
          }
        ]
      },
      {
        id: "limits",
        heading: "What an online search can miss",
        blocks: [
          {
            type: "paragraph",
            text: "Minnesota's courts spell out the gaps in theirs. Access to documents filed before July 1, 2015, is limited. Documents in several case types, domestic abuse and harassment cases among them, cannot be opened online. The courts say courthouse public access terminals give the most complete access."
          },
          {
            type: "paragraph",
            text: "South Carolina says some municipal court records are available in its public index, and that since January 1, 2026, the index no longer displays home addresses."
          },
          {
            type: "paragraph",
            text: "If a hearing matters, confirm the date, time, and courtroom with the clerk's office or with the defense lawyer."
          }
        ]
      },
      {
        id: "federal",
        heading: "Federal cases and PACER",
        blocks: [
          {
            type: "paragraph",
            text: "Federal case files are available through PACER, the federal courts' online system, or at the clerk's office where the case was filed."
          },
          {
            type: "paragraph",
            text: "PACER charges 12 cents a page, with a cap of $3.60 for a single document, and waives the bill for anyone who spends $40 or less in a quarter. Court opinions are free, and so is viewing records at a federal courthouse."
          }
        ]
      }
    ],
    related: ["what-happens-after-an-arrest", "how-to-read-a-jail-roster", "bail-vs-bond"],
    sources: [
      kingCourt,
      washingtonArFaq,
      glossary,
      iowaCourtsOnline,
      iowaCriminalFaq,
      mnMcro,
      mnAccessRecords,
      scCaseRecords,
      tnCourtClerk,
      ksCourts,
      texasLawLibrary,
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
      "Expect release to take hours. Clark County, Washington, gives two to four hours after bail is paid as a guideline, and Washington County, Minnesota, says it could take up to four to six hours to receive court updates, process, and release a person. If the person was moved to another agency instead, the property left behind has a pickup deadline in the counties that publish one.",
    keyPoints: [
      "In Clark County, Washington, bail has to be paid on every charge, and a charge marked no bail keeps the person in until a court appearance.",
      "Published estimates run to hours: two to four after bail is paid in Clark County, and up to four to six in Washington County, Minnesota.",
      "The jails in these examples release property to someone else only with the inmate's authorization. After a transfer, Tarrant County, Texas, allows 30 days to claim it and Clark County 60.",
      "Washington State's VINE service does not provide advance release notifications, Clark County's page says."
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
            text: "Another county, another state, or a probation office may also want the person, and [holds and detainers](/guides/jail-holds-and-detainers/) sets out what state law says in each case."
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
            text: "Washington County, Minnesota, says it could take up to four to six hours to receive court updates, process, and release people from its jail, and that people who are sentenced are generally released after 8:30 a.m. The Olmsted County, Minnesota, Sheriff says only that the wait for a detainee can sometimes be long."
          },
          {
            type: "paragraph",
            text: "A sentence end date can move. Clark County notes that good time or worker time adjusts it."
          }
        ]
      },
      {
        id: "property",
        heading: "Property and money",
        blocks: [
          {
            type: "paragraph",
            text: "Clark County says personal property taken at booking is returned when the person is released. Getting it out earlier, or after a transfer, takes the inmate's say-so in each of these jails:"
          },
          {
            type: "list",
            items: [
              "Clark County, Washington: during the first 72 hours, small items can be released to a person the inmate authorizes, who must show photo ID. After a transfer, property not collected within 60 days may be disposed of or donated.",
              "Tarrant County, Texas: only people sentenced to the state prison system may release property. The person they name has 30 days from the transfer date to claim it.",
              "Washington County, Arkansas: with the detainee's authorization, personal items are released to a person who comes to the detention center with photo ID.",
              "Washington County, Minnesota: single keys and money may be released if the inmate asks in writing. All other items have to be released at the same time."
            ]
          },
          {
            type: "paragraph",
            text: "Manitowoc County, Wisconsin, says people released from custody receive the balance of any funds remaining in their account."
          }
        ]
      },
      {
        id: "transfers",
        heading: "If the person was moved, and how to be told",
        blocks: [
          {
            type: "paragraph",
            text: "A roster entry can disappear because the person was handed to another agency. They may have gone to another county, the state prison system, federal custody, or immigration authorities, and [how to find someone in jail](/guides/find-someone-in-jail/) lists the search for each."
          },
          {
            type: "paragraph",
            text: "VINE is a notification service that the federal Office for Victims of Crime describes as giving custody status by phone, email, text, or app. Washington State's is run by the state's association of sheriffs and police chiefs, is open to anyone at no cost, and covers all city and county jails and the state prison system. Clark County's page states that it does not provide advance release notifications."
          }
        ]
      }
    ],
    related: ["bail-vs-bond", "jail-holds-and-detainers", "county-jail-vs-state-prison"],
    sources: [
      clarkRelease,
      washingtonMn,
      olmstedBail,
      clarkProperty,
      tarrantProperty,
      washingtonArFaq,
      manitowocMoney,
      ovcVine,
      clarkVine
    ],
    publishedOn: READ,
    reviewedOn: READ
  }
];
