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
  }
};

export function findJailGuide(state: string, county: string): JailGuide | undefined {
  return guides[`${state}/${county}`];
}

export const jailGuideKeys = Object.freeze(Object.keys(guides));

export function jailGuidePath(state: string, county: string): string {
  return `/${state}/${county}/jail-guide/`;
}
