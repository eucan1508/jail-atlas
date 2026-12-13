/**
 * Long-form jail guides. Every fact comes from an official county, sheriff, jailer, court, or state
 * page, listed under each section. Where the official pages leave something out or disagree, the
 * guide says so instead of filling the gap.
 */
export type JailGuideSource = Readonly<{ label: string; url: string }>;

export type JailGuideSection = Readonly<{
  id: string;
  heading: string;
  paragraphs: readonly string[];
  list?: readonly string[];
  sources: readonly JailGuideSource[];
}>;

export type JailGuide = Readonly<{
  facilityName: string;
  reviewedAt: string;
  /** ISO date of the review, for structured data. */
  reviewedIso: string;
  title: string;
  description: string;
  intro: readonly string[];
  sections: readonly JailGuideSection[];
  /** What the official pages do not say, so readers know to call. */
  notPublished: readonly string[];
}>;

const guides: Readonly<Record<string, JailGuide>> = {
  "texas/tom-green-county": {
    facilityName: "Tom Green County Detention Center",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Tom Green County Jail Guide: Visits, Mail, Money, and Bail",
    description:
      "How visiting, video visits, mail scanning, deposits, bail, property, and medication drop-off work at the Tom Green County Detention Center in San Angelo, from official county pages.",
    intro: [
      "The Tom Green County Detention Center is at 4382 N US Highway 277 in San Angelo and is run by the Tom Green County Sheriff's Office. The jail's main number is 325-659-6597. The Sheriff's Office itself is downtown at 222 W. Harris and keeps weekday office hours from 8 a.m. to 5 p.m.",
      "The Texas Commission on Jail Standards lists the jail's capacity at 552 beds. Its November 1, 2026 report counted 475 people held there.",
      "This guide collects the rules families ask about most, in the order they usually come up after an arrest."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting in person",
        paragraphs: [
          "Face-to-face visits are scheduled by the first letter of the inmate's last name. Sign up during the morning window (8:30 to 9:30 a.m.) or the evening window (6:30 to 7:30 p.m.) on that person's day. Visits run from 9 to 11 a.m. and from 7 to 9 p.m., and each one is limited to 20 minutes.",
          "Fill out a sign-up slip completely, take a seat, and wait for your number. Bring a valid driver's license, state ID card, or military ID. Visitors under 17 must come with an adult and can visit only in the evening. In the morning, up to four adults may visit; in the evening, four adults plus children, who must stay within arm's reach.",
          "Visitors who live out of town and have never visited the person before may come any day from 8 to 11 a.m., 1 to 4 p.m., or 6 to 8 p.m."
        ],
        list: [
          "Monday: last names A–E",
          "Tuesday: F–J",
          "Wednesday: K–O",
          "Thursday: P–R",
          "Friday: S–Z"
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "visit-rules",
        heading: "What to wear and what to leave in the car",
        paragraphs: [
          "The jail turns away visitors who do not follow its dress code. Shorts of any kind, sleeveless tops, see-through or tight clothing, and spandex are not allowed. Skirts and dresses must fall below the knee, and clothing with gang, alcohol, drug, or vulgar images is refused.",
          "Strollers, baby carriers, diaper bags, and purses stay in the car, though you may bring one diaper and one bottle for a small child. Food, drinks, cameras, and phones are not allowed, and every visitor can be searched.",
          "Breaking the rules costs visiting time. A first violation brings a 30-day restriction on both in-person and online visits, a second brings 60 days, and a third is permanent. Visits can also be canceled for lockdowns, work assignments, sick call, attorney visits, or housing moves."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "video",
        heading: "Video visits and phone calls",
        paragraphs: [
          "Video visits from home go through NCIC and cost $0.35 a minute. They are available every day from 6 to 11 a.m., 1 to 5 p.m., and 7 to 11:59 p.m. Schedule them on NCIC's site; NCIC's support line is 1-844-724-2076. The jail does not take responsibility for an online visit that fails to connect.",
          "During booking, people can make free calls within the local dialing area. After that, holding-cell phones are collect only. To block calls from the jail, call NCIC at 1-844-724-2076."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "money",
        heading: "Putting money on an account",
        paragraphs: [
          "Commissary orders are processed on Monday and delivered Tuesday through Friday, so money must be on the account by 10 p.m. Sunday to make that week's order.",
          "Care packages can be ordered through iCare. The county does not publish deposit limits or fees, so check the amount charged before you pay."
        ],
        list: [
          "Online or by phone through TouchPay: choose Tom Green, facility number 276903. Phone deposits use 866-204-1603 and take Visa or MasterCard.",
          "At the kiosk in the detention center lobby.",
          "By money order mailed to the jail, made out to “Inmate Trust Fund.”"
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "mail",
        heading: "Sending mail",
        paragraphs: [
          "Since December 15, 2023, personal mail does not go to the jail. It goes to a processing center that scans it and sends it to a kiosk in the person's cell: the inmate's name and SO number, Tom Green County Jail, PO Box 591, Longview, Texas 75606.",
          "Each letter can be at most 8.5 by 11 inches and five pages, and only the front of each page is scanned. Anything longer, or anything written on the back, is returned. Include one photo at most; a letter with more than one is sent back whole. Originals are kept for 30 days and then destroyed.",
          "Legal and medical mail still goes to the jail itself. Magazines, bulk mail, and books are not accepted at either address. Newspapers go to 4382 N. US Hwy 277, San Angelo, TX 76905, with the person's name and SO number.",
          "Further down the same page, a sample envelope still shows the San Angelo address for ordinary letters. The scanning rules are newer, so use the Longview box for personal mail."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "bail",
        heading: "Posting bail",
        paragraphs: [
          "A cash bond has to be paid in full, in the exact amount, at the bonding window in the detention center lobby. Anything over $5,000 must be a cashier's check. The lobby kiosk also takes cash, credit cards, and debit cards. The money is returned only after the case ends and the judge orders it released.",
          "A surety bond is posted through a bail bond company approved by the Tom Green County Bail Bond Board, which charges its own fee. The county posts the list of approved companies on its Bail Bond Board page.",
          "The Sheriff's Office does not publish bonding-window hours, so call 325-659-6597 before you go."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          },
          {
            label: "Tom Green County Bail Bond Board",
            url: "https://www.tomgreencountytx.gov/page/bb.BailBondBoard"
          }
        ]
      },
      {
        id: "property",
        heading: "Picking up property or money",
        paragraphs: [
          "A person in custody can release personal property to someone outside, either while held or after being moved to another agency. They must sign a release first that names who will pick it up. They may also release money from their account to someone once every 30 days. Call the jail's bookkeeper before you come to make sure the release has been approved, and bring a state-issued photo ID."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "medical",
        heading: "Medication and glasses",
        paragraphs: [
          "Shannon Medical Center provides health care in the jail, and staff will not share a person's medical information. Prescription medication must be current and in its original container, and some drugs are not accepted. Call the medical department at 325-659-6434 before dropping anything off.",
          "Prescription glasses without tinted lenses may be dropped off at the person's request, but cases are not accepted. Leave medication and glasses at the information window in the lobby."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Information",
            url: "https://www.tomgreencountysheriff.org/jail-information"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts and case lookup",
        paragraphs: [
          "Felony cases are heard in the 51st, 119th, 340th, and 391st District Courts at the Tom Green County Courthouse, 112 W. Beauregard. The District Clerk's felony department answers at 325-659-6582.",
          "Misdemeanors go to the County Courts at Law. The County Clerk's criminal department is at 124 West Beauregard and answers at 325-659-6555, Monday through Thursday from 7:30 a.m. to 4:15 p.m. In the County Court at Law, cases for people held in jail are set on Tuesdays at 9 a.m., except during jury weeks.",
          "Both clerks link the county's Odyssey records search, where you can look up a case and its upcoming settings."
        ],
        sources: [
          {
            label: "Tom Green County District Courts",
            url: "https://www.tomgreencountytx.gov/page/dc.DistrictCourtHome"
          },
          {
            label: "Tom Green County Clerk, Criminal Department",
            url: "https://www.tomgreencountytx.gov/page/cck.criminal"
          },
          {
            label: "Tom Green County Court at Law",
            url: "https://www.tomgreencountytx.gov/page/ccl.Homepage"
          }
        ]
      },
      {
        id: "programs",
        heading: "Chaplaincy",
        paragraphs: [
          "A non-denominational jail ministry holds weekly religious services and classes and gives out Bibles for free. It also offers correspondence courses, counseling, and a pen-pal program. After confirming a death in the immediate family, the chaplain can tell the person in custody."
        ],
        sources: [
          {
            label: "Tom Green County Sheriff's Office, Jail Ministry",
            url: "https://www.tomgreencountysheriff.org/jail-ministry"
          }
        ]
      }
    ],
    notPublished: [
      "Bonding-window and lobby hours",
      "Deposit limits and fees",
      "Phone account setup and call rates",
      "How to request jail or arrest records"
    ]
  },

  "kentucky/grayson-county": {
    facilityName: "Grayson County Detention Center",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Grayson County Detention Center Guide: Visits, Bonds, Property, and Programs",
    description:
      "Visiting days, bond rules, property drop-off, phone calls, deposits, fees, GED classes, and court contacts for the Grayson County Detention Center in Leitchfield, Kentucky.",
    intro: [
      "The Grayson County Detention Center in Leitchfield is run by the Grayson County Jailer, an elected office separate from the Sheriff. The main facility for men is at 320 Shaw Station Rd. (270-259-3636). The women's facility is next door at 300 Shaw Station Road (270-971-2072), and an annex is at 203 S Heyser Dr. (270-259-8160).",
      "The Kentucky Department of Corrections lists the jail at 536 beds. On November 25, 2026 it held 704 people, most of them federal inmates.",
      "All times the jail posts are Central time."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting days",
        paragraphs: [
          "Visits last 15 minutes. At the main and women's facilities, county and state inmates have visits on Wednesday and Saturday, and federal inmates on Friday and Sunday, from 8:30 to 10:30 a.m. and 12:30 to 3 p.m.",
          "At the annex, window visits are on Thursdays after 3:30 p.m., Saturdays, and Sundays, and contact visits are on Saturdays.",
          "The jail does not post how families sign up for a visit, ID rules, a dress code, or rules for children. Call 270-259-3636 before your first visit."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Contact",
            url: "https://gcdetention.com/contact-us/"
          },
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          }
        ]
      },
      {
        id: "attorneys",
        heading: "Attorney visits and video conferences",
        paragraphs: [
          "Attorneys may visit any day of the week. Video conferences are booked by email at video@gcdetention.com, and first-time users send a driver's license, bar card, and their agency. Same-day conferences are not available, and documents sent in are returned the next business day."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          }
        ]
      },
      {
        id: "bonds",
        heading: "Which bonds the jail accepts",
        paragraphs: [
          "The jail works with the Grayson County Circuit Clerk under a cooperative agreement. It accepts District and Circuit release-on-recognizance (ROR) bonds at any time. After the Circuit Clerk's office closes, it also accepts District and Circuit cash bonds.",
          "The jail does not take surety bonds or partially secured bonds. Those are posted at the Circuit Clerk's office during business hours. After hours and on weekends, the jail may contact the Circuit Clerk for approval, but the Clerk makes the final decision.",
          "The Circuit Clerk's office is in the Grayson County Judicial Center, 500 Carroll Gibson Blvd., Leitchfield. It is open Monday through Friday, 8 a.m. to 4 p.m., at 270-259-3040, and accepts cash, check, or money order."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          },
          {
            label: "Kentucky Court of Justice, Grayson County",
            url: "https://www.kycourts.gov/Courts/County-Information/Pages/Grayson.aspx"
          }
        ]
      },
      {
        id: "phones",
        heading: "Phone calls",
        paragraphs: [
          "Combined Public Communications (CPC) runs the phones; its number is 1-877-570-4268. People who were just booked can make a reasonable number of local or collect calls to a lawyer or family member, usually within an hour of arrival, until one call goes through.",
          "Every permanent housing unit except isolation has phones in the cells. People in isolation get at least one call of five minutes or more each week. Calls are monitored and may be recorded, and phones can be turned off for security."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          }
        ]
      },
      {
        id: "money",
        heading: "Deposits and the fees taken from them",
        paragraphs: [
          "Money can go on an account through the JailATM kiosk at the jail, online through JailATM, or by postal money order mailed to “Inmate Accounts” in an envelope with nothing else in it.",
          "Plan for fees taken from the account. The jail may take up to half of any deposit for older debts. A nurse visit costs $10, a drug test costs $20 and can be ordered at any time, and doctor, hospital, dental, eye, and pharmacy bills are charged to the person in custody."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          }
        ]
      },
      {
        id: "mail-property",
        heading: "Mail, photos, and clothing",
        paragraphs: [
          "All mail except legal mail is opened and searched. Do not send paper, stamps, envelopes, pens, pencils, stickers, musical or recordable cards, whiteout, perfume, crayon, or large envelopes. Anything with an odd smell or texture is destroyed. The jail does not post a full mailing address format; call to confirm before you send.",
          "Photos are not allowed inside letters. The jail does accept up to 10 photos as property, each no larger than 5 by 7 inches, with no photocopies, Polaroids, or nude images.",
          "Property is accepted by mail or at the bonding window during the first 14 days after someone is booked. Bring it Monday through Friday, 8 a.m. to 3 p.m., to the bonding window, never the visitation desk. Packages must show a name and address that can be verified, and packages shipped from Amazon, Walmart, or other retailers are returned unopened."
        ],
        list: [
          "1 plain wedding band",
          "Up to 10 photos, 5×7 or smaller",
          "3 white T-shirts without pockets",
          "5 pairs of white socks and 5 pairs of white underwear",
          "2 sets of white thermal long johns"
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          },
          {
            label: "Grayson County Detention Center, Allowable Items",
            url: "https://gcdetention.com/grayson-county-detention-centers-allowable-items/"
          }
        ]
      },
      {
        id: "release",
        heading: "Property after release",
        paragraphs: [
          "Extra property taken at intake, and all property left at release, must be picked up or mailed out within 30 days or it is destroyed."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Allowable Items",
            url: "https://gcdetention.com/grayson-county-detention-centers-allowable-items/"
          }
        ]
      },
      {
        id: "programs",
        heading: "GED, work release, and weekend sentences",
        paragraphs: [
          "GED classes run every day with help from the Grayson County Board of Education and a full-time teacher. About 60 people a year earn the credential. Those who already have a diploma or GED can take WorkKeys, and local churches lead religious programs.",
          "The jail runs work release and weekender programs for people sentenced to them. A weekend costs $35. Work release costs $85 for the first weekend, which includes a drug test, and then $27.50 a day, which includes housing. An approved work schedule is required before booking."
        ],
        sources: [
          {
            label: "Grayson County Detention Center, Jail Programs",
            url: "https://gcdetention.com/jail-programs/"
          },
          {
            label: "Grayson County Detention Center, Services",
            url: "https://gcdetention.com/posting-bonds/"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts and records",
        paragraphs: [
          "According to the state court system, the Circuit criminal docket meets on the first and third Tuesday at 1 p.m., and District criminal court meets on Wednesday at 9 a.m. The jail's own page lists District Court on Thursday, so confirm the day with the Circuit Clerk at 270-259-3040. Kentucky's online court docket shows upcoming dates.",
          "The Grayson County Sheriff's Office, a separate office from the jail, takes written Open Records Act requests at OpenRecords@gcsheriff.net and answers in writing within five business days. It does not run local arrest or criminal history checks for the public."
        ],
        sources: [
          {
            label: "Kentucky Court of Justice, Grayson County",
            url: "https://www.kycourts.gov/Courts/County-Information/Pages/Grayson.aspx"
          },
          {
            label: "Grayson County Sheriff's Office, Open Records",
            url: "https://www.gcsheriff.net/openrecords.html"
          }
        ]
      }
    ],
    notPublished: [
      "How families schedule a visit, ID rules, dress code, and rules for children",
      "The mailing address format for personal mail",
      "Phone account setup and rates",
      "Payment forms the jail accepts for cash bonds",
      "Medication drop-off rules"
    ]
  },

  "north-carolina/catawba-county": {
    facilityName: "Catawba County Detention Facility",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Catawba County Detention Facility Guide: Visits, Mail Scanning, Money, and Court",
    description:
      "How on-site and tablet visits, mail scanning, deposits, property pickup, medication, pretrial release, and court contacts work at the Catawba County Detention Facility in Newton, NC.",
    intro: [
      "The Catawba County Detention Facility sits on the county government campus in Newton and is run by the Catawba County Sheriff's Office. The jail opened in 1980 with 83 beds, grew in 2007, and since a 2021 expansion it holds up to 579 people. About 100 people work there.",
      "The detention facility's number is 828-465-8999, and the Sheriff's Office main line is 828-464-5241. The county lists the campus as Government Drive, Building E, Newton, NC 28658, and its mailing box as P.O. Box 385."
    ],
    sections: [
      {
        id: "visiting",
        heading: "On-site visits",
        paragraphs: [
          "Visits are booked through Pay-tel at least one day ahead. On-site visits run in time slots between 8 a.m. and 9 p.m.; which slots are open depends on where the person is housed. Each person in custody gets one 15-minute on-site visit a week. Bring a photo ID, and arrive on time: missing your slot forfeits that week's visit."
        ],
        sources: [
          {
            label: "Catawba County Sheriff's Office, Detention General Information",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
          }
        ]
      },
      {
        id: "remote",
        heading: "Tablet visits from home",
        paragraphs: [
          "Remote visits by tablet are also set up through Pay-tel and are available between 6 a.m. and 9:45 p.m., again depending on housing. They are billed by the minute, each session can last up to 30 minutes, and there is no limit on sessions during allowed hours. The county says the rules are strictly enforced.",
          "Attorneys create a Pay-tel account and then call 828-465-8999 to request confidential status; staff may ask for a bar card or other proof. After approval, the same scheduling rules apply."
        ],
        sources: [
          {
            label: "Catawba County Sheriff's Office, Detention General Information",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail goes to a scanning center",
        paragraphs: [
          "Personal mail is scanned and read on the tablets. Address it to the person's name and inmate ID, Catawba County Detention Facility, Facility ID 5029, PO Box 18247, Greensboro, NC 27419. The envelope needs a full return address with the sender's first and last name; mail that cannot be read is not scanned or returned, and mail without enough postage is refused.",
          "Letters, typed pages, photos, drawings, and greeting cards are fine. Polaroids, glitter, glue, tape, anything three-dimensional, electronics, newspapers, magazines, books, and packages are not. Do not send original documents such as a birth certificate or Social Security card, or photos you cannot replace; they are not returned. Staff screen mail for threats and coded writing, and flagged mail can be sent to law enforcement.",
          "Legal mail goes to the jail instead: the person's name and ID, Catawba County Detention Facility, P.O. Box 385, Newton, NC 28658. Mark it “Legal Mail.” It is opened in front of staff and limited to 10 letter-size pages per envelope."
        ],
        sources: [
          {
            label: "Catawba County Sheriff's Office, Detention General Information",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
          }
        ]
      },
      {
        id: "money",
        heading: "Money, commissary, and phones",
        paragraphs: [
          "Deposits can be made in cash at the lobby, at the lobby machine with cash or a card, online through JailPack Store (which also takes commissary orders), or by USPS or bank money order mailed to Catawba County Detention, Attn: Trust Funds, P.O. Box 385, Newton, NC 28658. Never send money to the mail scanning center.",
          "Phone service also runs through Pay-tel, where families set up calling accounts. The tablets carry scanned mail and free reading material. A phone in the lobby lets people who were just released call for a ride."
        ],
        sources: [
          {
            label: "Catawba County Sheriff's Office, Detention General Information",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
          }
        ]
      },
      {
        id: "property-medical",
        heading: "Property pickup, medication, and glasses",
        paragraphs: [
          "Property can be picked up between 9 a.m. and noon, after the person in custody signs a release. Money and clothing on the person's account are not released this way. People finishing a sentence are told their release date, but the exact time can vary.",
          "Visitors may bring medication in its original containers and prescription glasses. Books cannot be dropped off at the front desk or mailed in."
        ],
        sources: [
          {
            label: "Catawba County Sheriff's Office, Detention General Information",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
          }
        ]
      },
      {
        id: "release",
        heading: "How release conditions are set",
        paragraphs: [
          "A magistrate sets the first conditions of release after an arrest. The Sheriff's Office lists the magistrate's office at 828-695-6119 in Newton and 828-327-9093 in Hickory; call there to ask whether bond has been set and how it can be posted. The Sheriff's pages do not explain where or how to pay a bond.",
          "Since January 1, 2026, a person arrested on a felony indictment has a first appearance at the next Superior Court criminal session. Someone arrested before noon on the last business day of the week appears the following week, if court is in session."
        ],
        sources: [
          {
            label: "Catawba County Sheriff's Office, Detention General Information",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
          },
          {
            label: "Administrative Order on First Appearances in Felony Cases (NC Judicial Branch)",
            url: "https://www.nccourts.gov/assets/documents/local-rules-forms/25R1486%20%28First%20Appearances%20in%20Felony%20Cases%29.pdf"
          }
        ]
      },
      {
        id: "courts",
        heading: "Court and records",
        paragraphs: [
          "Criminal cases are heard at the Catawba County Justice Center, 100 Government Drive, Newton, open weekdays from 8:30 a.m. to 5 p.m. with free parking. The Clerk of Superior Court's criminal desk answers at 828-695-6102. North Carolina's eCourts portal shows case details, and the state court calendar shows upcoming dates.",
          "Court fines and fees, but not bonds, can be paid at the courthouse cashier or the satellite office at 111 Main Avenue NE in Hickory. In person the court takes cash, cards (with a fee), money orders, and certified checks, but not personal checks.",
          "For Sheriff's Office reports, email Records@CatawbaCountyNC.gov with as much detail about the incident as you have, or call 828-465-8300."
        ],
        sources: [
          {
            label: "NC Judicial Branch, Catawba County Justice Center",
            url: "https://www.nccourts.gov/locations/catawba-county/catawba-county-justice-center"
          },
          {
            label: "Catawba County Clerk of Court",
            url: "https://www.catawbacountync.gov/county-services/clerk-of-court/"
          },
          {
            label: "Catawba County Sheriff's Office, Records Division",
            url: "https://www.catawbacountync.gov/county-services/sheriffs-office/divisions/records/"
          }
        ]
      }
    ],
    notPublished: [
      "Lobby hours",
      "Visitor dress code, rules for children, and how many people may visit",
      "Per-minute prices for tablet visits, calls, and deposits",
      "Where and when to post a cash or surety bond",
      "Programs such as GED or religious services inside the jail"
    ]
  },

  "ohio/lake-county": {
    facilityName: "Lake County Adult Detention Facility",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Lake County Jail Guide (Ohio): Visits, Mail, Medication, Bond, and Programs",
    description:
      "Visiting schedules, dress code, mail scanning, deposits, medication rules, bond posting, property release, and programs at the Lake County Adult Detention Facility in Painesville, Ohio.",
    intro: [
      "The Lake County Adult Detention Facility is a five-story building at 104 East Erie Street in Painesville. The Lake County Sheriff's Office Corrections Division runs it. It opened in January 1990 with room for 353 people and has at times held more than 400, including about 95 women a day on average.",
      "The main number is 440-350-5601. For bond questions, call 440-350-5602."
    ],
    sections: [
      {
        id: "visiting",
        heading: "In-person visiting schedule",
        paragraphs: [
          "Visits are non-contact and split by housing. Each person gets two 15-minute visits a week, which can be combined into one 30-minute visit. Visitors must be on the person's approved list, which is set at booking and changed by request form. Arrive at least 15 minutes before the visiting period ends.",
          "Bring a driver's license or state ID; passports are not accepted. Only one visitor per inmate is allowed in the visiting area at a time. Lockers are in the lobby, and everyone passes through a metal detector. Visitors who travel 100 miles or more one way can usually get 15 extra minutes, but not beyond the weekly limit."
        ],
        list: [
          "Men: Monday, Tuesday, Thursday, and Friday, 1 to 2:30 p.m. and 6 to 8 p.m.; Sunday 8 to 10:30 a.m., 1 to 2:30 p.m., and 6 to 8 p.m.",
          "Women: Wednesday, 1 to 2:30 p.m. and 6 to 8 p.m.; Saturday 8 to 10:30 a.m., 1 to 2:30 p.m., and 6 to 8 p.m."
        ],
        sources: [
          {
            label: "Lake County Sheriff's Office, Inmate Visiting",
            url: "https://www.lakecountyohio.gov/sheriff/inmate-visiting/"
          },
          {
            label: "Lake County Jail Visitation Schedules (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151010/2023-Jail-Visitation-Schedules.pdf"
          }
        ]
      },
      {
        id: "children",
        heading: "Visits with children",
        paragraphs: [
          "Visitors must be 18 or older, with one exception. After a person has been held for 60 days in a row, they may have one 15-minute non-contact visit with each of their minor children, including stepchildren and adopted children, and another every 60 days after that. These visits are on Saturdays from 8 a.m. to noon. One child at a time comes in with an immediate family member over 18, and the county's schedule asks for the child's birth certificate."
        ],
        sources: [
          {
            label: "Lake County Jail Visitation Schedules (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151010/2023-Jail-Visitation-Schedules.pdf"
          }
        ]
      },
      {
        id: "dress",
        heading: "Dress code and what not to bring",
        paragraphs: [
          "Clothing that shows the chest, midriff, or buttocks is not allowed, and neither is anything more than two inches above the knee. Sheer or tight clothing, leggings, sleeveless dresses, and tank, halter, or spaghetti-strap tops are also refused. You must wear shoes, and house slippers are not allowed. Changing clothes inside the visiting area ends the visit.",
          "Leave tobacco, gum, food, drinks, purses, cameras, phones, smart watches, jackets, coats, hats, and gloves in the locker or car. Bringing a weapon, drugs, alcohol, cash, or a phone to someone in custody is a crime under Ohio law."
        ],
        sources: [
          {
            label: "Lake County Sheriff's Office, Visiting Attire",
            url: "https://www.lakecountyohio.gov/sheriff/visiting-attire-2/"
          }
        ]
      },
      {
        id: "phones",
        heading: "Video visits, calls, and messages",
        paragraphs: [
          "The jail also offers video visits, which the county's documents list under the ConnectNetwork service, daily from 8 to 10 a.m. and 11 a.m. to 2:45 p.m. Evening hours differ between documents, so check when you book.",
          "The Corrections Division page currently names SmartInmate as the phone provider. An older FAQ still names GTL, so set up your account with the provider the jail confirms. To block calls from the jail, call 440-350-5602 and ask for a supervisor. Staff pass on messages only in a verified emergency, such as a death or hospitalization."
        ],
        sources: [
          {
            label: "Lake County Sheriff's Office, Corrections Division",
            url: "https://www.lakecountyohio.gov/sheriff/corrections-division/"
          },
          {
            label: "Lake County Jail Frequently Asked Questions (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/2023-Jails-Most-Frequently-Asked-Questions.pdf"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail and money",
        paragraphs: [
          "Personal mail is scanned by Smart Communications and delivered on tablets and kiosks. Address letters, postcards, and cards to: Lake County Adult Detention Facility, the inmate's name and ID number, PO Box 9137, Seminole, FL 33775-9137. Personal mail sent to the jail itself is returned. After release, people can download their mail and photos for free from SmartInmate.",
          "Legal mail, court papers, and money orders go to 104 E. Erie St., Painesville, OH 44077. Money can also be deposited at the kiosks in the jail lobby. Personal checks are not accepted.",
          "Commissary is ordered once a week on the tablet and usually arrives on Friday. People who cannot afford commissary get a weekly kit with envelopes, a pen, paper, and basic hygiene items. The jail accepts no items from family, except prescription medication and, for someone going to trial, one set of court clothes."
        ],
        sources: [
          {
            label: "Lake County Inmate Mail Change notice (2021)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2021/12/30151102/Inmate-Mail-Change-August-2021.pdf"
          },
          {
            label: "Lake County Jail Frequently Asked Questions (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/2023-Jails-Most-Frequently-Asked-Questions.pdf"
          }
        ]
      },
      {
        id: "medical",
        heading: "Medication",
        paragraphs: [
          "The jail has a doctor, nurses, a dentist, a mental health counselor, and a psychiatrist. It supplies over-the-counter medicine itself, so do not bring any. Prescriptions need a legible pharmacy label and must have been filled within the last 30 days.",
          "Some drugs, including opioids, benzodiazepines, sleep aids, muscle relaxants, and ADHD medication, are held for the jail physician to review. People going through opioid withdrawal are evaluated under the jail's medication-assisted treatment program. Diabetics should not bring meters, strips, lancets, or syringes. Medication is returned at release. Questions go to the medical department at 440-350-5601."
        ],
        sources: [
          {
            label: "Lake County Jail Medication Guidelines (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151008/2023-Medication-Guidelines.pdf"
          }
        ]
      },
      {
        id: "bond",
        heading: "Bond and release",
        paragraphs: [
          "Bond is set by the court. Call 440-350-5602 to learn the amount and whether it can be paid at the jail. The jail takes bond only on new misdemeanor charges from Painesville Municipal Court, Willoughby Municipal Court, or Timberlake police, where the arresting officer set a cash bond. After the first court appearance, bond is paid at the court.",
          "Painesville Municipal Court, 7 Richmond St. (440-392-5901), takes cash, cashier's checks, debit and credit cards, and money orders. It is open Monday to Wednesday from 8 a.m. to 4 p.m. and Thursday and Friday until 3:30 p.m. Willoughby Municipal Court, 4000 Erie St. (440-953-4150), takes cash or credit cards weekdays from 8 a.m. to 4 p.m. After 4 p.m., post at the arresting police department.",
          "There are no set release hours. Once bond is paid, release can take anywhere from minutes to hours. People finishing a sentence are released at the same time of day they were booked."
        ],
        sources: [
          {
            label: "Lake County Jail Frequently Asked Questions (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/2023-Jails-Most-Frequently-Asked-Questions.pdf"
          },
          {
            label: "Painesville Municipal Court, Bond Posting",
            url: "https://painesvillemunicipalcourt-ohio.gov/pdf/bondPosting-20250512.pdf"
          },
          {
            label: "Willoughby Municipal Court, Criminal and Traffic",
            url: "https://www.willoughbycourt.com/criminal-traffic-division/"
          }
        ]
      },
      {
        id: "property",
        heading: "Releasing property",
        paragraphs: [
          "To release property to someone outside, the person in custody fills out an Inmate Transaction and Request Form naming that person and the items. They cannot release the clothes they need to leave in. When someone is sent to prison, all their property must be picked up within 30 days, and the jail does not announce transport dates."
        ],
        sources: [
          {
            label: "Lake County Jail Frequently Asked Questions (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/2023-Jails-Most-Frequently-Asked-Questions.pdf"
          }
        ]
      },
      {
        id: "programs",
        heading: "Programs",
        paragraphs: [
          "The Sheriff's Office lists AA and NA meetings, GED classes, a library, religious services and Bible study, mental health services, and a court-ordered Jail Treatment Program that has run since 1993. It also lists WITTS, a program for women, along with parenting classes, trustee jobs, community service, and work release.",
          "Work and school release requires a court sentence. Proof of employment is due within three days, and the person pays 20 percent of net pay or $50 a day toward their stay."
        ],
        sources: [
          {
            label: "Lake County Sheriff's Office, Inmate Programming",
            url: "https://www.lakecountyohio.gov/sheriff/inmate-programming/"
          },
          {
            label: "Lake County Work/School Release Rules (2023)",
            url: "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/Work-School-Release-Rules-2023.pdf"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts and records",
        paragraphs: [
          "Felonies go to the Lake County Court of Common Pleas, 47 North Park Place, Painesville. The Clerk of Courts Legal Division is at 25 North Park Place (440-350-2657, weekdays 8 a.m. to 4:30 p.m.) and runs an online records search. Misdemeanors go to the Mentor, Painesville, or Willoughby municipal courts.",
          "The Sheriff's Office handles public records requests through its Administrative Support Services Division. Its posted fee schedule lists 25 cents a page and $75 an hour for video, capped at $750 per video and paid up front."
        ],
        sources: [
          {
            label: "Lake County Clerk of Courts, Legal Division",
            url: "https://www.lakecountyohio.gov/coc/legal-division/"
          },
          {
            label: "Lake County Sheriff's Office, Public Records Rules and Schedule",
            url: "https://www.lakecountyohio.gov/sheriff/document/public-records-request-rules-and-schedule-1-pdf/"
          }
        ]
      }
    ],
    notPublished: [
      "Online or phone deposit options, limits, and fees",
      "Which phone provider is current (the county's pages disagree)",
      "Rules for photos and books in mail",
      "Property pickup and lobby hours"
    ]
  },

  "ohio/clermont-county": {
    facilityName: "Clermont County Jail",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Clermont County Jail Guide: Mail, Phones, Deposits, Bond, and Records",
    description:
      "How mail, photos, phone calls, deposits, visiting, bond posting, and records requests work at the Clermont County Jail in Batavia, Ohio, from Sheriff's Office and court pages.",
    intro: [
      "The Clermont County Jail is at 4700 East Filager Road in Batavia, beside the Municipal Courthouse and the Sheriff's Office, about two miles north of Batavia off State Route 222. The Clermont County Sheriff's Office runs it with about 100 staff.",
      "The jail has a 128-cell maximum-security core, opened in 1986 and renovated in 2003, and a 192-bed medium-security wing added in 2006. It books about 7,000 people a year and holds about 300 on an average day.",
      "Call 513-732-7540 for inmate information. The Sheriff's 24-hour administrative line is 513-732-7500. Mail and money for the jail go to Filager Road. The Sheriff's Office itself, including public records, is at 4470 State Route 222."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting",
        paragraphs: [
          "The jail has no open visiting. Visit days depend on where the person is housed. The person in custody schedules the visit with jail staff and tells their visitor the day and time; staff are not allowed to give out anyone's visiting schedule."
        ],
        sources: [
          {
            label: "Clermont County Sheriff's Office, Corrections FAQ",
            url: "https://clermontsheriff.org/corrections-frequently-asked-questions"
          }
        ]
      },
      {
        id: "phones",
        heading: "Phone calls",
        paragraphs: [
          "Everyone gets two free local calls at booking. After that, the housing units have collect phones. Combined Public Communications runs the system (859-441-5554) and handles billing, problems, and call blocking.",
          "People in custody can buy prepaid calling cards for $2, $5, $10, or $20 from commissary, and families can buy $5, $10, or $20 cards at the kiosk in the south lobby. Direct-pay accounts are set up through InmateSales. The Sheriff's FAQ lists local calls at 10 cents a minute prepaid, or a $2 flat charge direct-pay or collect. Staff pass on messages only in a verified family emergency."
        ],
        sources: [
          {
            label: "Clermont County Sheriff's Office, Corrections FAQ",
            url: "https://clermontsheriff.org/corrections-frequently-asked-questions"
          }
        ]
      },
      {
        id: "money",
        heading: "Money for commissary",
        paragraphs: [
          "Jail staff cannot take money. Deposits are made online by card through Access Corrections, by phone at 1-866-345-1884, at the kiosk in the main lobby with cash or a card, or by USPS money order with the person's name on it, mailed to them c/o Clermont County Jail, 4700 East Filager Road, Batavia, OH 45103.",
          "The jail provides food, clothing, and hygiene items. The account covers snacks, phone cards, and magazines."
        ],
        sources: [
          {
            label: "Clermont County Sheriff's Office, Corrections FAQ",
            url: "https://clermontsheriff.org/corrections-frequently-asked-questions"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail is scanned",
        paragraphs: [
          "Personal mail goes to a scanning service: the person's name and inmate ID, Clermont County Jail, OH, PO Box 76550, Highland Heights, KY 41076. Mail sent to any other address is rejected. Include a return address, keep everything letter size or smaller, and use paper that can go through a scanner. Mail that breaks the rules is destroyed.",
          "Photos are the only enclosure allowed: up to 10 per envelope, printed on photo paper. Internet printouts and provocative pictures are destroyed. Stamps, blank envelopes, stationery, cash, checks, labels, stickers, homemade or musical cards, colored paper or envelopes, glitter, crayon, colored ink, raised decorations, and glue or white-out are all refused.",
          "Legal mail and money orders go to the jail itself: the person's name and ID, Clermont County Jail, 4700 Filager Rd, Batavia, OH 45103. Certified mail that needs the person's signature, and mail with postage due, is returned."
        ],
        sources: [
          {
            label: "Clermont County Jail, Digital Jail Document Instructions (October 2026)",
            url: "https://clermontsheriff.org/media/JailCorrections/Clermont%20County%20Jail%2C%20OH%20-%20Digital%20Jail%20Document%20Instructions_%20Version_%2010-29-2026.pdf"
          }
        ]
      },
      {
        id: "bond",
        heading: "Posting bond",
        paragraphs: [
          "The Clermont County Municipal Court Clerk, at 4430 State Route 222, processes bond postings. Bond can be posted Monday through Friday from 8 a.m. to 4:30 p.m. and Saturday and Sunday from 7 a.m. to 4 p.m. The clerk takes credit cards, cash, checks, and money orders made out to “Clermont County Municipal Court.” The drop box out front takes payments only, not bonds.",
          "For the bond amount, call the clerk's bond information line at 513-732-8006. The Sheriff's FAQ also points families to the jail's inmate search for charges, court dates, and bond."
        ],
        sources: [
          {
            label: "Clermont County Municipal Court Clerk, Criminal Division",
            url: "https://municipalclerk.clermontcountyohio.gov/criminal-division/"
          },
          {
            label: "Clermont County Municipal Court Clerk, Locations and Hours",
            url: "https://municipalclerk.clermontcountyohio.gov/locations/"
          }
        ]
      },
      {
        id: "release",
        heading: "Release, property, and medical items",
        paragraphs: [
          "VINE sends free alerts when someone is released, at 800-770-0192 or through the VINE website. When someone is moved to a state prison, their personal property usually does not go with them, and they can ask family to pick it up.",
          "The only items the jail accepts from outside are medically necessary devices such as prosthetics, contact lenses, and glasses."
        ],
        sources: [
          {
            label: "Clermont County Sheriff's Office, Corrections FAQ",
            url: "https://clermontsheriff.org/corrections-frequently-asked-questions"
          }
        ]
      },
      {
        id: "programs",
        heading: "Programs",
        paragraphs: [
          "The jail offers AA, non-denominational religious services, adult basic education and GED classes, and alcohol and drug education. Low-risk inmates can work in the kitchen, on cleaning crews, or in landscaping through the Sheriff's Trustee Program."
        ],
        sources: [
          {
            label: "Clermont County Sheriff's Office, Corrections",
            url: "https://clermontsheriff.org/corrections"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts and records",
        paragraphs: [
          "Felony cases are handled by the Common Pleas Clerk of Courts at 270 East Main Street, Batavia. Its information desk (513-732-7130) is open weekdays from 7:30 a.m. to 4 p.m. Misdemeanor and traffic cases go through the Municipal Court Clerk at 4430 State Route 222. Each clerk has its own online case search.",
          "The Sheriff's Office takes public records requests online through NextRequest, by phone at 513-732-7555, by email at sheriffpublicrecords@clermontcountyohio.gov, or in person at 4470 State Route 222 on weekdays from 8 a.m. to 4 p.m. Records sent electronically are free, except video. The first 20 printed pages are free, and video costs $10 plus $50 an hour of footage, up to $750."
        ],
        sources: [
          {
            label: "Clermont County Common Pleas Clerk, Locations",
            url: "https://commonpleasclerk.clermontcountyohio.gov/locations/"
          },
          {
            label: "Clermont County Sheriff's Office, Public Records Request",
            url: "https://clermontsheriff.org/public-records-request"
          }
        ]
      }
    ],
    notPublished: [
      "Visiting hours, ID rules, dress code, and rules for children",
      "Tablet or electronic messaging",
      "Deposit limits and fees",
      "Medication rules and property pickup hours"
    ]
  },

  "iowa/woodbury-county": {
    facilityName: "Woodbury County Jail",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Woodbury County Jail Guide: Video Visits, Mail, Deposits, Bond, and Court",
    description:
      "Front desk hours, video visiting times, mail scanning, deposits, book day, bond posting, and court contacts for the Woodbury County Jail at the Law Enforcement Center in Sioux City, Iowa.",
    intro: [
      "The Woodbury County Jail is inside the Law Enforcement Center at 3701 28th Street in Sioux City, which was completed in 2024. The Woodbury County Sheriff's Office runs it. It holds up to 498 people, both awaiting trial and sentenced, along with federal prisoners held under a U.S. Marshals Service contract.",
      "The jail and bond line is 712-279-6040, and the Sheriff's 24-hour non-emergency line is 712-279-6510. The jail front desk is open from 8 to 11 a.m. and again from 12:30 p.m., closing at 3:30 p.m. Monday through Thursday and at 3:15 p.m. on Friday."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Video visiting at the Law Enforcement Center",
        paragraphs: [
          "Visits are by video, Monday through Friday, with no visits on holidays. Check in with Jail Administration during the check-in window for the block you want.",
          "People who were recently arrested themselves must wait before visiting: 90 days after an arrest for a serious or aggravated misdemeanor, and one year after a felony arrest. After a simple misdemeanor arrest, they can visit the next day."
        ],
        list: [
          "Morning visits 10 to 11 a.m.; check in 9:45 to 10:25 a.m.",
          "Afternoon visits 12:30 to 3:15 p.m.; check in noon to 2:40 p.m."
        ],
        sources: [
          {
            label: "Woodbury County Sheriff's Office, Jail Division",
            url: "https://www.woodburycountyiowa.gov/sheriff/jail/"
          }
        ]
      },
      {
        id: "phones",
        heading: "Phone calls",
        paragraphs: [
          "All calls from the jail are collect calls through NCIC. To set up an account so calls can reach you, call NCIC at 1-800-943-2189."
        ],
        sources: [
          {
            label: "Woodbury County Sheriff's Office, Jail Division",
            url: "https://www.woodburycountyiowa.gov/sheriff/jail/"
          }
        ]
      },
      {
        id: "money",
        heading: "Money and property",
        paragraphs: [
          "Jail Administration no longer takes money. Deposits go through the ATM in the Law Enforcement Center vestibule, which is open around the clock, or online through Inmate Canteen.",
          "Personal property is not accepted from outside; people buy what they need through commissary. There are two exceptions for reading material. New soft-cover religious books with a receipt are accepted during front desk hours. And Wednesday is book day: you may bring up to two new soft-cover books with receipts for each person. Bring ID to the Jail Administration window."
        ],
        sources: [
          {
            label: "Woodbury County Sheriff's Office, Jail Division",
            url: "https://www.woodburycountyiowa.gov/sheriff/jail/"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail",
        paragraphs: [
          "Personal mail goes to a processing center at PO Box 591, Longview, Texas 75606, where it is scanned and delivered electronically. The paper originals, photos included, are destroyed after scanning and are not returned or reimbursed. Mail sent to any other address is returned, and mail without a return name and address is destroyed. NCIC, the scanning company, lists a different box number on its own site, so confirm the address with the jail before you send anything important.",
          "Legal mail is accepted only from verified attorneys, addressed to the person's name, Woodbury County Jail, PO Box 3083, Sioux City, IA 51102, and clearly marked as legal mail. Legal mail from an unverified sender is returned."
        ],
        sources: [
          {
            label: "Woodbury County Sheriff's Office, Jail Division",
            url: "https://www.woodburycountyiowa.gov/sheriff/jail/"
          }
        ]
      },
      {
        id: "bond",
        heading: "Bond",
        paragraphs: [
          "Call 712-279-6040 to confirm the bond amount and any conditions of release. Cash bond is posted with the Woodbury County Clerk of Court on weekdays from 8 a.m. to 4:30 p.m. After those hours, it is posted at the jail. The Sheriff's Office does not recommend bonding companies."
        ],
        sources: [
          {
            label: "Woodbury County Sheriff's Office, Jail Division",
            url: "https://www.woodburycountyiowa.gov/sheriff/jail/"
          }
        ]
      },
      {
        id: "courts",
        heading: "Court",
        paragraphs: [
          "Cases are heard in Woodbury County District Court, part of Iowa's Third Judicial District. The Clerk of Court is at 620 Douglas Street, Room 101, Sioux City, IA 51101. The office answers at 712-279-6611, and court scheduling is at 712-279-6608. The courthouse is open weekdays from 8 a.m. to 4:30 p.m.",
          "Iowa Courts Online shows case details and hearing dates, and fines can be paid online through the state court system. Court records are released only by the clerk in the county where the case was filed, and copying fees may apply."
        ],
        sources: [
          {
            label: "Iowa Judicial Branch, Woodbury County",
            url: "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-3/district/3/county/woodbury"
          },
          {
            label: "Iowa Judicial Branch, Public Records Requests",
            url: "https://www.iowacourts.gov/for-the-public/public-records-requests/"
          }
        ]
      },
      {
        id: "other",
        heading: "Custody alerts and electronic monitoring",
        paragraphs: [
          "Iowa VINE sends alerts when someone's custody status changes. The Sheriff's Office also runs an in-house GPS monitoring program, paid for by the person on it, from 822 Douglas St., Room 481 (712-279-6594)."
        ],
        sources: [
          {
            label: "Woodbury County Sheriff's Office, Electronic Monitoring",
            url: "https://www.woodburycountyiowa.gov/sheriff/electronic_monitoring/"
          }
        ]
      }
    ],
    notPublished: [
      "Whether video visits can be made from home, and visitor ID or dress rules",
      "Deposit limits and fees",
      "Release procedures and property pickup",
      "Medication rules",
      "Programs inside the jail"
    ]
  },

  "iowa/black-hawk-county": {
    facilityName: "Black Hawk County Jail",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Black Hawk County Jail Guide: Visits, Mail, Money, Bond, and Records",
    description:
      "Visiting hours by housing unit, CIDNET setup, mail and book rules, deposits, room and board fees, bond posting, property, medical contacts, and records requests at the Black Hawk County Jail in Waterloo.",
    intro: [
      "The Black Hawk County Jail is at 225 E. 6th St. in Waterloo and is run by the Black Hawk County Sheriff's Office. It has 272 beds and holds about 250 people on an average day. The Iowa Department of Corrections named it the best large jail in the state in 2024 and again in 2026.",
      "The main number is 319-291-2587. The office is open weekdays from 8 a.m. to 4:30 p.m., except holidays. After hours, use the phone and intercom at the front door."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Booking a visit through CIDNET",
        paragraphs: [
          "Every visit, whether at the jail or from home, is booked on CIDNET's friends and family site, and you need an account before you arrive. The Sheriff's Office cannot set one up for you. CIDNET's help line is 888-231-3393.",
          "On-site visits happen at kiosks in the jail lobby. They are free but must be booked 24 hours ahead, and only the person who booked the visit may take part. Remote visits can be booked in any open slot and are billed by CIDNET for the data used while both people are connected.",
          "Most people in general population get one on-site visit each weekday, up to 30 minutes. Maximum security allows two a week, and the special housing unit allows one. Schedules can change or be canceled with little notice."
        ],
        list: [
          "A1: Monday–Friday, 9:30 to 11 a.m.",
          "A2: Wednesday, 8 to 11 a.m. and noon to 2:30 p.m.",
          "A3 lower tier: Monday–Friday, 8 to 9 a.m.; upper tier 1:30 to 2:30 p.m.",
          "B–F pods: Monday–Friday, 8:15 to 9, 9:30 to 11, 12:15 to 1, and 1:30 to 2:30; plus Monday–Thursday, 7 to 8 p.m.",
          "F-pod administrative segregation: Wednesday, 7:30 a.m. to 2:30 p.m.; maximum security: call for times"
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          }
        ]
      },
      {
        id: "visit-rules",
        heading: "Rules for visitors",
        paragraphs: [
          "Visitors must be 18 or older and bring an unexpired government photo ID. Children are not allowed in the waiting area or at on-site visits, and they may not be left alone anywhere on the property, including in a parked car. Do not park in the front lot during business hours.",
          "No food, drinks, swearing, or phone use at check-in. Shorts and skirts must reach mid-thigh, pants must be worn at the waist, and hats are allowed only for verified religious reasons with staff approval. People who break the rules can lose visits or be banned."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          }
        ]
      },
      {
        id: "phones",
        heading: "Phones, messages, and tablets",
        paragraphs: [
          "CIDNET has run the jail's phones since March 2023. Register on CIDNET's site, or add phone service to an existing visiting account. Money left on old GTL accounts can be refunded by calling 1-800-786-8521.",
          "People in custody can use mail, phones, video visits, and electronic messages. They may not contact other inmates, even through someone outside. They can message the public defender's office and the court, but private attorneys have to be reached by U.S. mail. The tablets also carry a free law library and are used to send requests to jail, kitchen, and medical staff."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          }
        ]
      },
      {
        id: "money",
        heading: "Money, commissary, and room-and-board fees",
        paragraphs: [
          "The front counter no longer takes cash. Use the lobby kiosk, which takes cash or cards around the clock; deposit online through Inmate Canteen; or mail a money order or certified cashier's check made out with the person's name to the jail address, with a return address. Commissary deposits cannot be moved to phone accounts.",
          "The county charges a $25 booking fee and $70 a day for room and board. These can be paid in person, by mail, or online through AllPaid (PLC 4359). Billing questions go to 319-291-5029."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          },
          {
            label: "Black Hawk County Sheriff's Office, Fee Schedule",
            url: "https://www.bhcso.org/resources/fee-schedule"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail and books",
        paragraphs: [
          "Address mail to the person's name, Black Hawk County Jail, 225 East 6th Street, Waterloo, IA 50703. Write in pen or pencil only. Leave off stains, stickers, tape, perfume, glitter, and lipstick, and do not enclose stamps, stationery, or other items. Outgoing mail must use commissary envelopes.",
          "Mail with content about weapons, fighting techniques, drugs, tattoos, gangs, or sexual or racist material is returned whole. All personal mail is searched, and legal mail is opened in front of the person. Mail for someone already released is returned, not forwarded.",
          "Only religious, educational, or legal books may be sent in. The person must first get approval from the jail administrator on the tablet, and the book must come straight from the publisher or Amazon. Each person may keep three books or magazines, three newspapers, and three religious books. Magazine subscriptions are not allowed."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          }
        ]
      },
      {
        id: "bond",
        heading: "Posting bond",
        paragraphs: [
          "Bond is set by the court. During business hours, pay a cash bond at the Clerk of Court on the first floor of the Black Hawk County Courthouse, then bring the clerk's certificate to the Sheriff's front counter. After hours, the Sheriff's Office takes cash bonds up to $5,000. It does not take bonds the court has ordered posted as 10 percent cash with the clerk.",
          "The jail accepts only cash. In April 2026 the Sheriff warned of scammers asking families to pay bond by app or money transfer; the Sheriff's Office never does that. It does not recommend bonding companies, but approved bondsmen can post bail inside."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          },
          {
            label: "Black Hawk County Sheriff's Office, scam warning",
            url: "https://www.bhcso.org/news-press/post/sheriff-neff-warns-of-scam"
          }
        ]
      },
      {
        id: "property",
        heading: "Property and court clothes",
        paragraphs: [
          "When someone is sent to prison, their property can be picked up by a person they name, but only after they leave. Anything not collected within five days of notice is destroyed. Property follows people who move to another permanent placement. If there is a special need to release property sooner, the person asks their housing sergeant.",
          "Court clothes must be dropped off by the person's attorney, no earlier than two days before the court date and no later than 8:30 a.m. that morning. They are not allowed for initial appearances."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          }
        ]
      },
      {
        id: "medical",
        heading: "Medical care",
        paragraphs: [
          "NaphCare provides medical care in the jail and runs a friends and family line at 800-592-4611. Staff can share health information only if the patient has signed a release form. The jail also runs a medication-assisted treatment program and has a social worker who helps with reentry."
        ],
        sources: [
          {
            label: "Black Hawk County Sheriff's Office, Inmates and Families",
            url: "https://www.bhcso.org/resources/inmates-families"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Court and records",
        paragraphs: [
          "Cases are heard in Black Hawk County District Court, part of Iowa's First Judicial District. The Clerk of Court is at 316 E. 5th Street, Waterloo, and answers at 319-833-3331. Iowa Courts Online shows case details. The public defender's office is at 319-291-2535.",
          "For Sheriff's Office records, contact the open records liaison at 319-291-5026, in person on weekdays, or by mail to BHCSO, Attention: Open Records Request, at the jail address. Requests under 30 minutes are free. Otherwise, copies of a criminal record, incident report, or booking photo cost $10, plus $5 to mail. Costs must be paid up front."
        ],
        sources: [
          {
            label: "Iowa Judicial Branch, Black Hawk County",
            url: "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-1/district/1/county/black-hawk"
          },
          {
            label: "Black Hawk County Sheriff's Office, Fee Schedule",
            url: "https://www.bhcso.org/resources/fee-schedule"
          }
        ]
      }
    ],
    notPublished: [
      "Deposit limits and fees",
      "Rules for photos and postcards in mail",
      "Release procedure and property pickup hours",
      "Medication drop-off rules"
    ]
  },

  "indiana/wayne-county": {
    facilityName: "Wayne County Detention Center",
    reviewedAt: "December 12, 2026",
    reviewedIso: "2026-12-12",
    title: "Wayne County Jail Guide (Indiana): Video Visits, Phones, Commissary, and Bond",
    description:
      "Video visiting times and rules, phone calls, deposits, the weekly commissary cycle, bond posting, the inmate worker program, and court contacts for the Wayne County Detention Center in Richmond, Indiana.",
    intro: [
      "The Wayne County Detention Center in Richmond opened in 2004 and is run by the Wayne County Sheriff's Office. The Sheriff reports an average daily population of 217 men and 49 women, with 50 uniformed and 13 civilian staff.",
      "Call 765-973-9397 for jail information. The Sheriff's Office is at 200 E Main Street, Richmond, and answers at 765-973-9393 on weekdays from 8 a.m. to 5 p.m. Eastern time."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Video visits",
        paragraphs: [
          "All visits are by video, either on site or from home. Off-site visits go through Combined Public Communications (CPC), last 15 minutes, and cost $0.39 a minute. If a call drops by accident, you can log back in for the time left. Visits are recorded, and staff can end them. A visit is cut off if a weapon, drugs, alcohol, or nudity appears on camera, and privileges can be revoked.",
          "General population inmates may have one visit every six hours."
        ],
        list: [
          "7 a.m. to 12:45 p.m.",
          "1:30 to 5:45 p.m.",
          "6:30 to 10:45 p.m.",
          "11:30 p.m. to 2:30 a.m. (lockdown visits only)"
        ],
        sources: [
          {
            label: "Wayne County Sheriff's Office, Visitation",
            url: "https://www.sheriff.co.wayne.in.us/visitation"
          }
        ]
      },
      {
        id: "visit-rules",
        heading: "Rules for on-site visitors",
        paragraphs: [
          "Up to four people, children included, may visit at once. Adults need a driver's license or state ID showing their date of birth. Minors are signed in with name and date of birth, may need guardianship papers, and must be supervised at all times.",
          "Gang clothing and low-cut, revealing, or provocative clothing are not allowed. Shorts, skirts, and dresses must reach mid-thigh, and shoes are required. Visitors may be searched. Weapons, food, drinks, car seats, strollers, bags, purses, phones, and cameras are not allowed in, and a visitor found with a phone can be banned.",
          "A visit can also be refused if the visitor is impaired, is a victim in the person's case, is covered by a no-contact or protective order, or was involved in domestic violence with the person in the past six months."
        ],
        sources: [
          {
            label: "Wayne County Sheriff's Office, Visitation",
            url: "https://www.sheriff.co.wayne.in.us/visitation"
          }
        ]
      },
      {
        id: "phones",
        heading: "Phone calls and messages",
        paragraphs: [
          "CPC also runs the phones; for repairs, call blocks, and refunds, call 1-877-570-4268. Phones are on from 7 a.m. to 11 p.m. Calls are collect unless the person has money on their PIN debit account, which lets them call as long as the balance lasts, including to cell phones. Every person gets a PIN at booking, and the jail is not responsible if they share it.",
          "Families can send emails, photo emails, and text messages through Inmate Canteen."
        ],
        sources: [
          {
            label: "Wayne County Sheriff's Office, Inmate Phones",
            url: "https://www.sheriff.co.wayne.in.us/inmatePhones"
          },
          {
            label: "Wayne County Sheriff's Office, Inmate Money",
            url: "https://www.sheriff.co.wayne.in.us/inmateMoney"
          }
        ]
      },
      {
        id: "money",
        heading: "Deposits and commissary",
        paragraphs: [
          "The lobby has two kiosks, both open around the clock. The Turn Key Corrections kiosk puts money on the person's account and takes credit cards, but it does not give a receipt. The CPC kiosk adds money to phone accounts and does print one. Deposits can also be made online through Inmate Canteen.",
          "Commissary orders are processed automatically every Tuesday at 11 a.m., and items are handed out on Friday or Saturday. Anyone with less than $1 for a week or more can order from an indigent list at no cost. Families can also order commissary on Inmate Canteen, and it is added to that week's order."
        ],
        sources: [
          {
            label: "Wayne County Sheriff's Office, Inmate Money",
            url: "https://www.sheriff.co.wayne.in.us/inmateMoney"
          },
          {
            label: "Wayne County Sheriff's Office, Commissary",
            url: "https://www.sheriff.co.wayne.in.us/commissary"
          }
        ]
      },
      {
        id: "bond",
        heading: "Paying bond",
        paragraphs: [
          "Bond is paid at the kiosk in the detention center lobby, which is open 24 hours a day. For the bond amount, bond type, and charges, call 765-973-9397 or go to the jail information window. The person is released as soon as possible after the bond is paid. The jail does not accept bonds paid by credit card or from a remote location."
        ],
        sources: [
          {
            label: "Wayne County Sheriff's Office, Bonding",
            url: "https://www.sheriff.co.wayne.in.us/bonding"
          }
        ]
      },
      {
        id: "programs",
        heading: "Inmate worker program and housing",
        paragraphs: [
          "People held on charges no higher than a Class C felony, with no conduct violations in the past 30 days, can apply to the inmate worker program. Workers must pass a TB test, start in the kitchen, and live in an open dorm.",
          "The jail sorts people into general population, restricted custody, maximum security, protective custody, and administrative segregation, which affects their privileges."
        ],
        sources: [
          {
            label: "Wayne County Sheriff's Office, Classification",
            url: "https://www.sheriff.co.wayne.in.us/classification"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts and records",
        paragraphs: [
          "All of the county's courts are in the Wayne County Courthouse, 301 E Main St., Richmond, open weekdays from 8:30 a.m. to 4:30 p.m. Circuit Court and Superior Courts I and II close for lunch from noon to 1 p.m. Felonies are heard in Circuit Court and Superior Courts I and II. Superior Court III handles misdemeanors and traffic.",
          "The Clerk's office is on the second floor of the courthouse (765-973-9220). Court records can be requested with the clerk's electronic request form for $1 a page, or $3 more for a certified copy. Indiana's MyCase site shows case details and hearings."
        ],
        sources: [
          { label: "Wayne County Courts", url: "https://waynecounty.in.gov/courts/" },
          {
            label: "Wayne County Clerk, Access to Records",
            url: "https://waynecounty.in.gov/clerk/accessrecords.html"
          }
        ]
      }
    ],
    notPublished: [
      "A mailing address for inmates and mail rules",
      "Where on-site video visits take place and how to book them",
      "Deposit limits and fees",
      "Property release and medication rules"
    ]
  },

  "minnesota/st-louis-county": {
    facilityName: "St. Louis County Jail",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "St. Louis County Jail Guide (Duluth): Visits, Mail, Money, and Records",
    description:
      "Lobby kiosk visiting, Reliance phone and wallet accounts, TextBehind mail, deposits, bail agents, property pickup, court contacts, and data requests for the St. Louis County Jail in Duluth, Minnesota.",
    intro: [
      "The St. Louis County Jail is at 4334 Haines Road in Duluth, on 26 acres between Arrowhead and Swan Lake roads. The St. Louis County Sheriff's Office has run it since 1995 using direct supervision, where officers work inside the housing units. The county's jail page calls it a 197-bed jail, and its history page says it was designed for 192.",
      "The Sheriff also runs two small lockups inside the courthouses on the Iron Range: 8 beds in Hibbing and 12 in Virginia. Each holds people for up to 72 hours, not counting weekends and holidays. Besides people arrested in the county, the Duluth jail holds people wanted in other states and counties and prisoners of the U.S. Marshals.",
      "The jail's phone number is 218-726-2345. The Sheriff's Office in Duluth is at 100 N 5th Ave W, Room 103, and answers at 218-726-2340."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Lobby kiosk visits",
        paragraphs: [
          "Visits take place at video kiosks in the jail lobby in Duluth. Every visit has to be registered one to eight days ahead on the Reliance Telephone website, so plan at least a day before you go.",
          "The jail does not post visitor ID rules, a dress code, rules for children, or how long a visit lasts. Call 218-726-2345 before your first visit. Visiting at the Hibbing and Virginia lockups is not described."
        ],
        list: [
          "Monday to Friday: 8 to 10 a.m.",
          "Saturday and Sunday: 8 to 11 a.m. and 3 to 5 p.m."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Jail",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail"
          }
        ]
      },
      {
        id: "phones",
        heading: "Phones, texts, and voice messages",
        paragraphs: [
          "Reliance Telephone (800-896-3201) handles collect-call accounts, phone cards, and each person's communication wallet, which pays for texting. The county lists video calls from home through Reliance's app, at $0.25 a minute, as coming soon.",
          "You can leave a voice message for someone at the jail on the message line, 218-409-8366. Every call and message except those with an attorney can be recorded and monitored."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Jail Communication",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/jail-communication"
          }
        ]
      },
      {
        id: "money",
        heading: "Money for commissary and phone time",
        paragraphs: [
          "Each person has one account for commissary, phone time, and other necessities, managed by Stellar Services. Deposits are made online through JailATM, which the county links from its inmate funds page.",
          "Money deposited first goes toward any fees the person owes the jail. Only what is left can be spent on commissary or calls. Money orders, checks, gift cards, and cash sent by mail are returned to the sender."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Inmate Funds",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/inmate-funds"
          },
          {
            label: "St. Louis County Sheriff's Office, Jail Communication",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/jail-communication"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail goes through TextBehind",
        paragraphs: [
          "Since March 1, 2025, the jail does not accept mail directly; anything sent to Haines Road is returned. Personal mail goes to TextBehind, which copies every item and delivers the copy with a cover sheet, in color where needed. Processing happens Monday through Friday.",
          "Address letters this way: the person's first and last name and LID number (shown on the jail roster), St. Louis County Jail, Minnesota, P.O. Box 247, Phoenix, MD 21131.",
          "Send only letters and photos. Obscene or libelous mail, contraband, money, and other personal items are refused. TextBehind does not handle legal mail, and the county does not say where attorneys should send it, so lawyers should call the jail."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Jail Communication",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/jail-communication"
          }
        ]
      },
      {
        id: "bail",
        heading: "Bail",
        paragraphs: [
          "The court sets bail. A bond is a promise, signed by the defendant, family or friends, or a bail agent, to pay the amount the court set if the person does not appear. Bail agents charge a nonrefundable fee, usually 10 to 20 percent of the amount, and the state keeps a list of licensed agents.",
          "The Sheriff's Office does not post where, when, or how bail is paid at the jail. Call 218-726-2345 before you go."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Bail Bonds",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/bail-bonds"
          }
        ]
      },
      {
        id: "property-medical",
        heading: "Property pickup, health care, and programs",
        paragraphs: [
          "Before you come for someone's property, call 218-726-2345 to make sure it is ready. Everyone picking up property must show a picture ID.",
          "A licensed physician and nursing staff provide care inside the jail, and local clinics, hospitals, and dentists see people outside when needed. The jail offers substance use groups and recreational, educational, and religious programs to anyone who wants to take part."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Jail",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts and case lookup",
        paragraphs: [
          "St. Louis County is part of Minnesota's Sixth Judicial District, and the courts are run by the state. Each of the county's three courthouses has its own court phone number. Minnesota Court Records Online lets anyone search cases, documents, and hearing dates.",
          "The Sixth District public defender's office is at 306 W Superior St., Suite 1400, Duluth, and answers at 218-733-1027."
        ],
        list: [
          "Duluth: 100 North 5th Avenue West, 218-221-7560",
          "Hibbing: 1810 East 12th Avenue, 218-274-6007",
          "Virginia: 300 South 5th Avenue, 218-305-7021"
        ],
        sources: [
          {
            label: "Minnesota State Law Library, St. Louis County legal referrals",
            url: "https://mn.gov/law-library/research-links/legal-referrals/stlouis.jsp"
          },
          {
            label: "Minnesota Court Records Online",
            url: "https://publicaccess.courts.state.mn.us/"
          }
        ]
      },
      {
        id: "records",
        heading: "Requesting Sheriff's Office records",
        paragraphs: [
          "Data requests go through the Sheriff's records office at the Duluth courthouse, 100 N 5th Ave W, Room 103 (218-726-2340, DSO.Records@StLouisCountyMN.gov). Fill out the county's data request form and turn it in by mail, email, fax, or in person. Private data about yourself requires ID.",
          "Looking at records in person is free, by appointment. Copies cost 25 cents a page up to 100 pages, and digital files such as photos, audio, or video need a $35 prepayment. Fees are paid before anything is released. VINE sends free alerts when someone's custody status changes."
        ],
        sources: [
          {
            label: "St. Louis County Sheriff's Office, Public Data Requests",
            url: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/permits-public-info-data-requests/public-data-requests"
          }
        ]
      }
    ],
    notPublished: [
      "Visitor ID rules, dress code, rules for children, and visit length",
      "Where, when, and how to pay bail at the jail",
      "Deposit limits and fees",
      "Where attorneys send legal mail",
      "Release hours and medication rules"
    ]
  },

  "iowa/johnson-county": {
    facilityName: "Johnson County Jail",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Johnson County Jail Guide (Iowa City): Visits, Mail, Money, and Records",
    description:
      "Visiting days by last name, video visits, mail and book rules, deposits, what to bring when reporting to serve a sentence, records checks, and court contacts for the Johnson County Jail in Iowa City.",
    intro: [
      "The Johnson County Jail is on the second floor of 511 S. Capitol St. in Iowa City and is run by the Johnson County Sheriff's Office. Everyone arrested in the county is brought here. It was built in 1981 and has room for 92 people, which is not enough: the county houses some people in other counties' jails, and a new jail has been proposed.",
      "Jail staff answer at 319-356-6025, and the Sheriff's business line is 319-356-6020, weekdays from 8 a.m. to 4:30 p.m. Staff can tell you whether someone is in custody, the charges, the bond needed for release, and a scheduled release date. They do not give out court information."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting days and rules",
        paragraphs: [
          "Visiting days depend on the first letter of the person's last name. Visits are from 1 to 3 p.m. or 6 to 9 p.m., limited to 20 minutes, and each person in custody gets one visit a day.",
          "Bring a picture ID and sign the visitor log. Anyone under 18 must come with a parent or legal guardian."
        ],
        list: [
          "Last names A–L: Monday, Wednesday, Friday",
          "Last names M–Z: Tuesday, Thursday, Sunday"
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, Jail Division",
            url: "https://johnsoncountyiowa.gov/sheriff/jail-division"
          }
        ]
      },
      {
        id: "video-money",
        heading: "Video visits, messages, and money",
        paragraphs: [
          "Video visits from home and deposits both run through Inmate Canteen's TEAM3 website. Create an account with a valid email address and a password of at least 10 characters. If you used the older Inmate Canteen site, log in there and you will be sent to the new site with your balance moved over. The county notes that the app no longer works and that iPhones can have trouble, so use the Chrome or Edge browser.",
          "Everything sent through Inmate Canteen is monitored and recorded, and messages can be blocked. At the jail itself, cash is accepted only for the work accommodation fee that sentenced people pay."
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, Jail Division",
            url: "https://johnsoncountyiowa.gov/sheriff/jail-division"
          },
          {
            label: "Johnson County, How to help your family with Inmate Canteen",
            url: "https://johnsoncountyiowa.gov/sites/default/files/2023-10/How%20to%20help%20your%20family%20with%20inmatecanteen.pdf"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail and books",
        paragraphs: [
          "Address letters to the person's name, PO Box 2540, Iowa City, IA 52244, with your full name and address as the return address. Letters with stickers, lipstick, perfume, or anything else on the paper or envelope are refused, and packages are not accepted.",
          "Books and magazines must come directly from the publisher."
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, Jail Division FAQ",
            url: "https://johnsoncountyiowa.gov/sheriff/jail-division-faq"
          }
        ]
      },
      {
        id: "reporting",
        heading: "Bringing items and reporting to serve a sentence",
        paragraphs: [
          "The only things the jail accepts at the counter are cash and prescription medication. Medication must be in its prescription bottle, or be a sample verified by a doctor.",
          "People reporting to serve a sentence must remove piercings first. They should bring four sets of all-white underwear, socks, and T-shirts, and bras without underwire."
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, Jail Division FAQ",
            url: "https://johnsoncountyiowa.gov/sheriff/jail-division-faq"
          }
        ]
      },
      {
        id: "release",
        heading: "After release",
        paragraphs: [
          "At release, people get a paper showing their booking and release dates. Extra copies cost 50 cents a page from the Records Division. Property held as evidence is returned only after arranging it with a deputy.",
          "Iowa VINE (888-742-8463) sends alerts when someone's custody status changes. The jail lobby has a drug drop box that is open around the clock."
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, FAQs",
            url: "https://johnsoncountyiowa.gov/sheriff/faqs"
          }
        ]
      },
      {
        id: "diversion",
        heading: "Jail diversion",
        paragraphs: [
          "A corrections social worker (319-688-8214) helps connect people in the justice system with community services, as part of the Sheriff's jail diversion work."
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, Jail Diversion",
            url: "https://johnsoncountyiowa.gov/department-of-sheriff/jail-diversion"
          }
        ]
      },
      {
        id: "courts",
        heading: "Court and case lookup",
        paragraphs: [
          "Cases are heard in Johnson County District Court, part of Iowa's Sixth Judicial District. The Clerk of Court is at 417 South Clinton Street, Iowa City, and answers at 319-356-6060. Iowa Courts Online is free, needs no account, and shows case details and hearing dates. Fines can be paid online or by phone at 515-348-4788 on weekdays."
        ],
        sources: [
          {
            label: "Iowa Judicial Branch, Johnson County",
            url: "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-6/district/6/county/johnson"
          }
        ]
      },
      {
        id: "records",
        heading: "Jail records checks",
        paragraphs: [
          "The Sheriff's Records Division (319-356-6020, option 3, weekdays 8 a.m. to 4:30 p.m.) runs jail records checks in writing or in person, not by phone or fax. A check costs $5 per name and returns the arrest date, arresting agency, and charges. You need the person's full name and date of birth, and mailed requests need a self-addressed stamped envelope. The office takes cash or checks only; there is an ATM in the lobby."
        ],
        sources: [
          {
            label: "Johnson County Sheriff's Office, Records Division",
            url: "https://johnsoncountyiowa.gov/sheriff/records-division"
          }
        ]
      }
    ],
    notPublished: [
      "The phone provider and call rates",
      "How to schedule a visit, video visit fees, and the dress code",
      "Where and how to post bond",
      "Rules for photos and legal mail",
      "Deposit limits and fees"
    ]
  },

  "minnesota/hennepin-county": {
    facilityName: "Hennepin County Adult Detention Center",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Hennepin County Jail Guide (Minneapolis): Visits, Money, Bail, and Property",
    description:
      "Video visiting in room 235, Securus accounts, cash deposit machines, mail and packages, 24-hour cash bail, the property room, the HOPE education program, and data requests at the Hennepin County Jail in Minneapolis.",
    intro: [
      "The Hennepin County Jail, also called the Adult Detention Center, holds adults awaiting trial in Minneapolis. It is run by the Hennepin County Sheriff's Office and can hold up to 843 people at a time, about 40,000 over a year.",
      "The jail is split between two buildings across the street from each other, just north of the Government Plaza light rail station on the METRO Blue and Green lines. One is the Public Safety Facility at 401 South 4th Avenue, Suite 100. The other is Minneapolis City Hall at 350 South 5th Street.",
      "Call 612-348-5112 or email sheriff.jailinfo@hennepin.us. The Sheriff's Office warns that it will never call anyone demanding payment."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Video visits at the Public Safety Facility",
        paragraphs: [
          "Visits are free and take place on a video monitor in room 235, on the second floor of the Public Safety Facility. Each session lasts 20 minutes. A person in custody can have visitors once a day and up to three times a week.",
          "First, create a visitor profile with Securus Friends & Family. Jail staff have to approve it before you can book. Then schedule at least 24 hours ahead and arrive at least 10 minutes early. Appointments start on time and are not moved for anyone who is late, and court, lockdowns, or emergencies can make someone unavailable."
        ],
        list: ["Every day: 7 to 11:30 a.m., 2:30 to 5:30 p.m., and 7:30 to 9:30 p.m."],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          }
        ]
      },
      {
        id: "visit-rules",
        heading: "Rules for visitors",
        paragraphs: [
          "Visitors must be 18 or older. Children can come with an adult, up to three at a time. Staff may ask for ID: a driver's license, state ID, passport, green card, work permit, military ID, or any ID with a photo, physical description, and signature.",
          "Everyone passes through weapons screening. Bringing a firearm, ammunition, explosives, alcohol, or drugs means you are turned away and may be arrested, and anyone who is intoxicated is refused. Dress appropriately: short shorts, bikini tops, and other revealing clothing are not allowed. No smoking, vaping, food, or drinks. Visits are recorded, and breaking the rules ends the visit and can cost future visits."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          }
        ]
      },
      {
        id: "calls",
        heading: "Calls and video calls from the jail",
        paragraphs: [
          "People in custody can call out, but nobody can call in to them. To block calls, fix a calling problem, or ask about a collect-call bill, contact Correctional Billing Services through the Securus contact page the Sheriff links.",
          "People in custody can also start Securus Video Connect calls from kiosks in their housing unit to a family member's Securus account. They cost $0.17 a minute, last up to 20 minutes, and are prepaid through Securus Advance Connect. Each person gets one a day and three a week; the weekly three reset every Saturday and do not carry over."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          }
        ]
      },
      {
        id: "money",
        heading: "Sending money",
        paragraphs: [
          "To use either deposit machine, you need the person's name spelled exactly and their PAK number. A daily roster with PAK numbers is posted in the lobby.",
          "The jail takes 10 percent of each withdrawal, up to $10, from the person's account. There is no fee on the first deposit, the final withdrawal at release, or money put in for bail."
        ],
        list: [
          "Public Safety Facility front lobby: cash deposit machine, open around the clock.",
          "City Hall, Room 36: cash deposit machine in the public visiting area, weekdays 7 a.m. to 5 p.m.",
          "Online through Access Corrections: choose Hennepin County Adult Detention Center in Downtown Minneapolis. Fees apply.",
          "By mail: cash or a money order made out to the person, sent to 401 S. 4th Ave., Suite 100, Minneapolis, MN 55415. It may be held for verification."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail and packages",
        paragraphs: [
          "Address letters to the person's full name, Hennepin County Public Safety Facility, 401 South 4th Avenue, Minneapolis, MN 55415.",
          "Packages are accepted only from a publisher, a mail-order bookseller, an attorney, or a court official. Family and friends can send only a specific item the person needs for court or release, such as clothing."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          }
        ]
      },
      {
        id: "bail",
        heading: "Posting bail",
        paragraphs: [
          "Bail can be posted any time, day or night, at the in-custody records window in the Public Safety Facility, after weapons screening. Bring the case or warrant number and the exact amount in cash. Staff do not make change, there is no cash machine, and checks, debit cards, and credit cards are not accepted.",
          "To confirm the amount by phone, call 612-348-5112 with the person's full name and date of birth. A bonding company can also post bond, but the jail does not recommend one or arrange it for you."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          },
          {
            label: "Hennepin County Sheriff's Office, Warrants",
            url: "https://www.hennepinsheriff.org/jail-warrants/warrants"
          }
        ]
      },
      {
        id: "property",
        heading: "Property room and court clothes",
        paragraphs: [
          "The property room at 401 S. 4th Ave. is open every day from 7 to 10 a.m. and 7 to 10 p.m. The person in custody must first sign a release naming you. You must be 18 or older, bring a current government photo ID, and pass weapons screening. Money a person releases to you is picked up at the same room and hours.",
          "The jail accepts one set of court clothing, and only for a felony trial."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Jail",
            url: "https://www.hennepinsheriff.org/jail-warrants/jail"
          }
        ]
      },
      {
        id: "programs",
        heading: "Education and programs",
        paragraphs: [
          "The Sheriff's HOPE program holds classes 2.5 hours a day, Monday through Friday. It covers high school diploma and GED work, financial literacy, job preparation, trade skills, and chemical dependency programming. Mental health groups, AA and NA, faith groups, Jum'ah prayer, yoga, parenting, art, and creative writing are also offered.",
          "After release, people can get help at the HOPE Hub at EMERGE Second Chance Center, 1179 15th Ave SE, Minneapolis (612-543-4673). Volunteers also teach and mentor inside the jail, and chaplains offer counseling on request."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, HOPE Program",
            url: "https://www.hennepinsheriff.org/jail-warrants/hope-program"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Court and records",
        paragraphs: [
          "Hennepin County is Minnesota's Fourth Judicial District. To check for a warrant, call district court at 612-348-6000, and for bail amounts on warrants, call the Sheriff's Warrants Office at 612-348-2000. The Fourth District public defender answers at 612-348-7530. Minnesota Court Records Online shows cases and hearing dates, though certified copies come only from court administration.",
          "Requests for Sheriff's Office data go through the county's online records portal. Viewing data is free. Charges start only when a requester's requests within 30 days add up to more than $50, and people asking for data about themselves pay only for copies."
        ],
        sources: [
          {
            label: "Hennepin County Sheriff's Office, Warrants",
            url: "https://www.hennepinsheriff.org/jail-warrants/warrants"
          },
          {
            label: "Minnesota State Law Library, Hennepin County legal referrals",
            url: "https://mn.gov/law-library/research-links/legal-referrals/hennepin.jsp"
          },
          {
            label: "Hennepin County Sheriff's Office, Data Requests",
            url: "https://www.hennepinsheriff.org/services/data-requests"
          }
        ]
      }
    ],
    notPublished: [
      "Rules for photos, books, and legal mail",
      "Medication drop-off rules",
      "Release procedures and times",
      "Deposit limits and the online deposit fee"
    ]
  },

  "minnesota/ramsey-county": {
    facilityName: "Ramsey County Adult Detention Center",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Ramsey County Jail Guide (St. Paul): Video Visits, Mail, Money, Bail, and Medical",
    description:
      "On-site and at-home video visits, NCIC calls and messages, deposits, mail rules, cash bail at the 24-hour window, property pickup, medication, and turning yourself in at the Ramsey County Adult Detention Center in St. Paul.",
    intro: [
      "The Ramsey County Adult Detention Center, usually called the Ramsey County Jail, is a 500-bed pretrial jail at 425 Grove St. in Saint Paul. It is run by the Ramsey County Sheriff's Office and also holds people on probation or parole violations. It opened in December 2003, and nearly 150 people work there.",
      "The jail's number is 651-266-9350. The same building, the Law Enforcement Center, also houses arraignment courtrooms for the Second Judicial District and the Sheriff's offices. The building itself is open weekdays from 8 a.m. to 4 p.m., but the jail lobby window is staffed around the clock."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Video visits",
        paragraphs: [
          "Every visit, on site or from home, is booked through an NCIC video visitation account. Jail staff approve the account, and visits must be booked at least 24 hours ahead. Any other adult coming with you must be added as a guest. People in custody cannot schedule, change, or cancel visits themselves.",
          "On-site video visits are free and non-contact, in the jail lobby. Arrive 10 minutes early with your reservation code; late arrivals can lose the visit. Visits from home work on a computer with a webcam or on the NCIC phone apps, and each person can have up to four 20-minute visits a day. Visits can be canceled if a terminal is unavailable or the person is moved, and NCIC notifies visitors by email. In-person contact visits are not a general practice."
        ],
        list: [
          "On site: Sunday 11:30 a.m. to 2:30 p.m.; Tuesday and Thursday noon to 2:30 p.m.",
          "From home, every day: 8 to 10:30 a.m., 11:30 a.m. to 4:30 p.m., and 5:30 to 9:30 p.m."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Visit an Inmate",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/visit-inmate"
          }
        ]
      },
      {
        id: "phones-mail",
        heading: "Calls, messages, and mail",
        paragraphs: [
          "NCIC (1-800-943-2189) runs the phones, and calls are outgoing only. Jail staff do not take phone messages, but you can pay to leave a voicemail or message through an NCIC account by choosing Ramsey County ADC. Calls, visits, and messages that are not privileged are monitored and recorded.",
          "Send letters by U.S. mail only to: the person's full name, Ramsey County ADC, Inmate Mail, 425 Grove Street, Saint Paul, Minnesota 55101. Anything not sent through the Postal Service is returned, and so are packages. Non-privileged mail is opened, inspected, and may be read, which can add two or three business days. Letters between people in custody are not allowed. Mail that arrives after someone's release is forwarded to their last known address."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Inmate Communication",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/inmate-communication"
          }
        ]
      },
      {
        id: "money",
        heading: "Money for the canteen",
        paragraphs: [
          "The account pays for canteen items such as snacks, soda, stamps, and haircuts. Only the person in custody can get account information. At release, the balance is returned on a debit card or by check.",
          "Phone deposits are not accepted. Cash or checks sent by mail are returned."
        ],
        list: [
          "Online through TurnKey's Inmate Canteen site, with a fee; credited within minutes. Support: 715-690-2965.",
          "Lobby kiosk, open 24 hours: cash with no fee, or a credit card with a fee.",
          "By mail: a cashier's check or money order made out to the person, sent to Ramsey County Adult Detention Center, Attention: the person's name, 425 Grove Street, Saint Paul, Minnesota 55101."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Inmate Money",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/inmate-money"
          }
        ]
      },
      {
        id: "bail",
        heading: "Bail and release",
        paragraphs: [
          "Bail is posted at the jail's 24-hour lobby window, in cash, for the exact amount. Credit cards, checks, and money orders are not accepted. Bonding companies can post bond, but the Sheriff's Office cannot recommend one. Call 651-266-9350 with the person's full name and date of birth to check the amount.",
          "Court-set bail standards decide which offenses get bail right away; for other charges, a judge sets bail later. For someone held at the Ramsey County Correctional Facility, bail is paid at the Sheriff's Warrants Unit in the Law Enforcement Center, weekdays from 8 a.m. to 4:30 p.m. (651-266-9320). People are released in the jail lobby after processing, which can take a while."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Bail, Bond, and Release",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/bail-bond-release-information"
          }
        ]
      },
      {
        id: "property",
        heading: "Property pickup",
        paragraphs: [
          "Property can be picked up at any hour at the jail's public lobby window. The person in custody must fill out a property release form naming you ahead of time, and you need a valid state or federal photo ID. When someone is transferred to a state prison, extra property is held for 30 days and then destroyed. The jail does not accept trial clothing or other property from outside."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Inmate Property",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/inmate-property"
          }
        ]
      },
      {
        id: "medical",
        heading: "Medical care and medication",
        paragraphs: [
          "An on-site clinic run with Saint Paul–Ramsey County Public Health is staffed around the clock, and public health mental health staff visit daily and help plan for release. Prescribed medication can continue once medical staff verify and approve it.",
          "The jail accepts prescription medication in its original pharmacy container, and glasses labeled with the person's full name. The Health Services Unit answers at 651-266-9414, but privacy laws limit what it can share."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Inmate Medical Care",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/inmate-medical-care"
          }
        ]
      },
      {
        id: "turn-in",
        heading: "Turning yourself in on a warrant",
        paragraphs: [
          "You can turn yourself in at the jail at any hour. The Sheriff suggests coming before 4 a.m., Monday through Thursday. If the warrant lists a bail amount, you can post it when you arrive. Felony and some gross misdemeanor warrants get a court date the next business day, and misdemeanor court dates come by mail."
        ],
        list: [
          "Bring: photo ID, current prescriptions in their original sealed and labeled packaging, clothing for the season, cash for bail, any assistive devices, and the name and phone number of a contact person.",
          "Leave at home: extra jewelry or clothing, weapons, non-prescription medicine, food, and electronics."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Turn Yourself In",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/administration/about-arrest-warrants/turn-yourself"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Courts, programs, and records",
        paragraphs: [
          "Ramsey County District Court, the Second Judicial District, holds arraignments at the Law Enforcement Center. Other cases are heard at the courthouse at 15 W. Kellogg Blvd. and the suburban courthouse at 2050 White Bear Ave. in Maplewood. The public defender answers at 651-352-2500. Minnesota Court Records Online shows cases and hearing dates.",
          "Volunteers run religious, treatment, and self-help programs, and the jail provides free sign language and oral interpreters. Arrest reports for Ramsey County Sheriff's arrests can be requested in person on the first floor of the Law Enforcement Center, weekdays 8 a.m. to 4 p.m., or by mail with a self-addressed stamped envelope (651-266-9585)."
        ],
        sources: [
          {
            label: "Ramsey County Sheriff's Office, Court Security Services",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/court-security-services"
          },
          {
            label: "Ramsey County Sheriff's Office, Criminal History Arrest Reports",
            url: "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/administration/criminal-history-arrest-reports"
          }
        ]
      }
    ],
    notPublished: [
      "ID rules, dress code, and rules for children at social visits",
      "The cost of video visits from home",
      "Rules for photos, books, and legal mail",
      "Deposit limits and fee amounts"
    ]
  },

  "minnesota/dakota-county": {
    facilityName: "Dakota County Jail",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Dakota County Jail Guide (Hastings): Video Visits, Mail, Bail, Fees, and Release",
    description:
      "Video visiting hours, mail and photo rules, deposits, where to post bail, jail fees, release times, property pickup, work release, and records requests at the Dakota County Jail in Hastings, Minnesota.",
    intro: [
      "The Dakota County Jail is in the Law Enforcement Center at 1580 Highway 55 in Hastings and is run by the Dakota County Sheriff's Office. It is a direct supervision jail, so correctional deputies work inside the housing units around the clock. The county's page lists 263 beds, and the Minnesota Department of Corrections approved 270 in 2025. A 26-bed unit for people with mental health needs opened recently.",
      "Call 651-438-4800 for jail information, or 651-438-4700 for the Sheriff's Office. The jail lobby is open 24 hours."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Video visits",
        paragraphs: [
          "All visits are by video. You can use the kiosks in the Law Enforcement Center lobby, or visit from home through Inmate Canteen, whose support is run by TurnKey Corrections (715-952-9622). Each visit lasts up to 20 minutes, and a visit cannot start after the period ends.",
          "Staff may ask for a driver's license, a state ID, or another ID with a photo, physical description, and signature. Visitors must be 18 or older, so anyone younger must come with an adult. Proper clothing is required; short shorts, bikini tops, and revealing clothing are not allowed. Visits may be recorded, and programs, court, lockdowns, or security can limit visiting. If the person does not answer, try again later."
        ],
        list: ["Lobby kiosks, every day: 7:30 to 9:45 a.m., 3 to 4:45 p.m., and 7 to 9:45 p.m."],
        sources: [
          {
            label: "Dakota County, Jail Visitation",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/visitation"
          }
        ]
      },
      {
        id: "phones-money",
        heading: "Calls, messages, and money",
        paragraphs: [
          "Calls, replies to texts and emails, video calls, and movie and game passes are paid for from money deposited through Inmate Canteen, with TKC Telecom providing the phones. Money also buys canteen items such as postage-paid envelopes, snacks, and drinks."
        ],
        list: [
          "Lobby kiosk at 1580 Highway 55: cash or credit card, open 24 hours.",
          "Online through Inmate Canteen's TEAM3 site, by credit card.",
          "By mail: a money order made out to the person, sent to the jail's mailing address."
        ],
        sources: [
          {
            label: "Dakota County, Jail Mail and Money",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/mail-money"
          },
          {
            label: "Dakota County, Jail Online Deposits",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/online-deposits"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail and photos",
        paragraphs: [
          "Address letters to the person's name, c/o Dakota County Law Enforcement Center, P.O. Box 247J, Hastings, MN 55033. Letters, photos, greeting cards, and money orders are allowed, but everything must come through the U.S. Postal Service.",
          "Each person may keep up to 10 photos, and Polaroids are not allowed. Books, newspapers, and magazines cannot be mailed in; the jail supplies books. Rejected items are returned or put in the person's property."
        ],
        list: [
          "Not allowed: perfume or lipstick; sexual or gang photos; cards with music, glue, glitter, stickers, or decorations; stamps, envelopes, or blank paper; personal bills or mail delivered to the person's home; cash or checks; business cards or brochures."
        ],
        sources: [
          {
            label: "Dakota County, Jail Mail and Money",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/mail-money"
          },
          {
            label: "Dakota County, Inmate Property",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/inmate-property"
          }
        ]
      },
      {
        id: "bail",
        heading: "Posting bail",
        paragraphs: [
          "On weekdays, cash bail on Dakota County charges is paid at District Court, 1560 Highway 55 in Hastings, from 8 a.m. to 4:30 p.m., except holidays. After 4:30 p.m., on weekends, and on holidays, it is paid at the jail lobby in cash, for the exact amount.",
          "In most cases, either cash bail or a bond through a bonding agent is allowed. Bail on warrants from other counties is accepted only if the person is being held in the Dakota County Jail."
        ],
        sources: [
          {
            label: "Dakota County, Posting Bail",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/posting-bail"
          }
        ]
      },
      {
        id: "release",
        heading: "Release and property",
        paragraphs: [
          "Most people are released at about 5 a.m. unless a court order sets a different time, so stay in touch with the person to confirm.",
          "Property must be picked up within 90 days of release, by the person or someone they name on a property release form. That person needs ID. Property taken as evidence and impounded vehicles go through the arresting agency."
        ],
        sources: [
          {
            label: "Dakota County, Jail Release",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/release"
          },
          {
            label: "Dakota County, Inmate Property",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/inmate-property"
          }
        ]
      },
      {
        id: "medical",
        heading: "Medication and what to drop off",
        paragraphs: [
          "The jail accepts only prescription medication, eyeglasses, and necessary medical equipment, and the medical unit must approve each item. Medication must be in a clean, properly labeled container. Hygiene items, writing supplies, uniforms, and shoes are provided by the jail."
        ],
        sources: [
          {
            label: "Dakota County, Inmate Property",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/inmate-property"
          }
        ]
      },
      {
        id: "fees",
        heading: "Jail fees and work release",
        paragraphs: [
          "The county charges a $25 booking fee, which can be refunded if the person was not charged, was acquitted, or had the case dismissed. Pay-for-stay is $25 a day. People who cannot pay can ask for a waiver with the county's jail fee waiver form.",
          "The sentencing judge decides who gets work release. It costs $25 a day, with $175 for the first week due at the start, and allows up to six workdays a week; people need their own transportation. For questions, call 651-438-8258. The jail also runs re-entry help, an outreach program, and speaker and motivational programs."
        ],
        sources: [
          {
            label: "Dakota County, Jail Fees",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/jail/fees"
          },
          {
            label: "Dakota County, Restoration Programs",
            url: "https://dakotacountymn.gov/residents/public-safety-justice/adult-probation/restoration-programs"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Court and records",
        paragraphs: [
          "Court Administration is in the Judicial Center at 1560 Highway 55, Hastings, open weekdays from 8 a.m. to 4:30 p.m. (651-377-7180). There are also court service centers in Apple Valley and West St. Paul. Minnesota Court Records Online shows cases and hearing dates.",
          "Sheriff's Office records, including detention records, are requested through the Sheriff's online data request form or by mail. Looking at data is free. Copies cost 25 cents a page, or 50 cents double-sided, up to 100 pages, and must be paid for in advance. Free interpreters, TTY, and videophones are available for deaf and hard-of-hearing people in custody (651-438-4834)."
        ],
        sources: [
          {
            label: "Dakota County, Departments (Court Administration)",
            url: "https://dakotacountymn.gov/government/departments"
          },
          {
            label: "Dakota County, Public Data Requests",
            url: "https://dakotacountymn.gov/content/dam/site/main/documents/government/PublicDataRequests.pdf"
          }
        ]
      }
    ],
    notPublished: [
      "How many people may visit at once, and how to book or cancel a visit",
      "Deposit limits and fees, and the cost of video visits from home",
      "Property pickup hours",
      "How legal mail is handled"
    ]
  },

  "minnesota/anoka-county": {
    facilityName: "Anoka County Jail",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Anoka County Jail Guide: Video Visits, Calls, Mail, Property, and the Workhouse",
    description:
      "Visiting rules, ICSolutions calls and voicemail, tablets, the cash kiosk, mail scanning rules, property release, records requests, and the Anoka County Workhouse for work release in Anoka, Minnesota.",
    intro: [
      "The Anoka County Jail is at 325 Jackson Street in Anoka and is run by the Anoka County Sheriff's Office. It has 238 beds and mostly holds people who have not been sentenced. Its 2025 state inspection said the 40-year-old building's medical, intake, kitchen, and property areas were built for 139 people, and that the county needs a major remodel, an expansion, or a new jail.",
      "The jail's number is 763-324-5100. The Sheriff's headquarters is at 13301 Hanson Blvd NW in Andover (763-324-5000, weekdays 8 a.m. to 4:30 p.m.). The Sheriff's Office warns that it never calls anyone demanding bail or warrant money."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Video visits",
        paragraphs: [
          "Visits are by video, either on site at the jail or from home through ICSolutions for a fee. Book at least 24 hours ahead and no more than a week ahead. Each person gets one 20-minute visit a day, and a countdown on screen shows the time left. For on-site visits, arrive no more than five minutes early and do not wait around in the lobby.",
          "Up to two adults can visit on site at a time. Children may come if an adult keeps them under control, and they cannot be left alone in the lobby or on the grounds. Sheer or revealing clothing, such as tube tops, low necklines, and very short shorts or skirts, is not allowed, and neither are gang symbols or vulgar images. Visits are recorded, and none are allowed if a no-contact or restraining order is in place. Staff can deny, change, or cancel visits, and holiday schedules may differ."
        ],
        sources: [
          {
            label: "Anoka County, Visiting Information",
            url: "https://www.anokacountymn.gov/450/Visiting-Information"
          },
          {
            label: "Anoka County, Visiting Rules",
            url: "https://www.anokacountymn.gov/445/Visiting-Rules"
          }
        ]
      },
      {
        id: "phones",
        heading: "Calls, voicemail, and tablets",
        paragraphs: [
          "Phones are generally available from 9 a.m. to 10 p.m. every day. Everyone gets one free call at booking, and later calls cost money. ICSolutions runs the phones (888-506-8407); families set up prepaid accounts by phone or online, and people in custody can buy calling cards through commissary.",
          "The jail does not take incoming calls, though urgent messages may be passed on after staff verify them. You can leave a voicemail at 763-575-8506. To block calls, use the phone prompts or call the duty sergeant at 763-324-5106.",
          "To pay for tablet apps or calls, fund an Inmate Canteen account, which the person can then move to their ICSolutions account."
        ],
        sources: [
          {
            label: "Anoka County, Phone Calls and Messages",
            url: "https://www.anokacountymn.gov/2216/Phone-Calls-Messages"
          },
          {
            label: "Anoka County, Inmate Tablet System",
            url: "https://www.anokacountymn.gov/3861/Inmate-Tablet-System"
          }
        ]
      },
      {
        id: "money",
        heading: "Money for commissary",
        paragraphs: [
          "Deposits are made online through Inmate Canteen, run by TurnKey Corrections, or at the jail lobby kiosk. The kiosk takes cash only and is open every day from 7 a.m. to 10 p.m. Money pays for calls, vending, and food and hygiene items, and commissary is delivered on Tuesdays and Fridays."
        ],
        sources: [
          {
            label: "Anoka County, Commissary Account",
            url: "https://www.anokacountymn.gov/444/Commissary-Account"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail",
        paragraphs: [
          "Address letters to the person's full name, Anoka County Jail, 325 E Jackson Street, Anoka, MN 55303, and send them through the U.S. Postal Service. Postage-due and C.O.D. mail are refused. Each mailing can hold up to five items for scanning, with photos no larger than 4 by 6 inches and paper no larger than 8½ by 11.",
          "People in custody do not get the originals, and mail is thrown away after 30 days, so do not send anything you need back. If one item breaks the rules, the whole mailing is returned, or destroyed if there is no return address. Legal mail is opened in front of the person."
        ],
        list: [
          "Not allowed: boxes, padded or plastic packaging, or metal parts; blank paper, envelopes, or stamps; musical, pop-up, sticker, or glitter cards; cash, checks, money orders, or gift cards; stained items; sexual, gang, or coded content; magazines and newspapers."
        ],
        sources: [{ label: "Anoka County, Mail", url: "https://www.anokacountymn.gov/451/Mail" }]
      },
      {
        id: "property",
        heading: "Picking up property",
        paragraphs: [
          "The person in custody first fills out a property transfer naming you. Then you can pick the property up weekdays from 9 a.m. to 5 p.m. or during scheduled visiting hours. Bring a government photo ID, and allow up to 48 hours for the transfer to be processed."
        ],
        sources: [
          {
            label: "Anoka County, Release of Inmate Property",
            url: "https://www.anokacountymn.gov/452/Release-of-Inmate-Property"
          }
        ]
      },
      {
        id: "workhouse",
        heading: "The Anoka County Workhouse",
        paragraphs: [
          "People sentenced to work release, sometimes called Huber, serve their time at the Anoka County Workhouse. It is a 240-bed minimum-security building run by Community Corrections in the Vail Building, 3300 4th Ave N. in Anoka (763-324-4860). Mail for residents goes to Anoka County Corrections, Anoka County Workhouse, 2100 3rd Ave STE C100, Anoka, MN 55303-5037.",
          "The Workhouse offers GED classes, religious services, chemical dependency support groups and treatment, work release, and paid work crews. Work release costs $23 a day plus a $30 intake fee. Jobs must be within 50 miles, up to six days and 50 hours a week. Prescriptions brought in must have been filled within 90 days and be in the original labeled bottle. Visits are by video through Inmate Canteen."
        ],
        sources: [
          {
            label: "Anoka County, Workhouse and Work Release",
            url: "https://www.anokacountymn.gov/569/Workhouse---Work-Release"
          },
          {
            label: "Anoka County, Workhouse Expectations",
            url: "https://www.anokacountymn.gov/4728/Workhouse-Expectations"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Court and records",
        paragraphs: [
          "Cases are heard at the Anoka County Courthouse, 2100 3rd Avenue, Anoka (763-760-6700), in Minnesota's Tenth Judicial District. The court's Self-Help Center is in Room C160 (763-760-6699). Minnesota Court Records Online shows cases and hearing dates.",
          "Sheriff's Office data and police reports are requested through the county's online records portal, by mail to the Andover headquarters, or by phone at 763-324-5050. Fees are charged as state law allows. People asking for data about themselves get an answer within 10 business days."
        ],
        sources: [
          {
            label: "Minnesota State Law Library, Anoka County legal referrals",
            url: "https://mn.gov/law-library/research-links/legal-referrals/anoka.jsp"
          },
          {
            label: "Anoka County, Request Data",
            url: "https://www.anokacountymn.gov/4157/Request-Data"
          }
        ]
      }
    ],
    notPublished: [
      "Visiting hours and ID rules for social visitors",
      "How and where to post bail",
      "Release times",
      "Medical and medication rules at the jail",
      "Deposit and phone fees"
    ]
  },

  "texas/jefferson-county": {
    facilityName: "Jefferson County Correctional Facility",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Jefferson County Correctional Facility Guide (Beaumont): Visits, Mail, Money, and Bond",
    description:
      "Visiting days by housing area, Smart Communications calls and messages, deposit options and fees, the mail-scanning address, how bail and bond work, release phones, and records requests for the Jefferson County jail in Beaumont, Texas.",
    intro: [
      "The Jefferson County Correctional Facility at 5030 Highway 69 South in Beaumont is run by the Jefferson County Sheriff's Office. It is a short-term, direct-supervision jail certified by the Texas Commission on Jail Standards, and the Sheriff reports a daily average of more than 800 people. Deposit pages also list a second site, the Jefferson Downtown Jail.",
      "The facility receptionist answers at 409-726-2500. Book-in is 409-726-2540, releases 409-726-2541, and corrections finance 409-726-2542. The Sheriff's Office is at 1001 Pearl Street, Suite 103, and answers at 409-835-8411 on weekdays from 8 a.m. to 5 p.m."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting days and rules",
        paragraphs: [
          "Visiting runs Wednesday through Sunday from 11 a.m. to 8 p.m. and is closed Monday and Tuesday. Each person gets two 30-minute visits a week, and every visit must be booked before the day of the visit by calling 409-726-2565. Visits at the facility are free. Video visits from home through SmartInmate cost 20 cents a minute in 15- or 30-minute blocks.",
          "Bring only your ID, your keys, and cash or a card for the lobby kiosk. Phones and smart devices are not allowed in the building. Once you arrive, stay in the visitation building until your visit ends, or the visit will be stopped."
        ],
        list: [
          "Wednesday: North Q side and FB; South maximum security and FA.",
          "Thursday: North general population and youths; South females.",
          "Friday: North maximum security and FA; South P side.",
          "Saturday: North females; South general population and youths.",
          "Sunday: North P side dorms; South Q side and FB."
        ],
        sources: [
          {
            label: "Jefferson County Sheriff, Visitation",
            url: "https://www.sheriff.jeffersoncountytx.gov/visitation"
          },
          {
            label: "Jefferson County Sheriff, Send Money to an Inmate",
            url: "https://www.sheriff.jeffersoncountytx.gov/sendMoneyToAnInmate"
          }
        ]
      },
      {
        id: "phones",
        heading: "Calls, messages, and photos",
        paragraphs: [
          "Phones, messages, and remote video run through Smart Communications, whose customer care line is 888-253-5178, open every day from 7 a.m. to midnight Eastern time. You create an account on SmartInmate, and the person in custody must accept your request before you can connect.",
          "There are two kinds of phone account. A prepaid collect account belongs to you and can also pay for voicemails. A PIN debit account belongs to the person in custody. Each person gets two free electronic messages every Saturday, and after that messages cost 50 cents each. Electronic photos cost $1 each."
        ],
        list: [
          "Deposit online, by automated phone, or at the lobby kiosk: $3 fee.",
          "Deposit through a live operator: $5.95 fee.",
          "Deposit by mail with a money order or certified check to Smart Communications Deposit Center, P.O. Box 1848, Pinellas Park, FL 33780, including the account phone number and your own: no fee."
        ],
        sources: [
          {
            label: "Jefferson County Sheriff, Send Money to an Inmate",
            url: "https://www.sheriff.jeffersoncountytx.gov/sendMoneyToAnInmate"
          }
        ]
      },
      {
        id: "money",
        heading: "Money for commissary",
        paragraphs: [
          "Commissary money goes through Access Corrections. You can use its app or website, call 866-345-1884, pay cash at a participating store, or use the kiosk in the visitation building, which takes deposits Wednesday through Sunday from 11 a.m. to 8 p.m. There is also an automated deposit line at 888-988-4768. You will need the person's ID number, or full name and date of birth, and the site number: 164 for the Correctional Facility or 170 for the Downtown Jail. Service fees vary by method.",
          "Money orders made out to the person, with their ID number, can be mailed to 5030 Hwy 69 S., Beaumont, TX 77705. Care packages are ordered through Access Securepak."
        ],
        sources: [
          {
            label: "Jefferson County Sheriff, Send Money to an Inmate",
            url: "https://www.sheriff.jeffersoncountytx.gov/sendMoneyToAnInmate"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail",
        paragraphs: [
          "Since August 2019, personal mail has been scanned by Smart Communications and read on kiosks inside the jail. Postcards, letters, and greeting cards go to the address below. The person's name and booking or ID number must be printed clearly on the envelope or postcard. After release, people can download their mail for free.",
          "Legal mail, court papers, bank statements, money orders, and publications do not go to the scanning center. Send them to the facility at 5030 Hwy 69 S., Beaumont, TX 77705."
        ],
        list: [
          "JCSO-SCH, the person's name and booking number (ID number), 9490 FM 1960 Bypass W #355, Humble, TX 77338."
        ],
        sources: [
          {
            label: "Jefferson County Sheriff, Send Mail to an Inmate",
            url: "https://www.sheriff.jeffersoncountytx.gov/sendMailToAnInmate"
          }
        ]
      },
      {
        id: "bail",
        heading: "Bail and bond",
        paragraphs: [
          "After arrest, a magistrate reviews probable cause, sets bail using the statewide Public Safety Report System, considers a personal bond, and sets bond conditions. Magistrate court meets every day, holidays included.",
          "A cash bond is paid in U.S. currency and held by the Sheriff. It is refunded when a court orders it, minus a state-allowed administrative fee where it applies. Split bonds, such as part cash and part surety, are not allowed. Surety bonds must come from a bondsman licensed by the county Bail Bond Board, and the county does not accept electronic bonds. The Sheriff's pages do not say when or where to pay a bond, so call book-in at 409-726-2540 first."
        ],
        sources: [
          {
            label: "Jefferson County, Magistrate Court",
            url: "https://jeffersoncountytx.gov/Magistrate/"
          },
          { label: "Jefferson County, Bail Bond Board", url: "https://jeffersoncountytx.gov/bbb" }
        ]
      },
      {
        id: "release-medical",
        heading: "Release, medical care, and programs",
        paragraphs: [
          "People leave the facility after posting bond, paying fines, getting credit for time served, when the district attorney refuses the case, or when they are sent to the Texas Department of Criminal Justice. For release questions, call 409-726-2541.",
          "A state-certified paramedic screens everyone at intake, and medical staff then take a history, do a physical, and open a medical chart. The facility offers anger management, GED classes, auto body repair, parenting, AA meetings, and reading classes, and it has a law library."
        ],
        sources: [
          {
            label: "Jefferson County Sheriff, Corrections",
            url: "https://www.sheriff.jeffersoncountytx.gov/corrections/69e7e305a0015e922705f4f4"
          },
          {
            label: "Jefferson County Sheriff, Contact Us",
            url: "https://www.sheriff.jeffersoncountytx.gov/contactUs"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Courts and records",
        paragraphs: [
          "Felony cases are filed with the District Clerk at 1085 Pearl Street, Room 203, Beaumont (409-835-8580, districtclerk@jeffersoncountytx.gov). The Criminal District Court and 252nd District Court share 409-835-8431. Misdemeanors are heard in the County Courts at Law, with No. 2 at 409-835-8429 and No. 3 at 409-835-8698.",
          "Sheriff's records are requested by email at records@jeffersoncountytx.gov, with your name or organization, phone, mailing address, and details of the record, or with the Sheriff's request form. Costs are as set by state law. Victims can sign up for custody notices through the state's IVSS service."
        ],
        sources: [
          {
            label: "Jefferson County District Clerk, Contact",
            url: "https://jeffersoncountytx.gov/dclerk/contact.html"
          },
          {
            label: "Jefferson County, County Court at Law No. 2",
            url: "https://jeffersoncountytx.gov/ccourts/cc2.htm"
          },
          {
            label: "Jefferson County Sheriff, Records Request",
            url: "https://www.sheriff.jeffersoncountytx.gov/recordsRequest"
          }
        ]
      }
    ],
    notPublished: [
      "A dress code, rules for children, and which IDs are accepted for visits",
      "Where, when, and in what form to pay a bond",
      "Release hours and how to pick up property",
      "Rules for dropping off medication",
      "Banned items in personal mail",
      "Records fee amounts"
    ]
  },

  "texas/galveston-county": {
    facilityName: "Galveston County Jail",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Galveston County Jail Guide: Visiting Schedule, Dress Code, Mail, Bond, and Records",
    description:
      "Visiting days by pod, session times, visitor limits and dress code, the mail-scanning address, how bond and release work, court clerks, and records requests for the Galveston County Jail in Galveston, Texas.",
    intro: [
      "The Galveston County Jail is at 5700 Avenue H in Galveston and is run by the Corrections Bureau of the Galveston County Sheriff's Office. The Texas Commission on Jail Standards' November 2026 report lists room for 1,223 people, with 1,039 held that day.",
      "The jail's number is 409-766-2315. The Sheriff's Office is at 601 54th Street (409-766-2300), and dispatch is 409-766-2322."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting schedule",
        paragraphs: [
          "Visits are registered online through GettingOut, linked from the Sheriff's corrections page. Which days you can visit depends on the person's pod, and Saturday appears in both groups. Every listed day has three sessions: 8 to 10:30 a.m., 1:15 to 4:25 p.m., and 6:30 to 11:40 p.m.",
          "Each person can have one visit a day and two a week, with up to two visitors per visit. One child may come with an adult and may not be left alone. A visitor may see only one person a day. Visitors 16 and older need proper identification, but the page does not list which IDs are accepted.",
          "Longer special visits are possible for visitors traveling more than 240 miles, once every three months, and for emergencies such as a death in the immediate family."
        ],
        list: [
          "Pods B, D, E, and I: Monday, Wednesday, Friday, and Saturday.",
          "Pods C, F, G, H, M, and K: Tuesday, Thursday, Saturday, and Sunday."
        ],
        sources: [
          {
            label: "Galveston County Sheriff, Corrections",
            url: "https://sheriff.galvestoncountytx.gov/Corrections.html"
          }
        ]
      },
      {
        id: "lobby-rules",
        heading: "Lobby rules and dress code",
        paragraphs: [
          "Phones, smart watches, game consoles, tablets, computers, cameras, and any other device that records sound, video, or pictures are not allowed in the front lobby. Recording a visit leads to a permanent ban. Loud or rude behavior, swapping visitors, or trying to visit someone else ends the visit and can lead to a ban. Gated parking is off limits, and cars parked there may be ticketed or towed."
        ],
        list: [
          "No offensive images or words on clothing.",
          "Shorts and skirts no shorter than 3 inches above the middle of the knee.",
          "Shoulders covered, including with dresses.",
          "Nothing that shows the midriff, back, cleavage, or thighs, and nothing see-through.",
          "No open-toed shoes, flip-flops, sandals, or slippers."
        ],
        sources: [
          {
            label: "Galveston County Sheriff, Corrections",
            url: "https://sheriff.galvestoncountytx.gov/Corrections.html"
          }
        ]
      },
      {
        id: "mail",
        heading: "Mail",
        paragraphs: [
          "Since November 1, 2023, personal mail has been scanned onto a digital system and does not go to the jail. Mail sent to the jail and postmarked after that date is returned to the sender. Use the facility's full name and state, the person's full name and ID number, and your full name and street address as the return address. Only personal mail, such as letters, pictures, and drawings, goes to this address.",
          "Do not send legal mail, checks, or money orders to the scanning address. The Sheriff's notice says to follow the jail's own rules for those, but it does not give a second address, so call the jail first."
        ],
        list: [
          "Galveston County Jail, TX, the person's name and ID number, P.O. Box 247, Phoenix, MD 21131."
        ],
        sources: [
          {
            label: "Galveston County Sheriff, Mail notice",
            url: "https://sheriff.galvestoncountytx.gov/forms/transition.pdf"
          }
        ]
      },
      {
        id: "bond-release",
        heading: "Bond, calls after booking, and release",
        paragraphs: [
          "After booking, each person gets two free two-minute calls to arrange release, tell family, or reach a lawyer.",
          "Most people need a bond or fine paid before they can leave. You can pay the full amount yourself or contact a bondsman; the Sheriff's Office says the law does not let it recommend one. A person joins the release line only after every payment and form is received, and staff check the paperwork and confirm identity before letting them go. The Sheriff's pages do not say where, when, or how to pay, so call the jail at 409-766-2315."
        ],
        sources: [
          {
            label: "Galveston County Sheriff, Corrections",
            url: "https://sheriff.galvestoncountytx.gov/Corrections.html"
          }
        ]
      },
      {
        id: "courts",
        heading: "Courts",
        paragraphs: [
          "The District Clerk is at 600 59th Street, Suite 4001, Galveston (409-766-2424, dcweb@co.galveston.tx.us). The County Clerk's mailing address is P.O. Box 17253, Galveston, TX 77552 (409-766-2200). The county has the 10th, 56th, 122nd, 212th, 306th, and 405th District Courts, along with County Courts at Law No. 1, 2, and 3."
        ],
        sources: [
          {
            label: "Texas Judicial Directory",
            url: "https://card.txcourts.gov/DirectorySearch.aspx"
          }
        ]
      },
      {
        id: "records",
        heading: "Records and custody notices",
        paragraphs: [
          "Sheriff's records are requested in writing from the Records Division by email at GCSOrecords@co.galveston.tx.us, by mail, or in person at 601 54th Street, Galveston, TX 77551 (409-766-2320). Victims can sign up for custody notices through the state's IVSS service, which the Sheriff links from its home page."
        ],
        sources: [
          {
            label: "Galveston County Sheriff, Records",
            url: "https://sheriff.galvestoncountytx.gov/ID.html"
          },
          {
            label: "Galveston County Sheriff, home page",
            url: "https://sheriff.galvestoncountytx.gov/index.html"
          }
        ]
      }
    ],
    notPublished: [
      "How to put money on a person's account, and the phone provider",
      "Whether visits are in person or by video, how long they last, and how to cancel",
      "Where to send legal mail, books, or money orders, and which items are banned",
      "Where and how to pay a bond",
      "Release hours and property pickup",
      "Medication rules and programs",
      "Records fees and a working online case search"
    ]
  },

  "texas/potter-county": {
    facilityName: "Potter County Detention Center",
    reviewedAt: "December 13, 2026",
    reviewedIso: "2026-12-13",
    title: "Potter County Detention Center Guide (Amarillo): Visits, Mail, Money, and Records",
    description:
      "Visiting days by last name, ID and lobby rules, collect calls, the deposit kiosk and online deposits, scanned mail and book rules, daily magistrate hearings, court clerks, and records requests at the Potter County Detention Center in Amarillo, Texas.",
    intro: [
      "The Potter County Detention Center is at 13100 NE 29th Avenue in Amarillo and is run by the Potter County Sheriff's Office. It opened in November 1995 with 576 general-population beds, a 27-bed infirmary, and two cells for violent behavior. The Texas Commission on Jail Standards' November 2026 report lists room for 598 people, with 544 held that day. It holds people awaiting trial, people sentenced to county time, and people waiting to go to state or federal prisons.",
      "The Detention Center's number is 806-335-4100. The Sheriff's Office is across the road at 13103 NE 29th Avenue (806-379-2900)."
    ],
    sections: [
      {
        id: "visiting",
        heading: "Visiting days and rules",
        paragraphs: [
          "Visits are in person through glass; contact visits are not allowed. The day depends on the first letter of the person's last name. Hours are 8:30 to 11:30 a.m. and 6:30 to 9:30 p.m., and registration opens 15 minutes before each session. Each person gets two 20-minute visits per week, counted Sunday through Saturday.",
          "Two adults can visit at once, or one adult with children under 16, and the adult is responsible for the children. Shoes, a shirt, and proper clothing are required. Phones, cameras, purses, bags, packages, umbrellas, strollers, baby toys, and glass baby bottles are not allowed in the visiting area. Anyone held at the jail in the last six months may not visit, unless they are the person's spouse, parent, or child and a supervisor approves.",
          "Special visits are only for confirmed emergencies. Visitors traveling more than 150 miles are considered case by case, with up to two special visits every 30 days."
        ],
        list: [
          "A–D: Monday. E–J: Tuesday. K–N: Wednesday. O–R: Thursday. S–Z: Friday.",
          "Accepted ID: a current Texas or out-of-state driver's license or ID card, a military ID, or an alien ID card. A paper license must come with another photo ID showing the right address."
        ],
        sources: [
          {
            label: "Potter County Sheriff, Detention Center",
            url: "https://www.pottercountysheriff.org/detention-center"
          },
          { label: "Potter County Sheriff, FAQ", url: "https://www.pottercountysheriff.org/faq" }
        ]
      },
      {
        id: "phones-money",
        heading: "Calls and money",
        paragraphs: [
          "You cannot call someone in the Detention Center. They make collect calls from their housing units, and if your phone will not take collect calls, ask your own phone company. To stop calls from the jail, ask the Detention Center for a call block.",
          "Deposits go through Access Corrections Secure Deposits, online or by phone at 866-345-1884 at any hour, or at the kiosk in the visitation lobby. The kiosk takes cash, debit cards, and credit cards, but not prepaid cards. Cash must be U.S. bills of $5 or more, and no change is given. There is no deposit limit. Money orders and cashier's checks sent by mail are returned. People in custody cannot send money out. Commissary sells snacks, underwear, writing supplies, and hygiene items."
        ],
        sources: [
          {
            label: "Potter County Sheriff, Detention Center",
            url: "https://www.pottercountysheriff.org/detention-center"
          },
          { label: "Potter County Sheriff, FAQ", url: "https://www.pottercountysheriff.org/faq" }
        ]
      },
      {
        id: "mail",
        heading: "Mail and books",
        paragraphs: [
          "Since December 1, 2023, personal mail has gone through TextBehind. It is scanned, checked, and delivered on tablets. Print the person's SO number clearly on the envelope; it is shown on the jail roster. Every letter needs a return address. Mail problems go to info@TextBehind.com.",
          "Legal mail, court papers, and publications go straight to the Detention Center at 13100 NE 29th Avenue, Amarillo, TX 79111. Soft-cover books and one small soft-cover Bible are accepted only from a publisher or distributor, sealed in its shipping box. Books go to the jail library when the person is done or released. Magazines, newspapers, and other periodicals are not accepted, and items the person cannot keep are returned at the sender's cost."
        ],
        list: [
          "Potter County Detention Center, the person's name and SO number, P.O. Box 247, Phoenix, MD 21131."
        ],
        sources: [
          {
            label: "Potter County Sheriff, Detention Center",
            url: "https://www.pottercountysheriff.org/detention-center"
          },
          { label: "Potter County Sheriff, FAQ", url: "https://www.pottercountysheriff.org/faq" }
        ]
      },
      {
        id: "court-bond",
        heading: "Magistrate hearings and bond",
        paragraphs: [
          "Magistrate hearings, where charges are read and bond is set, are held every day at 11 a.m. and can be watched from the Detention Center reception area. The Sheriff's Office does not give out court dates.",
          "Bondsmen are licensed by the county Bail Bond Board, which posts its current list of bail bond companies, its rules, and a form to ask for a bond fee back. The Sheriff's pages do not explain how to post bond, so call the Detention Center at 806-335-4100 first."
        ],
        sources: [
          {
            label: "Potter County Sheriff, Detention Center",
            url: "https://www.pottercountysheriff.org/detention-center"
          },
          {
            label: "Potter County, Bail Bond Board",
            url: "https://www.co.potter.tx.us/page/BailBondBoard"
          }
        ]
      },
      {
        id: "property-medical",
        heading: "Property, medical care, and programs",
        paragraphs: [
          "A person in custody can ask to release their belongings to a visitor, and staff fill out the paperwork at the time of the visit.",
          "The jail has a 23-bed medical unit with a trauma room, exam room, pharmacy, and dental room. A local doctor and a dentist each come once a week, and a registered nurse leads a staff of EMTs, paramedics, and licensed vocational nurses. Programs include GED classes, life skills, Houses of Healing, Seeking Safety, and a faith-based group for women."
        ],
        sources: [
          { label: "Potter County Sheriff, FAQ", url: "https://www.pottercountysheriff.org/faq" },
          {
            label: "Potter County Sheriff, Detention Center",
            url: "https://www.pottercountysheriff.org/detention-center"
          }
        ]
      },
      {
        id: "courts-records",
        heading: "Court clerks and records",
        paragraphs: [
          "Felony records are kept by the District Clerk at 350 SE 6th Avenue, Suite 1B, Amarillo. The Criminal Department is at 806-379-2313 and criminalinformation@co.potter.tx.us, and public search computers are open weekdays from 8 a.m. to 5 p.m. Copies cost 50 cents a page, or $1 a page certified. Misdemeanor cases are handled by the County Clerk at 500 S. Fillmore Street, Suite 201 (court department 806-379-2284), where copies are $1 a page.",
          "Sheriff's records can be requested online, by email at LEC-PublicRecords@co.potter.tx.us, by mail to 13103 NE 29th Avenue, Amarillo, TX 79111, or in person on weekdays from 8 a.m. to 4 p.m. with a photo ID (806-379-2932). Arrest records are held by the agency that made the arrest. Victims can sign up for custody notices through the state's IVSS service, which replaced VINE in Texas on September 1, 2025."
        ],
        sources: [
          {
            label: "Potter County, District Clerk",
            url: "https://www.co.potter.tx.us/page/District.Clerk"
          },
          {
            label: "Potter County, County Clerk",
            url: "https://www.co.potter.tx.us/page/County.Clerk"
          },
          {
            label: "Potter County Sheriff, Public Records",
            url: "https://www.pottercountysheriff.org/public-records"
          }
        ]
      }
    ],
    notPublished: [
      "The phone provider and how to message someone",
      "How, where, and when to post bond",
      "Release hours",
      "Rules for dropping off medication",
      "Deposit and records fees",
      "Work release"
    ]
  }
};

export function findJailGuide(state: string, county: string): JailGuide | undefined {
  return guides[`${state}/${county}`];
}

export const jailGuideKeys = Object.freeze(Object.keys(guides));

export function jailGuidePath(state: string, county: string): string {
  return `/${state}/${county}/jail-guide/`;
}
