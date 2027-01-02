export type CountyGuideSection = Readonly<{
  title: string;
  body: string;
  sourceLabel: string;
  sourceUrl: string;
}>;

export type CountyGuideFaq = Readonly<{
  question: string;
  answer: string;
}>;

export type CountyGuideProfile = Readonly<{
  facilityName: string;
  address: string;
  phone: string;
  operatedBy: string;
  reviewedAt: string;
  overview: string;
  contactSourceLabel: string;
  contactSourceUrl: string;
  sections: readonly CountyGuideSection[];
  /** County-specific questions shown ahead of the shared roster FAQ. */
  faq: readonly CountyGuideFaq[];
}>;

const profiles: Readonly<Record<string, CountyGuideProfile>> = {
  "iowa/dallas-county": {
    facilityName: "Dallas County Jail",
    address: "28985 Thin Blue Line Lane, Adel, IA 50003",
    phone: "515-993-5815",
    operatedBy: "Dallas County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Dallas County Sheriff's Office operates the correctional facility in Adel and publishes its current Inmate Inquiry. Official county pages also explain intake, release, bond, deposits, communication, visitation, and mail.",
    contactSourceLabel: "Official Dallas County Jail contact",
    contactSourceUrl: "https://www.dallascountyiowa.gov/508/Contact",
    sections: [
      {
        title: "Visitation and communication",
        body: "Video visits, inmate telephone service, and email correspondence use CIDNET. The county directs account and setup questions to the provider support area; review the official page before scheduling a visit.",
        sourceLabel: "Official inmate account and communication page",
        sourceUrl: "https://www.dallascountyiowa.gov/366/Inmate-Account-Bond"
      },
      {
        title: "Money and commissary",
        body: "Family and friends may deposit money online, by phone, or at the facility kiosk. The inmate's name or ID number is required; use only the setup link published by Dallas County.",
        sourceLabel: "Official inmate deposit instructions",
        sourceUrl: "https://www.dallascountyiowa.gov/366/Inmate-Account-Bond"
      },
      {
        title: "Mail",
        body: "Mail must include the inmate's full name, arrest number, cell number, and P.O. Box 187, Adel, IA 50003-0187. Incoming mail is searched under the county's published rules, and cash or personal checks should not be mailed. Mail is delivered to inmates Monday through Friday. The jail does not accept mail from anyone who was held in the Dallas County Jail within the previous six months. Paperback books are allowed and hardbacks are not; books brought in become jail property when the inmate is released.",
        sourceLabel: "Official inmate mail rules",
        sourceUrl: "https://www.dallascountyiowa.gov/368/Inmate-Visitation"
      },
      {
        title: "Bail and court records",
        body: "Dallas County gives three ways to post a cash bond. At the Clerk of Court in the Dallas County Courthouse in Adel, during regular business hours, only cash, cashier's checks, or money orders are accepted, made payable to the Dallas County Clerk of Court; the Clerk hands you a certificate of payment to present to a jailer at the jail. At the jail in Adel, the Jail Teller in the lobby takes cash or credit card. Payment can also be made online through the link on the county's bond page. A bonding company sets its own terms, and Sheriff's staff cannot recommend one.",
        sourceLabel: "Official bond information",
        sourceUrl: "https://www.dallascountyiowa.gov/367/Bond-Information"
      },
      {
        title: "First court appearance and pretrial release",
        body: "On a new charge, a person sees the magistrate judge within 24 hours. The magistrate sets the time, tells the person the charges and, if appropriate, sets a bond amount. Someone arrested on a District Court warrant for failure to appear sees a judge the following Tuesday, Thursday, or Friday, depending on the degree of the crime; if that judge does not release them, the final court appearance could be up to 90 days away. A person who cannot post bond may apply for pretrial release through the 5th Judicial District Department of Correctional Services, and those who meet its criteria are released on their own recognizance. The jail lists Pretrial Release Information at 515-993-2136 and the Public Defenders Office at 515-725-1825.",
        sourceLabel: "Dallas County Sheriff: Jail Division",
        sourceUrl: "https://www.dallascountyiowa.gov/364/Jail-Division"
      },
      {
        title: "Medical costs",
        body: "The jail contracts with Advanced Correctional Healthcare for its nurse and doctor, and an inmate who is ill fills out a request for medical attention. The jail does not pay for health care: doctor, hospital, ambulance, medication, and dental costs are charged to the inmate's commissary account. When a charge is larger than the balance, the account goes into deficit, and new deposits are applied to the deficit until it is paid.",
        sourceLabel: "Dallas County Sheriff: Jail Division",
        sourceUrl: "https://www.dallascountyiowa.gov/364/Jail-Division"
      }
    ],
    faq: [
      {
        question: "Does Dallas County Jail offer video visits?",
        answer:
          "Yes. Video visits, phone calls, and email messages with people held at the Dallas County Jail all go through CIDNET, and families set up a CIDNET account before the first visit. The county does not post a weekly visiting schedule on its jail pages, so call 515-993-5815 to confirm a time."
      },
      {
        question: "How do I put money on an inmate's account in Dallas County?",
        answer:
          "Deposits can be made online, by phone, or at the kiosk inside the jail in Adel, and you will need the person's name or inmate ID number. Do not mail cash or personal checks: money found in incoming mail is treated as contraband and posted to the account instead of being delivered."
      }
    ]
  },
  "iowa/cedar-county": {
    facilityName: "Cedar County Jail",
    address: "711 E. South St., Tipton, IA 52772",
    phone: "563-886-2121",
    operatedBy: "Cedar County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cedar County Jail is located in the Cedar County Law Enforcement Center in Tipton. The Sheriff's Office publishes the current roster and the facility's visitation, deposit, phone, and messaging instructions.",
    contactSourceLabel: "Cedar County Sheriff's Office",
    contactSourceUrl: "https://cedarcounty.iowa.gov/sheriff/",
    sections: [
      {
        title: "Visitation",
        body: "General visits are offered on Wednesday and Sunday and last 30 minutes. The county permits two adult visitors, requires a valid state photo ID, and does not allow visitors under 18 in the visiting area. The Sheriff's page does not post visit times: it makes the inmate responsible for telling family and friends when their visiting time is, including after a move to another unit or bunk. Inmates under disciplinary sanction do not get general visits. Anyone under 18 has to stay in the lobby, out of sight of the visiting area, with an adult. A person who was held in the Cedar County Jail within 30 days of the visiting day cannot visit until 30 days have passed since release. Purses, wallets, and cell phones stay in your vehicle or in the lockers in the vestibule, and a visit ends if any electronic device is used.",
        sourceLabel: "Official visitation rules",
        sourceUrl: "https://cedarcounty.iowa.gov/sheriff/inmate_visitation/"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's Office lists a lobby kiosk for cash or card deposits, phone deposits at 866-345-1884, and online deposits through Access Corrections or Smart Deposit. Transaction fees may apply.",
        sourceLabel: "Official commissary instructions",
        sourceUrl: "https://cedarcounty.iowa.gov/sheriff/inmate_visitation/"
      },
      {
        title: "Phone and messaging",
        body: "Cedar County identifies InmateSales as the provider for inmate phone service and chirping text messages and lists 877-398-7700 for provider support.",
        sourceLabel: "Official communication contacts",
        sourceUrl: "https://cedarcounty.iowa.gov/sheriff/inmate_visitation/"
      },
      {
        title: "Bail and court records",
        body: "Roster bond labels can change and are not a court ruling. Cedar County is in Iowa Judicial District 7. The Clerk of Court is at 400 Cedar St. in Tipton and lists 563-886-2101 for court questions. The county lists the Clerk of Court's hours as Monday through Friday, 8:00 a.m. to 4:30 p.m.",
        sourceLabel: "Official Cedar County court information",
        sourceUrl: "https://www.cedarcounty.iowa.gov/courts/"
      }
    ],
    faq: [
      {
        question: "What are the visiting days at Cedar County Jail?",
        answer:
          "General visits are held on Wednesday and Sunday. Each person in custody may have two 30-minute visits a week with up to two visitors aged 18 or older, and contact visits are not allowed. Every visitor fills out a registration form in the lobby and must show a valid state photo ID with full name and date of birth."
      },
      {
        question: "How can I add money to a Cedar County inmate's account?",
        answer:
          "Use the kiosk in the Sheriff's Office lobby with cash or a card, call 866-345-1884, or create an account with Access Corrections or Smart Deposit and deposit online. The lobby kiosk charges a transaction fee, much like an ATM."
      }
    ]
  },
  "iowa/cerro-gordo-county": {
    facilityName: "Cerro Gordo County Jail",
    address: "17262 Lark Ave., Mason City, IA 50401",
    phone: "641-421-3019",
    operatedBy: "Cerro Gordo County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cerro Gordo County Sheriff's Office runs the county jail inside the Law Enforcement Center at 17262 Lark Ave. in Mason City. Bond can be posted at any hour, and the jail's online population report lists each person's charges with their Iowa Code citations and bond type.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://cerrogordo.gov/sheriff/jail/",
    sections: [
      {
        title: "Visitation",
        body: "In-person visits are Wednesdays 6:30 to 8:30 p.m. and Sundays 1 to 3 p.m., and must be scheduled 24 hours ahead through Prodigy. Visits last 15 minutes; each inmate gets two a day, with up to two people per visit. Visitors must be 18 or older and show a government ID. Video visits from home are started by the inmate, who sends you a link by text or email once your Prodigy account is approved. An inmate can see no more than four people in a day. A wallet and car keys are the only personal items allowed in the visitation room. A visit missed because of court or an attorney visit is not rescheduled; the inmate waits for the next visiting day. Attorneys may visit during the Sheriff's Department's normal working hours, 8:00 a.m. to 5:00 p.m. For help registering for video visits, the page gives 866-700-4545 x7.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://cerrogordo.gov/sheriff/jail/"
      },
      {
        title: "Money and commissary",
        body: "Family and friends can add money to an inmate's commissary account 24 hours a day, at the kiosk in the jail lobby (cash, debit, or credit) or online through JailATM (cards only). Inmates can move commissary money to the jail phone system to pay for calls. Money left at release is returned on a debit card. An inmate can sign a release form to give commissary money or personal property to family, friends, an attorney, or a bondsman. Property left behind is kept for 30 days after release and then destroyed.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://cerrogordo.gov/sheriff/jail/"
      },
      {
        title: "Phone and mail",
        body: "Write to the inmate's name, Cerro Gordo County Law Enforcement Center, 17262 Lark Ave., Mason City, IA 50401, with your full name and address on the envelope. Packages are not accepted, and newspapers must come straight from the publisher. Inmates call out collect or with commissary funds; for problems with the inmate phone system, call 866-797-5778. Calls to an inmate's attorney are free, except calls made at booking. Mail is processed the day it arrives, or the next business day on weekends and holidays.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://cerrogordo.gov/sheriff/jail/"
      },
      {
        title: "Bail and court records",
        body: "Bond can be posted 24 hours a day, 7 days a week. The jail's population report shows the bond for each charge; when it reads cash/surety (sometimes c/s), a bail bondsman can be used. For court dates and times, call the Clerk of Court at 641-424-6431.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://cerrogordo.gov/sheriff/jail/"
      },
      {
        title: "Public defender",
        body: "The jail's contact list gives the Public Defender as 641-423-4181. The State Public Defender's Mason City office uses that number and is at 103 E. State Street, Suite 210, Mason City, IA 50401; its hours are 8:00 am to 4:30 pm, Monday through Friday.",
        sourceLabel: "Iowa State Public Defender: Mason City office",
        sourceUrl: "https://spd.iowa.gov/locations/mason-city-0"
      }
    ],
    faq: [
      {
        question: "When are visiting hours at the Cerro Gordo County Jail?",
        answer:
          "Wednesdays from 6:30 to 8:30 p.m. and Sundays from 1 to 3 p.m. Book the visit at least 24 hours ahead through Prodigy. Visits are 15 minutes, visitors must be 18 or older, and no one under 18 is allowed in the building."
      },
      {
        question: "How do I put money on an inmate's account in Cerro Gordo County?",
        answer:
          "Use the kiosk in the jail lobby in Mason City, which takes cash, debit, and credit cards, or deposit online through JailATM with a card. Both are available 24 hours a day."
      },
      {
        question: "What is the mailing address for the Cerro Gordo County Jail?",
        answer:
          "Write the inmate's name, then Cerro Gordo County Law Enforcement Center, 17262 Lark Ave., Mason City, IA 50401. Your full name and address must be on the envelope, or the mail is held in the inmate's property."
      },
      {
        question: "Can I use a bail bondsman in Cerro Gordo County?",
        answer:
          "Yes, when the charge or warrant lists the bond as cash/surety (c/s). Bonds can be posted at the jail at any hour. Call the jail at 641-421-3019 to confirm the amount."
      }
    ]
  },
  "iowa/black-hawk-county": {
    facilityName: "Black Hawk County Jail",
    address: "225 E. 6th St., Waterloo, IA 50703",
    phone: "319-291-2587",
    operatedBy: "Black Hawk County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Black Hawk County Jail is operated by the Sheriff's Office in Waterloo. The county publishes a current Who's In Jail roster and a detailed family-support page covering mail, deposits, communication, and visits.",
    contactSourceLabel: "Black Hawk County Sheriff's Office contact page",
    contactSourceUrl: "https://www.bhcso.org/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Visits use CIDNET. Local visits must be scheduled at least 24 hours ahead and take place at jail-lobby kiosks; remote visits may carry a provider fee. Frequency and available hours depend on the person's housing unit and security status. Posted hours outside the B through F pods: A1, Monday through Friday, 9:30 to 11:00 AM; A2, Wednesday, 8:00 to 11:00 AM and 12:00 to 2:30 PM; A3 lower tier, Monday through Friday, 8:00 to 9:00 AM; A3 upper tier, Monday through Friday, 1:30 to 2:30 PM; F-Pod administrative segregation, Wednesday only, 7:30 AM to 2:30 PM. Maximum security inmates are allowed two visits a week and Special Housing Unit inmates one. Visitors must be at least 18 with a non-expired government-issued photo ID, and no one under 18 may come along or wait in the visitation area. The person who scheduled an on-site visit has to be the one who attends. Visitors may not park in the front lot during business hours.",
        sourceLabel: "Official inmate and family support",
        sourceUrl: "https://www.bhcso.org/resources/inmates-families"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's Office accepts account deposits through the jail lobby kiosk, by approved mailed payment, and online through Inmate Canteen. Confirm the recipient and current fee before submitting funds.",
        sourceLabel: "Official inmate and family support",
        sourceUrl: "https://www.bhcso.org/resources/inmates-families"
      },
      {
        title: "Phone and mail",
        body: "Phone, video, and electronic messaging use CIDNET. Postal mail must include the inmate's name, the jail address, and a return address; personal mail is searched under facility rules. Letters and drawings must be typed or written in pen or pencil; colored pencils, crayons, markers, and paper with stickers, tape, perfume, or glitter are not accepted. Stamps and envelopes cannot be sent in. Books must be religious, educational, or legal, approved beforehand by the Jail Administrator, and sent directly from a publisher or an approved source such as Amazon.com. Mail for someone no longer in the jail is returned to the sender and is not forwarded.",
        sourceLabel: "Official communication and mail rules",
        sourceUrl: "https://www.bhcso.org/resources/inmates-families"
      },
      {
        title: "Bail and court records",
        body: "For case filings and current court information, contact the Black Hawk County Clerk of Court at 319-833-3331. Do not treat a roster charge or bond label as a disposition.",
        sourceLabel: "Official requested phone numbers",
        sourceUrl: "https://www.bhcso.org/resources/requested-phone-numbers"
      },
      {
        title: "Posting bond",
        body: "A cash bond is paid in cash at the Clerk of Court during its normal business hours, and the Clerk gives you documentation to take to the jail showing the bond is posted. Outside those hours the Sheriff's Office may accept cash bonds of no more than $5,000. If the bond order reads \"May post 10 percent cash with the Clerk of Court,\" the Sheriff's Office will not take the cash and it has to be paid to the Clerk during business hours. Bonding agents are allowed into a secure area of the jail to speak with inmates and post bail.",
        sourceLabel: "Black Hawk County Sheriff: Inmates & Families",
        sourceUrl: "https://www.bhcso.org/resources/inmates-families"
      },
      {
        title: "Booking and room and board fees",
        body: "The jail charges a $25.00 booking fee and $70.00 per day for room and board. Payments can be brought or mailed to the Sheriff's Office or made online through AllPaid with Payment Location Code 4359. For the balance due, a copy of a payment plan, or credits, call 319-291-5029 during normal business hours.",
        sourceLabel: "Black Hawk County Sheriff: Inmates & Families",
        sourceUrl: "https://www.bhcso.org/resources/inmates-families"
      },
      {
        title: "Property and court clothing",
        body: "When an inmate is taken to prison, a person they designate can pick up their property after they have left, and property not picked up within 5 days of notification is destroyed. In other cases an inmate can ask the housing sergeant to release property to a named person outside the jail; if the sergeant approves, the Sheriff's Office contacts that person to arrange a time. Court clothing has to be dropped off by the inmate's attorney, no earlier than two days before the court date and no later than 8:30 a.m. that day. Clothing is not accepted for initial appearances.",
        sourceLabel: "Black Hawk County Sheriff: Inmates & Families",
        sourceUrl: "https://www.bhcso.org/resources/inmates-families"
      },
      {
        title: "Public defender",
        body: "The Sheriff's phone list gives the Black Hawk County Public Defender's Office as 319-291-2535. That is the number of the State Public Defender's Waterloo Adult office at 3254 Kimball Avenue, Suite 2, Waterloo, IA 50702, which is open Monday through Friday from 8:00 am to 4:30 pm.",
        sourceLabel: "Iowa State Public Defender: Waterloo Adult office",
        sourceUrl: "https://spd.iowa.gov/locations/waterloo-adult-0"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Black Hawk County Jail?",
        answer:
          "Hours depend on the housing pod. Most general-population pods (B through F) have weekday blocks between 8:15 a.m. and 2:30 p.m., plus 7 to 8 p.m. Monday through Thursday, and each person may have one local visit per weekday of up to 30 minutes. All visits are booked through CIDNET; local visits at the lobby kiosks are free but must be scheduled 24 hours ahead."
      },
      {
        question: "How do I send money to someone in the Black Hawk County Jail?",
        answer:
          "There are three options: the lobby kiosk, which takes cash or cards 24 hours a day; an online deposit through Inmate Canteen; or a money order or certified cashier's check made out to the inmate and sent by USPS, UPS, or FedEx to 225 E. 6th St., Waterloo, IA 50703. Cash is no longer accepted at the front counter, and commissary deposits cannot be moved to a phone account."
      }
    ]
  },
  "texas/milam-county": {
    facilityName: "Milam County Jail",
    address: "512 N. Jefferson, Suite A, Cameron, TX 76520",
    phone: "254-697-7063",
    operatedBy: "Milam County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Milam County Sheriff's Office operates the county jail in Cameron and publishes the current inmate roster. Its jail page provides the facility's current mail, deposit, care-package, and visitation instructions.",
    contactSourceLabel: "Milam County Sheriff's Office",
    contactSourceUrl: "https://www.milamcountysherifftx.org/divisions",
    sections: [
      {
        title: "Visitation",
        body: "The published schedule lists visits on Tuesday and Sunday from 8:30–10:45 a.m. and 11:45 a.m.–4:30 p.m., with a lunch closure. Call the jail before traveling because facility operations can change the schedule.",
        sourceLabel: "Official Milam County Jail page",
        sourceUrl: "https://www.milamcountysherifftx.org/jail"
      },
      {
        title: "Money and care packages",
        body: "Milam County directs online inmate-account deposits and care-package orders to JailATM. The jail says it does not accept cash, money orders, cashier's checks, or other currency in person or by mail.",
        sourceLabel: "Official deposit instructions",
        sourceUrl: "https://www.milamcountysherifftx.org/jail"
      },
      {
        title: "Mail and communication",
        body: "Personal mail must be addressed to Milam County Jail, the inmate's name, P.O. Box 247, Phoenix, MD 21131. The official jail page does not publish a general inmate phone-provider procedure; call 254-697-7063 for current instructions.",
        sourceLabel: "Official inmate mail instructions",
        sourceUrl: "https://www.milamcountysherifftx.org/jail"
      },
      {
        title: "Bail and court records",
        body: "Court status and filed case records must be confirmed with the appropriate court. The Milam County District Clerk is at 102 S. Fannin, Suite 5, Cameron, and lists 254-697-7052. Its posted hours are Monday through Thursday 8:00 to 12:00 and 1:00 to 5:00, and Friday 8:00 to 12:00 and 1:00 to 4:00. The office does not handle traffic tickets, and its page links an online court search.",
        sourceLabel: "Milam County: District Clerk",
        sourceUrl: "https://newtools.cira.state.tx.us/page/milam.distclerk"
      },
      {
        title: "First court appearance",
        body: "Milam County's justices of the peace list the magistration docket as 9:00 AM to 5:00 PM daily and as needed on weekends, and their page links a video feed of the docket. Precincts 1 and 2 are at 204 N. Central Ave in Cameron (Suites A and B), and Precinct 3 is at 313 N. Main in Rockdale. The Precinct 4 office in Thorndale is listed as temporarily closed, with Precinct 3 as the contact.",
        sourceLabel: "Milam County: Justice of the Peace",
        sourceUrl: "https://newtools.cira.state.tx.us/page/milam.jp"
      },
      {
        title: "Court-appointed lawyer",
        body: "A person who wants a court-appointed lawyer before the first court date can get the request forms from the arresting agency's municipal court or a justice of the peace office. The forms go back to the office that supplied them or straight to the District Court Coordinator. Milam County's plan requires the appointment by the end of the third working day after the request is received, whether or not a case has been filed yet.",
        sourceLabel:
          "Texas Indigent Defense Commission: Milam District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=34"
      }
    ],
    faq: [
      {
        question: "What days can I visit an inmate at Milam County Jail?",
        answer:
          "Visitation is on Tuesday and Sunday, from 8:30 to 10:45 a.m. and again from 11:45 a.m. to 4:30 p.m., with a lunch break in between. Call 254-697-7063 before you go if you have questions."
      },
      {
        question: "How do I put money on a Milam County inmate's account?",
        answer:
          "Deposits are made online through JailATM, which also handles care-package orders. The jail does not take cash, money orders, or cashier's checks, either in person or by mail."
      }
    ]
  },
  "texas/hutchinson-county": {
    facilityName: "Hutchinson County Jail",
    address: "500 N. Main St., Stinnett, TX 79083",
    phone: "806-878-4012",
    operatedBy: "Hutchinson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Hutchinson County Sheriff's Office publishes the current jail roster and facility information for the county jail in Stinnett, including a physical address, mailing address, phone number, and visitation schedule.",
    contactSourceLabel: "Official Hutchinson County Jail page",
    contactSourceUrl:
      "https://www.co.hutchinson.tx.us/government/sheriff-s-office/jail-information/",
    sections: [
      {
        title: "Visitation",
        body: "The county lists male visitation Tuesday from 8–11:30 a.m. and 1–3:30 p.m. and Saturday from 9 a.m.–noon; female visitation is Thursday from 8–11:30 a.m. and 1–3:30 p.m. and Saturday from 1–4 p.m. Confirm the schedule before traveling.",
        sourceLabel: "Official visitation schedule",
        sourceUrl: "https://www.co.hutchinson.tx.us/government/sheriff-s-office/jail-information/"
      },
      {
        title: "Money and commissary",
        body: "The official jail page does not publish an online deposit provider or detailed commissary procedure. Call the jail at 806-878-4012 before sending funds so the method and recipient can be confirmed.",
        sourceLabel: "Official jail contact",
        sourceUrl: "https://www.co.hutchinson.tx.us/government/sheriff-s-office/jail-information/"
      },
      {
        title: "Phone and mail",
        body: "The facility lists P.O. Box 516, Stinnett, TX 79083 as its mailing address but does not publish detailed personal-mail or inmate-phone rules on the jail page. Contact the jail for the current format and restrictions.",
        sourceLabel: "Official jail contact and mailing address",
        sourceUrl: "https://www.co.hutchinson.tx.us/government/sheriff-s-office/jail-information/"
      },
      {
        title: "Bail and court records",
        body: "For district-court filings, contact the Hutchinson County District Clerk at 515 S. Main St. in Stinnett, 806-878-4017. Confirm bond and hearing information with the jail or court rather than relying on a roster label. The District Clerk's office is open 8:00am to 6:00pm Monday through Thursday, and its page links the Hutchinson County Courts Records Inquiry portal.",
        sourceLabel: "Official Hutchinson County District Clerk",
        sourceUrl: "https://www.co.hutchinson.tx.us/government/district-clerk/"
      },
      {
        title: "First court appearance",
        body: "Justice of the Peace Precinct 1 says magistrations take place between 9:00 AM and 5:00 PM daily as needed. They are held remotely in a public Zoom meeting that is linked on the precinct's page. The office is at 515 S. Main Street, Suite 106, Stinnett, phone 806-878-4024, open 8am to 6pm Monday through Thursday.",
        sourceLabel: "Hutchinson County: Justice of the Peace Pct 1",
        sourceUrl: "https://www.co.hutchinson.tx.us/government/justice-of-the-peace-pct-1/"
      },
      {
        title: "Court-appointed lawyer",
        body: "Hutchinson County's indigent defense plan covers the County Court and the 84th and 316th District Courts. Request forms are posted on the Texas Indigent Defense Commission website, and the plan gives one email contact for felony charges and another for misdemeanors, where the forms can also be requested and returned. A lawyer has to be appointed no later than the end of the third working day after the request reaches the appointing authority.",
        sourceLabel:
          "Texas Indigent Defense Commission: Hutchinson District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=134"
      }
    ],
    faq: [
      {
        question: "When is visitation at Hutchinson County Jail?",
        answer:
          "Men can visit on Tuesday from 8 to 11:30 a.m. and 1 to 3:30 p.m., and on Saturday from 9 a.m. to noon. Women can visit on Thursday from 8 to 11:30 a.m. and 1 to 3:30 p.m., and on Saturday from 1 to 4 p.m."
      },
      {
        question: "Can I deposit money for a Hutchinson County inmate online?",
        answer:
          "The jail's official page does not name an online deposit service or describe how commissary funds are handled. Call the jail at 806-878-4012 to confirm the accepted method before sending money."
      }
    ]
  },
  "texas/kendall-county": {
    facilityName: "Kendall County Detention Center",
    address: "8 Staudt St., Box 7, Boerne, TX 78006",
    phone: "830-249-4989",
    operatedBy: "Kendall County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Kendall County Sheriff's Office operates the 153-bed Kendall County Detention Center in Boerne. The county publishes the current inmate roster and separate official pages for jail contact, mail, deposits, and visitation.",
    contactSourceLabel: "Official detention-center information",
    contactSourceUrl: "https://www.kendallcountysheriff.com/detention-center-jail-information",
    sections: [
      {
        title: "Visitation",
        body: "Kendall County uses Encartele/CIDNET for remote video services. Availability and scheduling rules can change; the jail directs scheduling questions to 830-249-4989 on weekdays from 1–4 p.m. and asks that remote visits be arranged at least one day ahead.",
        sourceLabel: "Official visitation notice",
        sourceUrl: "https://www.kendallcountysheriff.com/attorney-visitation"
      },
      {
        title: "Money and commissary",
        body: "Funds may be deposited at the 24-hour lobby kiosk by cash or card, online through JailATM, or by money order sent through the mail. The county says employees do not accept funds in person and fees apply to kiosk deposits.",
        sourceLabel: "Official inmate mail and deposit rules",
        sourceUrl: "https://www.kendallcountysheriff.com/inmate-mail-and-mail-rules"
      },
      {
        title: "Mail and communication",
        body: "The Sheriff's Office publishes detailed prohibited-item rules for inmate mail and requires books and publications to come directly from a publisher or authorized seller. Verify the current mailing label shown on the official page before sending anything.",
        sourceLabel: "Official inmate mail rules",
        sourceUrl: "https://www.kendallcountysheriff.com/inmate-mail-and-mail-rules"
      },
      {
        title: "Bail and court records",
        body: "Bonds and jail records are directed to the detention center address. For felony and district-court records, the Kendall County District Clerk is at 201 E. San Antonio Ave., Suite 201, Boerne, and lists 830-249-9343. The District Clerk's posted hours are 8 am to 12 pm and 1 pm to 4 pm. A search of criminal or civil records older than 2010 costs $5 per person plus $5 per decade.",
        sourceLabel: "Official Kendall County District Clerk",
        sourceUrl: "https://co.kendall.tx.us/196/District-Clerk"
      },
      {
        title: "Court-appointed lawyer",
        body: "Kendall County Pretrial Services handles requests for a court-appointed lawyer. Anyone with a pending criminal case in the county who cannot afford a lawyer can contact the office to see if they qualify, and the Affidavit of Indigence is posted on its page. The office is at 37131 I-10W, Suite 102, Boerne, TX 78006; the Indigent Defense Coordinator answers at 830-264-5975. Pretrial payments are accepted by money order, cashier's check, or debit or credit card, and online through GovPay.",
        sourceLabel: "Kendall County: Pretrial Services",
        sourceUrl: "https://www.kendallcountytx.gov/245/Pretrial-Services"
      },
      {
        title: "How lawyers are appointed",
        body: "Under the county's indigent defense plan, the Indigent Defense Coordinator in the Pretrial Department makes the appointment, subject to the approval of the presiding district judge. The regional Public Defender's Office is appointed first, and a lawyer from the county's appointment lists takes the case if that office has a conflict. The plan's deadline is the end of the third working day after the request is received, not counting days the courthouse is closed.",
        sourceLabel:
          "Texas Indigent Defense Commission: Kendall District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=627"
      },
      {
        title: "Victim services",
        body: "The Victim Services Division of the Kendall County Criminal District Attorney's Office lists a victim advocate at 210-289-3042 and help in Spanish at 210-524-7642. Its staff help with Crime Victim Compensation applications, victim impact statements, restitution, protective orders, and recovering property involved in a criminal case.",
        sourceLabel: "Kendall County: Victims Services",
        sourceUrl: "https://www.kendallcountytx.gov/194/Victims-Services-Home"
      }
    ],
    faq: [
      {
        question: "What are Kendall County Jail's visiting hours?",
        answer:
          "Face-to-face visits need an appointment, made by calling 830-249-4989 on weekdays between 9 and 11 a.m., one day ahead. Women visit Tuesday, Thursday, and Saturday from 8 to 11 a.m. and Wednesday and Friday from 1 to 4 p.m.; men have the opposite schedule. Each person gets two 20-minute visits a week, and visitors must arrive 10 minutes early with a valid government-issued ID."
      },
      {
        question: "Does Kendall County Jail offer video visits?",
        answer:
          "Yes, through CIDNET. Free on-site video visits in the jail lobby run daily from 8 to 11:45 a.m. and 12:45 to 5 p.m. and must be booked 24 hours ahead. Paid remote visits are available from 7 a.m. to 10:30 p.m. every day and must be booked at least an hour ahead."
      },
      {
        question: "How do I put money on an inmate's account in Kendall County?",
        answer:
          "Use the machine in the jail's main lobby, which takes cash or cards 24 hours a day for a $3.50 fee, deposit online through JailATM, or mail a money order. Detention staff do not accept funds in person, and mailed cash, checks, or gift cards are returned."
      }
    ]
  },
  "minnesota/mower-county": {
    facilityName: "Mower County Jail",
    address: "201 2nd Ave. NE, Suite 4, Austin, MN 55912",
    phone: "507-437-9562",
    operatedBy: "Mower County Sheriff's Office",
    reviewedAt: "October 1, 2026",
    overview:
      "The Mower County Jail is located in Austin and operated by the Sheriff's Office. The county publishes a current roster PDF and official facility policies for visits, mail, inmate communication, and canteen use.",
    contactSourceLabel: "Official Mower County Jail directory",
    contactSourceUrl: "https://www.co.mower.mn.us/directory.aspx?did=34",
    sections: [
      {
        title: "Visitation",
        body: "Mower County uses monitored, recorded video and non-contact visitation. Visits are subject to the jail's schedule, identification requirements, conduct rules, and security restrictions; review the official policy before visiting.",
        sourceLabel: "Official visitor conduct policy",
        sourceUrl:
          "https://www.co.mower.mn.us/DocumentCenter/View/1114/Rules-of-Visitor-Conduct-PDF"
      },
      {
        title: "Money and canteen",
        body: "The county's published mail policy says accepted inmate funds are placed on a TurnKey canteen account and identifies cash and money orders as accepted by mail, while personal and third-party checks are rejected. Confirm the current method with the jail before sending funds.",
        sourceLabel: "Official inmate mail policy",
        sourceUrl: "https://www.co.mower.mn.us/DocumentCenter/View/1107/Inmate-Mail-PDF"
      },
      {
        title: "Phone and mail",
        body: "Mail should be addressed to Mower County Jail, care of the inmate's name, at the facility address. Mail is inspected under the published policy. The jail lists 507-481-3131 as the inmate-contact message number.",
        sourceLabel: "Official jail contact and mail instructions",
        sourceUrl: "https://www.co.mower.mn.us/DocumentCenter/View/1107/Inmate-Mail-PDF"
      },
      {
        title: "Bail and court records",
        body: "Roster charges are custody-source labels, not court outcomes. Use the Minnesota Judicial Branch court finder for Mower County case and hearing information, or call the jail for the appropriate court contact.",
        sourceLabel: "Minnesota Judicial Branch court finder",
        sourceUrl: "https://www.mncourts.gov/Find-Courts.aspx"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Mower County Jail?",
        answer:
          "Visits run Tuesday and Thursday from 1 to 4 p.m. and 6 to 8 p.m., and Wednesday and Friday from 1 to 4 p.m. Visitors must be on the approved visitor list, only one visitor is allowed in the visiting area at a time, and each inmate may have two visits per visiting day. Adults need a current photo ID."
      },
      {
        question: "How do I send money to a Mower County inmate?",
        answer:
          "Money sent to the jail is added to the person's TurnKey canteen account. Only cash and money orders are accepted by mail; personal and third-party checks are refused. Address it to Mower County Jail, C/O the inmate's name, 201 2nd Ave. NE, Suite 4, Austin, MN 55912."
      }
    ]
  },
  "minnesota/ramsey-county": {
    facilityName: "Ramsey County Adult Detention Center",
    address: "425 Grove St., Saint Paul, MN 55101",
    phone: "651-266-9350",
    operatedBy: "Ramsey County Sheriff's Office",
    reviewedAt: "October 3, 2026",
    overview:
      "The Ramsey County Sheriff's Office Detention Services division operates the Adult Detention Center, a pretrial county jail in Saint Paul. The Sheriff's Office publishes separate pages for visiting, inmate money, and phone and mail at the facility.",
    contactSourceLabel: "Official Adult Detention Center page",
    contactSourceUrl:
      "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail",
    sections: [
      {
        title: "Visitation and communication",
        body: "Visits are non-contact video visits, either free in the jail lobby or remotely from home, and need an approved account and a booking 24 hours ahead. NCIC provides phone service at 800-943-2189; people in custody can make outgoing calls only, and staff do not take phone messages.",
        sourceLabel: "Official visiting information",
        sourceUrl:
          "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/visit-inmate"
      },
      {
        title: "Money and commissary",
        body: "Deposits can be made online through TurnKey Corrections, at the lobby kiosk 24 hours a day, or by mailing a cashier's check or money order payable to the inmate. Cash at the kiosk is free; online and card deposits carry a fee.",
        sourceLabel: "Official inmate money instructions",
        sourceUrl:
          "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/inmate-money"
      },
      {
        title: "Mail",
        body: "Address letters to the inmate's full name, Ramsey County ADC, Inmate Mail, 425 Grove Street, Saint Paul, MN 55101. Non-privileged mail is opened and inspected, packages are refused, and processing can add two to three business days.",
        sourceLabel: "Official phone and mail instructions",
        sourceUrl:
          "https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/detention-services/adult-detention-center-jail/inmate-communication"
      },
      {
        title: "Bail and court records",
        body: "Ramsey County District Court is part of Minnesota's Second Judicial District. For hearing or warrant-resolution questions, the court lists 651-266-8266; court records are separate from the jail roster.",
        sourceLabel: "Minnesota Judicial Branch — Ramsey County",
        sourceUrl: "https://www.mncourts.gov/Find-Courts/Ramsey.aspx"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Ramsey County Adult Detention Center?",
        answer:
          "Free on-site video visits in the jail lobby are offered Sunday from 11:30 a.m. to 2:30 p.m. and Tuesday and Thursday from noon to 2:30 p.m. Remote visits from home run every day from 8 a.m. to 9:30 p.m., with breaks from 10:30 to 11:30 a.m. and 4:30 to 5:30 p.m., up to four 20-minute visits a day. Both need an approved visitation account and a booking at least 24 hours ahead."
      },
      {
        question: "How do I deposit money for a Ramsey County inmate?",
        answer:
          "Deposit online through TurnKey Corrections for a fee, use the 24-hour lobby kiosk at 425 Grove St. (cash is free, cards carry a fee), or mail a cashier's check or money order made payable to the inmate. Phone deposits are not accepted, and cash or personal checks sent by mail are returned."
      }
    ]
  },
  "minnesota/stearns-county": {
    facilityName: "Stearns County Jail",
    address: "807 Courthouse Square, Saint Cloud, MN 56303",
    phone: "320-259-3760",
    operatedBy: "Stearns County Sheriff's Office",
    reviewedAt: "October 1, 2026",
    overview:
      "The Stearns County Sheriff's Office operates the county jail in Saint Cloud and publishes current and past inmate searches. The county also maintains separate official instruction pages for funds, mail, communication, property release, and visitation.",
    contactSourceLabel: "Official Stearns County Jail",
    contactSourceUrl: "https://www.stearnscountymn.gov/stearns-county-jail",
    sections: [
      {
        title: "Visitation",
        body: "Stearns County publishes a dedicated visitation page linked from its inmate-information hub. Review it immediately before a visit because scheduling, visitor approval, and security restrictions can change.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.stearnscountymn.gov/571/Visitation"
      },
      {
        title: "Money and canteen",
        body: "The county publishes a dedicated Inmate Funds page for adding money to canteen accounts and notes that inmates generally may receive money rather than outside belongings. Use only the method linked by the county.",
        sourceLabel: "Official inmate funds page",
        sourceUrl: "https://www.stearnscountymn.gov/567/Inmate-Funds"
      },
      {
        title: "Phone and mail",
        body: "Telephones are available in housing units when inmates are not on lockdown. Stearns County also publishes a dedicated mail-procedure page; check it for the current address and restrictions before sending correspondence.",
        sourceLabel: "Official inmate information hub",
        sourceUrl:
          "https://www.stearnscountymn.gov/inmate-information?contentId=d3a077e8-9de6-4e03-b34e-a0ff28673d2e"
      },
      {
        title: "Bail and court records",
        body: "The jail roster does not establish guilt or a final court outcome. Use the Minnesota Judicial Branch court finder for Stearns County hearings and case records, and call 320-259-3760 for jail-specific custody questions.",
        sourceLabel: "Minnesota Judicial Branch court finder",
        sourceUrl: "https://www.mncourts.gov/Find-Courts.aspx"
      }
    ],
    faq: [
      {
        question: "Does Stearns County Jail publish visiting hours?",
        answer:
          "Stearns County keeps its visitation procedures on a dedicated page of the jail's website, and JailAtlas has not yet confirmed a weekly schedule from it. Call the jail at 320-259-3760 before you travel to check the current times and visitor rules."
      },
      {
        question: "How do I add money to a Stearns County inmate's canteen account?",
        answer:
          "In most cases people held at the Stearns County Jail may receive money but not outside belongings, and the county's Inmate Funds page pictures a TurnKey deposit kiosk. Call 320-259-3760 to confirm the accepted methods and fees before sending money."
      }
    ]
  },
  "minnesota/anoka-county": {
    facilityName: "Anoka County Jail",
    address: "325 E. Jackson St., Anoka, MN 55303",
    phone: "763-324-5100",
    operatedBy: "Anoka County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Anoka County Sheriff's Office operates the county jail in Anoka and publishes an official inmate locator. County pages separately document video visitation, phone and message services, and commissary deposits.",
    contactSourceLabel: "Official Anoka County jail information",
    contactSourceUrl: "https://www.anokacountymn.gov/443/Jail-Warrants",
    sections: [
      {
        title: "Visitation",
        body: "The jail offers onsite and remote video visits through ICSolutions. Visits must be scheduled at least 24 hours ahead, are monitored and recorded, and are generally limited to one 20-minute visit per day under the county's published rules.",
        sourceLabel: "Official visiting information",
        sourceUrl: "https://www.anokacountymn.gov/450/Visiting-Information"
      },
      {
        title: "Money and commissary",
        body: "Anoka County identifies Inmate Canteen/TurnKey as its online deposit service. The jail-lobby kiosk takes cash only and is available daily from 7 a.m. to 10 p.m.",
        sourceLabel: "Official commissary account instructions",
        sourceUrl: "https://www.anokacountymn.gov/444/Commissary-Account"
      },
      {
        title: "Phone and messages",
        body: "Inmate calls are generally available from 9 a.m. to 10 p.m. through ICSolutions. The county lists 888-506-8407 for provider support and 763-575-8506 for leaving a voice message. The first call at booking is free, and later personal calls are charged. Someone who does not want calls from the jail can block them by following the prompts on the call or by contacting the duty sergeant at 763-324-5106. Family members can set up a pre-paid telephone account by phone at 888-506-8407.",
        sourceLabel: "Official phone and message instructions",
        sourceUrl: "https://www.anokacountymn.gov/2216/Phone-Calls-Messages"
      },
      {
        title: "Bail and court records",
        body: "Anoka County District Court is at 2100 3rd Ave. in Anoka. The main line is 763-760-6700. The Sheriff's pages do not explain how to post bail, so call the jail at 763-324-5100 first.",
        sourceLabel: "Minnesota Judicial Branch — Anoka County",
        sourceUrl: "https://www.mncourts.gov/Find-Courts/Anoka.aspx"
      },
      {
        title: "Mail",
        body: "Mail goes to the inmate's full name, Anoka County Jail, 325 E Jackson Street, Anoka, MN 55303, through the U.S. Postal Service. Under guidelines effective 3/1/2026, each mailing may hold no more than 5 pieces, photographs can be no larger than 4x6, and no piece may be larger than 8 ½ x 11. Inmates do not get the original contents of their mail, and the mail is disposed of after 30 days. Cash, personal checks, payroll checks, money orders, and gift cards are prohibited, as are magazines, newspapers, blank paper, envelopes, and stamps. A mailing that breaks the rules is returned to the sender, or destroyed if it has no return address.",
        sourceLabel: "Anoka County Sheriff: Mail",
        sourceUrl: "https://www.anokacountymn.gov/451/Mail"
      },
      {
        title: "Visiting rules",
        body: "Visits can be scheduled up to one week in advance and end exactly 20 minutes after the scheduled start. Two adult visitors per incarcerated person are allowed in the on-site video visitation room at one time, and children may come with them but must stay under their control. Nobody may visit a person they have a Restraining Order or No-Contact order with. Clothing cannot be see-through, sheer, or suggestive. The schedule may be cancelled or altered on county holidays.",
        sourceLabel:
          "Anoka County Sheriff: Onsite and Off-site Video Visitation Information & Rules",
        sourceUrl: "https://www.anokacountymn.gov/445/Visiting-Rules"
      },
      {
        title: "Property pickup",
        body: "Property is released to family or friends after the inmate completes a property transfer naming the recipient. It can be picked up between 9 a.m. and 5 p.m., Monday through Friday, or during scheduled visiting hours, with a government-issued photo ID. The county says to allow up to 48 hours for processing.",
        sourceLabel: "Anoka County Sheriff: Release of Inmate Property",
        sourceUrl: "https://www.anokacountymn.gov/452/Release-of-Inmate-Property"
      },
      {
        title: "Victim and witness services",
        body: "The Anoka County Attorney's Office lists Victim/Witness Services at 763-324-5540 and its main phone at 763-324-5550. The office is at 2100 3rd Avenue, Suite 720, Anoka, MN 55303, with office hours Monday-Friday 8:00 a.m. - 4:30 p.m.",
        sourceLabel: "Anoka County Attorney's Office: Contact Us",
        sourceUrl: "https://www.anokacountymn.gov/933/Contact-Us"
      }
    ],
    faq: [
      {
        question: "How do video visits work at Anoka County Jail?",
        answer:
          "Family and friends can visit by video on-site at the jail, arriving no more than five minutes before the scheduled time, or remotely through ICSolutions for a fee. Remote visits must be booked on the ICSolutions website at least 24 hours in advance."
      },
      {
        question: "How can I put money on an Anoka County inmate's account?",
        answer:
          "Set up an Inmate Canteen/TurnKey account online, or use the kiosk in the jail lobby in Anoka, which takes cash only from 7 a.m. to 10 p.m. every day. The funds cover phone calls, vending items, and commissary orders, which are delivered on Tuesdays and Fridays."
      },
      {
        question: "How do I ask about an Anoka County warrant?",
        answer:
          "The Sheriff's Warrants Unit gives information on Anoka County warrants at 763-422-7500. The Sheriff's Office also has an Online Warrant Search showing public information on people with an active arrest warrant. Information on a warrant issued anywhere else in Minnesota has to come from the jurisdiction that issued it."
      }
    ]
  },
  "minnesota/wright-county": {
    facilityName: "Wright County Jail",
    address: "3800 Braddock Ave. NE, Buffalo, MN 55313",
    phone: "763-684-2381",
    operatedBy: "Wright County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Wright County Sheriff's Office runs the county jail in Buffalo, which opened in 2009 with a licensed capacity of 288. On weekdays the Sheriff's Office publishes a Jail Census of every adult in custody, and its jail page covers visiting, deposits, phone service, and mail.",
    contactSourceLabel: "Official Wright County Jail page",
    contactSourceUrl: "https://www.wrightcountymn.gov/237/Jail",
    sections: [
      {
        title: "Visitation",
        body: "Free video visits at the jail run Monday through Saturday from 9 to 11:30 a.m., weekdays from 2:30 to 4 p.m., and Tuesday and Wednesday evenings from 6 to 8 p.m. Visits last 20 minutes with up to two adults, children are allowed, and a current government-issued photo ID is required. There is no visiting on Sundays or listed holidays. The holidays without visiting are New Year's Eve, New Year's Day, Martin Luther King Day, Presidents Day, Memorial Day, Juneteenth, Independence Day, Labor Day, Veterans Day, Thanksgiving Day and the day after, Christmas Eve, and Christmas Day. Visits from a phone or computer go through Inmatecanteen.com at the visitor's own expense.",
        sourceLabel: "Official jail visiting hours",
        sourceUrl: "https://www.wrightcountymn.gov/237/Jail"
      },
      {
        title: "Money and commissary",
        body: "Deposits can be made online through Inmate Canteen with a credit card, or in cash at the kiosk in the jail lobby, which posts the money straight to the person's account. Phone funds go through Reliance Telephone, or the person can move money from their canteen account to their phone account.",
        sourceLabel: "Official jail FAQ",
        sourceUrl: "https://www.wrightcountymn.gov/Faq.aspx?QID=94"
      },
      {
        title: "Phone and mail",
        body: "Reliance Telephone provides inmate phone service, and the jail lists 763-515-4160 for leaving a brief voicemail. Since July 6, 2026, personal mail goes to a Reliance processing center in Grand Forks, North Dakota, where it is scanned to the person's tablet and the originals are destroyed. Legal and medical mail still goes directly to the jail. The Grand Forks center does not accept books, magazines, newspapers, or bulk mailings. Each piece needs the inmate's full name and the sender's full name and complete return address.",
        sourceLabel: "Official personal mail notice",
        sourceUrl:
          "https://www.wrightcountymn.gov/DocumentCenter/View/37745/Wright-County-Jail-Personal-Mail-Process-Change-Notice"
      },
      {
        title: "Bail and court records",
        body: "Wright County is in Minnesota's Tenth Judicial District. Court Administration keeps case records, schedules hearings, and collects fines at 3700 Braddock Ave. NE, Suite 1100, Buffalo, and lists 763-760-6300. A charge on the jail census is not a court outcome. The office is open Monday through Friday, 8 a.m. to 4:30 p.m., and its Criminal/Juvenile Division is at 763-760-6300 Ext. 186201. Court Administration no longer takes credit card payments by phone for criminal fines or restitution. Those payments go through the Court Processing Center at 651-281-3219 or 1-800-657-3611, or are made at the counter with cash, a money order, a cashier's check, or a Visa, Mastercard, Discover, or American Express card.",
        sourceLabel: "Official Court Administration page",
        sourceUrl: "https://www.wrightcountymn.gov/155/Court-Administration"
      },
      {
        title: "Pay-for-Stay, booking fee, and work release",
        body: "Wright County charges convicted inmates $20 a day for their stay, a practice it began in February 2003. It also bills a $25 booking fee and any medical costs from the time in custody. Unpaid invoices go to a billing company and, if still uncollected, to a collection agency. Under the Huber Law, a sentenced person may work at their regular job during normal working hours and return to the jail afterward; the court decides who gets this, and the inmate pays the county $20 per day.",
        sourceLabel: "Wright County Sheriff: Corrections FAQ",
        sourceUrl: "https://www.wrightcountymn.gov/FAQ.aspx"
      },
      {
        title: "Fee waivers and payment plans",
        body: "The Sheriff's Office sets up payment plans for Pay for Stay fees and medical bills. A waiver request is made on the Ability to Pay form posted on the jail page, which is printed and mailed or saved and emailed to sheriffaccounttechs@wrightcountymn.gov. The number for waiver questions is 763-684-4538.",
        sourceLabel: "Wright County Sheriff: Jail",
        sourceUrl: "https://www.wrightcountymn.gov/237/Jail"
      },
      {
        title: "Victim and witness help",
        body: "The Wright County Attorney's Victim Witness Assistance Program is in the Wright County Justice Center, 3700 Braddock Avenue NE, STE 2100, Buffalo, MN 55313, open Monday through Friday, 8 am to 4:30 pm; the phone is 763-682-7340. Its coordinators give case status, explain court proceedings, go to court with victims, and help with restitution claims and victim impact statements.",
        sourceLabel: "Wright County Attorney: Victim / Witness Assistance",
        sourceUrl: "https://www.wrightcountymn.gov/143/Victim-Witness-Assistance"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Wright County Jail?",
        answer:
          "Morning visits run Monday through Saturday from 9 to 11:30 a.m. Afternoon visits run Monday through Friday from 2:30 to 4 p.m., and evening visits run Tuesday and Wednesday from 6 to 8 p.m. Each video visit at the jail is free and lasts 20 minutes, you may visit once per session, and there are no visits on Sundays or holidays. The Sheriff's FAQ sets a visitor dress code: no tank tops or other low-cut or revealing tops, and shoulders must be covered."
      },
      {
        question: "How do I put money on an inmate's account in Wright County?",
        answer:
          "Deposit online through Inmate Canteen with a credit card, or bring cash to the kiosk in the jail lobby in Buffalo. For phone calls, add money at Reliance Telephone, or let the person transfer funds from their canteen account to their phone account."
      },
      {
        question: "Where do I send mail to someone in the Wright County Jail?",
        answer:
          "Personal letters and photos go to the inmate's first and last name, Wright County Jail – Buffalo, MN, 1533 S. 42nd St., Suite 200, Grand Forks, ND 58201. They are scanned to the person's tablet and the originals are not returned. Personal mail sent straight to the jail is returned to the sender, but legal and medical mail should still go to the jail."
      },
      {
        question: "How do I post bail at Wright County Jail?",
        answer:
          "First confirm the bail amount and conditions with the jail at 763-684-2381. You can then bring the exact cash amount to jail reception, or work with a bail bond company; a list of companies is posted in the jail lobby, and they charge at least 10% of the bond as a fee."
      },
      {
        question: "How do I reach a public defender in Wright County?",
        answer:
          "The county's FAQ says to apply for a public defender through the Wright County Court Administrator; the application is on MNCourts.gov. A person who already has one can call the Tenth Judicial District Public Defenders' Office at 763-682-4306. That office is at 105 Center Drive, Buffalo, MN 55313."
      }
    ]
  },
  "minnesota/carlton-county": {
    facilityName: "Carlton County Jail",
    address: "1780 Justice Drive, Suite 1200, Carlton, MN 55718",
    phone: "218-384-4560",
    operatedBy: "Carlton County Sheriff's Office",
    reviewedAt: "October 3, 2026",
    overview:
      "The Carlton County Sheriff's Office runs the county jail in the Carlton County Justice Center. The Sheriff's Office posts a jail roster that it updates every hour, and its jail pages cover visiting, deposits, phone service, and mail.",
    contactSourceLabel: "Official Carlton County Jail information",
    contactSourceUrl: "https://www.carltoncountymn.gov/271/Jail-Information",
    sections: [
      {
        title: "Visitation",
        body: "Visits are held Tuesday, Thursday, and Saturday from 1 to 4:30 p.m. and 7 to 9 p.m. They are non-contact, limited to 30 minutes per inmate, and at least one visitor must be 18 or older. Visitors need a photo ID and a PIN from jail staff, and they enter through door 4.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.carltoncountymn.gov/271/Jail-Information"
      },
      {
        title: "Money and commissary",
        body: "Deposits can be made online through JailATM, up to $300 a week, with a 10% fee on credit cards. The lobby kiosk charges $3 on cash deposits and 10% on card deposits. Money orders and cashier's checks can also be mailed to the jail.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.carltoncountymn.gov/836/Commissary"
      },
      {
        title: "Phone and mail",
        body: "Reliance Telephone handles inmate phone accounts at 800-896-3201. Letters go to the inmate's first and last name, C/O Carlton County Jail, 1780 Justice Drive, Suite 1200, Carlton, MN 55718. Only postmarked U.S. Mail is accepted, envelopes may not carry stickers, and personal property should not be mailed.",
        sourceLabel: "Official correspondence page",
        sourceUrl: "https://www.carltoncountymn.gov/273/Correspondence"
      },
      {
        title: "Bail and court records",
        body: "Call the jail at 218-384-4560 to make an appointment before posting bail or bond. Carlton County Court Administration is in the same Justice Center and lists 218-673-5065. A charge on the jail roster is not a court outcome.",
        sourceLabel: "Official county contact list",
        sourceUrl: "https://www.carltoncountymn.gov/883/Contact-Us"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Carlton County Jail?",
        answer:
          "Visiting days are Tuesday, Thursday, and Saturday, from 1 to 4:30 p.m. and again from 7 to 9 p.m. Visits are non-contact and last up to 30 minutes per inmate. Bring a photo ID; jail staff give you a PIN to use the visiting station."
      },
      {
        question: "How do I put money on an inmate's account in Carlton County?",
        answer:
          "Use JailATM online (up to $300 a week, 10% card fee) or the Stellar kiosk in the jail lobby, which charges $3 on cash deposits and 10% on card deposits. You can also mail a money order or cashier's check to the jail, and it will be added to the person's account."
      },
      {
        question: "What is the mailing address for Carlton County Jail?",
        answer:
          "Write the inmate's first and last name, then C/O Carlton County Jail, 1780 Justice Drive, Suite 1200, Carlton, MN 55718. The jail only accepts mail delivered by the U.S. Postal Service, envelopes cannot have stickers, and personal items sent by mail go into the person's property until release."
      },
      {
        question: "How do I post bail at Carlton County Jail?",
        answer:
          "Call the jail at 218-384-4560 and make an appointment before you come in to post bail or bond. For hearing dates and case questions, contact Carlton County Court Administration at 218-673-5065."
      }
    ]
  },
  "arkansas/faulkner-county": {
    facilityName: "Faulkner County Detention Center",
    address: "500 S German Lane, Conway, AR",
    phone: "501-328-4160",
    operatedBy: "Faulkner County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Faulkner County Sheriff's Office runs the detention center in Conway in two units. Unit Two at 500 S German Lane handles booking and holds up to 218 men and 88 women; Unit One at 801 Locust Street is the maximum-security unit for up to 118 men. The county also has a separate 16-bed juvenile detention center.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.fcso.ar.gov/jail",
    sections: [
      {
        title: "Visitation",
        body: "Unit Two visits are by video only, except attorney conferences and visits the Jail Administrator approves. Video visits are available in both units, and accounts are set up through JailATM. A detainee can only start video visits after leaving booking and moving to general population. Visits are recorded and monitored.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.fcso.ar.gov/jail"
      },
      {
        title: "Money and commissary",
        body: "Commissary deposits go through Access Corrections: the Access Corrections app or website (lowest handling charge), the toll-free line at 866-345-1884, or the cash kiosk in the lobby. Pick the right detainee name, because staff may not be able to move money sent to the wrong account.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.fcso.ar.gov/faq"
      },
      {
        title: "Phone and mail",
        body: "Personal mail does not go to the jail. Send it to JailATM.com - Faulkner County Jail, with the inmate ID number and full name, 500 Amity Rd, Ste 5B, PMB 53, Conway, AR 72032. Only legal mail goes to 801 Locust St, Conway, AR 72034. Phone accounts run through Correct Solutions (facility ID 24096, 877-618-3516), and detainees can call from 8 a.m. to 10 p.m.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.fcso.ar.gov/faq"
      },
      {
        title: "Bail and court records",
        body: "Judges set the bond amount and the sheriff decides whether a bond is sufficient. Bond can be posted in full in cash or through a licensed bail bonding company, whose fees are not refunded. Release on one's own recognizance is rarely allowed except for very minor offenses. Call Unit Two at 501-328-4160 for the amount.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.fcso.ar.gov/jail"
      },
      {
        title: "Public defender",
        body: "People a court has found indigent are represented by the Arkansas Public Defender Commission's Trial Public Defender Division, whose office for the 20th Judicial District (Faulkner, Van Buren and Searcy counties) is at 1270 Bruce St, Conway, AR 72034. The phone is 501-450-4975. The county page says a user fee of up to $400.00 may be assessed at the start of a case, and an attorney fee may be assessed at the end of a case in some circumstances.",
        sourceLabel: "Faulkner County: Public Defender",
        sourceUrl: "https://www.faulknercountyar.gov/government/departments-2/public-defender"
      },
      {
        title: "District Court",
        body: "Misdemeanor cases for both the City of Conway and Faulkner County are heard in District Court at 810 Parkway St, Conway, AR 72034, phone 501-450-6112. The building is open Monday through Friday from 8:15 a.m. to 4:15 p.m. It closes for lunch from 12:00 to 1:00 p.m. on Monday, Wednesday and Friday, and from 11:30 a.m. to 12:30 p.m. on Tuesday and Thursday. The court's page links to pay.arcourts.gov for paying a ticket online and to CourtConnect at caseinfo.arcourts.gov for looking up a case.",
        sourceLabel: "City of Conway: District Court",
        sourceUrl: "https://www.conwayarkansas.gov/court"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at Faulkner County Jail?",
        answer:
          "Visits are by video. Set up an account through JailATM; the detainee can take video visits once they are out of booking and in general population. In-person visits at Unit Two are limited to attorneys and visits the Jail Administrator approves."
      },
      {
        question: "How do I put money on an inmate's account in Faulkner County?",
        answer:
          "Use Access Corrections: its app or website, the phone line at 866-345-1884, or the cash kiosk in the jail lobby. Phone money is separate and goes through Correct Solutions, facility ID 24096."
      },
      {
        question: "What is the mailing address for Faulkner County Jail?",
        answer:
          "Send personal mail to JailATM.com - Faulkner County Jail, the inmate ID number and full name, 500 Amity Rd, Ste 5B, PMB 53, Conway, AR 72032. The jail itself only accepts legal mail, at 801 Locust St, Conway, AR 72034."
      },
      {
        question: "What are the phone numbers for the Faulkner County Detention Center?",
        answer:
          "Unit Two, which handles booking, is at 501-328-4160. Unit One is reached through the Sheriff's Office at 501-450-4914, then press 3. The county's Sheriff page also lists a direct line for Unit 1, 501-450-4995, and describes both unit lines as open 24/7."
      }
    ]
  },
  "minnesota/douglas-county": {
    facilityName: "Douglas County Jail",
    address: "509 3rd Avenue West, Alexandria, MN 56308",
    phone: "320-762-2139",
    operatedBy: "Douglas County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Douglas County Jail in Alexandria opened in 2010. It holds men and women at minimum, medium, and maximum security. It is a direct-supervision jail, so correctional officers work inside the housing units. TurnKey Corrections runs commissary and video visits.",
    contactSourceLabel: "Official jail administration page",
    contactSourceUrl: "https://www.douglascountymn.gov/jail",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by appointment through TurnKey's Inmate Canteen site, where you create a profile with a selfie and a photo of your ID. On-site visits at the jail are Tuesday 7 to 9:30 p.m., Thursday 1:30 to 4 p.m. and 7 to 9:30 p.m., and Sunday 1:30 to 4 p.m., one per inmate per day. Visits from home run daily from 9 to 10:30 a.m., 1 to 4 p.m., and 7 to 10:30 p.m. Each visit lasts 20 minutes.",
        sourceLabel: "Official visiting information page",
        sourceUrl: "https://www.douglascountymn.gov/visiting-jail"
      },
      {
        title: "Money and commissary",
        body: "Cash can be deposited at the kiosk in the public vestibule just inside the jail's main entrance, and it shows up in the inmate's account right away. Checks or money orders made out to the inmate can also be mailed; never mail cash. Property or money is released to someone outside only when the inmate fills out a release form, and all property goes out at once.",
        sourceLabel: "Official inmate property and money page",
        sourceUrl: "https://www.douglascountymn.gov/inmate-property-money"
      },
      {
        title: "Phone and mail",
        body: "Letters go to the inmate's full name, Douglas County Jail, 509 3rd Avenue West, Alexandria, MN 56308, by U.S. Mail only. All mail is scanned and inspected; crayon, gel pen, stickers, glitter, and glue are not allowed. The jail does not take phone messages, but you can leave one on the inmate message line at 320-391-6420. Phone cards cost $10.69 from canteen or can be bought online from Reliance Telephone.",
        sourceLabel: "Official jail mail page",
        sourceUrl: "https://www.douglascountymn.gov/jail-mail"
      },
      {
        title: "Bail and court records",
        body: "The jail accepts bail 24 hours a day, cash only. Call 320-762-2139 for the amount. During business hours (8 a.m. to 4 p.m., Monday to Friday) pay in the front lobby; at other times press the intercom button next to the kiosk. A bond must go through a licensed Minnesota bail bond company. For hearing dates, call Court Administration at 320-304-6050.",
        sourceLabel: "Official pay or post bond page",
        sourceUrl: "https://www.douglascountymn.gov/paypost-bond"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Douglas County Jail?",
        answer:
          "On-site visits are Tuesday 7 to 9:30 p.m., Thursday 1:30 to 4 p.m. and 7 to 9:30 p.m., and Sunday 1:30 to 4 p.m. Video visits from home run every day from 9 to 10:30 a.m., 1 to 4 p.m., and 7 to 10:30 p.m. All visits are booked through TurnKey's Inmate Canteen site and last 20 minutes."
      },
      {
        question: "How do I put money on an inmate's account in Douglas County?",
        answer:
          "Use the deposit kiosk just inside the main entrance of the jail at 509 3rd Avenue West in Alexandria; the money posts right away. You can also mail a check or money order made out to the inmate. Do not send cash in the mail."
      },
      {
        question: "What is the mailing address for Douglas County Jail?",
        answer:
          "Write the inmate's full name, then Douglas County Jail, 509 3rd Avenue West, Alexandria, MN 56308. Send it by U.S. Mail. Mail for someone who has been released or transferred is returned if it has a return address."
      },
      {
        question: "How do I post bail at Douglas County Jail?",
        answer:
          "Bail is paid in cash at the jail, any time of day. Call 320-762-2139 first to get the amount. On weekdays from 8 a.m. to 4 p.m. pay in the front lobby; after hours, use the intercom next to the lobby kiosk. For a bond, contact a licensed Minnesota bail bond company."
      }
    ]
  },
  "minnesota/st-louis-county": {
    facilityName: "St. Louis County Jail",
    address: "4334 Haines Road, Duluth, MN 55811",
    phone: "218-726-2345",
    operatedBy: "St. Louis County Sheriff's Office",
    reviewedAt: "December 13, 2026",
    overview:
      "The St. Louis County Sheriff's Office runs a 197-bed jail in Duluth, plus 72-hour lockups in Hibbing (8 beds) and Virginia (12 beds). Besides people arrested in the county, the jail holds fugitives wanted elsewhere and U.S. Marshals prisoners. Its roster is updated every hour and also lists people the county boards in other jails; this page shows only those held in Duluth.",
    contactSourceLabel: "Official St. Louis County Jail page",
    contactSourceUrl: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits use the video kiosks in the jail lobby in Duluth: Monday to Friday 8 to 10 a.m., and Saturday and Sunday 8 to 11 a.m. and 3 to 5 p.m. Every lobby visit must be registered 1 to 8 days ahead on the Reliance Telephone website. The county lists video calls from home through Reliance's app at $0.25 a minute as coming soon.",
        sourceLabel: "Official St. Louis County Jail page",
        sourceUrl: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail"
      },
      {
        title: "Money and commissary",
        body: "Each inmate has an account for commissary, phone time, and other necessities, managed by Stellar Services. Deposits are made online through JailATM, and money deposited is first applied to any fees the inmate owes before it can be used. Do not mail money orders, checks, or cash; the jail's mail service returns them.",
        sourceLabel: "Official inmate funds page",
        sourceUrl: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/inmate-funds"
      },
      {
        title: "Phone and mail",
        body: "The jail does not accept mail directly. Letters go through TextBehind, addressed with the inmate's first and last name and LID (shown on the official roster), P.O. Box 247, Phoenix, MD 21131; they are scanned and delivered as copies. Legal mail is not handled by TextBehind. Reliance Telephone (800-896-3201) handles phone accounts and the texting and video wallet, and you can leave a voice message at 218-409-8366.",
        sourceLabel: "Official jail communication page",
        sourceUrl: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/jail-communication"
      },
      {
        title: "Bail and court records",
        body: "The court sets bail. A family member can post it, or a bail agent can post it for a nonrefundable fee, usually 10 to 20 percent of the amount. The county does not post where or how to pay bail at the jail. Property pickup needs a call to that number first and a picture ID.",
        sourceLabel: "Official bail bonds page",
        sourceUrl: "https://www.stlouiscountymn.gov/departments-a-z/sheriff/jail/bail-bonds"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at St. Louis County Jail?",
        answer:
          "Lobby kiosk visits at the jail in Duluth run Monday to Friday from 8 to 10 a.m., and Saturday and Sunday from 8 to 11 a.m. and 3 to 5 p.m. Register each visit 1 to 8 days in advance on the Reliance Telephone website."
      },
      {
        question: "How do I put money on an inmate's account in St. Louis County?",
        answer:
          "The jail uses Stellar Services for inmate accounts, and deposits are made online through JailATM. Deposits pay off any fees the inmate owes first, and the rest can be used for commissary and phone time. Do not send money through the mail."
      },
      {
        question: "What is the mailing address for St. Louis County Jail?",
        answer:
          "Personal mail goes to TextBehind, not the jail: the inmate's first and last name and LID, P.O. Box 247, Phoenix, MD 21131. The LID is listed next to each name on the official jail roster. Mail sent straight to the jail is returned."
      },
      {
        question: "Why is someone on the St. Louis County roster but not on this page?",
        answer:
          "The county's roster also lists people it boards in other jails, such as Carlton County. This page shows only the people the roster places at the St. Louis County Jail in Duluth."
      }
    ]
  },
  "minnesota/crow-wing-county": {
    facilityName: "Crow Wing County Jail",
    address: "313 Laurel Street, Brainerd, MN 56401",
    phone: "218-822-7050",
    operatedBy: "Crow Wing County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Crow Wing County Jail in Brainerd opened in 2007 and is licensed by the State of Minnesota for up to 276 men and women, in five direct-supervision housing units. Each unit has video visitation stations and phones, and the jail can be reached 24 hours a day.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.crowwing.gov/396/Jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are non-contact video visits through an NCIC account; requests are reviewed within 24 hours. Free visits from the lobby kiosks run Monday through Friday, 8 to 11 a.m., 1 to 4:30 p.m., and 6:30 to 10 p.m., up to two 25-minute visits per visitor per day. Lobby visits are not available on observed county holidays. Visits from home cost $0.30 a minute and run every day from 7 to 11 a.m., 1 to 4:30 p.m., and 6:30 to 10 p.m., including holidays. Inmates who have not been arraigned or moved to a housing unit cannot have visits. Visitors must be 18 or older, and minors come with a parent or legal guardian. Only one adult visitor is allowed per visit. The NCIC account requires a valid government-issued ID and a warrant check and no-contact order check. Tank tops and cut-offs are not allowed. Phones, food, and drinks stay in the vehicle or in a jail lobby locker, which costs a fee.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.crowwing.gov/401/Visitation"
      },
      {
        title: "Money and commissary",
        body: "Money can be added to an inmate's trust account at the lobby kiosk (cash or card, 24 hours a day), online through Inmate Canteen, or by mailing a money order or cashier's check made out to the inmate. Personal checks are not accepted. Commissary orders are processed on Tuesdays and Saturdays. Canteen is delivered on Mondays, Wednesdays, and Fridays. The jail lobby also has an ATM.",
        sourceLabel: "Official money page",
        sourceUrl: "https://www.crowwing.gov/400/Money"
      },
      {
        title: "Phone and mail",
        body: "Letters go by U.S. Mail to Crow Wing County Jail, the inmate's full name, 313 Laurel Street, Brainerd, MN 56401, with a complete return address. Mail with drawings, stickers, glitter, copied games, blank paper, stamps, or Polaroids is held in the inmate's property. Inmates can also be reached by text on their jail-issued tablets through NCIC. Books must be softcover and come directly from a publisher, supplier, or bookstore. Magazines and newspapers need a subscription in the inmate's name, mailed from the publisher. Incoming legal mail is opened and inspected in front of the inmate and is not read.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.crowwing.gov/399/Inmate-Mail"
      },
      {
        title: "Bail and court records",
        body: "Bail up to $1,000 can be posted online through Inmate Canteen. Cash bail can be paid at the jail lobby kiosk or at Court Administration, 213 Laurel St, Suite 11, Brainerd (218-824-1310), which also handles court dates. Card payments through Inmate Canteen carry a transaction fee.",
        sourceLabel: "Official money page",
        sourceUrl: "https://www.crowwing.gov/400/Money"
      },
      {
        title: "Call, text, and voicemail rates",
        body: "Calls from the jail are billed per minute with no connection fee: $0.16 for all calls in the United States, $0.25 to Mexico and Canada, and $0.35 for other international calls. Text messages cost $0.10 each and picture messages $0.25 each. A voicemail left at 1-800-943-2189 costs $1.50 for up to 3 minutes, and it works only if the inmate has called that person before. Inmates cannot receive incoming calls, and three-way calls are prohibited.",
        sourceLabel: "Crow Wing County Sheriff: Inmate Phone",
        sourceUrl: "https://www.crowwing.gov/1692/Inmate-Phone"
      },
      {
        title: "Jail fees and reporting to serve a sentence",
        body: 'Every inmate is charged a $25 booking fee at booking. Sentenced Crow Wing County inmates are also charged a $25 Pay-for-Stay fee for each day in custody, billed at release. Someone reporting to serve a sentence enters through the north door labeled "Inmate Release and Return" and presses the intercom button inside. Jail and court staff cannot change a report date or time; only the sentencing judge can, on a formal motion from the person\'s attorney.',
        sourceLabel: "Crow Wing County Sheriff: Reporting to Jail",
        sourceUrl: "https://www.crowwing.gov/440/Reporting-to-Jail"
      },
      {
        title: "Medical charges and medication drop-off",
        body: "Inmates pay $20 for each doctor or dentist visit and $10 for each nurse visit, and they are charged for medication and any off-site treatment. Family members and friends can drop off medications in the main lobby of the jail; only valid, non-expired prescriptions are accepted. Because of HIPAA rules the jail does not answer medical questions by phone, and the inmate has to sign a release form before information is given in writing.",
        sourceLabel: "Crow Wing County Sheriff: Medical Services",
        sourceUrl: "https://www.crowwing.gov/743/Medical-Services"
      },
      {
        title: "Work release",
        body: "Work release needs the judge's approval, a sentence longer than five days of jail time, verifiable employment, no outstanding warrants or Crow Wing County Jail fees, and a negative drug test. The Work Release packet is due at the jail at least five business days before the report date. Participants pay a $175 weekly Pay-for-Stay fee and a $4 daily GPS rental fee, with two weeks of the GPS fee paid in advance, and $40 for the drug test before starting and for each later test. Sentenced inmates who will be in jail 14 days or longer pay $10 for a tuberculosis test. The Programs Unit is at 218-822-7050.",
        sourceLabel: "Crow Wing County Sheriff: Work Release",
        sourceUrl: "https://www.crowwing.gov/1693/Work-Release"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Crow Wing County Jail?",
        answer:
          "Free video visits from the jail lobby kiosks run Monday through Friday, except observed county holidays, from 8 to 11 a.m., 1 to 4:30 p.m., and 6:30 to 10 p.m. Visits from home through NCIC run every day from 7 to 11 a.m., 1 to 4:30 p.m., and 6:30 to 10 p.m. and cost $0.30 a minute. Set up and get approval for your NCIC account first, which can take 24 hours."
      },
      {
        question: "How do I put money on an inmate's account in Crow Wing County?",
        answer:
          "Use the kiosk in the jail lobby in Brainerd (cash or card, open 24 hours), deposit online through Inmate Canteen, or mail a money order or cashier's check made out to the inmate. Personal checks are not accepted."
      },
      {
        question: "What is the mailing address for Crow Wing County Jail?",
        answer:
          "Write Crow Wing County Jail, then the inmate's full name, then 313 Laurel Street, Brainerd, MN 56401. Mail must come through the U.S. Postal Service with a full return address."
      },
      {
        question: "How do I post bail at Crow Wing County Jail?",
        answer:
          "Bail of up to $1,000 can be paid online through Inmate Canteen. Cash bail is paid at the jail lobby kiosk or at Court Administration, 213 Laurel St, Suite 11, Brainerd. Call the jail at 218-822-7050 to confirm the amount."
      },
      {
        question: "Can the Crow Wing County Jail booking fee be refunded?",
        answer:
          "A person can ask for the $25 booking fee back if all charges were dismissed at court or they were acquitted on all charges, and they owe nothing from earlier booking fees. The person has to bring proof from court administration. The county says to call jail administration at 218-822-7050 and ask for the jail administrator."
      },
      {
        question: "Can fines or jail time be worked off in Crow Wing County?",
        answer:
          "Sentence to Service (STS) lets courts sentence selected nonviolent offenders to work, and Crow Wing County inmates in STS work in the kitchen or do laundry. Base fines are worked off at $10 per hour and pay-for-stay at $50 per full STS day, and those must be cleared before jail time can be worked off. A $40 drug test with a negative result is required before starting. The STS contract is available at the jail's front desk."
      }
    ]
  },
  "minnesota/renville-county": {
    facilityName: "Renville County Jail",
    address: "104 4th Street S., Olivia, MN 56277",
    phone: "320-523-3600",
    operatedBy: "Renville County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Renville County Jail in Olivia opened in 2008 and has 72 beds. Anyone arrested in Renville County is held here, whether the arrest was made by the Sheriff's Office or a city police department. The jail also holds federal inmates, who appear on the official list as Federal Inmate.",
    contactSourceLabel: "Official sheriff contact page",
    contactSourceUrl: "https://www.renvillecountymn.gov/sheriff/contact-us/",
    sections: [
      {
        title: "Visitation",
        body: "There are no in-person visits right now; visits are by video unless the jail approves otherwise. Video visits run Saturday through Thursday, 1 to 3 p.m. and 7 to 9 p.m., and last 20 minutes. Bring a photo ID showing your name and current address and be ready to state your relationship to the inmate. Visitors under 18 need an adult with them. Dispatch starts each visit, so expect delays during busy call times. One visitor is allowed per station unless accompanying a minor, and an extension can be requested if no one is waiting. An adult who brings a child and is not the child's guardian needs the guardian's permission on a signed form.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.renvillecountymn.gov/sheriff/divisions/jail/"
      },
      {
        title: "Money and commissary",
        body: "Money for an inmate's account can be dropped off at the jail's public entrance, or mailed as a money order made out to the inmate to Renville County Jail, C/O the inmate's name, 104 4th Street S., Olivia, MN 56277. Do not mail cash. Phone and text funds are added separately through Reliance Telephone.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.renvillecountymn.gov/sheriff/divisions/jail/"
      },
      {
        title: "Phone and mail",
        body: "Inmates can only make outgoing calls, so you cannot call someone in the jail. You can leave a voicemail at 320-400-3018. Address letters to the inmate's full name, C/O Renville County Jail, 104 4th Street S., Olivia, MN 56277. All mail is searched; letters from attorneys and courts are opened in front of the inmate. Letters with stickers, stamps, or perfume are not delivered.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.renvillecountymn.gov/sheriff/divisions/jail/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bail instructions online. Call the jail at 320-523-3600 for the amount and how it can be paid. For court dates and case questions, Court Administration at the Renville County Courthouse in Olivia is at 320-523-3680.",
        sourceLabel: "Official county directory",
        sourceUrl: "https://www.renvillecountymn.gov/directory-page/"
      },
      {
        title: "Arranging a jail sentence",
        body: "A person sentenced to jail who was not taken into custody at sentencing makes an appointment with the jail's program department at 320-523-3808. The jail says to bring photo identification, medical insurance information, all currently prescribed medications, and the fees for the stay (booking, Huber, Pay-To-Stay). If the judge allowed Huber (work release) or education release, the Work Release Application is posted on the jail page; not all applicants qualify, and Huber inmates pay for a required urine sample. The jail page also posts the handbook for Electronic Home Monitoring for people the judge has allowed to use it.",
        sourceLabel: "Renville County Sheriff: Jail",
        sourceUrl: "https://www.renvillecountymn.gov/sheriff/divisions/jail/"
      },
      {
        title: "Booking, work release, and monitoring fees",
        body: "The Sheriff's Office fee schedule lists a $25.00 booking fee that applies each time a person is booked into the jail. Huber or education release costs $27.50 per day, with a minimum of seven days paid ahead, plus a one-time $25.00 set-up fee. A drug test on request is $27.00, paid at the time of the test. For sentenced home confinement, GPS monitoring is $18.00 per day, or $30.00 with alcohol monitoring; with work release the rates are $22.00 and $34.00. Electronic monitoring has a $25.00 set-up fee.",
        sourceLabel: "Renville County Sheriff: Fee Schedule",
        sourceUrl: "https://www.renvillecountymn.gov/sheriff/general-info/fee-schedule/"
      },
      {
        title: "Victim services",
        body: "The Renville County Attorney's Office has coordinators who answer crime victims' questions and direct them to resources. The office is in the Government Services Center, 105 South 5th Street, Suite 320, Olivia, MN 56277, open Monday through Friday, 8:00 a.m. to 4:30 p.m. Phone 320-523-2661, or toll free 800-545-4571.",
        sourceLabel: "Renville County Attorney",
        sourceUrl: "https://www.renvillecountymn.gov/attorney/"
      }
    ],
    faq: [
      {
        question: "When are visiting hours at Renville County Jail?",
        answer:
          "Video visits run Saturday through Thursday from 1 to 3 p.m. and 7 to 9 p.m. Each visit lasts 20 minutes, and there are no visits on Friday evening. Inmates who have not been arraigned can only see immediate family, at the next scheduled visiting time."
      },
      {
        question: "How do I send money to an inmate in Renville County?",
        answer:
          "Drop it off at the jail's public entrance in Olivia, or mail a money order made out to the inmate to Renville County Jail, C/O the inmate's name, 104 4th Street S., Olivia, MN 56277. Money for calls and texts goes through Reliance Telephone."
      },
      {
        question: "Can I call someone in the Renville County Jail?",
        answer:
          "No. Inmates can only call out, using calling cards bought through commissary. You can leave a voicemail they can check by calling 320-400-3018. Staff pass on messages only for real emergencies, such as a death in the family, through 320-523-3600."
      },
      {
        question: "Why do many people on the list show Federal Inmate?",
        answer:
          "The Renville County Jail also holds people for federal authorities. The official list labels them Federal Inmate instead of giving a Minnesota statute, and this page shows the same label."
      }
    ]
  },
  "minnesota/steele-county": {
    facilityName: "Steele County Detention Center",
    address: "2500 Alexander Street SW, Owatonna, MN 55060",
    phone: "507-446-7000",
    operatedBy: "Steele County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Steele County Detention Center in Owatonna opened in October 2003 and is the county's fourth jail. It has a rated capacity of 154 beds and holds men and women, both before and after sentencing, along with detainees from other counties and from state and federal agencies. It is staffed 24 hours a day.",
    contactSourceLabel: "Official Detention Center page",
    contactSourceUrl: "https://steelecountymn.gov/departments/detention_center/index.php",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video; there is no face-to-face contact. Lobby visits are free, Monday through Sunday from 12:30 to 4 p.m. and 7:30 to 10 p.m., with up to two 20-minute visits per detainee per day. Visits from home run 8 a.m. to 10 p.m. outside lockdown times and cost 39 cents a minute by credit card. Accounts are created through TurnKey's Inmate Canteen site and can take up to 24 hours to be approved. A visitor may see only one detainee per visiting session. On-site visitors who are under the influence of drugs or alcohol are not allowed to visit, and cell phones, food, and beverages are barred from the visiting area.",
        sourceLabel: "Official inmate visiting page",
        sourceUrl:
          "https://steelecountymn.gov/departments/detention_center/communicating_with_an_inmate/inmate_visiting.php"
      },
      {
        title: "Money and commissary",
        body: "Money can be added with cash or a credit card at the lobby kiosk, online through TurnKey's Inmate Canteen site, or by mailing cash to the facility, which staff deposit into the detainee's account. Personal checks, cashier's checks, and unapproved money orders that arrive by mail go into the detainee's property instead.",
        sourceLabel: "Official inmate funds page",
        sourceUrl: "https://steelecountymn.gov/departments/detention_center/inmate_funds.php"
      },
      {
        title: "Phone and mail",
        body: "Mail goes to the detainee at 2500 Alexander St SW, Owatonna, MN 55060. It is inspected, handed out Tuesday through Saturday, and refused if it is scented, written in crayon or marker, or marked on the envelope. Calls cost 21 cents a minute from the detainee's account, and messages cost 13 to 25 cents each through Inmate Canteen. Mail is sent out and received Monday through Friday. Magazines and newspapers that arrive by mail are placed in the detainee's personal property, and deliveries of ordered merchandise are not accepted. Mail from an attorney, probation, or a court is opened and inspected in front of the detainee.",
        sourceLabel: "Official inmate mail page",
        sourceUrl:
          "https://steelecountymn.gov/departments/detention_center/communicating_with_an_inmate/inmate_mail.php"
      },
      {
        title: "Bail and court records",
        body: "The Detention Center's pages cover bonds posted through bail bond companies but give no steps for paying cash bail, so call 507-446-7000 (staffed 24 hours) for the amount and how to pay. For court dates and case questions, Steele County District Court lists 507-686-7012. Detainees arraigned on new charges are usually released between 2:30 and 4 p.m.; sentenced detainees between 6 and 8 a.m.",
        sourceLabel: "Official detainee release times page",
        sourceUrl:
          "https://steelecountymn.gov/departments/detention_center/detainee_release_times.php"
      },
      {
        title: "Bonds through a bail bond company",
        body: "The Detention Center accepts a bond when the detainee is in Steele County custody with a bond set, whether the file is from Steele County or another county, and when there are several files that all have bonds set. It does not accept a bond for someone held in another jurisdiction on a Steele County file; that bond is posted where the person is held. A person with a warrant who is not in custody has to be processed before a bond can be posted. Bondspersons show a valid driver's license at master control, and paperwork is delayed during shift changes, 0500 to 0700 and 1700 to 1900.",
        sourceLabel: "Steele County Detention Center: Information for Bail Bond Companies",
        sourceUrl:
          "https://steelecountymn.gov/departments/detention_center/information_for_bail_bond_companies.php"
      },
      {
        title: "Court contacts",
        body: "Steele County District Court is at 111 E. Main St, Owatonna, MN 55060. Court hearings and inquiries go to 507-686-7012 or steelecourts@courts.state.mn.us, and traffic fees and payments to 800-657-3611 or 651-281-3219. Public parking is in the lot on the south side of the courthouse.",
        sourceLabel: "Steele County: Court Administration",
        sourceUrl: "https://www.steelecountymn.gov/departments/court_administration.php"
      },
      {
        title: "Victim services",
        body: "The Steele County Attorney's Office Victim/Witness line is 507-444-7780. Staff there help with the Affidavit of Restitution, which must be notarized and carry the defendant's name and court file numbers. For domestic abuse cases and help getting an Order for Protection, the county points to the Crisis Resource Center at 507-451-1202.",
        sourceLabel: "Steele County Attorney: Victim Services",
        sourceUrl: "https://steelecountymn.gov/departments/attorney/victim_services.php"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Steele County Jail?",
        answer:
          "Free lobby video visits run every day from 12:30 to 4 p.m. and 7:30 to 10 p.m. Visits from home run 8 a.m. to 10 p.m. outside lockdown times and cost 39 cents a minute. Set up an account on TurnKey's Inmate Canteen site at least a day ahead, because approval can take 24 hours."
      },
      {
        question: "How do I put money on an inmate's account in Steele County?",
        answer:
          "Use the cash and card kiosk in the Detention Center lobby, deposit online through TurnKey's Inmate Canteen site, or mail cash to the facility. Do not mail personal checks; they go into the detainee's property, not their account."
      },
      {
        question: "What is the mailing address for Steele County Detention Center?",
        answer:
          "Address mail to the detainee at 2500 Alexander St SW, Owatonna, MN 55060. Incoming mail is handed out Tuesday through Saturday, and anything scented or written in crayon or marker is refused."
      },
      {
        question: "When are people released from Steele County Jail?",
        answer:
          "Sentenced detainees are usually released between 6 and 8 a.m. People arraigned on new charges are usually released between 2:30 and 4 p.m. Call 507-446-7000 to confirm."
      },
      {
        question: "Can a detainee in Steele County make calls with no money on the account?",
        answer:
          "Yes, within limits. Detainees who are indigent get 10 minutes of call time per week at no fee. Hearing-impaired detainees can ask to use Purple VRS, also at no fee. Every call that is not listed as a private attorney call can be recorded and monitored."
      },
      {
        question: "Who do I ask about work release at the Steele County Detention Center?",
        answer:
          "Work release has to be granted as part of the sentence. The Detention Center posts its Work Release Policy and contracts on the Programs Department page. Other questions go to the programs department at 507-446-7000."
      }
    ]
  },
  "texas/kleberg-county": {
    facilityName: "Kleberg County Detention Center",
    address: "1500 E. King Ave., Kingsville, TX 78363",
    phone: "361-595-8500",
    operatedBy: "Kleberg County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Kleberg County Sheriff's Office runs the detention center in Kingsville. Its website keeps a current-inmates roster separate from a 48-hour release list, and the Detention Division pages cover visiting, deposits, phone and video calls, mail, and bonds.",
    contactSourceLabel: "Official Detention Division page",
    contactSourceUrl: "https://www.klebergcoso.org/jail-division",
    sections: [
      {
        title: "Visitation",
        body: "Regular visits are on Tuesday (men 2–3:30 p.m., women 3:30–4 p.m.) and Saturday (men 2–4:30 p.m., women 4:30–5 p.m.). Each inmate may have two 20-minute visits a week, visitors must be on the inmate's list and show photo ID, and close-custody and maximum-security inmates have separate times.",
        sourceLabel: "Official inmate visitation page",
        sourceUrl: "https://www.klebergcoso.org/inmate-visitation"
      },
      {
        title: "Money and commissary",
        body: "Kleberg County uses CTC Commissary. Family can deposit funds online through CommissaryDeposit.com or at the cash and card kiosk in the Sheriff's Office lobby; phone deposits are not available and fees may apply. Commissary orders go through CommissaryOrder.com, and items from other merchants are refused except soft-cover books.",
        sourceLabel: "Official send-money page",
        sourceUrl: "https://www.klebergcoso.org/send-money-to-an-inmate"
      },
      {
        title: "Phone and mail",
        body: "Encartele handles inmate phone accounts (866-476-6723), and City Tele-Coin handles video calls and messages. Letters go to the inmate's name and PID number, Kleberg County Detention Center, P.O. Box 1360, Kingsville, TX 78363. Mail is opened and inspected, and cash, money orders, and checks must not be mailed.",
        sourceLabel: "Official inmate communication page",
        sourceUrl: "https://www.klebergcoso.org/communicate-with-an-inmate"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office lets families post bond online through eBONDS with a credit card. For district-court filings and case records, the Kleberg County District Clerk lists 361-595-8561.",
        sourceLabel: "Official posting bond page",
        sourceUrl: "https://www.klebergcoso.org/posting-bond"
      },
      {
        title: "Court-appointed lawyer",
        body: "Kleberg and Kenedy counties share one indigent defense plan. Forms to request a court-appointed lawyer can be obtained from the 105th District Court and are turned in to that court or to the District Clerk. When the magistrate cannot make the appointment, the request is sent to the Jail Liaison/Court Coordinator within 24 hours, and the plan allows three working days for a lawyer to be appointed.",
        sourceLabel:
          "Texas Indigent Defense Commission: Kenedy and Kleberg District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=561"
      },
      {
        title: "Victim assistance",
        body: "The Kleberg County Attorney's office has a Victims' Assistance Program, reached at 361-595-8547. The County Attorney's office is in the Kleberg County Courthouse, 700 E Kleberg Ave, Kingsville, and its main number is 361-595-8583.",
        sourceLabel: "Kleberg County: County Attorney",
        sourceUrl: "https://www.co.kleberg.tx.us/page/kleberg.County.Attorney"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Kleberg County Jail?",
        answer:
          "Regular visitation is on Tuesday and Saturday. On Tuesday, men visit from 2 to 3:30 p.m. and women from 3:30 to 4 p.m.; on Saturday, men visit from 2 to 4:30 p.m. and women from 4:30 to 5 p.m. Visits last 20 minutes, each inmate gets two a week, and you should arrive 30 minutes early with a photo ID."
      },
      {
        question: "How do I put money on an inmate's account in Kleberg County?",
        answer:
          "Deposit online at CommissaryDeposit.com (CTC Commissary) or use the cash and card kiosk in the Sheriff's Office lobby in Kingsville. Phone deposits are not available, and you should not mail cash, money orders, or checks."
      },
      {
        question: "What is the mailing address for Kleberg County Detention Center?",
        answer:
          "Write the inmate's name and PID number, then Kleberg County Detention Center, P.O. Box 1360, Kingsville, TX 78363. Mail is delivered Monday through Friday, letters must be written in ink, and photos are limited to six per envelope and no larger than 5 by 7 inches."
      },
      {
        question: "How do I post bail at Kleberg County Jail?",
        answer:
          "Kleberg County uses eBONDS, which lets you post a bond online with a major credit card without going to the jail. Call the detention center at 361-595-8500 to confirm the bond amount and charges first."
      }
    ]
  },
  "arkansas/hot-spring-county": {
    facilityName: "Hot Spring County Detention Center",
    address: "1 Detention Lane, Malvern, AR 72104",
    phone: "501-332-7410",
    operatedBy: "Hot Spring County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Hot Spring County Detention Center in Malvern opened in March 2009 and is run by the Hot Spring County Sheriff's Office. The county seat is Malvern. The city of Hot Springs is not part of Hot Spring County; it is in neighboring Garland County, a separate jurisdiction.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.hotspringcountysoar.gov/jail",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's Office does not post visiting days, hours, or visit rules online. Call the detention center at 501-332-7410 before you go to ask whether visits are on site or by video and when the next one can be scheduled.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hotspringcountysoar.gov/jail"
      },
      {
        title: "Money and commissary",
        body: "Commissary money is added online through City Tele-Coin, using its Commissary Deposit option. The jail page lists no other deposit method, so call 501-332-7410 before bringing cash or a money order to the building.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hotspringcountysoar.gov/jail"
      },
      {
        title: "Phone and mail",
        body: "The detention center is at 1 Detention Lane, Malvern, AR 72104, and the jail's phone is 501-332-7410. The Sheriff's Office does not publish its letter rules or how inmates make calls, so check with the jail before mailing anything other than a plain letter.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hotspringcountysoar.gov/jail"
      },
      {
        title: "Bail and court records",
        body: "Bond amounts appear on the official roster, but the Sheriff's Office does not post how to pay a bond; call the jail at 501-332-7410. Misdemeanor and traffic cases go through District Court, 305 Locust St., Suite 3, Malvern (501-332-7604). Felony fines on cases numbered 30CR are paid to the Sheriff's Office at 215 E. Highland Ave., Malvern, in cash, card, money order, or cashier's check.",
        sourceLabel: "Official FAQ and fines pages",
        sourceUrl: "https://www.hotspringcountysoar.gov/faq"
      },
      {
        title: "Sheriff's office on Highland Avenue",
        body: "The county lists the Sheriff's office at 215 East Highland Ave., Suite 119, Malvern, AR 72104, phone (501) 332-3671. It is open Monday through Friday, 8 a.m. to 4:30 p.m. That is a different address from the detention center at 1 Detention Lane.",
        sourceLabel: "Hot Spring County: County Sheriff",
        sourceUrl: "https://hotspringcounty.org/county-sheriff/"
      }
    ],
    faq: [
      {
        question: "Is Hot Spring County Jail in Hot Springs?",
        answer:
          "No. The Hot Spring County Detention Center is in Malvern, at 1 Detention Lane. The city of Hot Springs is in Garland County, which this Sheriff's Office does not serve."
      },
      {
        question: "How do I put money on an inmate's account in Hot Spring County?",
        answer:
          "Use City Tele-Coin and choose Commissary Deposit. That is the only method listed on the jail's official page; call 501-332-7410 to ask about any other way."
      },
      {
        question: "How do I find out an inmate's bond in Hot Spring County?",
        answer:
          "The Sheriff's Office's own roster lists a bond amount for each person. To confirm the amount or ask how to post it, call the detention center at 501-332-7410."
      },
      {
        question: "Where do I pay a Hot Spring County fine?",
        answer:
          "Felony fines on 30CR cases are paid at the Sheriff's Office, 215 E. Highland Ave., Malvern, by mail, in person, or online; personal checks are not accepted. Misdemeanor and traffic fines go to District Court at 305 Locust St., Suite 3 (501-332-7604)."
      }
    ]
  },
  "arkansas/baxter-county": {
    facilityName: "Baxter County Detention Center",
    address: "904 Hwy 62 W., Mountain Home, AR 72653",
    phone: "870-425-7000",
    operatedBy: "Baxter County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "Everyone arrested in Baxter County is booked into the Sheriff's Office detention center in Mountain Home, which has separate housing for low- and medium-risk men, high-risk men, and women. It holds people awaiting trial and people serving sentences or waiting to go to the Arkansas Department of Corrections; in 2025 it booked 2,008 people, with a daily count between 83 and 131.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.baxtercountysheriff.com/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visiting days depend on the inmate: men with last names A-I on Tuesdays, J-R on Wednesdays, and S-Z on Saturdays; all women on Fridays. Each visiting day has three sessions: 7 to 9:30 a.m., 1 to 4 p.m., and 6:30 to 9:30 p.m. There are no visits on Sunday, Monday, or Thursday. Bring a government photo ID; children 6 and under cannot visit, visitors 7 to 17 need an adult, and no more than two people can see an inmate at once.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.baxtercountysheriff.com/faq"
      },
      {
        title: "Money and commissary",
        body: "Commissary money is added at the kiosk in the detention center's main lobby, which is open at all hours, including nights, weekends, and holidays. Follow the touch-screen prompts to pick the inmate. Credit and debit cards are not accepted for commissary at this time.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.baxtercountysheriff.com/faq"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's Office is at 904 Hwy 62 W., Mountain Home, AR 72653, and its main line, 870-425-7000, is answered 24 hours a day. The office does not post letter rules or inmate phone instructions online, so call before mailing anything to someone in the jail. Phones and cameras are not allowed in the visiting room.",
        sourceLabel: "Official contact page",
        sourceUrl: "https://www.baxtercountysheriff.com/contact-us"
      },
      {
        title: "Bail and court records",
        body: "Bond can be posted in cash or through a licensed bail bonding company; the Sheriff's Office does not accept so-called Sheriff's Bonds, generally does not accept property bonds, and staff cannot recommend a bondsman. A warrant usually lists its bond amount, though some are No Bond and the person waits to see a judge. Call 870-425-7000 to ask about a warrant's charge, bond, and issuing court.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.baxtercountysheriff.com/faq"
      },
      {
        title: "Public defender",
        body: "The Public Defender for the Fourteenth Judicial District, which covers Baxter, Boone, Marion and Newton counties, has its office in Mountain Home at 301 East 6th Street, Ste 182, Mountain Home, Arkansas, 72653, phone 870-424-2907. Marion County's court page, which describes this office, tells defendants to call after arraignment to make an appointment with their attorney. It warns that the judge may revoke bond and jail a defendant until the next court date if the defendant does not meet with the attorney.",
        sourceLabel: "Marion County: Court",
        sourceUrl: "https://marioncounty.arkansas.gov/court"
      },
      {
        title: "District Court in Mountain Home",
        body: "The City of Mountain Home lists the District Court at 301 East 6th St., Suite 130, Mountain Home, AR 72653, office phone 870-425-3140. The city page describes traffic and misdemeanor cases in the city, civil cases up to $25,000 and small claims up to $5,000. It does not list court days or say where cases filed by the Sheriff's Office are heard.",
        sourceLabel: "City of Mountain Home: District Court",
        sourceUrl: "https://www.mountainhomear.gov/district-court"
      }
    ],
    faq: [
      {
        question: "When can I visit someone in the Baxter County jail?",
        answer:
          "It depends on the inmate's last name and sex: men A-I on Tuesdays, J-R on Wednesdays, S-Z on Saturdays, and all women on Fridays, in sessions at 7 to 9:30 a.m., 1 to 4 p.m., and 6:30 to 9:30 p.m. There are no visits on Sunday, Monday, or Thursday."
      },
      {
        question: "How do I put money on an inmate's account in Baxter County?",
        answer:
          "Use the commissary kiosk in the main lobby of the detention center in Mountain Home. It is available at all hours, but it does not take credit or debit cards."
      },
      {
        question: "Who cannot visit an inmate at Baxter County Detention Center?",
        answer:
          "Children 6 and under, anyone without a government photo ID, people awaiting court on felony charges, and anyone with a protection or no-contact order involving the inmate. A visitor with a felony conviction may visit only immediate family, with advance approval from the jail administrator."
      },
      {
        question: "How is bond posted in Baxter County?",
        answer:
          "In cash, or as a surety bond through a licensed bail bonding company. The Sheriff's Office does not take Sheriff's Bonds and generally does not accept property bonds or release on recognizance. Call 870-425-7000 for a specific bond amount."
      }
    ]
  },
  "arkansas/st-francis-county": {
    facilityName: "St. Francis County Detention Center",
    address: "2124 South Washington, Forrest City, AR",
    phone: "870-633-2611",
    operatedBy: "St. Francis County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The St. Francis County Detention Center in Forrest City is a long-term jail built for 144 people: 124 men and 20 women. Besides county detainees, it holds Arkansas state prisoners waiting for a prison bed and federal inmates awaiting extradition. Some people held on misdemeanors work off their fines cleaning county roadways.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.stfranciscountysheriff.org/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video and run Monday through Friday, 8 a.m. to 4 p.m., at the detention center at 2124 South Washington in Forrest City. There are no posted weekend visiting hours, even though the building is open seven days a week. Call 870-633-2611 before you go to confirm the person can have visits.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.stfranciscountysheriff.org/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Money for commissary is put on an inmate's books at the detention center, Monday through Friday from 8 a.m. to 4 p.m., the same hours as video visits. The Sheriff's Office does not list an online deposit service, so call 870-633-2611 to ask what forms of payment the window takes.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.stfranciscountysheriff.org/detention-center"
      },
      {
        title: "Phone and mail",
        body: "Mail for inmates goes to P.O. Box 1817, Forrest City, AR 72335, with the inmate's full name. The Sheriff's Office does not post letter rules or how inmates make calls, so check with the jail before sending anything other than a plain letter. The jail's line, 870-633-2611, is answered 24 hours a day.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.stfranciscountysheriff.org/detention-center"
      },
      {
        title: "Bail and court records",
        body: "When a warrant lists a bond, the Sheriff's Office takes it in cash or as a surety bond from a licensed bail bonding company; it generally does not accept property bonds or release on recognizance. Some warrants are No Bond, and the person stays in custody until seeing a judge. District Court is at 615 East Cross in Forrest City.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.stfranciscountysheriff.org/faq"
      },
      {
        title: "District Court schedule and fines",
        body: "District Court holds plea and arraignment at 9 a.m. on Fridays and trials on Monday and Wednesday at 1:00 p.m. The court is in the District Court Building behind the county courthouse, on East Cross St.; the office phone is (870) 261-1410, and it is open Monday through Thursday from 8:00 a.m. to 4:00 p.m. and Friday from 8:00 a.m. to 3:00 p.m. Fines can be paid online at myfinepayment.com, or by mail with a money order or cashier's check payable to DISTRICT COURT, sent to District Court, 615 East Cross, Forrest City, Arkansas 72335. Personal checks are not accepted.",
        sourceLabel: "St. Francis County: District Court",
        sourceUrl: "https://stfranciscountyar.gov/departments/district-court/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone in the St. Francis County jail?",
        answer:
          "Video visits run Monday through Friday from 8 a.m. to 4 p.m. at the detention center in Forrest City. No weekend visiting hours are posted."
      },
      {
        question: "How do I put money on an inmate's books in St. Francis County?",
        answer:
          "Go to the detention center at 2124 South Washington in Forrest City, Monday through Friday between 8 a.m. and 4 p.m. Call 870-633-2611 first to ask which payment types are accepted."
      },
      {
        question: "What is the mailing address for St. Francis County jail?",
        answer: "Write the inmate's full name, then P.O. Box 1817, Forrest City, AR 72335."
      },
      {
        question: "Why are there state and federal inmates in the St. Francis County jail?",
        answer:
          "The detention center holds Arkansas state prisoners who are waiting for space in a state prison, and federal inmates who are waiting to be extradited to other states, along with people held on county charges."
      }
    ]
  },
  "arkansas/mississippi-county": {
    facilityName: "Mississippi County Detention Center",
    address: "685 North County Road 599, Luxora, AR 72358",
    phone: "870-658-2242",
    operatedBy: "Mississippi County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "Mississippi County has two county seats, Blytheville and Osceola, but its Sheriff's Office and detention center are in Luxora, at 685 North County Road 599. The office answers 870-658-2242 and 870-762-2243 around the clock.",
    contactSourceLabel: "Official FAQ page",
    contactSourceUrl: "https://www.mississippicountysheriffar.org/faqs",
    sections: [
      {
        title: "Visitation",
        body: "Men visit from 8:30 to 11:30 a.m. (sign in by 11): last names A-M on Saturdays, N-Z on Sundays. Women visit from 1 to 2 p.m. (sign in by 1:30) on either Saturday or Sunday. Visits last 30 minutes, with no more than two visitors per detainee. Visitors must be over 18 and bring a photo ID, and cell phones are not allowed in the visiting booths.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.mississippicountysheriffar.org/faqs"
      },
      {
        title: "Money and commissary",
        body: "There are three ways to add money: the Tiger Commissary kiosk at the end of the visitation lobby (cash or card), online through Tiger Deposits by card, or a money order made out to the detainee and mailed to the detainee's name at 685 NCR 599, Luxora, AR 72358. Do not put letters or cards in with a money order; the whole envelope is returned unopened.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.mississippicountysheriffar.org/faqs"
      },
      {
        title: "Phone and mail",
        body: "Letters do not go to the jail. Send them through Smart Inmate, or by post to the detainee's name and inmate ID number, c/o Smart Communications - Mississippi County Detention Center, 1490 Union Ave #606, Memphis, TN 38104. Only legal mail and money orders go to the Luxora address. Mail for someone already released is returned, not forwarded.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.mississippicountysheriffar.org/faqs"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office fee list includes a $20.00 fee, set by state law, for taking and entering each bail or delivery bond. The office takes cash, money orders, and credit or debit cards for the services it provides, with a 2.49% convenience fee on card payments. The FAQ does not say how a bond amount itself is paid. Call 870-658-2242 for the bond amount on a specific charge. Property left behind after release can be picked up Monday through Friday, 8:30 a.m. to 3:30 p.m., with a photo ID. Pickup is at the reception desk in the administrative offices. To find out whether the jail is holding property for you, call 870-658-2242 or 870-762-2243, Monday through Friday between 8:00 a.m. and 4:00 p.m.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.mississippicountysheriffar.org/faqs"
      },
      {
        title: "District Court in Blytheville",
        body: "Mississippi County District Court in Blytheville is at 121 N 2nd St, Blytheville, AR 72315, phone 870-763-7513. Court is held Monday through Thursday, and the court holds felony probable cause hearings daily. The dockets posted on the city's page cover Blytheville city cases only, and the page says people in custody may not appear on them.",
        sourceLabel: "City of Blytheville: District Court",
        sourceUrl: "https://www.cityofblytheville.gov/government/district-court"
      },
      {
        title: "Medical care and daily life",
        body: "A contracted medical service handles all nurse calls and medications at the jail, and a doctor visits weekly. Detainees have access to TVs, phones, church service, visitation, a law library and yard call.",
        sourceLabel: "Mississippi County Sheriff: Detention Center",
        sourceUrl: "https://www.mississippicountysheriffar.org/detention-center"
      }
    ],
    faq: [
      {
        question: "When are visiting hours at Mississippi County Detention Center?",
        answer:
          "Men visit 8:30 to 11:30 a.m., on Saturday if their last name starts with A-M and Sunday for N-Z. Women visit 1 to 2 p.m. on Saturday or Sunday. Visits are 30 minutes, visitors must be over 18 with a photo ID, and no more than two people can visit at once."
      },
      {
        question: "Where do I send a letter to someone in the Mississippi County jail?",
        answer:
          "Not to the jail. Address it to the detainee's name and inmate ID number, c/o Smart Communications - Mississippi County Detention Center, 1490 Union Ave #606, Memphis, TN 38104, or send it electronically through Smart Inmate."
      },
      {
        question: "How do I put money on a detainee's account in Mississippi County?",
        answer:
          "Use the Tiger Commissary kiosk in the visitation lobby, deposit online through Tiger Deposits, or mail a money order made out to the detainee to 685 NCR 599, Luxora, AR 72358, with nothing else in the envelope."
      },
      {
        question: "Is the Mississippi County jail in Blytheville or Osceola?",
        answer:
          "Neither. The county has two seats, Blytheville and Osceola, but the Sheriff's Office and detention center are in Luxora, at 685 North County Road 599."
      }
    ]
  },
  "arkansas/randolph-county": {
    facilityName: "Randolph County Detention Center",
    address: "1510 Pace Road, Pocahontas, AR 72455",
    phone: "870-892-8888",
    operatedBy: "Randolph County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Randolph County Sheriff's Office and Detention Center share a building at 1510 Pace Road in Pocahontas, and the office answers 870-892-8888 around the clock. Inmates use phones in each housing area and handheld tablets from NCIC Inmate Communications for calls, video visits, and messages.",
    contactSourceLabel: "Official FAQ page",
    contactSourceUrl: "https://www.randolphcountysheriff.org/faqs",
    sections: [
      {
        title: "Visitation",
        body: "Families can video visit from home through a prepaid NCIC account, at $0.30 a minute; set one up at ncic.com or by calling 1-800-943-2189. The Sheriff's Office does not post on-site visiting hours, so call 870-892-8888 to ask whether in-person visits are available.",
        sourceLabel: "Official jail communications page",
        sourceUrl: "https://www.randolphcountysheriff.org/jail-communications"
      },
      {
        title: "Money and commissary",
        body: "Money for calls, video visits, and messages goes on a prepaid NCIC account, which can be funded online or by phone at any hour. The Sheriff's Office does not post how to put money on an inmate's commissary account, so call the jail at 870-892-8888 before bringing or mailing funds. Prepaid accounts are created and funded at account.ncic.com, or in Spanish at cuenta.ncic.com.",
        sourceLabel: "Official jail communications page",
        sourceUrl: "https://www.randolphcountysheriff.org/jail-communications"
      },
      {
        title: "Phone and mail",
        body: "Inmates cannot receive calls, only voicemail; their calls cost $0.20 a minute in the U.S., and three-way calls are not allowed. Letters go to the inmate's name and inmate number, Randolph County Detention Center AR, PO Box 591, Longview, TX 75606, where they are scanned to the inmate's tablet and destroyed. Keep letters to 5 pages, one side, letter size, with no more than one photo. Legal mail goes to 1510 Pace Road, Pocahontas, AR 72455. Calls to Mexico and Canada cost $0.25 a minute and other international calls $0.35 a minute, with no connection fees, and inmates get phone access once booking is complete. Messages cost $0.25 each and picture or video messages $0.35 each, with no limit on how many can be sent. The Longview address has been in use since May 28, 2025. Mail has to fit within 8.5 by 11 inches, a letter over 5 pages is returned to the sender, and nothing sent to PO Box 591 is returned or reimbursed once it is processed. Medical mail goes to the Pace Road address along with legal mail. Magazines, newspapers, books and bulk mailings sent to Longview are returned; the guidelines say to send those to the facility.",
        sourceLabel: "Official inmate mail guidelines",
        sourceUrl: "https://www.randolphcountysheriff.org/jail-communications"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bond instructions online. Call 870-892-8888, answered 24 hours a day, for the bond amount and how it can be paid. For child-support body attachments, the order itself may list a cash amount that secures release; others require seeing the judge first.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.randolphcountysheriff.org/faqs"
      }
    ],
    faq: [
      {
        question: "Where do I send a letter to someone in the Randolph County jail?",
        answer:
          "To the inmate's name and inmate number, Randolph County Detention Center AR, PO Box 591, Longview, TX 75606. Letters are scanned and delivered to the inmate's tablet, and the paper is destroyed, so do not send originals you want back."
      },
      {
        question: "Can I video visit an inmate in Randolph County from home?",
        answer:
          "Yes. Set up a prepaid NCIC account at ncic.com or by calling 1-800-943-2189. Video visits cost $0.30 a minute, and the same account pays for calls and messages."
      },
      {
        question: "Can I call someone in the Randolph County Detention Center?",
        answer:
          "No. Inmates can only make outgoing calls, but you can leave voicemail for approved inmates through NCIC. Calls within the U.S. cost $0.20 a minute."
      },
      {
        question: "What are the mail rules at Randolph County Detention Center?",
        answer:
          "Each envelope needs the inmate's name, inmate number, and a return address. Letters can be up to 5 pages, letter size, written on one side only, with at most one photo; more than one photo and the whole letter is returned. Magazines, newspapers, and books are not accepted at the Longview address."
      }
    ]
  },
  "oklahoma/wagoner-county": {
    facilityName: "Wagoner County Detention Center",
    address: "307 E. Cherokee St., Wagoner, OK 74467",
    phone: "918-485-7730",
    operatedBy: "Wagoner County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Wagoner County Sheriff's Office runs the county jail at 307 E. Cherokee St. in Wagoner, in the same building as the Sheriff's Office. The jail line is 918-485-7730, and the Sheriff's Office main line, 918-485-3124, is answered 24 hours a day.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.wagonercountyso.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through Cidnet, the same service used for inmate phone calls. Create a Cidnet account to set up visits and add funds. Visitors must be 18 or older unless a parent or legal guardian is present, and every visit is monitored and recorded. The jail can end a visit at any time, and visiting privileges can be suspended for rule violations.",
        sourceLabel: "Official visitation and mail page",
        sourceUrl: "https://www.wagonercountyso.org/visitation-mail-policies"
      },
      {
        title: "Money and commissary",
        body: "Each inmate has a commissary account through Tiger Commissary, and family can add money or order commissary online. Weekly commissary orders are placed on Thursday and must be in by 8 a.m. that day. Money for calls and video visits goes on a Cidnet account instead.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.wagonercountyso.org/commissary-web-deposits"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, c/o Wagoner County Detention Center, 307 E Cherokee, Wagoner OK 74467, with your first and last name and return address, or the letter comes back. All mail is opened and checked. Only items that can be scanned are processed: no newspapers, magazines, Polaroids, stamps, envelopes, blank paper, or musical cards, and no more than 3 to 5 photos per letter. Inmate phone calls also run through Cidnet.",
        sourceLabel: "Official visitation and mail page",
        sourceUrl: "https://www.wagonercountyso.org/visitation-mail-policies"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office keeps a list of registered bail bondsmen in the Wagoner County area. A bond must be filled in and notarized correctly and carry the case number once a case is filed; the court clerk will not accept one that is not, and the person can be re-arrested. Call the jail at 918-485-7730 for the bond amount on a specific booking.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.wagonercountyso.org/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "Court-appointed defense in Wagoner County criminal cases comes from the Oklahoma Indigent Defense System (OIDS), which contracts with a Tulsa attorney for the county; the OIDS Wagoner page names the current contractor with a phone number and address. To ask for appointment, the defendant fills out an application for court-appointed counsel and files it with the Court Clerk at the Wagoner County courthouse. The application fee is $40.00, and the applicant can ask that it be deferred until the case ends. Someone held in the jail who has not been given the form by a judge can ask jail staff for one and ask them to deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Wagoner County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/wagoner.html"
      },
      {
        title: "Medical care and fees",
        body: "Medical staff are on site at the jail around the clock, and medical staff can be contacted at 918-485-7734. Fees come out of the inmate's commissary account: $8.00 for an office visit with the physician, $12.00 for a medical procedure, $4.00 a week for a prescription, $4.00 a week for over-the-counter medication, $10.00 a month for daily care, and $12.00 for the detox protocol. Seeing the medical assistant or nurse is free. For an inmate the jail deems indigent, the fees are added to court costs and fines. Medication from outside is given only after medical staff approve it, and it must be in the original prescription bottle with the inmate's name on the label. Jail staff will not share an inmate's medical condition without the inmate's written consent.",
        sourceLabel: "Wagoner County Sheriff's Office: Inmate Medical Services",
        sourceUrl: "https://www.wagonercountyso.org/medical-services"
      }
    ],
    faq: [
      {
        question: "How do I visit an inmate at the Wagoner County jail?",
        answer:
          "Visits are by video through Cidnet. Set up a Cidnet account and add funds; visits are managed from there. Visitors under 18 need a parent or legal guardian with them, and all visits are recorded."
      },
      {
        question: "What is the mailing address for the Wagoner County jail?",
        answer:
          "Write the inmate's name, then c/o Wagoner County Detention Center, 307 E Cherokee, Wagoner OK 74467. Put your full name and return address on the envelope, and send only paper that can be scanned."
      },
      {
        question: "How do I put money on an inmate's account in Wagoner County?",
        answer:
          "Deposit online through Tiger Commissary, which also takes commissary orders. Orders are placed each Thursday, with an 8 a.m. cutoff. Calls and video visits are paid through a separate Cidnet account."
      },
      {
        question: "Why was a bond refused in Wagoner County?",
        answer:
          "Bonds that are not filled in or notarized correctly, or that lack a case number once a case is filed, are not accepted by the court clerk, and the person can be re-arrested. Bondsmen are responsible for their own paperwork."
      }
    ]
  },
  "oklahoma/lincoln-county": {
    facilityName: "Lincoln County Detention Center",
    address: "811 Manvel Ave., Chandler, OK 74834",
    phone: "405-258-1191",
    operatedBy: "Lincoln County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Lincoln County Sheriff's Office runs the county detention center in Chandler; its office is at 811 Manvel Ave., Suite 14, and the jail's lobby kiosk is where deposits are made in person. The main line, 405-258-1191, handles jail questions, visit scheduling problems, and records requests.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://lincolncountysheriffok.gov/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Visits run through Prodigy. The Sheriff's page gives two sets of remote visit hours that disagree: one line says remote visits are available from 6:00 AM to 10:00 PM, and another says they are not allowed from 12:00 a.m. to 7:00 a.m., 11:00 a.m. to 1:00 p.m., or 5:00 p.m. to 7:00 p.m. On-site visits must be scheduled 24 hours ahead and last 20 minutes, up to two a day per inmate, any day of the week; limited Saturday kiosk visits in the detention center lobby are kept for families without internet access. Up to three visitors, counting children, with a government photo ID; visitors under 18 must come with a parent. Visits are recorded. Each inmate's two daily on-site visits come with a 10-minute cool-down period, and visitors must arrive 5 minutes before the scheduled time. The dress code bars hats other than religious headgear, sheer or mesh clothing, spandex, leggings, and tank tops, and skirts or shorts more than six inches above the kneecap when seated. The page warns that a person with a current protection or no-contact order involving the inmate is subject to arrest for visiting.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://lincolncountysheriffok.gov/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Prodigy Solutions. Funds can be added in person at the jail from 8:30 a.m. to 4:30 p.m., Monday to Friday, at the lobby kiosk with cash or a card, or by bringing a money order made out to the inmate. Phone money goes on a separate prepaid collect or PIN debit account; PIN debit funds belong to the inmate and are not refunded.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://lincolncountysheriffok.gov/commissary"
      },
      {
        title: "Phone and mail",
        body: "Inmates call out from phones inside the jail, either collect to a prepaid account in your name or from their own PIN debit account. Set up an account through Prodigy at 866-797-5578 (8 a.m. to 8 p.m. weekdays, 2 to 6 p.m. Saturdays) or with cash or a card at the lobby kiosk. The Sheriff's Office does not post letter rules online, so call 405-258-1191 before mailing anything to an inmate. Deposits made through the Prodigy call center's live operator carry a $5.95 deposit fee. Prepaid collect funds expire six months after the account was last used, and a refund may be requested. When an inmate calls a number where a collect call cannot be billed, one complimentary call is allowed, and later calls to that number need a prepaid account.",
        sourceLabel: "Official visitation and phones page",
        sourceUrl: "https://lincolncountysheriffok.gov/visitation"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bond instructions online. Call the main line at 405-258-1191 for the bond amount on a booking and how it can be posted.",
        sourceLabel: "Official contact page",
        sourceUrl: "https://lincolncountysheriffok.gov/contact-us"
      },
      {
        title: "Court-appointed lawyer",
        body: "A judge appoints the Oklahoma Indigent Defense System (OIDS) when a Lincoln County defendant cannot afford a lawyer; OIDS says a defendant cannot get one of its lawyers directly by calling or writing its office. The request is made on an application for court-appointed counsel, picked up and filed at the Court Clerk's office in the courthouse in Chandler. Filing costs $40.00, paid to the Court Fund, and the applicant may ask to have the fee deferred to the end of the case. In custody, the form can be requested from jail staff, who can be asked to take the completed application to the Court Clerk. The Lincoln County contract attorney is based in Shawnee, and the OIDS county page gives that attorney's name and contact details.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Lincoln County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/lincoln.html"
      }
    ],
    faq: [
      {
        question: "How do I schedule a visit at the Lincoln County jail?",
        answer:
          "Set up a Prodigy account. The Sheriff's page lists remote video visits from 6 a.m. to 10 p.m. but also says they are not allowed from midnight to 7 a.m., 11 a.m. to 1 p.m., or 5 to 7 p.m.; on-site visits must be scheduled at least 24 hours ahead and last 20 minutes, up to two a day. If scheduling fails, call the detention center at 405-258-1191."
      },
      {
        question: "How do I put money on an inmate's account in Lincoln County?",
        answer:
          "Come to the jail in Chandler between 8:30 a.m. and 4:30 p.m. on a weekday and use the lobby kiosk (cash or card), or bring a money order made out to the inmate."
      },
      {
        question: "Who can visit an inmate at the Lincoln County Detention Center?",
        answer:
          "Up to three visitors at a time, including children, each adult with a state or federal photo ID. Visitors under 18 must be with a biological parent. Anyone with a protection or no-contact order involving the inmate cannot visit."
      },
      {
        question: "Can I call an inmate at the Lincoln County jail?",
        answer:
          "No; inmates call out. Fund a prepaid collect account in your name through Prodigy (866-797-5578) so their calls to you go through, or add money to their PIN debit account."
      }
    ]
  },
  "oklahoma/pawnee-county": {
    facilityName: "Pawnee County Jail",
    address: "500 Harrison Street, Pawnee, OK 74058",
    phone: "918-762-2565, ext. 2",
    operatedBy: "Pawnee County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Pawnee County Sheriff's Office runs the county jail from its office at 500 Harrison Street in Pawnee. The main line, 918-762-2565, is answered around the clock by dispatch; the jail is extension 2. Administration keeps weekday hours, 8:30 a.m. to 4:30 p.m.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.pawneecountysook.gov/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Visits run through Prodigy. Set up a Prodigy account and fund it first. Remote video visits are available daily from 6 a.m. to 11 p.m., except 1:30 to 3:30 p.m. on Tuesdays and Thursdays. On-site visits use the Prodigy kiosk in the jail's visitation room, 8:30 a.m. to 4:15 p.m., Monday to Friday. Visitors under 18 need a parent or legal guardian with them. There is a dress code: no mini-skirts, halter tops, short shorts, see-through clothing, or swimwear. Anyone released from this jail cannot visit for six months.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.pawneecountysook.gov/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is handled by CTC Commissary. Web deposits go to the inmate's trust fund account, and commissary can also be ordered online and shipped to the inmate; orders placed by Thursday at midnight are delivered the following Tuesday. Cash or a card can be used at the Tiger kiosk in the lobby. Money orders are not accepted. Money left on the account at release goes only to the inmate.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.pawneecountysook.gov/commissary"
      },
      {
        title: "Phone and mail",
        body: "Letters go through the U.S. Postal Service with the inmate's full name and ID number clearly printed on the envelope. Do not send cash or anything the jail treats as contraband. Video calls come through Prodigy as a text message with a link to join. The Sheriff's Office does not post phone account rules online, so call the jail at 918-762-2565, ext. 2.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.pawneecountysook.gov/faqs"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bond instructions online. Call the jail at 918-762-2565, ext. 2 for the bond on a booking and how to post it. Reports and other records come from the Records Division; copies cost $1 for the first page and 50 cents for each page after.",
        sourceLabel: "Official records page",
        sourceUrl: "https://www.pawneecountysook.gov/records"
      },
      {
        title: "Court-appointed lawyer",
        body: "The Oklahoma Indigent Defense System (OIDS) contracts with an attorney to defend Pawnee County clients who cannot afford counsel. Its Pawnee page shows who currently holds the contract, with a Cleveland, Oklahoma mailing address and a phone number. Appointment starts with an application for court-appointed counsel, which is picked up and filed at the Court Clerk's office in the Pawnee County courthouse; the form asks about the defendant's assets, liabilities, and sources of income, and the judge decides from it whether the person qualifies. A $40.00 application fee applies, and the applicant can ask that it be deferred until the case is over. A defendant in jail can request the application from jail staff and have them deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Pawnee County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/pawnee.html"
      },
      {
        title: "Paying the Court Clerk",
        body: "The Pawnee County Court Clerk's office takes cash, cashier's checks, and money orders in person, and credit or debit cards over the phone. Payments can also be made online through ODCR or OSCN by choosing Pawnee and entering the case or citation number. A payment that is canceled or stopped adds a $35 fee to the case. In the courtroom, shorts, tank tops, and hats are prohibited, and so are food, beverages, and gum. The clerk's staff cannot give legal advice or help fill out paperwork.",
        sourceLabel: "Pawnee County Court Clerk, county website",
        sourceUrl: "https://pawneecountyok.org/court-clerk"
      }
    ],
    faq: [
      {
        question: "When can I visit someone in the Pawnee County jail?",
        answer:
          "Remote video visits through Prodigy run 6 a.m. to 11 p.m. every day, except 1:30 to 3:30 p.m. on Tuesdays and Thursdays. Visits at the jail's Prodigy kiosk are 8:30 a.m. to 4:15 p.m., Monday to Friday."
      },
      {
        question: "Can I mail a money order to an inmate in Pawnee County?",
        answer:
          "No. The jail does not accept money orders. Use a CTC web deposit, or pay with cash or a card at the Tiger kiosk in the lobby."
      },
      {
        question: "How do I address a letter to a Pawnee County inmate?",
        answer:
          "Send it by U.S. mail with the inmate's full name and ID number clearly printed on the envelope. Leave out cash and anything the jail would treat as contraband."
      },
      {
        question: "How often is the Pawnee County inmate search updated?",
        answer:
          "The Sheriff's Office says its inmate search is updated hourly and shows only people in custody. This page reads that list twice a day, so check the capture time at the top of the roster."
      }
    ]
  },
  "texas/burleson-county": {
    facilityName: "Burleson County Jail",
    address: "1334 State Highway 21 East, Caldwell, TX 77836",
    phone: "979-567-4343",
    operatedBy: "Burleson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Burleson County Sheriff's Office runs the county jail at 1334 State Highway 21 East in Caldwell. The jail is overseen by a jail administrator and a jail lieutenant, and the office's main line, 979-567-4343, handles jail questions. Its fax number is 979-567-0615.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.burlesoncountysherifftx.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "In-person visits are held only on Thursdays and Sundays, 1 to 5 p.m. Every visit must be booked on HomeWAV at least 24 hours ahead, and the inmate has to accept the requested time. Each inmate gets one 20-minute visit, and all visitors must come to that same session. You can visit only one inmate per visiting day. Bring a current state photo ID, driver's license, or passport, and arrive before your time; late visitors are turned away. Children under 16 must be the inmate's dependents and come with an adult; visitors 16 and older need their own photo ID or driver's license. Only car keys and ID may be brought in. The dress code is strict, and shoulders must be covered. Anyone released from a jail or from TDCJ in the last six months cannot visit. The Thursday and Sunday in-person schedule has applied since January 1, 2025. Shoes are required, and the posted list of banned clothing includes sundresses, halter tops, backless tops, pajamas, hats, and jeans that are ripped or have holes.",
        sourceLabel: "Official visitation and commissary page",
        sourceUrl: "https://www.burlesoncountysherifftx.org/visitation-and-commissary"
      },
      {
        title: "Money and commissary",
        body: "Commissary money is added through Tiger (tigersnack.com). Choose Texas, then Burleson County, then find the inmate. You can add money or order commissary for them there, and the commissary menu is posted on the Sheriff's site. Money orders have not been accepted since January 1, 2022.",
        sourceLabel: "Official visitation and commissary page",
        sourceUrl: "https://www.burlesoncountysherifftx.org/visitation-and-commissary"
      },
      {
        title: "Phone and mail",
        body: "Phone time can be added through HomeWAV, and inmates can also buy phone time from commissary. The Sheriff's Office does not post mail rules online, so call 979-567-4343 before you send a letter.",
        sourceLabel: "Official visitation and commissary page",
        sourceUrl: "https://www.burlesoncountysherifftx.org/visitation-and-commissary"
      },
      {
        title: "Bail and court records",
        body: "Bond labels appear on the roster as the Sheriff's Office lists them. For how to post a bond, call 979-567-4343. For records, fill out the Sheriff's Office open records form and mail, fax, or email it; every request has a fee, and the fees are listed on the form. Questions about a records request go to 979-567-4343 ext. 5011.",
        sourceLabel: "Official records request page",
        sourceUrl: "https://www.burlesoncountysherifftx.org/records-request"
      },
      {
        title: "Court-appointed lawyer: misdemeanors",
        body: "In a misdemeanor case in the Burleson County Court, a request for a court-appointed lawyer made before the first court appearance is sent to the County Judge, 100 West Buck, Suite 306, Caldwell, Texas 77836. The forms are posted on the Texas Indigent Defense Commission website. The county court's plan sets the end of the third working day after the request arrives as the deadline for the appointment.",
        sourceLabel: "Texas Indigent Defense Commission: Burleson County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=439"
      },
      {
        title: "Court-appointed lawyer: felonies",
        body: "Felony cases fall under a district court plan that Burleson shares with Bastrop, Lee and Washington counties. A felony defendant turns in the request forms to the District Court Coordinator or the District Clerk's Office in the county where the charges are pending.",
        sourceLabel:
          "Texas Indigent Defense Commission: Bastrop, Burleson, Lee and Washington District Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=487"
      },
      {
        title: "District Clerk hours and payments",
        body: "The District Clerk's office at 205 E. Fox, Suite 2001, Caldwell is open Monday through Friday from 8:00 to 12:00 and 1:00 to 4:00, closing for lunch. It accepts cash, personal check, cashier's check, money order, or credit card. Court-ordered criminal fees are paid through the Community Supervision and Corrections Department, and record searches can be done in person.",
        sourceLabel: "Burleson County: District Clerk",
        sourceUrl: "https://www.burlesoncountytx.gov/page/gov.district.clerk"
      }
    ],
    faq: [
      {
        question: "When are visits at the Burleson County jail?",
        answer:
          "In-person visits are on Thursdays and Sundays from 1 to 5 p.m. Schedule the visit on HomeWAV at least 24 hours ahead; it only goes on the calendar once the inmate accepts it."
      },
      {
        question: "Can I send a money order to someone in the Burleson County jail?",
        answer:
          "No. The jail stopped accepting money orders on January 1, 2022. Add money through Tiger (tigersnack.com) under Texas, Burleson County."
      },
      {
        question: "What can I bring to a visit in Burleson County?",
        answer:
          "Only your car keys and ID. Purses, wallets, bags, phones and other electronics, pens, lighters, liquids, and food are all prohibited in the visiting area."
      },
      {
        question: "Can someone who was recently released visit an inmate?",
        answer:
          "No. Anyone released from a jail or from the Texas Department of Criminal Justice has to wait 180 days from their release date before visiting an inmate in the Burleson County Jail."
      }
    ]
  },
  "texas/jefferson-county": {
    facilityName: "Jefferson County Correctional Facility",
    address: "5030 Hwy 69 S., Beaumont, TX 77705",
    phone: "409-726-2540",
    operatedBy: "Jefferson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jefferson County Sheriff's Office runs the Jefferson County Correctional Facility in Beaumont, a short-term, direct-supervision jail certified by the Texas Commission on Jail Standards. The Sheriff's Office is at 1001 Pearl St. #103 and answers at 409-835-8411 on weekdays from 8 a.m. to 5 p.m.",
    contactSourceLabel: "Official Corrections page",
    contactSourceUrl: "https://www.sheriff.jeffersoncountytx.gov/corrections",
    sections: [
      {
        title: "Visitation",
        body: "Each inmate may have two 30-minute visits a week, scheduled before the day of the visit by calling Visitation at 409-726-2565. Visits run Wednesday through Sunday from 11 a.m. to 8 p.m., with each day set aside for certain housing areas. Only ID, keys, and cash or a card for the kiosk are allowed in the building; phones and smart devices are not. The schedule by day is: Wednesday, Q side/FB and Maximum Security/FA; Thursday, General Population/Youths and Females; Friday, Maximum Security/FA and P side; Saturday, Females and General Population/Youths; Sunday, P side Dorms and Q side/FB. Visitors must stay in the Visitation Building from arrival until the visit is over, or the visit is terminated. The schedule is also posted in Spanish.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.sheriff.jeffersoncountytx.gov/visitation"
      },
      {
        title: "Money and commissary",
        body: "Phone accounts are funded through Smart Communications at smartinmate.com or (888) 253-5178, which also handles messages, photos, and remote video visits. The visitation building's kiosk takes deposits Wednesday through Sunday from 11 a.m. to 8 p.m. Smart Communications charges a $3.00 processing fee on calling-account deposits made online, at a kiosk, or through the automated operator, and $5.95 through a live operator; a money order or certified check mailed to its deposit center carries no fee. SmartInmate account deposits have a $5.00 minimum and a $1.50 fee. On-site video visits are free, and remote visits from home cost 20 cents per minute in 15 or 30 minute blocks. Two free electronic messages are provided every Saturday, additional messages are 50 cents each, and electronic photos are $1.00 each. For commissary and trust accounts the page lists an automated deposit line, 1-888-988-4PMT (4768), with Site ID 164 for Jefferson County Correctional, and says a money order made payable to the inmate, with the inmate's ID number, can be mailed to 5030 Hwy 69 S., Beaumont, TX 77705. Gift packages are ordered through Access Securepak.",
        sourceLabel: "Official send money page",
        sourceUrl: "https://www.sheriff.jeffersoncountytx.gov/sendMoneyToAnInmate"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to JCSO-SCH, the inmate's name and booking number, 9490 FM 1960 Bypass W #355, Humble, TX 77338, where it is scanned for the inmate to read on a kiosk. Legal mail, court documents, bank statements, money orders, and publications go to the facility at 5030 Hwy 69 S., Beaumont, TX 77705. After release, a person can log in at smartjailmail.com with their inmate number and password and download their photos, messages, and scanned mail for free.",
        sourceLabel: "Official send mail page",
        sourceUrl: "https://www.sheriff.jeffersoncountytx.gov/sendMailToAnInmate"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Corrections page does not say how or where bond is paid.",
        sourceLabel: "Official Corrections page",
        sourceUrl: "https://www.sheriff.jeffersoncountytx.gov/corrections"
      },
      {
        title: "Booking and release",
        body: "Everyone brought to the facility goes through the Intake and Releasing Section. At intake, property is taken, logged, and bagged, the person is medically screened, and at book-in they are told the charges and the means of release, if any. The Sheriff lists the most common forms of release as posting bond, paying fines, credit for time served, a refusal of the case by the Jefferson County District Attorney's Office, or a commitment to the Texas Department of Criminal Justice.",
        sourceLabel: "Jefferson County Sheriff: Corrections Facility",
        sourceUrl: "https://www.sheriff.jeffersoncountytx.gov/corrections/69e7e305a0015e922705f4f4"
      },
      {
        title: "Court-appointed lawyer",
        body: "The Jefferson District Court Plan covers felony cases before the Criminal District Court and the 252nd District Court. Forms to request a court-appointed lawyer are provided at the magistrate's hearing and are also available from the Jefferson County Jail Intake/Book in Division; completed forms go to the Magistrate Judge. Under the plan a lawyer must be appointed by the end of the first working day after the request is received. Its income test is net household income at or below 100% of the federal poverty guidelines.",
        sourceLabel: "Texas Indigent Defense Commission: Jefferson District Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=61"
      }
    ],
    faq: [
      {
        question: "How do I schedule a visit at the Jefferson County Correctional Facility?",
        answer:
          "Call Visitation at 409-726-2565 before the day of the visit; visits run Wednesday through Sunday."
      },
      {
        question: "Where do I send mail to a Jefferson County, Texas inmate?",
        answer:
          "JCSO-SCH, the inmate's name and booking number, 9490 FM 1960 Bypass W #355, Humble, TX 77338."
      },
      {
        question: "How do I put money on a phone account?",
        answer: "Through Smart Communications at smartinmate.com or (888) 253-5178."
      }
    ]
  },
  "texas/galveston-county": {
    facilityName: "Galveston County Jail",
    address: "5700 Avenue H, Galveston, TX 77551",
    phone: "409-766-2315",
    operatedBy: "Galveston County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Galveston County Sheriff's Office Corrections Division runs the county jail at 5700 Avenue H in Galveston. The Sheriff's Inmate Inquiry lists everyone currently held with their primary charge. The jail line is 409-766-2315 and the Sheriff's Office main line is 409-766-2300.",
    contactSourceLabel: "Official Corrections Division page",
    contactSourceUrl: "https://sheriff.galvestoncountytx.gov/Corrections.html",
    sections: [
      {
        title: "Visitation",
        body: "Visits are registered through the Sheriff's online visitation sign-up, with sessions from 8:00 to 10:30 a.m., 1:15 to 4:25 p.m., and 6:30 to 11:40 p.m.; the days depend on the person's pod. Each person may have one visit a day and two a week, with two visitors per visit and one child with an adult. Visitors 16 and older need proper ID. Phones, smart watches, tablets, and other recording devices are not allowed in the lobby, and the Sheriff publishes a dress code.",
        sourceLabel: "Official Corrections Division page",
        sourceUrl: "https://sheriff.galvestoncountytx.gov/Corrections.html"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's Corrections page does not explain how to put money on an inmate's account. Call the jail at 409-766-2315 to ask.",
        sourceLabel: "Official Corrections Division page",
        sourceUrl: "https://sheriff.galvestoncountytx.gov/Corrections.html"
      },
      {
        title: "Phone and mail",
        body: "After booking, each person gets two free two-minute phone calls to arrange release, reach family, or call a lawyer. Since November 1, 2023, personal mail goes through a digital platform: mail addressed to the jail is returned to sender, and mail without a return address goes back to the post office. The Sheriff's mail notice gives the address format to use.",
        sourceLabel: "Official mail notice",
        sourceUrl: "https://sheriff.galvestoncountytx.gov/forms/transition.pdf"
      },
      {
        title: "Bail and court records",
        body: "Most people need a bond or fine paid to be released. The Sheriff lists two options: pay the full bond or fine yourself, or contact a bondsman (the Sheriff cannot suggest one). Release paperwork starts only after every payment and document is received. The inmate list shows each person's primary charge; call 409-766-2315 for the full list of charges.",
        sourceLabel: "Official Corrections Division page",
        sourceUrl: "https://sheriff.galvestoncountytx.gov/Corrections.html"
      },
      {
        title: "Court-appointed lawyer",
        body: "At the Galveston County Jail, the Personal Bond Office offers everyone arrested the chance to complete an Affidavit of Financial Conditions before magistrate court; the affidavit is used if the person asks for a court-appointed lawyer. For someone in jail on Galveston County charges, a judge must appoint a lawyer by the end of the first working day after the court receives the request. A person who is out of custody can get the request form (GC-15) from the District or County Clerk and submit it to the Office of District Court Administration, 600 - 59th Street, Galveston, Texas 77551. Net household income up to 125% of the federal poverty guidelines qualifies. Between 125% and 175%, a person is treated as partially indigent and gets an appointed lawyer after paying the county a fee of $100 for misdemeanors or $200 for felonies. Posting bail is not counted against the person. In Class A and B misdemeanor cases where there is reason to believe the person has a mental illness or an intellectual disability, the Misdemeanor Mental Health Public Defender's Office gets priority.",
        sourceLabel:
          "Texas Indigent Defense Commission: Galveston District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=291"
      }
    ],
    faq: [
      {
        question: "Why does the Galveston County list show only one charge?",
        answer:
          "The Sheriff's Inmate Inquiry list shows each person's primary charge. Someone may face other charges too; call the jail at 409-766-2315 for all of them."
      },
      {
        question: "How many visits are allowed at the Galveston County Jail?",
        answer:
          "One visit a day and two a week, with up to two visitors per visit and one child with an adult. Register through the Sheriff's online visitation sign-up."
      },
      {
        question: "How is bond posted in Galveston County?",
        answer:
          "Pay the full bond or fine yourself, or contact a bondsman. Release begins once all payments and paperwork are received."
      },
      {
        question: "Where is the Galveston County Jail?",
        answer: "5700 Avenue H, Galveston, TX 77551. The jail line is 409-766-2315."
      }
    ]
  },
  "texas/potter-county": {
    facilityName: "Potter County Detention Center",
    address: "13100 NE 29th Ave., Amarillo, TX 79111",
    phone: "806-335-4100",
    operatedBy: "Potter County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Potter County Sheriff's Office runs the Detention Center in Amarillo, which was completed in November 1995. It holds people awaiting trial, people sentenced to county time, and people waiting for transfer to state and federal prisons. The Detention Center number is 806-335-4100; the Sheriff's Office is at 806-379-2900.",
    contactSourceLabel: "Official Detention Center page",
    contactSourceUrl: "https://www.pottercountysheriff.org/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "Each person has one visiting day a week, set by the first letter of the last name: A-D Monday, E-J Tuesday, K-N Wednesday, O-R Thursday, S-Z Friday. Visiting hours are 8:30 to 11:30 a.m. and 6:30 to 9:30 p.m. Each person gets two 20-minute non-contact visits a week, for two adults or one adult with children under 16. Visitors need photo ID, and phones, bags, and purses stay outside.",
        sourceLabel: "Official visitation rules",
        sourceUrl: "https://www.pottercountysheriff.org/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Deposits go through Access Corrections online (AccessCorrections.com, 866-345-1884) or the kiosk in the Detention Center visitation lobby, which takes cash ($5 bills or larger, no change), debit, and credit cards but not prepaid cards. There is no limit on the amount.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.pottercountysheriff.org/detention-center"
      },
      {
        title: "Phone and mail",
        body: "Inmates place collect calls from their housing units; they cannot receive calls. Personal mail and photos go to Potter County Detention Center, the inmate's name and SO#, P.O. Box 247, Phoenix, MD 21131, where they are scanned and delivered on tablets. Legal mail goes to the Detention Center. Soft-cover books and Bibles are accepted only from a publisher or distributor.",
        sourceLabel: "Official correspondence page",
        sourceUrl: "https://www.pottercountysheriff.org/detention-center"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's pages do not explain how to post bond, and the Sheriff's Office does not give out court dates. Call the Detention Center at 806-335-4100 about bond.",
        sourceLabel: "Official FAQ",
        sourceUrl: "https://www.pottercountysheriff.org/faq"
      },
      {
        title: "Visitor registration, special visits, and property",
        body: "Visitor registration begins 15 minutes before visiting hours start. Anyone who was held in the Potter County Detention Center in the preceding 6 months cannot visit, except the inmate's legal spouse, parents, or children, who need a supervisor's authorization. Special visits are allowed only for a confirmed emergency such as a serious illness or a death in the immediate family, need the approval of the supervisor on duty, and are limited to two in a thirty-day period; travel over 150 miles may be reviewed case by case. An inmate can release personal property to a visitor, and Sheriff's Office staff complete the paperwork at that time. Money orders and cashier's checks sent by mail are returned to the sender. Magazines and newspapers are not allowed, and a soft-cover book becomes property of the jail library when the inmate finishes it or is released. To stop calls from an inmate, ask the Detention Center to place a call block on your number.",
        sourceLabel: "Potter County Sheriff: FAQ",
        sourceUrl: "https://www.pottercountysheriff.org/faq"
      },
      {
        title: "Court dates and case records",
        body: "The District Clerk's Criminal Department answers at (806) 379-2313. The office is at 350 SE 6th Ave., Suite 1B, Amarillo, with mail to P.O. Box 9570. Its page links the county's online Case Information portal.",
        sourceLabel: "Potter County: District Clerk",
        sourceUrl: "https://www.co.potter.tx.us/page/District.Clerk"
      },
      {
        title: "Court-appointed lawyer",
        body: "Under the plan Potter County shares with Armstrong and Randall counties, forms to request a court-appointed lawyer are available from the jail at any time before the first court appearance. They can be turned in through the jail or given to the court coordinator of the court where the case is pending. The appointment is due by the end of the third working day after the request and completed forms are received, whether the person is in jail or out on bond, and the ability to post bail cannot be counted in deciding who qualifies.",
        sourceLabel:
          "Texas Indigent Defense Commission: Armstrong, Potter and Randall District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=212"
      }
    ],
    faq: [
      {
        question: "What day can I visit someone at the Potter County jail?",
        answer:
          "It depends on the person's last name: A-D Monday, E-J Tuesday, K-N Wednesday, O-R Thursday, S-Z Friday, from 8:30 to 11:30 a.m. or 6:30 to 9:30 p.m."
      },
      {
        question: "How do I send money to a Potter County inmate?",
        answer:
          "Use AccessCorrections.com, call 866-345-1884, or use the kiosk in the Detention Center visitation lobby."
      },
      {
        question: "What do the letters after a Potter County charge mean?",
        answer:
          "The Sheriff's roster codes each charge's level: MA, MB, and MC are misdemeanor classes, and F1, F2, F3, FS, and FX are felony levels. This page spells those out, for example Class A Misdemeanor or State Jail Felony."
      },
      {
        question: "Where do I send mail to a Potter County inmate?",
        answer:
          "Potter County Detention Center, the inmate's name and SO#, P.O. Box 247, Phoenix, MD 21131."
      }
    ]
  },
  "texas/upshur-county": {
    facilityName: "Upshur County Jail",
    address: "405 North Titus, Gilmer, TX 75644",
    phone: "903-843-2541",
    operatedBy: "Upshur County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Upshur County Sheriff's Office runs the county jail from the Upshur County Justice Center in Gilmer. The Sheriff's Office answers at 903-843-2541, and office hours are 8 a.m. to 5 p.m. on weekdays.",
    contactSourceLabel: "Official Sheriff's Office page",
    contactSourceUrl: "https://www.countyofupshur.com/page/sheriff",
    sections: [
      {
        title: "Visitation",
        body: "The county site does not post visiting hours or rules for the jail. Call the Sheriff's Office at 903-843-2541 before you go.",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://www.countyofupshur.com/page/sheriff"
      },
      {
        title: "Money and commissary",
        body: "The county site does not explain how to put money on an inmate's account. Call the Sheriff's Office at 903-843-2541 to ask.",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://www.countyofupshur.com/page/sheriff"
      },
      {
        title: "Phone and mail",
        body: "Letters are scanned, not delivered on paper. Address them to the inmate's name and SO number, Upshur County Jail, P.O. Box 591, Longview, Texas 75606, with a return address. Pages must be no larger than 8.5 by 11 inches, five pages at most, writing on the front only, and one photo per letter, or the whole letter is sent back; mail sent to Longview is destroyed after scanning. Books, magazines, newspapers, legal mail, and medical mail go to the jail itself. Messages and photos can also be sent through an NCIC account (844-724-2076).",
        sourceLabel: "Official NCIC mail rules",
        sourceUrl:
          "https://www.countyofupshur.com/page/open/1390/0/NCIC%20Mail%20Rules%20Upshur%20County%20Tx.pdf"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond, but the county site does not explain how to post bond. Call the Sheriff's Office at 903-843-2541 to ask.",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://www.countyofupshur.com/page/sheriff"
      },
      {
        title: "First court appearance and court-appointed lawyer",
        body: "Upshur County's justices of the peace take turns holding magistrate hearings every morning at 11:00 a.m., and each arrested person must be brought before a magistrate within 48 hours of arrest. At that hearing the magistrate sets bail, and a person who wants a court-appointed lawyer fills out a Sworn Application for Court Appointed Attorney. Someone released before the first court appearance can get the forms from, and return them to, the Court Coordinator at 405 N. Titus, Gilmer, Texas 75644. The 115th District Court Coordinator handles felony requests and a justice of the peace appoints in misdemeanor-only cases, within 3 working days of the request. A family qualifies with income below 150% of the federal poverty level, or if it receives food stamps, public housing, TANF, or Medicaid, unless it has more than $2,500.00 in net liquid assets, not counting one vehicle.",
        sourceLabel: "Texas Indigent Defense Commission: Upshur District Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=538"
      },
      {
        title: "District Clerk hours",
        body: "The District Clerk keeps the records of the 115th District Court, including felony criminal cases, at 405 N. Titus Street in Gilmer. The office is open Monday through Thursday 8:00AM to 4:30PM and Friday 8:00AM to 2:00PM, and it manages the court's Bond Account.",
        sourceLabel: "Upshur County: District Clerk",
        sourceUrl: "https://www.countyofupshur.com/page/district_clerk"
      },
      {
        title: "Victim services",
        body: "Crime Victim Services is part of the Upshur County Criminal District Attorney's Office in the Upshur County Justice Center, 405 North Titus Street, Gilmer, phone (903) 843-5513. Office hours are 8:00 a.m. to 5:00 p.m. Monday through Friday, closed 12:00pm to 1:00pm daily.",
        sourceLabel: "Upshur County: Victims Services",
        sourceUrl: "https://www.countyofupshur.com/page/Victims%20Services"
      }
    ],
    faq: [
      {
        question: "Where do I send a letter to an Upshur County inmate?",
        answer:
          "Inmate's name and SO number, Upshur County Jail, P.O. Box 591, Longview, Texas 75606. Letters are scanned and delivered to the inmate electronically."
      },
      {
        question: "Can I send photos to an Upshur County inmate?",
        answer:
          "One photo per letter by mail, or photos through an NCIC messaging account. A letter with more than one photo is sent back."
      },
      {
        question: "How do I visit someone at the Upshur County Jail?",
        answer:
          "The county does not post visiting rules. Call the Sheriff's Office at 903-843-2541."
      },
      {
        question: "How do I find out about bond in Upshur County?",
        answer:
          "The roster shows each bond the portal lists. For how to post it, call the Sheriff's Office at 903-843-2541."
      }
    ]
  },
  "texas/washington-county": {
    facilityName: "Washington County Jail",
    address: "Sheriff's Office: 1206 Old Independence Rd., Brenham, TX 77833",
    phone: "979-277-6251",
    operatedBy: "Washington County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Washington County Sheriff's Office runs the county jail in Brenham. It is the only jail in the county, so it holds people arrested by every police agency there. The Sheriff's Office main line is 979-277-6251; for anything that is not an emergency, the county asks you to call dispatch at 979-277-7373.",
    contactSourceLabel: "Official county Sheriff page",
    contactSourceUrl: "https://newtools.cira.state.tx.us/page/washington.Sheriff",
    sections: [
      {
        title: "Visitation",
        body: "Visits last 20 minutes and run from noon to 4 p.m. Men can be visited on Fridays and Sundays, women on Thursdays and Saturdays. Only a Texas-issued ID is accepted; school IDs and out-of-state IDs are turned away. Each inmate gets one visit a day, with one adult visitor, who may bring one or two children. Phones and cameras are not allowed. Sleeves must cover the shoulders, tops must not show cleavage, skirts can be no more than 2 inches above the knee, and short shorts are not allowed; a visit that breaks these rules is ended.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.washingtoncosheriff.org/inmate-visitation.html"
      },
      {
        title: "Money and commissary",
        body: "The jail does not take deposits in person. Money for an inmate's commissary account is added online at connectnetwork.com or by phone: 888-428-1845 for trust deposits and PIN debit, 800-483-8314 for advance pay. Have the inmate's first and last name, birthdate, inmate ID number, and the Site ID number ready.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.washingtoncosheriff.org/inmate-commissary.html"
      },
      {
        title: "Phone and mail",
        body: "Letters go to Washington County Jail, TX, the inmate's name and jacket number, P.O. Box 247, Phoenix, MD 21131. The Sheriff's Office does not post other mail rules; call 979-277-6251 before you send anything other than a letter.",
        sourceLabel: "Official mail page",
        sourceUrl: "https://www.washingtoncosheriff.org/inmate-mail.html"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond. Bail bond companies in the county are licensed by the Washington County Bail Bond Board, which posts its approved list on the county site. For how to post bond, call the Sheriff's Office at 979-277-6251.",
        sourceLabel: "Official Bail Bond Board page",
        sourceUrl: "https://newtools.cira.state.tx.us/page/washington.BailBond"
      },
      {
        title: "Court-appointed lawyer: misdemeanors",
        body: "For a misdemeanor, the forms to request a court-appointed lawyer are available from the Washington County Clerk's Office, 100 E. Main St. STE 102, Brenham, TX 77833, and are returned to the same office. The County Court at Law plan requires a lawyer to be appointed by the end of the third working day after the request is received.",
        sourceLabel: "Texas Indigent Defense Commission: Washington County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=444"
      },
      {
        title: "Court-appointed lawyer: felonies",
        body: "Washington County's district courts follow a plan shared with Bastrop, Burleson and Lee counties. In a felony case the request forms go to the District Court Coordinator or to the District Clerk's Office.",
        sourceLabel:
          "Texas Indigent Defense Commission: Bastrop, Burleson, Lee and Washington District Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=487"
      },
      {
        title: "District Clerk hours and case search",
        body: "The District Clerk files all felony criminal cases and is at 100 E. Main, Suite 304, Brenham, phone (979) 277-6231. Business hours are Monday through Thursday 8:00 am to 4:30 pm and Friday 8:00 am to 3:00 pm. Felony case files can be searched at idocket.com.",
        sourceLabel: "Washington County: District Clerk",
        sourceUrl: "https://newtools.cira.state.tx.us/page/washington.District.Clerk"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Washington County Jail?",
        answer:
          "From noon to 4 p.m.: Fridays and Sundays for men, Thursdays and Saturdays for women. Visits last 20 minutes, and you need a Texas-issued ID."
      },
      {
        question: "How do I put money on a Washington County inmate's account?",
        answer:
          "Online at connectnetwork.com or by phone at 888-428-1845. The jail does not take deposits in person."
      },
      {
        question: "Where do I send a letter to a Washington County inmate?",
        answer:
          "Washington County Jail, TX, with the inmate's name and jacket number, P.O. Box 247, Phoenix, MD 21131."
      },
      {
        question: "How do I find out about bond in Washington County?",
        answer:
          "The roster shows each bond the portal lists. For how to post it, call the Sheriff's Office at 979-277-6251."
      }
    ]
  },
  "texas/robertson-county": {
    facilityName: "Robertson County Jail",
    address: "1006 W US Hwy 79, Franklin, TX 77856",
    phone: "979-828-3299",
    operatedBy: "Robertson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Robertson County Jail is run by the Sheriff's Office at 1006 W US Hwy 79 in Franklin. The Sheriff's Office answers 979-828-3299 around the clock, and jail questions can also go to jailinfo@robertsoncountysherifftx.org with \"Jail Info\" in the subject.",
    contactSourceLabel: "Official Jail Information page",
    contactSourceUrl: "https://www.robertsoncountysherifftx.org/jail-information",
    sections: [
      {
        title: "Visitation",
        body: "Women can be visited Wednesday and Sunday from 9 to 11 a.m., and men Wednesday and Sunday from 12:30 to 3:30 p.m. You must be on the inmate's visitor list, sign the visitation log on the counter, and you may be asked for photo ID. Each inmate gets one 20-minute visit per visiting day, which can be split among up to five approved visitors, one at a time. Nothing can be brought into the jail, including purses, packages, food, or drinks, and children must be kept under control.",
        sourceLabel: "Official Jail Information page",
        sourceUrl: "https://www.robertsoncountysherifftx.org/jail-information"
      },
      {
        title: "Money and commissary",
        body: "The jail no longer accepts money orders. Deposits and commissary orders go through Lone Star Commissary online (credit or debit card) or the kiosk in the Sheriff's Office front lobby. Over-the-counter medications are not accepted for inmates either.",
        sourceLabel: "Official Jail Information page",
        sourceUrl: "https://www.robertsoncountysherifftx.org/jail-information"
      },
      {
        title: "Phone and mail",
        body: "Mail other than legal or medical mail goes to Robertson County Jail, the inmate's name, SO#, PO Box 591, Longview, Texas 75606, where it is scanned and delivered to the inmate's kiosk; the originals are destroyed and never returned. Letters must fit 8.5 by 11 inches, run no more than 5 pages written on one side only, and hold at most one photo. Legal and medical mail goes to the jail itself. Messages and photos can also be sent through NCIC (ncic.com), and phone accounts are set up through NCIC Inmate Communications.",
        sourceLabel: "Official Jail Information page",
        sourceUrl: "https://www.robertsoncountysherifftx.org/jail-information"
      },
      {
        title: "Bail and court records",
        body: "The roster shows the bond listed for each booking. The Sheriff's Office does not post how bonds are paid, so call 979-828-3299 to ask.",
        sourceLabel: "Official Jail Information page",
        sourceUrl: "https://www.robertsoncountysherifftx.org/jail-information"
      },
      {
        title: "Court-appointed lawyer",
        body: "Robertson and Falls counties share one indigent defense plan. Forms to request a court-appointed lawyer before the first court appearance are available from the local justice of the peace, and the completed forms are submitted to the 82nd District Court, which rules on the request.",
        sourceLabel:
          "Texas Indigent Defense Commission: Falls and Robertson District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=84"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Robertson County Jail?",
        answer:
          "Women: Wednesday and Sunday, 9 to 11 a.m. Men: Wednesday and Sunday, 12:30 to 3:30 p.m. You must be on the inmate's visitor list."
      },
      {
        question: "Where do I send mail to a Robertson County inmate?",
        answer:
          "Robertson County Jail, the inmate's name, SO#, PO Box 591, Longview, Texas 75606. Legal and medical mail goes to the jail instead."
      },
      {
        question: "How do I put money on a Robertson County inmate's account?",
        answer:
          "Through Lone Star Commissary online or the kiosk in the Sheriff's Office lobby. Money orders are no longer accepted."
      },
      {
        question: "How do I set up phone calls with a Robertson County inmate?",
        answer:
          "Phone accounts are set up through NCIC Inmate Communications. Messages and photos can be sent to an inmate through NCIC as well."
      }
    ]
  },
  "texas/angelina-county": {
    facilityName: "Angelina County Jail",
    address: "2311 E. Lufkin Ave., Lufkin, TX 75901",
    phone: "936-634-2724",
    operatedBy: "Angelina County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Angelina County Sheriff's Office runs the county jail at 2311 E. Lufkin Ave. in Lufkin, which opened in 2003. It holds people charged with everything from Class C misdemeanors to capital murder. The jail division's main line is 936-634-2724 and its book-in desk is 936-639-8724, and the Sheriff's Office can be reached at 936-634-3331 or by mail at P.O. Box 114, Lufkin, TX 75902.",
    contactSourceLabel: "Official Sheriff's Office page",
    contactSourceUrl: "https://www.angelinacounty.net/sheriff/",
    sections: [
      {
        title: "Visitation",
        body: "Visiting hours are split by housing. Men visit Tuesday and Thursday from 7 to 10 p.m., Wednesday from 2 to 5:30 p.m., and Sunday from 8 to 11 a.m. Women visit Tuesday and Thursday from 6 to 7 p.m., Wednesday from 12:30 to 2 p.m., and Sunday from 1 to 2:30 p.m. Sign-up opens 30 minutes before each period and closes 30 minutes before it ends, first come, first served. Visits last 30 minutes, with no more than two visits a week and two visitors in the room at once. Visitors 17 and older need a state-issued ID or driver's license, and anyone younger must come with an adult. There are no contact visits. Social Security cards, birth certificates, and work or school IDs are no longer accepted as identification. Attorneys and ministers may visit on any day with proper identification, except during meal times.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.angelinacounty.net/jailvisit/"
      },
      {
        title: "Money and commissary",
        body: "Inmates buy food, hygiene items, clothing, and shoes from the commissary instead of receiving them from home. Money has to reach an inmate's account before 8 a.m. on Tuesday, orders are placed by phone before 10 a.m. Tuesday, and they are handed out on Wednesday. Money found in a letter is taken out and put on the inmate's commissary account. Inmates with less than $50 who buy nothing from commissary can ask for an indigent order. An indigent order is requested on an Inmate Request Form that carries the inmate's name, S.O. number, and the word indigent, turned in by 8:00 AM the Friday before.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.angelinacounty.net/jailinfo/"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to the inmate's name and SO number, Angelina County Jail, PO Box 591, Longview, TX 75606, where it is scanned and sent to the inmate's kiosk. Letters can be no more than five pages, written on the front only, with one photo per mailing, and need a return address. Packages are not accepted, except a Bible mailed directly from a church. Inmates cannot receive incoming calls, only voicemail. Their outgoing calls cost $0.16 a minute with no connection fee. Prepaid collect accounts are set up with NCIC at 1-800-943-2189. Calls to Mexico cost $0.25 a minute and other international calls $0.35 a minute, and three-way calls are prohibited. The county's rate table lists remote video visitation at $0.30 and secure messages at $0.25 each plus $0.35 per attachment. Magazines, newspapers, bulk mail, and books sent to the Longview P.O. box are returned to sender, and legal and medical mail goes to the jail itself.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.angelinacounty.net/jailinfo/"
      },
      {
        title: "Bail and court records",
        body: "The Angelina County Bail Bond Board licenses the bondsmen who can write bonds in the county; its page lists the licensed companies and their phone numbers, most of them on E. Lufkin Ave. near the jail. The bond on each charge appears on the roster, and jail staff at 936-634-2724 can answer questions about a release.",
        sourceLabel: "Official Bail Bond Board page",
        sourceUrl: "https://www.angelinacounty.net/bailbond/"
      },
      {
        title: "Court-appointed lawyer",
        body: "A person still in jail is taken before the appointing authority on the next working day after arrest to fill out the attorney request form and a sworn financial questionnaire. A person who bonds out first is handed an order to appear at 8:30AM on the next working day to complete the same forms. Forms can also be sent to the judge of the district court or county court at law at P.O. Box 908, Lufkin, Texas 75902-0908. The order appointing a lawyer must be signed by the end of the third working day after the request is received.",
        sourceLabel:
          "Texas Indigent Defense Commission: Angelina District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=324"
      },
      {
        title: "District Clerk office and online records",
        body: "The District Clerk's office is at 215 East Lufkin Ave., Lufkin, Texas 75901, and is open Monday through Friday, 8:00 a.m. to 4:30 p.m. Its records are available online at idocket.com.",
        sourceLabel: "Angelina County: District Clerk",
        sourceUrl: "https://www.angelinacounty.net/districtclerk/"
      }
    ],
    faq: [
      {
        question: "When are visiting hours at the Angelina County Jail?",
        answer:
          "Men visit Tuesday and Thursday 7 to 10 p.m., Wednesday 2 to 5:30 p.m., and Sunday 8 to 11 a.m. Women visit Tuesday and Thursday 6 to 7 p.m., Wednesday 12:30 to 2 p.m., and Sunday 1 to 2:30 p.m."
      },
      {
        question: "Where do I mail a letter to an Angelina County inmate?",
        answer:
          "Write the inmate's name and SO number, then Angelina County Jail, PO Box 591, Longview, TX 75606. Keep it to five pages, front side only, with one photo and a return address."
      },
      {
        question: "When does money need to be on an Angelina County inmate's account?",
        answer:
          "Before 8 a.m. on Tuesday. Inmates order commissary by phone before 10 a.m. that day, and orders are handed out on Wednesday."
      },
      {
        question: "How do I find a bondsman in Angelina County?",
        answer:
          "The Angelina County Bail Bond Board lists every licensed bond company with its phone number. Each charge's bond amount is shown on the jail roster."
      }
    ]
  },
  "texas/tom-green-county": {
    facilityName: "Tom Green County Detention Center",
    address: "4382 N US Highway 277, San Angelo, TX 76905",
    phone: "325-659-6597",
    operatedBy: "Tom Green County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Tom Green County Sheriff's Office runs the detention center at 4382 N US Highway 277 in San Angelo. Shannon Medical Center provides inmates' medical care, and the jail's medical department takes calls at 325-659-6434.",
    contactSourceLabel: "Official jail information page",
    contactSourceUrl: "https://www.tomgreencountysheriff.org/jail-information",
    sections: [
      {
        title: "Visitation",
        body: "Face-to-face visits go by the first letter of the inmate's last name: A-E on Monday, F-J on Tuesday, K-O on Wednesday, P-R on Thursday, and S-Z on Friday. Sign up from 8:30 to 9:30 a.m. or 6:30 to 7:30 p.m.; visits run 9 to 11 a.m. and 7 to 9 p.m. and last 20 minutes. Bring a driver's license, state ID, or military ID. Visitors under 17 come only to the evening session with an adult. Shorts, sleeveless tops, and phones are not allowed. Video visits from home are booked through NCIC at $0.35 a minute. Sign-up slips are set out at 8:00 am and 4:00 pm. The morning session allows four adult visitors; the evening session allows four adults and any number of children. Out-of-town visitors who have not visited the inmate before may come between 8:00 am and 11:00 am, 1:00 pm and 4:00 pm, or 6:00 pm and 8:00 pm. Kitchen trustees are visited on Saturday (evening crew at 9:00 am, morning crew at 1:00 pm) and outside trustees on Sunday at 1:00 pm, with sign-up in the half hour before each. Skirts and dresses must fall below the knees, and strollers, diaper bags, and purses stay in the vehicle. A first rule violation brings a 30-day restriction from face-to-face and online visits, a second 60 days, and a third a permanent ban. Online visits can be scheduled any day from 6:00 am to 11:00 am, 1:00 pm to 5:00 pm, and 7:00 pm to 11:59 pm.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.tomgreencountysheriff.org/jail-information"
      },
      {
        title: "Money and commissary",
        body: 'Commissary orders are processed on Monday, so money has to be on the account by 10 p.m. Sunday. Deposit online through TouchPay (choose Tom Green, facility 276903), by phone at 866-204-1603 with a Visa or Mastercard, at the kiosk in the jail lobby, or by mailing a money order made out to "Inmate Trust Fund." Care packages can be ordered through iCare. Current prescription medication in its original container can be dropped off at the lobby information window; call 325-659-6434 first. Orders are delivered Tuesday through Friday.',
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.tomgreencountysheriff.org/jail-information"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to a scanning center, not the jail: the inmate's name and SO number, Tom Green County Jail, PO Box 591, Longview, Texas 75606. Letters are scanned and shown on the kiosk in the inmate's cell. Keep it to 5 pages, one side only, and one photo per envelope, with a return address. Legal and medical mail goes to the detention center itself. Holding-cell phones are collect-call only; NCIC (1-844-724-2076) runs inmate calls and can block a number. Calls within the local dialing area are free during booking. Newspapers go to the jail at 4382 N. US HWY 277 with the inmate's name and SO#, while magazines, bulk mail, and books are not accepted at the jail or the P.O. Box. The processing center holds original mail for 30 days and then destroys it.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.tomgreencountysheriff.org/jail-information"
      },
      {
        title: "Bail and court records",
        body: "A cash bond has to be paid in full at the bonding window in the jail lobby; amounts over $5,000 must be a cashier's check. The lobby kiosk also takes cash, credit, and debit cards for bonds. A surety bond is posted through a bonding company approved by the Tom Green County Bail Bond Board, which charges a fee. Cash bond money is returned only after the case ends and the judge orders it.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.tomgreencountysheriff.org/jail-information"
      },
      {
        title: "Property and money release",
        body: "An inmate can sign a release that authorizes someone to pick up their personal property. Inmates may also release money from their commissary account to a member of the public once every 30 days; the jail encourages calling the bookkeeper before coming so the release is confirmed. Whoever picks up property or money must show a state-issued photo ID. Prescription glasses without tinted lenses can be dropped off at the lobby information window at the inmate's request, without a case.",
        sourceLabel: "Tom Green County Sheriff: Jail Information",
        sourceUrl: "https://www.tomgreencountysheriff.org/jail-information"
      },
      {
        title: "First court appearance and court-appointed lawyers",
        body: "Tom Green County's justices of the peace rotate the daily magistrate duty, and the justice on duty must start by 1:00 p.m. each day. By 9:00 a.m. the Sheriff gives the magistrate a list of everyone brought into custody in the previous 24 hours. A person must see a magistrate within 24 hours of a misdemeanor arrest and within 48 hours of a felony arrest. The regional plan gives the Concho Valley Public Defender's Office priority for up to 75% of non-capital felony appointments and 85% of misdemeanor appointments, and a judge decides a request for a lawyer by the end of the third working day after the court receives it.",
        sourceLabel:
          "Texas Indigent Defense Commission: Coke, Concho, Irion, Runnels, Schleicher, Sterling and Tom Green District Court and County Court Plan",
        sourceUrl: "https://tidc.tamu.edu/IDPlan/ViewPlan.aspx?PlanID=191"
      },
      {
        title: "Public defender and court records",
        body: "The Tom Green County District Clerk's contact list gives the Concho Valley Public Defender's Office (CVPDO) number as (325) 229-4671 and links that office's website. The same page links the county's online records search for court cases.",
        sourceLabel: "Tom Green County: District Clerk",
        sourceUrl: "https://www.tomgreencountytx.gov/page/dcl.DistrictClerkHome"
      },
      {
        title: "Bail bond companies",
        body: "The Tom Green County Bail Bond Board posts its list of approved bail bond companies as a PDF on its county page. The Board meets on the 3rd Wednesday of each month in the Commissioners Court Room, 113 W. Beauregard, San Angelo.",
        sourceLabel: "Tom Green County: Bail Bond Board",
        sourceUrl: "https://www.tomgreencountytx.gov/page/bb.BailBondBoard"
      }
    ],
    faq: [
      {
        question: "What are the visiting days at Tom Green County Jail?",
        answer:
          "It depends on the inmate's last name: A-E Monday, F-J Tuesday, K-O Wednesday, P-R Thursday, S-Z Friday. Sign up 8:30-9:30 a.m. or 6:30-7:30 p.m.; visits are 20 minutes."
      },
      {
        question: "How do I put money on an inmate's account in Tom Green County?",
        answer:
          'Use TouchPay online (facility 276903), call 866-204-1603, use the lobby kiosk, or mail a money order payable to "Inmate Trust Fund." Deposit by 10 p.m. Sunday for that week\'s commissary.'
      },
      {
        question: "What is the mailing address for Tom Green County Jail?",
        answer:
          "Inmate name and SO number, Tom Green County Jail, PO Box 591, Longview, Texas 75606. Legal and medical mail goes directly to 4382 N US Highway 277, San Angelo, TX 76905."
      },
      {
        question: "How do I post bond at the Tom Green County jail?",
        answer:
          "Pay a cash bond in full at the lobby bonding window (cashier's check over $5,000) or at the lobby kiosk, or hire a bonding company approved by the Tom Green County Bail Bond Board."
      }
    ]
  },
  "missouri/polk-county": {
    facilityName: "Polk County Jail",
    address: "113 East Jefferson, Bolivar, MO 65613",
    phone: "417-777-9020",
    operatedBy: "Polk County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Polk County Sheriff's Office runs the county jail in Bolivar. The Sheriff's Office answers around the clock at 417-777-9020, and administrative hours are 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official corrections division page",
    contactSourceUrl: "https://www.polkcountymosheriff.org/corrections-division",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video and are scheduled on Sundays through the jail's video visitation company, CIDNET. Visiting from the lobby kiosk needs the Jail Administrator's approval first. No property or money is accepted for inmates during visits, and only the Sheriff or the Jail Administrator can approve an emergency visit.",
        sourceLabel: "Official corrections division page",
        sourceUrl: "https://www.polkcountymosheriff.org/corrections-division"
      },
      {
        title: "Money and commissary",
        body: "Family and friends can order commissary for an inmate through Tiger Online. For other ways to add money, call the Sheriff's Office at 417-777-9020.",
        sourceLabel: "Official corrections division page",
        sourceUrl: "https://www.polkcountymosheriff.org/corrections-division"
      },
      {
        title: "Phone and mail",
        body: "Inmates use phones in the day rooms. Calls are collect or through a pre-approved account, last up to 15 minutes, and are recorded. The site does not post mail rules or a mailing address; call the Sheriff's Office at 417-777-9020 before sending mail.",
        sourceLabel: "Official corrections division page",
        sourceUrl: "https://www.polkcountymosheriff.org/corrections-division"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's site does not explain how to post bond. Call the Sheriff's Office at 417-777-9020 to ask.",
        sourceLabel: "Official corrections division page",
        sourceUrl: "https://www.polkcountymosheriff.org/corrections-division"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Polk County Jail?",
        answer:
          "All visits are by video on Sundays, set up through CIDNET. Using the lobby kiosk needs the Jail Administrator's approval."
      },
      {
        question: "How do I get commissary to a Polk County inmate?",
        answer:
          "Commissary orders for an inmate are placed by family and friends through Tiger Online. The jail does not accept property or money for inmates during visits. To ask about other ways to add money, call the Sheriff's Office at 417-777-9020."
      },
      {
        question: "How do phone calls work at the Polk County Jail?",
        answer:
          "Calls are collect or through a pre-approved account, limited to 15 minutes, and recorded."
      },
      {
        question: "How do I find out about bond in Polk County?",
        answer:
          "The Sheriff's site has no instructions for posting bond, so call to ask. The Sheriff's Office answers 417-777-9020 around the clock, and its administrative hours are 8 a.m. to 4 p.m. on weekdays."
      }
    ]
  },
  "missouri/benton-county": {
    facilityName: "Benton County Detention Facility",
    address: "1620 E. Main St., Warsaw, MO 65355",
    phone: "660-438-6135",
    operatedBy: "Benton County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Benton County Sheriff's Office runs the Benton County Detention Facility at 1620 E. Main St. in Warsaw. The detention facility answers at 660-438-6135; the Sheriff's Office line, 660-438-5252, is answered around the clock, and administrative hours are 8 a.m. to 5 p.m. on weekdays.",
    contactSourceLabel: "Official detention facility page",
    contactSourceUrl: "https://www.bentoncountysheriffmo.org/detention-facility",
    sections: [
      {
        title: "Visitation",
        body: "Visiting hours are Sunday through Thursday, 9 a.m. to 5 p.m. and 7:30 to 9:45 p.m., and Friday and Saturday, 9 a.m. to 5 p.m. and 7:30 to 10:45 p.m. Visitors on probation or parole need written permission from their officer, and juveniles must come with a parent or legal guardian.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.bentoncountysheriffmo.org/detention-facility"
      },
      {
        title: "Money and commissary",
        body: "Add money to a detainee's account, or order commissary as a gift, through an account on JailATM.com.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.bentoncountysheriffmo.org/detention-facility"
      },
      {
        title: "Phone and mail",
        body: "Mail goes to 1620 E. Main St., Warsaw, MO 65355, with the detainee's name on the front of the envelope under the address. All mail except legal mail is opened and checked before delivery; legal mail is opened in front of the detainee. Up to six photos can be mailed, but no Polaroids. To stop unwanted calls from a detainee, contact the detention facility.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.bentoncountysheriffmo.org/detention-facility"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's site does not explain how to post bond; call the detention facility at 660-438-6135. For court dates, contact the Benton County Circuit Court at 660-438-7712 or search Missouri Case.net.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.bentoncountysheriffmo.org/detention-facility"
      },
      {
        title: "Courthouse hours",
        body: "The Benton County courthouse, 316 Van Buren in Warsaw, is open from 8:00 AM to 4:30 PM, Monday through Friday, and closes from noon to 1:00 PM for lunch. It is also closed on government holidays; the county posts the dates on its courthouse calendar.",
        sourceLabel: "Benton County, MO: Frequently Asked Questions",
        sourceUrl: "https://www.bentoncomo.com/faq.html"
      },
      {
        title: "Victim advocate",
        body: "Benton County has a Victim Advocate's Office at 310 Commercial, Ste. A, in Warsaw. Its phone is (660) 438-5209 and its cell line is (660) 317-8121. Mail goes to P.O. Box 937, Warsaw, MO 65355.",
        sourceLabel: "Benton County, MO: Victim Advocate",
        sourceUrl: "https://www.bentoncomo.com/offices/victimadvocate.html"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Benton County jail?",
        answer:
          "Sunday through Thursday 9 a.m. to 5 p.m. and 7:30 to 9:45 p.m.; Friday and Saturday 9 a.m. to 5 p.m. and 7:30 to 10:45 p.m."
      },
      {
        question: "How do I put money on a Benton County detainee's account?",
        answer: "Use an account on JailATM.com, which also takes commissary orders."
      },
      {
        question: "Where do I send mail to a Benton County detainee?",
        answer:
          "1620 E. Main St., Warsaw, MO 65355, with the detainee's name on the envelope. Up to six photos, no Polaroids."
      },
      {
        question: "How do I find a court date in Benton County?",
        answer: "Call the Benton County Circuit Court at 660-438-7712 or search Missouri Case.net."
      }
    ]
  },
  "missouri/camden-county": {
    facilityName: "Camden County Adult Detention Facility",
    address: "1 Court Circle Suite 13, Camdenton, MO 65020",
    phone: "573-317-0981",
    operatedBy: "Camden County Sheriff's Office",
    reviewedAt: "November 1, 2026",
    overview:
      "The Camden County Sheriff's Office runs the Camden County Adult Detention Facility in Camdenton. The corrections line is 573-317-0981; the Sheriff's Office answers around the clock at 573-346-2243, with administrative hours of 8 a.m. to 5 p.m. on weekdays.",
    contactSourceLabel: "Official detention facility page",
    contactSourceUrl: "https://www.camdencountymosheriff.org/detention-facility",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video, seven days a week from 9 to 11 a.m. and 1 to 4 p.m., and must be booked 24 hours ahead, first come, first served. Each inmate can have two free on-site video visits a day and two remote visits a day, which cost $7.50 per 15 minutes. A flyer with details is available at the jail clerk window.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.camdencountymosheriff.org/detention-facility"
      },
      {
        title: "Money and commissary",
        body: "Add money online through Access Corrections, which covers commissary, phone, email, and more. ICSolutions takes money for the phone system and tablets only; that money cannot be used for commissary.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.camdencountymosheriff.org/detention-facility"
      },
      {
        title: "Phone and mail",
        body: "To leave a recorded message for an inmate, call 573-317-4038; each 30-second message costs $1. Phone and tablet time can be funded through ICSolutions. The site does not post mail rules or a mailing address; call the corrections line at 573-317-0981 before sending mail.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.camdencountymosheriff.org/detention-facility"
      },
      {
        title: "Bail and court records",
        body: "The roster does not explain how to post bond, and the Sheriff's site does not either. Call the corrections line at 573-317-0981 to ask.",
        sourceLabel: "Official detention facility page",
        sourceUrl: "https://www.camdencountymosheriff.org/detention-facility"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Camden County jail?",
        answer:
          "Video visits run daily from 9 to 11 a.m. and 1 to 4 p.m. and must be booked 24 hours ahead. On-site visits are free; remote visits cost $7.50 per 15 minutes."
      },
      {
        question: "How do I put money on a Camden County inmate's account?",
        answer:
          "Use Access Corrections for commissary and everything else, or ICSolutions for phone and tablet time only."
      },
      {
        question: "Can I leave a message for a Camden County inmate?",
        answer:
          "Yes. Call 573-317-4038 to leave a recorded message; each 30-second message costs $1."
      },
      {
        question: "How do I find out about bond in Camden County?",
        answer:
          "Neither the roster nor the Sheriff's site explains how to post bond. Ask on the corrections line, 573-317-0981. If you cannot get through there, the Sheriff's Office answers around the clock at 573-346-2243."
      }
    ]
  },
  "kansas/bourbon-county": {
    facilityName: "Bourbon County Jail",
    address: "293 E. 20th St., Fort Scott, KS 66701",
    phone: "620-223-1440",
    operatedBy: "Bourbon County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Bourbon County Sheriff's Office runs the county jail at 293 E. 20th St. in Fort Scott. The Sheriff's Office answers around the clock at 620-223-1440, and administrative hours are 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.bourboncountysheriffks.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video and are scheduled and held online through Inmate Sales (inmatesales.com), which also handles messages, emails, and text messaging through Chirping.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.bourboncountysheriffks.org/visitation-chirping-messaging-phone-time"
      },
      {
        title: "Money and commissary",
        body: "Commissary can no longer be bought online. Put money on an inmate's books at the kiosk in the foyer of the Sheriff's Office at 293 E. 20th St. Phone money can be added through Inmate Sales, either for calls to your number or for calls to anyone.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.bourboncountysheriffks.org/commissary"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to the inmate's name and inmate ID, Bourbon County Jail, P.O. Box 76550, Highland Heights, KY 41076; mail sent anywhere else is rejected. Legal mail goes to Bourbon County Jail, Attn: inmate's name, 293 E. 20th St., Fort Scott, KS 66701. Every piece needs a return address and must be letter size or smaller, able to go through a scanner. Up to 10 photos on photo paper are allowed per package; no cash, checks, money orders, colored drawings, or internet printouts. Mail that breaks the rules is destroyed.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.bourboncountysheriffks.org/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office posts a list of approved bonding companies, which it updates as needed. Call 620-223-1440 to ask about a bond.",
        sourceLabel: "Official bonding companies page",
        sourceUrl: "https://www.bourboncountysheriffks.org/bonding-companies"
      },
      {
        title: "Public defender for serious felonies",
        body: "The state indigent-defense board says the Chanute office of its Southeast Kansas Regional Public Defender represents people charged with high level felonies in Bourbon County. The board lists that office at 10 S Highland Ave, Chanute, KS 66720, 620-431-3796.",
        sourceLabel:
          "Kansas State Board of Indigents' Defense Services: The History of Public Defense in Kansas",
        sourceUrl: "https://www.ksbids.gov/the-history-of-public-defense-in-kansas"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Bourbon County Jail?",
        answer: "Visits are by video, scheduled and held online through Inmate Sales."
      },
      {
        question: "How do I put money on a Bourbon County inmate's account?",
        answer:
          "Use the kiosk in the Sheriff's Office foyer. Commissary can no longer be bought online."
      },
      {
        question: "Where do I send a letter to a Bourbon County inmate?",
        answer:
          "Inmate's name and inmate ID, Bourbon County Jail, P.O. Box 76550, Highland Heights, KY 41076. Mail sent to the jail itself is rejected unless it is legal mail."
      },
      {
        question: "How do I post bond in Bourbon County?",
        answer:
          "Use one of the bonding companies on the Sheriff's approved list, or call 620-223-1440."
      }
    ]
  },
  "kansas/coffey-county": {
    facilityName: "Coffey County Jail",
    address: "625 Neosho Street, Burlington, KS 66839",
    phone: "620-364-3199",
    operatedBy: "Coffey County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Coffey County Sheriff's Office runs the county jail in Burlington. The jail answers at 620-364-3199 and the Sheriff's Office at 620-364-2123; administrative hours are 8 a.m. to 5 p.m. on weekdays.",
    contactSourceLabel: "Official detention page",
    contactSourceUrl: "https://www.coffeycountysheriff.org/detention",
    sections: [
      {
        title: "Visitation",
        body: "Visits run through NCIC InTouch; create an account on the NCIC website to schedule one, first come, first served. Remote visits from your own device last up to 30 minutes, cost 35 cents a minute, and can be booked any day. On-site visits at the lobby kiosk last up to 20 minutes, are free, and are limited to one a week on Sundays from 1 to 4 p.m. Call the jail at 620-364-3199 with questions.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.coffeycountysheriff.org/visitation"
      },
      {
        title: "Money and commissary",
        body: "Add money to an inmate's commissary account through JailATM: sign in, choose Send Money Now, pick the state and facility, find the inmate by last name or ID, and enter the amount.",
        sourceLabel: "Official money for inmates page",
        sourceUrl: "https://www.coffeycountysheriff.org/money-for-inmates"
      },
      {
        title: "Phone and mail",
        body: "Inmates can request a text-messaging device called a Chirp; messages cost 10 cents to send or receive plus a monthly rental fee, and the account is funded through Inmate Sales. The site does not post mail rules or a mailing address; call the jail at 620-364-3199 before sending mail.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.coffeycountysheriff.org/visitation"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office posts a list of approved bonding agencies, valid through December 31, 2026. Call the jail at 620-364-3199 to ask about a bond.",
        sourceLabel: "Official bonding agencies page",
        sourceUrl: "https://www.coffeycountysheriff.org/bonding-agencies"
      },
      {
        title: "Criminal court days",
        body: "The Fourth Judicial District's Coffey County page says the chief judge presides on Wednesday, Thursday and Friday, hearing domestic, criminal and probate cases. The same page has Court Docket, Court Case Information and Court Payments links for the district.",
        sourceLabel:
          "Fourth Judicial District (Franklin County, KS official website): Coffey County",
        sourceUrl: "https://www.franklincountyks.gov/332/Coffey"
      },
      {
        title: "Public defender",
        body: "For Coffey County, the Kansas State Board of Indigents' Defense Services names its Chanute public defender office, and only for people charged with high level felonies. The office is at 10 S Highland Ave, Chanute, KS 66720, and answers at 620-431-3796.",
        sourceLabel:
          "Kansas State Board of Indigents' Defense Services: The History of Public Defense in Kansas",
        sourceUrl: "https://www.ksbids.gov/the-history-of-public-defense-in-kansas"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Coffey County Jail?",
        answer:
          "Schedule through NCIC InTouch. Remote visits cost 35 cents a minute; on-site lobby visits are free on Sundays from 1 to 4 p.m."
      },
      {
        question: "How do I put money on a Coffey County inmate's account?",
        answer: "Deposit through JailATM by choosing the state, the facility, and the inmate."
      },
      {
        question: "Can I text someone in the Coffey County Jail?",
        answer:
          "Yes, if the inmate has a Chirp device. Messages cost 10 cents each way, funded through Inmate Sales."
      },
      {
        question: "How do I post bond in Coffey County?",
        answer:
          "Use one of the Sheriff's approved bonding agencies, or call the jail at 620-364-3199."
      }
    ]
  },
  "kansas/woodson-county": {
    facilityName: "Woodson County Jail",
    address: "105 West Rutledge Street, Yates Center, KS 66783",
    phone: "620-625-8640",
    operatedBy: "Woodson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Woodson County Sheriff's Office runs the county jail in Yates Center. The office answers at 620-625-8640 around the clock; administrative hours are 8 a.m. to 5 p.m. on weekdays.",
    contactSourceLabel: "Official FAQ page",
    contactSourceUrl: "https://www.woodsonsheriff.com/faqs",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video. The visiting day depends on the inmate's cell, so call the jail at 620-625-8640 to find out which day applies. Requests must be made at least 24 hours ahead, and visits can also be set up by calling 877-398-7700.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.woodsonsheriff.com/faqs"
      },
      {
        title: "Money and commissary",
        body: "The site does not explain how to put money on an inmate's account. Call 620-625-8640 to ask.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.woodsonsheriff.com/faqs"
      },
      {
        title: "Phone and mail",
        body: "The site does not post phone or mail rules. Call 620-625-8640 before sending mail or setting up calls.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.woodsonsheriff.com/faqs"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call 620-625-8640 to ask about a bond amount and how to pay it. Victims can register with Kansas VINE at 866-574-8463 to be told when an offender is released.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.woodsonsheriff.com/faqs"
      },
      {
        title: "Public defender",
        body: "Woodson County is one of five counties where the Southeast Kansas Regional Public Defender Office represents people charged with felonies, according to the Kansas State Board of Indigents' Defense Services. The board lists a Chanute office at 10 S Highland Ave, Chanute, KS 66720, 620-431-3796, and an Independence office at 400 N 14th St, Independence, KS 67301, 620-331-4329.",
        sourceLabel:
          "Kansas State Board of Indigents' Defense Services: The History of Public Defense in Kansas",
        sourceUrl: "https://www.ksbids.gov/the-history-of-public-defense-in-kansas"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Woodson County Jail?",
        answer:
          "By video. Call 620-625-8640 to find the visiting day for the inmate's cell, and ask at least 24 hours ahead."
      },
      {
        question: "Where is the Woodson County Sheriff's Office?",
        answer: "105 West Rutledge Street, Yates Center, KS 66783. It answers at 620-625-8640."
      },
      {
        question: "How do I post bond in Woodson County?",
        answer:
          "Bond steps are not posted on the Sheriff's site. Call 620-625-8640 and ask for the bond amount and how it can be paid; the office answers that number around the clock."
      }
    ]
  },
  "kansas/cherokee-county": {
    facilityName: "Cherokee County Jail",
    address: "915 East Country Road, Columbus, KS 66725",
    phone: "620-429-3897",
    operatedBy: "Cherokee County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cherokee County Sheriff's Office runs a 106-bed jail in Columbus. It holds people awaiting trial and serving sentences, along with inmates for city police in the county, state agencies, other Kansas counties, and the Kansas Department of Corrections. The jail answers at 620-429-3897 and the Sheriff's Office at 620-429-3992.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.cherokeecountykssheriff.com/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video, seven days a week from 6 a.m. to 10 p.m. Schedule online through cidnet.net, subject to availability, or come to the Sheriff's Office for an on-site video visit during the same hours. Each visit lasts up to 30 minutes, and staff end a visit if anyone acts inappropriately.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cherokeecountykssheriff.com/jail"
      },
      {
        title: "Money and commissary",
        body: "Add money to an inmate's account online at cidnet.net or at the kiosk in the entry of the Sheriff's Office.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cherokeecountykssheriff.com/jail"
      },
      {
        title: "Phone and mail",
        body: "Calls, messages, and video run through the same CIDNet account used for visits. The site does not post mail rules; mail for the Sheriff's Office goes to P.O. Box 479, Columbus, KS 66725, so call 620-429-3897 to confirm how to address an inmate's mail.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cherokeecountykssheriff.com/jail"
      },
      {
        title: "Bail and court records",
        body: "Ask the jail staff for the charges and bond amount, decide whether to pay a cash bond or use a bonding agent, and tell the staff at 620-429-3897. A bonding agent must be approved by the 11th Judicial District.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cherokeecountykssheriff.com/jail"
      },
      {
        title: "Public defender",
        body: "The Kansas State Board of Indigents' Defense Services lists an Eleventh Judicial District Public Defender Office at 506 N Pine, Suite A, Pittsburg, KS 66762, 620-670-6616. The board's history page describes the 11th Judicial District as Crawford, Cherokee and Labette Counties and records a 2023 vote to open an office for it. Neither page says which Cherokee County cases the office takes.",
        sourceLabel: "Kansas State Board of Indigents' Defense Services: Contact Information",
        sourceUrl: "https://www.ksbids.gov/contact-info"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Cherokee County Jail?",
        answer:
          "By video through cidnet.net or on site at the Sheriff's Office, daily from 6 a.m. to 10 p.m."
      },
      {
        question: "How do I put money on a Cherokee County inmate's account?",
        answer: "Online at cidnet.net or at the kiosk in the Sheriff's Office entry."
      },
      {
        question: "How do I post bond in Cherokee County?",
        answer:
          "Ask the jail for the bond amount, then pay cash or use a bonding agent approved by the 11th Judicial District. Call 620-429-3897."
      },
      {
        question: "Where is the Cherokee County Jail?",
        answer: "At the Sheriff's Office, 915 East Country Road, Columbus, KS 66725."
      }
    ]
  },
  "kansas/labette-county": {
    facilityName: "Labette County Jail",
    address: "718 5th Street, Oswego, KS 67356",
    phone: "620-795-2565",
    operatedBy: "Labette County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Labette County Sheriff's Office runs the county jail at 718 5th Street in Oswego. The Sheriff's non-emergency line, 620-795-2565, is answered 24 hours a day.",
    contactSourceLabel: "Official inmate mail page",
    contactSourceUrl: "https://www.labettecountykssheriff.org/inmate-mail",
    sections: [
      {
        title: "Visitation",
        body: "In-person visits are for immediate family only and must be approved and scheduled at least 48 hours ahead through NCIC. Each inmate gets one 30-minute visit a week. Hours are Sunday noon to 5 p.m. and Monday through Saturday 9 a.m. to 7 p.m., closed 11:30-12:30 and 4:30-5:30. Bring a valid photo ID and proof of relationship, and arrive 15 minutes early.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.labettecountykssheriff.org/facility-visitation"
      },
      {
        title: "Money and commissary",
        body: "Add money online at JailATM.com or at the kiosk in the jail lobby. Cash and checks sent by mail are returned. Inmates can buy up to $75 of commissary a week, and family can order commissary directly from Benchmark unless the inmate owes the jail money.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.labettecountykssheriff.org/inmate-commissary-and-account-funds"
      },
      {
        title: "Phone and mail",
        body: "Phone and video calls run through NCIC Correctional Services, (800) 943-2189. Video chat is open 8 a.m. to 10 p.m. daily for users 18 and older. Mail goes to Labette County Jail, the inmate's last and first name, 718 5th Street, Oswego, KS 67356; it is scanned and must have a return address. Packages are not accepted.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.labettecountykssheriff.org/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "Confirm the charges and bond amount with jail staff before posting. Bonds can be posted online at JailATM.com, at the lobby kiosk, or through a bondsman approved by the 11th Judicial District. Out-of-state bonds are not accepted here.",
        sourceLabel: "Official bonding page",
        sourceUrl: "https://www.labettecountykssheriff.org/inmate-bonding-procedures"
      },
      {
        title: "Public defender",
        body: "Labette County sits in the 11th Judicial District with Crawford and Cherokee Counties, and the state indigent-defense board voted in 2023 to open a public defender office for that district. Its contact page now shows an Eleventh Judicial District Public Defender Office in Pittsburg: 506 N Pine, Suite A, Pittsburg, KS 66762, 620-670-6616. The board does not say on either page which charges that office handles.",
        sourceLabel: "Kansas State Board of Indigents' Defense Services: Contact Information",
        sourceUrl: "https://www.ksbids.gov/contact-info"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Labette County jail?",
        answer:
          "Only immediate family may visit in person, once a week for 30 minutes, after approval and scheduling through NCIC at least 48 hours ahead."
      },
      {
        question: "How do I put money on a Labette County inmate's account?",
        answer: "Online at JailATM.com or at the jail lobby kiosk. Money sent by mail is returned."
      },
      {
        question: "What is the mailing address for the Labette County jail?",
        answer:
          "Labette County Jail, inmate's last and first name, 718 5th Street, Oswego, KS 67356."
      },
      {
        question: "What is the Labette County Sheriff's Office phone number?",
        answer:
          "The Sheriff's non-emergency line is 620-795-2565, and it is answered 24 hours a day. Jail staff can confirm a person's charges and bond amount. To reach an inmate by phone or video, use NCIC Correctional Services at (800) 943-2189."
      }
    ]
  },
  "kansas/jackson-county": {
    facilityName: "Jackson County Jail",
    address: "210 US 75 Highway, Holton, KS 66436",
    phone: "785-364-2251",
    operatedBy: "Jackson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jackson County Sheriff's Office runs the county jail in Holton, which holds up to 121 people, including inmates from other counties. The Sheriff's Office answers at 785-364-2251, and jail staff at 785-364-4121.",
    contactSourceLabel: "Official jail division page",
    contactSourceUrl: "https://www.jasoks.org/divisions/jail-division/",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through City Tele-Coin, either from the jail lobby or online from anywhere in the U.S. The Sheriff's Jail Division page says visits are allowed 7 days a week, and its Information page posts inmate visitation hours of 9:00 am to 11:20 am, 12:00 pm to 3:30 pm and 6:30 pm to 9:30 pm. Register at citytelecoin.com. Visits last up to 30 minutes, and staff end a visit if anyone acts inappropriately. Future visiting privileges may be revoked after a stopped visit, and the page warns that all visits may be recorded.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.jasoks.org/divisions/jail-division/information/"
      },
      {
        title: "Money and commissary",
        body: "City Tele-Coin runs commissary. Add money any time at citytelecoin.com or at the kiosk in the jail lobby. To put up money for a bond, choose the BOND account.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.jasoks.org/divisions/jail-division/information/"
      },
      {
        title: "Phone and mail",
        body: "Inmates can call from 7 a.m. to 10 p.m. every day, directly from their inmate account or collect. Family and friends set up a phone account at citytelecoin.com or by calling 800-682-0707. The site does not post mail rules; call 785-364-4121 before sending mail.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.jasoks.org/divisions/jail-division/information/"
      },
      {
        title: "Bail and court records",
        body: "Ask the jail staff for the charges and bond amount, decide on a cash bond or a bonding agent approved by the 2nd Judicial District, and tell the staff at 785-364-4121. A cash bond is posted in the defendant's name only and is not refunded to the person who pays it. The same page links the Sheriff's list of Jackson County approved bonding agents. The cash bond notice adds that the money may be forfeited if the defendant does not meet every requirement to appear in court.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.jasoks.org/divisions/jail-division/information/"
      },
      {
        title: "County Attorney and diversion",
        body: "The Jackson County Attorney's office is at 400 New York, Suite 400, Holton, KS 66436, phone 785-364-3103, fax 785-364-3273. Business hours are Monday - Friday, 8:00 a.m. - 12:00 p.m. and 12:30 p.m. - 4:30 p.m., closed for lunch 12:00 - 12:30 p.m. Its page posts a Traffic Diversion Application and a Criminal Diversion Application; under a diversion the County Attorney dismisses the charges if the terms are fulfilled.",
        sourceLabel: "Jackson County, KS: County Attorney",
        sourceUrl: "https://www.jacksoncountyks.com/165/County-Attorney"
      },
      {
        title: "District Court hours",
        body: "Jackson County is part of the 2nd Judicial District with Jefferson, Pottawatomie and Wabaunsee counties. The county site, which gives its address as 400 New York Ave, Holton, KS 66436, lists District Court hours as 8:00 a.m. to 4:00 p.m., Monday through Friday.",
        sourceLabel: "Jackson County, KS: 2nd Judicial District",
        sourceUrl: "https://www.jacksoncountyks.com/170/2nd-Judicial-District"
      },
      {
        title: "Public defender",
        body: "People charged with high level felonies in Jackson County are represented by the Northeast Kansas Conflicts Public Defender Office, according to the Kansas State Board of Indigents' Defense Services. That office is at 700 SW Jackson St, Suite 1001, Topeka, KS 66603, 785-296-4402.",
        sourceLabel:
          "Kansas State Board of Indigents' Defense Services: The History of Public Defense in Kansas",
        sourceUrl: "https://www.ksbids.gov/the-history-of-public-defense-in-kansas"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Jackson County Jail?",
        answer:
          "By video through City Tele-Coin, from the jail lobby or online. Register at citytelecoin.com."
      },
      {
        question: "How do I put money on a Jackson County inmate's account?",
        answer:
          "City Tele-Coin runs commissary here, and you can add money any time on its website or at the kiosk in the jail lobby. If the money is meant for a bond, choose the BOND account. A phone account can also be set up by calling City Tele-Coin at 800-682-0707."
      },
      {
        question: "How do I post bond in Jackson County?",
        answer:
          "Ask the jail for the bond amount, then pay cash or use a bonding agent approved by the 2nd Judicial District. Call 785-364-4121."
      },
      {
        question: "Is a cash bond refunded to the person who paid it?",
        answer:
          "No. It is posted in the defendant's name, and any refund goes to the defendant after costs, fines, and restitution."
      }
    ]
  },
  "kansas/brown-county": {
    facilityName: "Brown County Jail",
    address: "709 Utah Street, Hiawatha, KS 66434",
    phone: "785-742-7125",
    operatedBy: "Brown County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Brown County Sheriff's Office runs a 50-bed jail in Hiawatha, built in 2010, that usually holds about 24 people. It does not house inmates from other counties. The Sheriff's Office answers at 785-742-7125.",
    contactSourceLabel: "Official jail operations page",
    contactSourceUrl: "https://www.brownso.org/departments/jai/",
    sections: [
      {
        title: "Visitation",
        body: "Video calls run through City Tele-Coin, the jail's phone provider. The site does not post visiting hours; call 785-742-7125 to ask about visits.",
        sourceLabel: "Official jail operations page",
        sourceUrl: "https://www.brownso.org/departments/jai/"
      },
      {
        title: "Money and commissary",
        body: "The jail gives every inmate basic hygiene items. Family and friends can order other personal items and commissary through City Tele-Coin, which also sells calling cards and media funds. City Tele-Coin support is 316-746-1114.",
        sourceLabel: "Official jail operations page",
        sourceUrl: "https://www.brownso.org/departments/jai/"
      },
      {
        title: "Phone and mail",
        body: "Calls, video calls, and messaging are set up through a City Tele-Coin account. The site does not post mail rules; call 785-742-7125 before sending mail.",
        sourceLabel: "Official jail operations page",
        sourceUrl: "https://www.brownso.org/departments/jai/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office lists the bonding companies allowed to write bail bonds in Brown County, with each company's per-bond limit. Call 785-742-7125 to ask about a bond.",
        sourceLabel: "Official bail bonds page",
        sourceUrl: "https://www.brownso.org/bail-bonds/"
      },
      {
        title: "Jail and records direct lines",
        body: "Besides the main number, the Sheriff's contact page lists a Jail Sergeant at 785-742-3291 and a Records line at 785-742-3188.",
        sourceLabel: "Brown County Sheriff's Office: Contact Us",
        sourceUrl: "https://www.brownso.org/contact-us/"
      },
      {
        title: "Court docket",
        body: "The 22nd Judicial District's Court Hearings page has an entry labeled Link to Brown County Docket, which is where hearing dates for Brown County District Court cases are posted.",
        sourceLabel: "22nd Judicial District of Kansas: Court Hearings",
        sourceUrl: "https://districtcourts22jdks.com/court-hearings-2/"
      }
    ],
    faq: [
      {
        question: "How do I contact someone in the Brown County Jail?",
        answer: "Set up a City Tele-Coin account for calls, video calls, and messages."
      },
      {
        question: "How do I get commissary to a Brown County inmate?",
        answer: "Order items through City Tele-Coin. The jail supplies basic hygiene items."
      },
      {
        question: "Who can write a bail bond in Brown County?",
        answer:
          "Only the bonding companies on the Sheriff's list. Call 785-742-7125 with questions."
      },
      {
        question: "Where is the Brown County Jail?",
        answer: "At the Sheriff's Office, 709 Utah Street, Hiawatha, KS 66434."
      }
    ]
  },
  "kansas/nemaha-county": {
    facilityName: "Nemaha County Jail",
    address: "212 N 6th Street, Seneca, KS 66538",
    phone: "785-336-2311",
    operatedBy: "Nemaha County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Nemaha County Sheriff's Office runs the county jail in Seneca, a pod-style facility opened in 2016 and supervised around the clock. The office is open 24 hours a day at 785-336-2311; administrative staff work 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://nemahasoks.gov/contact-us/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through InmateSales: up to three 25-minute visits a week, scheduled any day from 10 a.m. to 8 p.m. Create an account at inmatesales.com, buy minutes for a remote or on-site visit, and schedule it, or use the kiosks in the Sheriff's Office lobby. Anyone with an active warrant, out on bond, or on probation or parole is not approved. Visits are recorded. A video visit is cancelled if the inmate is on restriction. After you sign up, the jail runs its approval process and sends a notice saying whether you were approved or denied.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://nemahasoks.gov/jail/visitation-information/"
      },
      {
        title: "Money and commissary",
        body: "Inmates can buy food, hygiene, and other items from commissary every week. Deposit cash at the machine inside the north entrance of the Sheriff's Office (minimum $5.00, maximum $100.00), or online through JailATM by choosing Kansas and the Nemaha County Jail. Online deposits can be paid with Mastercard or Visa. The jail does not accept cash, money orders or checks through the U.S. Postal Service.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://nemahasoks.gov/jail/commissary-information/"
      },
      {
        title: "Phone and mail",
        body: "Mail goes to the inmate's full name, C/O Nemaha County Jail, 212 N 6th Street, Seneca, Kansas 66538, with a complete return address. Letters, cards, postcards, and 3x5 or 4x6 photos are allowed; everything except legal mail is opened and inspected. Emails to inmates can be bought through InmateSales. Mail is handed out Monday through Saturday, with no delivery on Sundays or holidays. A piece without the correct information may be put in the inmate's property or sent back, and mail for someone who has left the jail is returned to the sender. Legal mail is opened in front of the inmate.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://nemahasoks.gov/jail/inmate-mail/"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call the Sheriff's Office at 785-336-2311 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official contact page",
        sourceUrl: "https://nemahasoks.gov/contact-us/"
      },
      {
        title: "Court docket",
        body: "Nemaha County hearing dockets are posted by date range on the 22nd Judicial District's Court Hearings page. On January 2, 2027 the newest one listed was the Nemaha County Docket for November 20, 2026 to December 25, 2026.",
        sourceLabel: "22nd Judicial District of Kansas: Court Hearings",
        sourceUrl: "https://districtcourts22jdks.com/court-hearings-2/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Nemaha County Jail?",
        answer:
          "By video through InmateSales, up to three 25-minute visits a week, from 10 a.m. to 8 p.m."
      },
      {
        question: "How do I put money on a Nemaha County inmate's account?",
        answer: "Use the cash machine at the Sheriff's Office north entrance or JailATM online."
      },
      {
        question: "Where do I send a letter to a Nemaha County inmate?",
        answer:
          "Inmate's full name, C/O Nemaha County Jail, 212 N 6th Street, Seneca, Kansas 66538."
      },
      {
        question: "How do I post bond in Nemaha County?",
        answer:
          "You will need to ask the Sheriff's Office directly, because its site does not explain how bond is posted. The office is open 24 hours a day at 785-336-2311; call to ask about the bond amount and how to pay it."
      }
    ]
  },
  "alabama/franklin-county": {
    facilityName: "Franklin County Detention Center",
    address: "748 Walnut Gate Road, Russellville, AL 35654",
    phone: "256-332-8425",
    operatedBy: "Franklin County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Franklin County Sheriff's Office runs the Franklin County Detention Center in Russellville, opened in 2008, which holds about 220 people and has on-site medical care. The jail answers at 256-332-8425; the Sheriff's Office is open around the clock at 256-332-8820. Visitors and deposits use the Mike Green Center entrance, the double glass doors of the jail lobby.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.franklinsheriff.org/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "Each inmate gets two free 30-minute visits a week. After those, a visit costs $7.50, paid at the Telmate kiosk in the jail lobby. Visits can be denied when an inmate or pod is locked down, and newly booked inmates cannot have visits until booking is finished. During the first 72 hours in holding, family can drop off new white clothing and a short list of clear-packaged hygiene items.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.franklinsheriff.org/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Kimble's Commissary Services. Add money with the kiosk in the jail lobby or by mailing a money order to 748 Walnut Gate Rd., Russellville, AL 35654. Inmates order on Tuesday and receive items on Wednesday.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.franklinsheriff.org/detention-center"
      },
      {
        title: "Phone and mail",
        body: "Phones are provided by Viapath (866-516-0115); add money by phone, at gettingout.com, or at the lobby kiosk. Mail goes to the inmate's name, 748 Walnut Gate Road, Russellville, AL 35654, with your name and return address. Cards, padded envelopes, stickers, marker or crayon, and cash or checks are rejected; only money orders payable to the inmate are accepted by mail.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.franklinsheriff.org/detention-center"
      },
      {
        title: "Bail and court records",
        body: "A bond can be made three ways: pay the full cash amount at the clerk's office in the courthouse and bring the receipt to the jail; use a property bond with a Revenue Commissioner assessment worth at least the bond; or use a bondsman licensed in Franklin County, who takes 10 percent. Every bond also needs a $35 filing fee by money order payable to the Franklin County Circuit Clerk.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.franklinsheriff.org/detention-center"
      },
      {
        title: "Russellville Municipal Court",
        body: "Traffic citations written by the Russellville Police Department and misdemeanors inside the city limits go to Russellville Municipal Court, 400 N Jackson Ave, Russellville, AL 35653, phone (256) 332-8700. Court is typically held on the first Monday of the month; when that Monday is a holiday it moves to the following Monday. The court accepts cash, money orders and credit cards, and cards carry a 4.5% fee. After hours, a money order can be left in the drop box at the front of the building with the name of the person whose fines are being paid written on it. Payments are also taken online at RMCpayment.com or by phone at (938)200-8055.",
        sourceLabel: "City of Russellville: Municipal Court",
        sourceUrl: "https://www.russellvilleal.org/municipal-court"
      },
      {
        title: "Community corrections, probation and victim services",
        body: "The county's department list gives (256) 332-8856 for Community Corrections and (256) 332-8870 for the District Attorney. The state's community corrections directory places the Franklin County program at 410 North Jackson Avenue in Russellville. State probation and parole officers for the county work from the Russellville Field Office, Byars Building, Suite 8, 501 North Jackson Avenue, phone 256.332.3071, open Monday to Friday from 8:00 a.m. to 5:00 p.m. and closed on state and federal holidays. The Alabama Crime Victims Compensation Commission lists the county's Victim Services Officer at the District Attorney's number, 256-332-8870.",
        sourceLabel:
          "Franklin County Commission: Departments; Alabama Bureau of Pardons and Paroles, ADOC and Crime Victims Compensation Commission directories",
        sourceUrl: "https://franklincountyal.org/departments/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Franklin County Detention Center?",
        answer:
          "Inmates get two free 30-minute visits a week; more cost $7.50 each, paid at the lobby kiosk."
      },
      {
        question: "How do I put money on a Franklin County inmate's account?",
        answer:
          "Use the jail lobby kiosk or mail a money order to 748 Walnut Gate Rd., Russellville, AL 35654."
      },
      {
        question: "Where do I send a letter to a Franklin County inmate?",
        answer:
          "Inmate's name, 748 Walnut Gate Road, Russellville, AL 35654, with your return address."
      },
      {
        question: "How do I post bond in Franklin County?",
        answer:
          "Pay cash at the courthouse clerk, use a property bond, or use a licensed bondsman, plus a $35 money-order filing fee. Call 256-332-8425 with questions."
      }
    ]
  },
  "alabama/chilton-county": {
    facilityName: "Chilton County Jail",
    address: "301 City Street, Clanton, AL 35045",
    phone: "205-755-1053",
    operatedBy: "Chilton County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Chilton County Sheriff's Office runs the 232-bed Chilton County Jail in Clanton, which holds local, county, and state inmates awaiting trial or serving sentences, with on-site medical, dental, and mental health care. Call the jail at 205-755-1053 with questions; the Sheriff's Office is at 53 Robert Threlkeld Parkway.",
    contactSourceLabel: "Official corrections page",
    contactSourceUrl: "https://www.chiltoncountyso.org/corrections",
    sections: [
      {
        title: "Visitation",
        body: "Family visits are by video from home, available daily from 8 a.m. to 10:30 p.m., with no visits between 11 a.m. and noon. Call 1-877-578-3658 for help with home visits. Discipline or classification can limit visits.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.chiltoncountyso.org/corrections"
      },
      {
        title: "Money and commissary",
        body: "Add money at the lobby kiosk, which takes cash, debit, or credit cards, or online at team3.inmatecanteen.com. Personal checks are not accepted. Orders are processed Monday night and delivered Wednesday, so deposits must be in by 5 a.m. Monday. Prescription medication (no controlled substances) can be dropped off with a photo ID.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.chiltoncountyso.org/corrections"
      },
      {
        title: "Phone and mail",
        body: "Calls are collect, prepaid, or by credit card through Securus, which also handles e-messaging; set up an account at 1-800-844-6591 with facility code 5500. Personal mail is scanned and shown on kiosks: send it to the inmate's full name, Chilton County Jail, C/O Securus DMC, PO Box 22706, Tampa, FL 33622. Legal mail, money orders, and reading materials go directly to the jail.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.chiltoncountyso.org/corrections"
      },
      {
        title: "Bail and court records",
        body: "Bonds can be posted three ways: with the Circuit Clerk's Office on the third floor of the courthouse, weekdays 8 a.m. to 5 p.m. (205-755-4275); as a property bond at the jail any time, with property worth three times the bond and two owners for a felony; or through a bonding company approved by the Sheriff. Bonds over $1,000,000 need Circuit Court approval.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.chiltoncountyso.org/corrections"
      },
      {
        title: "Paying court fines and reaching the judges",
        body: "The county's Circuit Court page gives 205-755-4275 for the circuit judges and the Circuit Clerk, and 205-755-1558 for the district judge. Court fines can be paid online at alapay.com. In person, the Circuit Clerk's Office takes cash, money orders, cashier's checks and credit cards during regular business hours. By mail, a money order or cashier's check made payable to District/Circuit Court goes to the Circuit Clerk's office, P.O. Box 1946, Clanton, AL 35046.",
        sourceLabel: "Chilton County Commission: Chilton County Circuit Court",
        sourceUrl: "https://chiltoncounty.org/circuit-court/"
      },
      {
        title: "Probation office, community corrections and the District Attorney",
        body: "State probation and parole supervision for Chilton County runs from the Clanton Field Office, 232 Town Mart, Clanton, AL 35045, phone 205.280.0914. It is open Monday to Friday from 8:00 a.m. to 5:00 p.m., closes from 12:00 p.m. to 1:00 p.m. for lunch, and is closed on state and federal holidays. The state's community corrections directory lists the Chilton County program at 215 6th Street North, Clanton, phone (205) 280-1030. The District Attorney for the 19th Circuit lists its Clanton office at 500 2nd Ave N, phone 205-755-4242.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Clanton Field Office; ADOC community corrections directory; 19th Circuit District Attorney contact page",
        sourceUrl: "https://paroles.alabama.gov/locations/clanton-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Chilton County Jail?",
        answer: "By video from home, daily from 8 a.m. to 10:30 p.m., except 11 a.m. to noon."
      },
      {
        question: "How do I put money on a Chilton County inmate's account?",
        answer: "Use the lobby kiosk or team3.inmatecanteen.com. Personal checks are not accepted."
      },
      {
        question: "Where do I send a letter to a Chilton County inmate?",
        answer:
          "Inmate's full name, Chilton County Jail, C/O Securus DMC, PO Box 22706, Tampa, FL 33622."
      },
      {
        question: "How do I post bond in Chilton County?",
        answer:
          "Through the Circuit Clerk (205-755-4275), a property bond at the jail, or an approved bonding company."
      }
    ]
  },
  "alabama/st-clair-county": {
    facilityName: "St. Clair County Jail",
    address: "100 18th St. North, Pell City, AL 35125",
    phone: "205-814-3525",
    operatedBy: "St. Clair County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The St. Clair County Sheriff's Office runs one jail, in Pell City, for people awaiting sentencing and serving sentences. The jail lobby is open around the clock; call the jail at 205-814-3525.",
    contactSourceLabel: "Official corrections page",
    contactSourceUrl: "https://www.stclairsheriff.org/corrections",
    sections: [
      {
        title: "Visitation",
        body: "Video visitation appointments are made at inmatesales.com through Combined Public Communications, the jail's phone provider. Call the jail at 205-814-3525 with questions.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.stclairsheriff.org/corrections"
      },
      {
        title: "Money and commissary",
        body: "The jail does not take cash or money orders. Deposit at the lobby kiosk at 100 18th St. N in Pell City, or online at jailatm.com, which also handles emails, video calls, and gift packs. Commissary orders are delivered on Fridays. Money deposited can be applied to debts an inmate owes the jail.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.stclairsheriff.org/corrections"
      },
      {
        title: "Phone and mail",
        body: "Phone deposits are made at inmatesales.com with Combined Public Communications. Mail goes to the inmate at 100 18th St. North, Pell City, AL 35125, and everything except legal mail is searched.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.stclairsheriff.org/corrections"
      },
      {
        title: "Bail and court records",
        body: "All bonds are made at the Sheriff's Office, at 48 6th St. in Ashville or 1610 Cogswell Ave. in Pell City. Property bonds are approved by the Sheriff and need two property owners on felony charges; a defendant cannot use their own property.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.stclairsheriff.org/corrections"
      },
      {
        title: "District Attorney offices and victim services",
        body: "The District Attorney has two offices. The Pell City office, 1815 Cogswell Avenue, Suite 221, phone 205-338-9429, serves the southern part of the county. The Ashville office, P.O. Box 40, Ashville, AL 35953, phone 205-594-2180, serves the northern part. The office says its Victim Service Officers give victims personal assistance throughout the criminal process and that it helps collect restitution.",
        sourceLabel: "St. Clair County, AL: District Attorney",
        sourceUrl: "https://www.stclairco.com/160/District-Attorney"
      },
      {
        title: "Community Corrections and Drug Court",
        body: "St. Clair County Community Corrections, 1815 Cogswell Avenue, Suite B22, Pell City, AL 35125, phone 205-338-5560, runs two programs: Community Corrections and Drug Court. A person enters either one only by a judge's order. People ordered into a program may be required to attend cognitive development or drug treatment classes, complete inpatient rehabilitation, hold a job, obtain a GED and take random drug tests.",
        sourceLabel: "St. Clair County, AL: Community Corrections",
        sourceUrl: "https://www.stclairco.com/155/Community-Corrections"
      },
      {
        title: "Pell City Municipal Court",
        body: "City traffic cases and misdemeanors are heard in Pell City Municipal Court, which meets on Tuesday at 2:00 pm in the Council Chambers at City Hall, 1905 1st Ave N, Pell City, AL 35125. The court office, (205) 338-2244, ext. 113, 114 and 115, is open Monday, Wednesday, Thursday and Friday from 8 a.m. to 5 p.m. On Tuesday the office closes at 12 noon and reopens in the court chamber at 2:00 p.m. Traffic citations may be paid until 5:00 pm at the clerk's office on the ground floor of City Hall, and the payment must be made the day before the case is scheduled to be heard.",
        sourceLabel: "City of Pell City: Municipal Court",
        sourceUrl: "https://www.pellcity.gov/court"
      },
      {
        title: "State probation and parole offices",
        body: "The Alabama Bureau of Pardons and Paroles has two offices for St. Clair County. The Pell City Field Office, 111 20th Street North, phone 205.338.9718, is listed as the main office. The Ashville Field Office is at 35755 US Hwy 231, phone 256.344.9140. Both are open Monday to Friday from 8:00 a.m. to 5:00 p.m. and closed on state and federal holidays.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Pell City Field Office and Ashville Field Office",
        sourceUrl: "https://paroles.alabama.gov/locations/pell-city-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the St. Clair County Jail?",
        answer:
          "Visits are video visits and need an appointment. Appointments are made online with Combined Public Communications, the jail's phone provider, on its InmateSales site. If you have questions, call the jail at 205-814-3525."
      },
      {
        question: "How do I put money on a St. Clair County inmate's account?",
        answer:
          "Use the lobby kiosk in Pell City or jailatm.com. Cash and money orders are not accepted."
      },
      {
        question: "Where do I send a letter to a St. Clair County inmate?",
        answer:
          "Address the letter to the inmate at 100 18th St. North, Pell City, AL 35125. Expect it to be searched; the only mail the jail does not search is legal mail. Do not enclose cash or a money order, since the jail does not take either."
      },
      {
        question: "Where do I post bond in St. Clair County?",
        answer:
          "At the Sheriff's Office in Ashville (48 6th St.) or Pell City (1610 Cogswell Ave.)."
      }
    ]
  },
  "alabama/jackson-county": {
    facilityName: "Jackson County Jail",
    address: "Scottsboro, AL 35768",
    phone: "256-574-1884",
    operatedBy: "Jackson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jackson County Sheriff's Office runs the county jail in Scottsboro, which holds up to 208 people, about 155 on an average day, awaiting trial, waiting for transfer to the Alabama Department of Corrections, or serving sentences under a year. The jail answers at 256-574-1884. The Sheriff's Office, at 102 East Laurel St. in the Jackson County Courthouse, is at 256-574-2610.",
    contactSourceLabel: "Official jail staff page",
    contactSourceUrl: "https://www.jacksoncountysheriffal.org/jail-staff",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video. They can be scheduled daily from 9 a.m. to 9 p.m., except Friday, when the hours are 4 to 9 p.m. Schedule at gettingout.com or at the kiosk in the jail lobby. Each inmate gets one free visit every seven days. Additional visits cost $7.50 plus taxes and fees for a 30 minute visit, or $3.75 for a 15 minute visit. The Sheriff's FAQ says visits need to be scheduled 24 hours in advance.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.jacksoncountysheriffal.org/faqs"
      },
      {
        title: "Money and commissary",
        body: "The jail lobby has two kiosks, one for visits and phone and one for commissary. Online, add visit and phone money through Viapath at gettingout.com, and commissary money through Legacy at jailatm.com.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.jacksoncountysheriffal.org/faqs"
      },
      {
        title: "Phone and mail",
        body: "Phone accounts are funded through Viapath at gettingout.com or the lobby kiosk. The site does not post mail rules or a mailing address for inmates; call the jail at 256-574-1884 before sending mail.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.jacksoncountysheriffal.org/faqs"
      },
      {
        title: "Bail and court records",
        body: "A person may be released on their own recognizance, through a private bonding company, on a property bond, or on a cash bond. Cash bonds cannot be paid at the jail; pay them at the Jackson County Clerk's Office or the city that is owed. Call the jail to learn the bond type for a specific person.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.jacksoncountysheriffal.org/faqs"
      },
      {
        title: "City arrests and Scottsboro Municipal Court",
        body: "The jail also holds people arrested by city police departments, including Scottsboro, and the Sheriff's FAQ sends a cash bond owed to a city to that municipality. Scottsboro Municipal Court is at 916 S Broad Street, Scottsboro, AL 35768, phone 256-259-2767, open Monday to Friday from 8am to 4:30pm. The court's page has a link for paying a Scottsboro ticket online.",
        sourceLabel: "City of Scottsboro: Municipal Court",
        sourceUrl: "https://cityofscottsboro.com/departments/municipal-court/"
      },
      {
        title: "Report copies and protection orders",
        body: "A copy of an incident report goes only to the person who filed it. Copies are given out at the Sheriff's Office between 8 a.m. and 4:30 p.m., Monday through Friday except state holidays, with photo identification, and there is no fee. Protection from Abuse orders are issued by the Circuit Clerk's Office, where an application packet is filled out. The Sheriff's FAQ names Crisis Services of North AL, 256-574-5826, for help with the packet.",
        sourceLabel: "Jackson County Sheriff's Office: FAQs",
        sourceUrl: "https://www.jacksoncountysheriffal.org/faqs"
      },
      {
        title: "Probation, community corrections and victim services",
        body: "The Scottsboro Field Office of the Alabama Bureau of Pardons and Paroles, 115 West Willow Street, phone 256.999.1099, supervises probation and parole in Jackson County. Its hours are Monday to Friday, 8:00 a.m. to 4:30 p.m., and it is closed on state and federal holidays. The state's community corrections directory lists the Jackson County program at 305 W. Peachtree Street, Scottsboro, phone (256) 259-3570. For crime victims, the Alabama Crime Victims Compensation Commission lists a Victim Services Officer at 256-574-9240, 102 E. Laurel St. Ste 301.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Scottsboro Field Office; ADOC community corrections directory; Crime Victims Compensation Commission",
        sourceUrl: "https://paroles.alabama.gov/locations/scottsboro-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Jackson County Jail?",
        answer:
          "By video, scheduled at gettingout.com or the lobby kiosk, daily from 9 a.m. to 9 p.m. (Fridays 4 to 9 p.m.)."
      },
      {
        question: "How do I put money on a Jackson County inmate's account?",
        answer:
          "Use the lobby kiosks, gettingout.com for phone and visits, or jailatm.com for commissary."
      },
      {
        question: "Where do I pay a cash bond in Jackson County?",
        answer: "At the Jackson County Clerk's Office or the city that is owed, not at the jail."
      },
      {
        question: "Where is the Jackson County Sheriff's Office?",
        answer: "In the Jackson County Courthouse, 102 East Laurel St., Scottsboro, AL 35768."
      }
    ]
  },
  "alabama/marshall-county": {
    facilityName: "Marshall County Jail",
    address: "423 Blount Ave., Guntersville, AL 35976",
    phone: "256-582-2034",
    operatedBy: "Marshall County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Marshall County Sheriff's Office runs the county jail at 423 Blount Ave. in Guntersville, which holds people awaiting sentencing and serving sentences. The Sheriff's Office answers around the clock at 256-582-2034.",
    contactSourceLabel: "Official corrections page",
    contactSourceUrl: "https://www.marshallso.org/corrections",
    sections: [
      {
        title: "Visitation",
        body: "All visits are remote and are monitored and recorded. Schedule at inmatesales.com or the visitation kiosk in the front lobby; visits cannot be scheduled by calling the Sheriff's Office. Remote visits cost 20 cents a minute, paid by the visitor. Video visit support is (859) 334-0959.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.marshallso.org/corrections"
      },
      {
        title: "Money and commissary",
        body: "Commissary money can be deposited at jailatm.com, by phone at 866-516-0115, or at the kiosk in the Sheriff's Office lobby. Phone money goes through Inmate Sales, by phone at 877-998-5678, or the visitation lobby kiosk on Tuesdays and Thursdays.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.marshallso.org/corrections"
      },
      {
        title: "Phone and mail",
        body: "Personal mail is scanned into the inmate's JailATM account: send it to the inmate's name and number, PO Box 16060, Jonesboro, AR 72401. Mail sent to the jail itself is not accepted, except legal mail from an attorney of record marked \"Private Legal Mail\" and new books shipped from the vendor or publisher.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.marshallso.org/corrections"
      },
      {
        title: "Bail and court records",
        body: "Cash bonds are paid in full at the Circuit Clerk's office, weekdays 8 a.m. to 4:30 p.m., and the receipt brought to the Sheriff's Office. Property bond signers are approved by the Sheriff, and most felony bonds need two property owners. Every bond also carries a $35 transmittal fee paid to the Sheriff's Office in exact cash.",
        sourceLabel: "Official corrections page",
        sourceUrl: "https://www.marshallso.org/corrections"
      },
      {
        title: "Court and District Attorney contacts",
        body: "Marshall County holds court on the second floor of the Guntersville Courthouse and on the ground floor of the Albertville Courthouse. The county's court page lists the District Attorney at (256)582-8113, the District Judge at (256)571-7779 and the Circuit Judge at (256)571-7776. Adult Probation is listed at (256)571-7830.",
        sourceLabel: "Marshall County Commission: Court Related",
        sourceUrl: "https://marshallal.gov/courtrelated.html"
      },
      {
        title: "Court Referral testing laboratory",
        body: "Marshall County Court Referral has its main office and testing laboratory at 109 N. Emmett St., Albertville, AL 35950, phone 256-660-1850; the same number is its color code line. Its site says all testing must be done at the Albertville location. Lab hours are Monday to Friday 8:00 am to 6:00 pm, closed from 12:00 pm to 3:00 pm.",
        sourceLabel: "Marshall County Court Referral: Contacts",
        sourceUrl: "https://www.mccrsi.com/?page_id=14"
      },
      {
        title: "Probation offices, community corrections and victim services",
        body: "State probation and parole officers for Marshall County are in Room BG01 of the Marshall County Courthouse, 424 Blount Avenue, Guntersville (Guntersville Field Office, 256.571.7830). The office lists hours of Monday to Friday 8:00 a.m. to 5:00 p.m. and notes that the courthouse closes at 4:30 p.m. The Bureau also runs the Sand Mountain Day Reporting Center Lite at 5850 US Highway 431, Albertville, phone 256.673.2429. The state's community corrections directory lists the county program at 119 Sand Mountain Dr. Southwest, Albertville, phone (256) 894-9969. The Victim Services Officer in the District Attorney's office is listed at 256-582-8113 ex. 203, 424 Blount Ave., Ste 208.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Guntersville Field Office and Sand Mountain DRC Lite; ADOC community corrections directory; Crime Victims Compensation Commission",
        sourceUrl: "https://paroles.alabama.gov/locations/guntersville-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Marshall County Jail?",
        answer:
          "Schedule a remote visit at inmatesales.com or the lobby kiosk; it costs 20 cents a minute."
      },
      {
        question: "How do I put money on a Marshall County inmate's account?",
        answer: "Use jailatm.com, 866-516-0115, or the Sheriff's Office lobby kiosk."
      },
      {
        question: "Where do I send a letter to a Marshall County inmate?",
        answer: "Inmate's name and number, PO Box 16060, Jonesboro, AR 72401."
      },
      {
        question: "How do I post bond in Marshall County?",
        answer:
          "Pay cash bonds at the Circuit Clerk's office, or use an approved property bond, plus a $35 cash transmittal fee."
      }
    ]
  },
  "alabama/marion-county": {
    facilityName: "Marion County Jail",
    address: "842 Industrial Dr., Hamilton, AL 35570",
    phone: "205-921-7433",
    operatedBy: "Marion County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Marion County Sheriff's Office runs the county jail in Hamilton, built in 1979, with the Sheriff's offices in a 2005 addition. The office answers around the clock at 205-921-7433; administrative hours are 8 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.marionsoal.com/jail",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through NCIC, and they are scheduled with NCIC, not with the jail. Call 205-921-7433 if you have questions about visiting.",
        sourceLabel: "Official visitation answer",
        sourceUrl: "https://www.marionsoal.com/do-i-need-identifications-to-visit-someone"
      },
      {
        title: "Money and commissary",
        body: "Stamps, envelopes, and writing paper are bought from the jail store; they cannot be sent in. No outside clothing may be brought to the jail. The site does not explain how to deposit money; call 205-921-7433 to ask.",
        sourceLabel: "Official writing materials answer",
        sourceUrl: "https://www.marionsoal.com/writing-and-mailing-materials"
      },
      {
        title: "Phone and mail",
        body: "Phone service is provided by NCIC Inmate Communications. Inmates may receive only plain white postcards, except legal mail and money orders, sent to Marion County Jail, the inmate's name, P.O. Box 1387, Hamilton, AL 35570, with a full return address. Envelopes, greeting cards, stickers, labels, clippings, printouts, and scented mail are returned or discarded, and jail staff cannot take messages or letters at the door.",
        sourceLabel: "Official incoming mail policy",
        sourceUrl: "https://www.marionsoal.com/incoming-mail"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call the Sheriff's Office at 205-921-7433, or the courthouse office at 205-921-2101, to ask about a bond.",
        sourceLabel: "Official contact information",
        sourceUrl: "https://www.marionsoal.com/marion-county-sheriffs-office-contact-information"
      },
      {
        title: "Courthouse offices",
        body: "The Marion County Courthouse, 132 Military St S in Hamilton, is open Monday to Friday, 8am-4:30pm, and its main number is (205) 921-3172. The county lists the District Attorney at 205-921-7403, Probation & Parole at 205-921-2064, Juvenile Probation at 205-921-4562, and Community Corrections at 205-487-0608 in Winfield and 205-921-0628 in Hamilton.",
        sourceLabel: "Marion County, Alabama: County Courthouse",
        sourceUrl: "https://www.marioncountyal.org/home/about/county-courthouse/"
      },
      {
        title: "State probation office and victim services",
        body: "The state probation and parole office for Marion County is Room 310 of the courthouse (Hamilton Field Office, 205.921.2064), open Monday to Friday from 7:00 a.m. to 5:00 p.m. and closed on state and federal holidays. Community corrections is organized by judicial circuit here: the state directory lists one program for the 25th Judicial Circuit, covering Marion and Winston counties, at 1007 U.S. Hwy 43 in Winfield. The Alabama Crime Victims Compensation Commission lists Marion County's Victim Services Officer at 205-921-7403, 132 Military Street.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Hamilton Field Office; ADOC community corrections directory; Crime Victims Compensation Commission",
        sourceUrl: "https://paroles.alabama.gov/locations/hamilton-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Marion County Jail?",
        answer: "By video through NCIC; visits are scheduled with NCIC, not the jail."
      },
      {
        question: "Can I send a letter to a Marion County inmate?",
        answer:
          "Only plain white postcards, to Marion County Jail, inmate's name, P.O. Box 1387, Hamilton, AL 35570."
      },
      {
        question: "Can I bring clothing or writing supplies to the Marion County Jail?",
        answer:
          "No. Outside clothing is not accepted, and writing supplies come from the jail store."
      },
      {
        question: "How do I post bond in Marion County?",
        answer:
          "The Sheriff's site gives no steps for posting bond. Two offices can answer bond questions: the Sheriff's Office at 205-921-7433, which picks up around the clock, and the courthouse office at 205-921-2101."
      }
    ]
  },
  "alabama/dekalb-county": {
    facilityName: "DeKalb County Detention Center",
    address: "Fort Payne, AL 35968",
    phone: "256-845-3801",
    operatedBy: "DeKalb County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The DeKalb County Sheriff's Office runs the detention center in Fort Payne, which holds about 235 people on an average day, including people awaiting trial, people serving sentences under a year, and federal inmates under a U.S. Marshals contract. The Sheriff's Office is at 2801 Jordan Road SW and answers at 256-845-3801.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.dekalbcountysheriff.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by appointment, Monday through Friday from 9 a.m. to 3:30 p.m. Book at jailfunds.com or at the kiosk in the Sheriff's Office lobby. Inmates may have up to three visitors at a time, for 30 minutes.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.dekalbcountysheriff.org/faq"
      },
      {
        title: "Money and commissary",
        body: "Inmates cannot keep cash. Money orders can be left in the drop box just outside the Detention Center doors or mailed in, with the inmate's name and number and your name and return address; they are posted Monday through Friday. A VendEngine kiosk in the Detention Center lobby also takes deposits.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.dekalbcountysheriff.org/faq"
      },
      {
        title: "Phone and mail",
        body: "The site does not post phone or mail rules for inmates. Call 256-845-3801 before sending mail or setting up calls.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.dekalbcountysheriff.org/faq"
      },
      {
        title: "Bail and court records",
        body: "A person may be released on their own recognizance, through a private bonding company, on a property bond, or on a cash bond. The bond required depends on the charge, so call the Detention Center to learn the type for a specific person.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.dekalbcountysheriff.org/faq"
      },
      {
        title: "Probation, community corrections and victim services",
        body: "Fort Payne has two Alabama Bureau of Pardons and Paroles offices for DeKalb County: the Fort Payne Field Office at 211 Gault Ave South, phone 256.840.7114, and the Fort Payne Day Reporting Center Lite at 400 Gault Avenue South, phone 256.979.8282. Each is open Monday to Friday from 7:30 a.m. to 4:30 p.m. and closed on state and federal holidays. The state lists the DeKalb County community corrections program at 508-B Glenn Blvd SW, Fort Payne, phone (256) 845-8542. Victim Services Officers in the District Attorney's office are listed at 256-845-8550, DeKalb County Courthouse, 300 Grand Avenue SW, Ste 505.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Fort Payne Field Office and Fort Payne DRC Lite; ADOC community corrections directory; Crime Victims Compensation Commission",
        sourceUrl: "https://paroles.alabama.gov/locations/fort-payne-field-office/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the DeKalb County Detention Center?",
        answer:
          "By appointment, Monday through Friday from 9 a.m. to 3:30 p.m., booked at jailfunds.com or the lobby kiosk."
      },
      {
        question: "How do I put money on a DeKalb County inmate's account?",
        answer:
          "Leave or mail a money order with the inmate's name and number, or use the VendEngine kiosk in the lobby."
      },
      {
        question: "What kinds of bond are available in DeKalb County?",
        answer:
          "Own recognizance, a bonding company, a property bond, or a cash bond, depending on the charge."
      },
      {
        question: "Where is the DeKalb County Sheriff's Office?",
        answer:
          "It is at 2801 Jordan Road SW in Fort Payne, AL 35968, and the phone number is 256-845-3801. The kiosk in the Sheriff's Office lobby is where visits can be booked in person. Deposits go through a separate VendEngine kiosk in the Detention Center lobby."
      }
    ]
  },
  "alabama/mobile-county": {
    facilityName: "Mobile County Metro Jail",
    address: "450 St. Emanuel Street, Mobile, AL 36603",
    phone: "251-574-6412",
    operatedBy: "Mobile County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Mobile County Sheriff's Office runs Metro Jail, the detention facility for the county and the City of Mobile. It holds an average of about 1,500 people a day in a main jail and a minimum-security barracks. For information about someone held there, the Sheriff's automated line is 251-574-6412; the Sheriff's Office main number is 251-574-2423.",
    contactSourceLabel: "Official Metro Jail page",
    contactSourceUrl: "https://www.mobileso.com/metro-jail-2/",
    sections: [
      {
        title: "Visitation",
        body: "Personal visits are video visits, registered and scheduled through GettingOut, one day to seven days ahead. Onsite video visits at Metro Jail are free; remote visits run seven days a week. Visitors must be on the inmate's approved list (four at most) and signed in 15 minutes early. Registration is also possible in the Metro Jail lobby at 450 St. Emanuel Street on weekdays, or by phone at 866-516-0115. Only clergy, medical, and legal visitors meet face to face.",
        sourceLabel: "Official Metro Jail page",
        sourceUrl: "https://www.mobileso.com/metro-jail-2/"
      },
      {
        title: "Money and commissary",
        body: "Deposits to inmate trust accounts are made through InmateCanteen.com; the Sheriff asks that questions about that service go to its support channels rather than the jail. Since September 1, 2023, the money clerks no longer accept money orders for deposit.",
        sourceLabel: "Official Metro Jail page",
        sourceUrl: "https://www.mobileso.com/metro-jail-2/"
      },
      {
        title: "Phone and mail",
        body: "Personal mail must be a metered postcard no larger than 4 by 6 inches, with no postage stamps, a full return address, and the inmate's full name and date of birth if known, addressed to Mobile County Metro Jail, P.O. Box 104, Mobile, Alabama 36601. Padded envelopes are refused, and mail that arrives after a release is returned to sender.",
        sourceLabel: "Official Metro Jail page",
        sourceUrl: "https://www.mobileso.com/metro-jail-2/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's pages do not explain how to post bond. Call the Sheriff's automated line at 251-574-6412 or the Sheriff's Office at 251-574-2423 to ask.",
        sourceLabel: "Official Metro Jail page",
        sourceUrl: "https://www.mobileso.com/metro-jail-2/"
      },
      {
        title: "City of Mobile magistrates at Metro Jail",
        body: "City of Mobile magistrates work at Mobile Metro Jail, 450 St Emanuel St, 24 hours a day, Monday to Saturday; the city prints their phone numbers as 208-1286 or 208-1287. Magistrates also sit at the Western Administrative Complex, 4851 Museum Drive (Monday 4:30 AM to 2:00 PM, Tuesday to Friday 6:00 AM to 2:00 PM; 208-1282 or 208-1285) and at the Second Precinct, 5441 US-90 #25 (Monday to Friday, 8:00 to 4:30 PM; 208-1283). Municipal Court's policy is that a case will not go beyond arraignment until the complaining party swears to a complaint. The Municipal Court's own number is 251-208-7055.",
        sourceLabel: "City of Mobile: Municipal Court Magistrates",
        sourceUrl:
          "https://www.cityofmobile.gov/government/municipal-courts/municipal-court-magistrates/"
      },
      {
        title: "Municipal Court posted bond ranges (city cases)",
        body: "Mobile Municipal Court, which handles city cases, posts bond ranges on its site: Class A misdemeanor $300 to $6,000, Class B misdemeanor $300 to $3,000, Class C misdemeanor $300 to $1,000, municipal-ordinance violations $300 to $1,000, and DUI $1,000 to $7,500. These are ranges for Municipal Court cases, and the court says bonds are subject to change based on case information and a defendant's criminal history, so they do not tell you the bond in a particular case. The page covers only Municipal Court; county charges in District or Circuit Court are outside it. The same page lists bonding companies.",
        sourceLabel: "City of Mobile: Municipal Court Bond Information",
        sourceUrl:
          "https://www.cityofmobile.gov/government/municipal-courts/municipal-court-bond-information/"
      },
      {
        title: "Pretrial Services for people who cannot post bond",
        body: "Mobile Community Corrections Center, 111 Canal Street, Mobile, AL 36603, has a Pretrial Services unit for people who are in jail and unable to post bond. The unit primarily supervises nonviolent people with cases pending before the District Court, Grand Jury or Circuit Court, after a screening, a criminal history check, an interview and a recommendation. The Center lists Pretrial at (251) 574-5665 and its information line at (251) 574-3295. Its fee schedule shows pretrial supervision at $30.00 a month.",
        sourceLabel: "Mobile Community Corrections Center: Pretrial Services and Intake Unit",
        sourceUrl: "https://www.mobileccc.gov/programs/pretrial-services-and-intake-unit/"
      },
      {
        title: "State probation offices and victim assistance",
        body: "The Alabama Bureau of Pardons and Paroles has a Mobile Field Office at 1514 South Broad Street, phone 251.433.0554, open Monday to Friday 7:00 a.m. to 5:00 p.m., and a Mobile Day Reporting Center at 3410 Demetropolis Road, phone 251.957.7699, open Monday to Friday 8:00 a.m. to 5:00 p.m. Both close on state and federal holidays. The District Attorney's Victim Assistance Unit answers at (251) 574-8400, and the state Crime Victims Compensation Commission lists Victim Services Officers in that office at 251-574-8411 and 251-574-5515.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Mobile Field Office and Mobile Day Reporting Center; Mobile County District Attorney: Victim Services; Crime Victims Compensation Commission",
        sourceUrl: "https://paroles.alabama.gov/locations/mobile-field-office"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at Mobile County Metro Jail?",
        answer:
          "Register and schedule a video visit through GettingOut, one to seven days ahead. Onsite video visits at the jail are free, and you must be on the inmate's approved visitor list."
      },
      {
        question: "How do I send mail to a Mobile County Metro Jail inmate?",
        answer:
          "Send a metered postcard (no stamps, no larger than 4 by 6 inches) with your full return address to the inmate's full name and date of birth, Mobile County Metro Jail, P.O. Box 104, Mobile, Alabama 36601."
      },
      {
        question: "How do I put money on a Mobile County inmate's account?",
        answer: "Use InmateCanteen.com. The jail's money clerks no longer accept money orders."
      },
      {
        question: "How many people does Metro Jail hold?",
        answer:
          "The Sheriff's Office says Metro Jail houses an average of about 1,500 people a day for Mobile County and the City of Mobile."
      }
    ]
  },
  "alabama/elmore-county": {
    facilityName: "Elmore County Jail",
    address: "Sheriff's Office: 8955 U.S. Highway 231, Wetumpka, AL 36092",
    phone: "334-567-5441",
    operatedBy: "Elmore County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Elmore County Sheriff's Office runs the county jail, which holds municipal and county inmates and people waiting for transfer to the Alabama Department of Corrections. The jail operates around the clock and can be reached at 334-567-5441; the Sheriff's Office main line is 334-567-5546.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.elmoreso.com/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are video visits on the jail's machines. Family and friends can also visit from a phone or computer by setting up an NCIC account (1-800-943-2189); there is a charge for remote visits. Privileges can be taken away for behavior without notice to family.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.elmoreso.com/jail"
      },
      {
        title: "Money and commissary",
        body: "Commissary is supplied by Stacy Williams Company. Money can be added at the kiosk in the east corner of the Sheriff's Office lobby (cash or card) or at correctpay.com. Inmates may spend up to $150 a week.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.elmoreso.com/jail"
      },
      {
        title: "Phone and mail",
        body: "The jail accepts postcards only; letters are returned to the sender. Inmates may receive two soft-back books a month, sent directly from a publisher or retailer. Phone calls and video visits go through NCIC. No property may be dropped off without prior approval.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.elmoreso.com/jail"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's jail page does not explain how to post bond. Call the jail at 334-567-5441 to ask.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.elmoreso.com/jail"
      },
      {
        title: "Probation office, community corrections and victim services",
        body: "The state probation and parole office for Elmore County is in Room 173 of the Elmore County Judicial Building, 8935 US Highway 231, Wetumpka (Wetumpka Field Office, 334.567.4367). It is open Monday to Friday from 8:00 a.m. to 4:30 p.m. and closes for lunch from 12:00 p.m. to 1:00 p.m. Elmore shares a community corrections program with Autauga County; the state directory lists it at 5771 Airport Road, Coosada, AL 36020, phone (334) 285-9757. The District Attorney's Wetumpka office and the Victim Services Officer listed by the Alabama Crime Victims Compensation Commission share one number, 334-567-2237.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Wetumpka Field Office; ADOC community corrections directory; Crime Victims Compensation Commission; 19th Circuit District Attorney contact page",
        sourceUrl: "https://paroles.alabama.gov/locations/wetumpka-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Elmore County Jail?",
        answer:
          "Visits are by video. You can also visit from a phone or computer through an NCIC account (1-800-943-2189); remote visits cost a fee."
      },
      {
        question: "How do I put money on an Elmore County inmate's account?",
        answer:
          "Use the kiosk in the Sheriff's Office lobby (cash or card) or correctpay.com. Inmates can spend up to $150 a week."
      },
      {
        question: "Can I send a letter to an Elmore County inmate?",
        answer: "Only postcards are accepted; letters are returned to the sender."
      },
      {
        question: "What is the Elmore County Jail phone number?",
        answer: "334-567-5441. The Sheriff's Office main line is 334-567-5546."
      }
    ]
  },
  "alabama/cherokee-county": {
    facilityName: "Cherokee County Detention Center",
    address: "110 Cedar Bluff Road, Centre, AL 35960",
    phone: "256-927-6435",
    operatedBy: "Cherokee County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cherokee County Sheriff's Office runs the Detention Center at 110 Cedar Bluff Road in Centre. Opened in 1996 and renovated in 2004, it holds adult men and women for the county, its towns, the state, and the U.S. Marshals Service.",
    contactSourceLabel: "Official Detention Center page",
    contactSourceUrl: "https://www.cherokeecountyalsheriff.com/detention-facility",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video only, seven days a week. Set up an account and appointment at inmatesales.com or call 1-877-998-5678; officers cannot schedule visits. The jail does not accept property for inmates from outside.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.cherokeecountyalsheriff.com/detention-facility"
      },
      {
        title: "Money and commissary",
        body: "Commissary funds go through the Legacy Cashier machine in the Sheriff's Office lobby (cash or card) or JailATM.com, which needs the inmate's full name, date of birth, and location. Phone funds go through the CPC kiosk in the lobby, cpcjail.com, or 1-877-998-5678.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.cherokeecountyalsheriff.com/detention-facility"
      },
      {
        title: "Phone and mail",
        body: "Inmate phone accounts are funded at the CPC lobby kiosk, cpcjail.com, or 1-877-998-5678. The Detention Center publishes a separate inmate mail policy on its page; read it before sending anything.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.cherokeecountyalsheriff.com/detention-facility"
      },
      {
        title: "Bail and court records",
        body: "The jail takes property bonds (two signers, each with unmortgaged property equal to the bond), cash bonds paid in full at the Circuit Clerk's Office or through Cash Bond Online (1-888-726-6301), and bonds from bonding companies licensed in Cherokee County. Bonds can be made any time except 5-7 a.m., 11 a.m.-1 p.m., and 5-7 p.m. People with a zero bond leave only by court order or after fines are paid at the Circuit Clerk's Office (256-927-3637).",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.cherokeecountyalsheriff.com/detention-facility"
      },
      {
        title: "Centre Municipal Court dates for 2027",
        body: "Centre Municipal Court hears traffic citations, non-traffic misdemeanor cases and city ordinance violations from the City of Centre or its police jurisdiction. Court is held at the Centre Police Dept, 999 W. Main St, Centre, AL 35960, with initial appearances set at 9:00 a.m. The city describes court as held on the first Friday of the month, and the court's 2027 order sets these dates: January 8, February 5, March 5, April 9, May 7, June 4, July 9, August 6, September 10, October 8, November 5 and December 10. Payment reviews, trials and other hearings are generally set at 3:00 pm on the Wednesday before each Friday date. The court office is in City Hall, 350 East Main Street, phone 256-927-2419, open Monday to Friday from 8:00 a.m. to 4:00 p.m. and closed for lunch from 12:00 to 1:00 p.m. It accepts cash, checks, money orders and debit or credit cards; the online portal at centreal.govtportal.com accepts only traffic and adjudicated cases.",
        sourceLabel: "City of Centre: Municipal Court",
        sourceUrl: "https://centreal.gov/departments/municipal-court/"
      },
      {
        title: "Probation office and victim services",
        body: "Probation and parole in Cherokee County is supervised from the Centre Field Office of the Alabama Bureau of Pardons and Paroles, 203 South River Street, Centre, AL 35960, phone 256.927.5693, open Monday to Friday from 8:00 a.m. to 5:00 p.m. The state's community corrections directory lists the Cherokee County program at 201 South River St., Centre, with the phone number (256) 845-8542. Cherokee has no page of its own on the Alabama Crime Victims Compensation Commission site; the Commission's DeKalb County page lists a Victim Services Officer whose area is DeKalb and Cherokee at 256-845-8550.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Centre Field Office; ADOC community corrections directory; Crime Victims Compensation Commission: DeKalb County Resources",
        sourceUrl: "https://paroles.alabama.gov/locations/centre-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Cherokee County jail?",
        answer:
          "Visits are by video only, seven days a week. Book through inmatesales.com or call 1-877-998-5678."
      },
      {
        question: "What do the abbreviations on Cherokee County charges mean?",
        answer:
          "The Detention Center lists them: TOP is theft of property, UPODP unlawful possession of drug paraphernalia, UPOM unlawful possession of marijuana, UPOCS unlawful possession of a controlled substance, UDOCS unlawful distribution of a controlled substance, FTA/FTP failure to appear or pay, and GJI grand jury indictment."
      },
      {
        question: "When can bond be posted at the Cherokee County jail?",
        answer:
          "Any day, except 5-7 a.m., 11 a.m.-1 p.m., and 5-7 p.m. Cash bonds are paid at the Circuit Clerk's Office or through Cash Bond Online."
      },
      {
        question: "What is the Cherokee County Detention Center phone number?",
        answer:
          "The Detention Center's number is 256-927-6435. Officers cannot schedule visits, so for a video visit appointment or phone funds call 1-877-998-5678 instead."
      }
    ]
  },
  "alabama/colbert-county": {
    facilityName: "Colbert County Jail",
    address: "107 W. 4th Street, Tuscumbia, AL 35674",
    phone: "256-386-8551",
    operatedBy: "Colbert County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Colbert County Sheriff's Office runs the Colbert County Jail in Tuscumbia, built in 1962 to hold 62 people. Men are held at the county jail; women are held at the Tuscumbia City Jail and follow that jail's rules.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.colbertsheriff.net/jail",
    sections: [
      {
        title: "Visitation",
        body: "Video visits are requested online, the same way funds are added at JailATM.com. The jail page still carries COVID-era rules that allow no in-person visits or clothing drop-offs, so call the jail at 256-386-8551 before going.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.colbertsheriff.net/jail"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Legacy Commissary Services. Funds can be added online at JailATM.com or with a money order mailed to Colbert County Jail, inmate's name, 107 W. 4th St., Tuscumbia, AL 35674 (money orders are held 10 days). Orders are placed on Thursdays and delivered on Fridays.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.colbertsheriff.net/jail"
      },
      {
        title: "Phone and mail",
        body: "Inmate phones are run by C.P.C. (Combined Public Communications); add funds online at cpcjail.com or at the jail lobby kiosk. Letters go to JailATM.com-Colbert County Jail, inmate name and number, 1605 Beltline Rd SW D8 #244, Decatur, AL 35601, with the sender's name and return address.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.colbertsheriff.net/jail"
      },
      {
        title: "Bail and court records",
        body: "Cash and property bonds are made at the jail Monday to Friday, 8 a.m. to 4 p.m.; bondsmen must be licensed in Colbert County. Every bond needs a $35 money order filing fee payable to the Colbert County Circuit Clerk. For bond questions, call the jail at 256-386-8551.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.colbertsheriff.net/jail"
      },
      {
        title: "Community Corrections and court referral",
        body: "Colbert County Community Corrections, 108 N Water St, Tuscumbia, AL 35674, is the Court Referral Officer Program and Community Corrections office for the Circuit, District and Municipal courts in the county. It also offers ankle monitoring, drug court, drug screening, anger management classes, defensive driving courses and the Change Class Program. The office is open Monday to Thursday from 7:00 a.m. to 4:00 p.m. and Friday from 8:00 a.m. to 4:00 p.m., and it closes every day between 11:30 a.m. and 1:00 p.m. for lunch. The state's community corrections directory gives its phone as (256) 381-3630.",
        sourceLabel: "Colbert County Community Corrections: home page",
        sourceUrl: "https://colbertcc.org/"
      },
      {
        title: "Probation office and victim services",
        body: "People on state probation or parole in Colbert County report to the Sheffield Field Office, 707 East 2nd Street, Suite G, Sheffield, AL 35660, phone 256.389.9249. The office is open Monday to Friday from 8:00 a.m. to 4:30 p.m. and is closed on state and federal holidays. The District Attorney's Victim Services Officer is listed by the Alabama Crime Victims Compensation Commission at 256-386-8520, 201 N. Main Street.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Sheffield Field Office; Crime Victims Compensation Commission: Colbert County Resources",
        sourceUrl: "https://paroles.alabama.gov/locations/sheffield-field-office/"
      }
    ],
    faq: [
      {
        question: "Where are women from Colbert County held?",
        answer: "At the Tuscumbia City Jail. The Colbert County Jail holds men."
      },
      {
        question: "How do I send mail to a Colbert County inmate?",
        answer:
          "JailATM.com-Colbert County Jail, inmate name and number, 1605 Beltline Rd SW D8 #244, Decatur, AL 35601, with your name and return address."
      },
      {
        question: "When can bond be posted at the Colbert County Jail?",
        answer:
          "Cash and property bonds, Monday to Friday from 8 a.m. to 4 p.m. Every bond needs a $35 money order filing fee."
      },
      {
        question: "What is the Colbert County Jail phone number?",
        answer: "256-386-8551. The Sheriff's Office non-emergency line is 256-383-0741."
      }
    ]
  },
  "alabama/pickens-county": {
    facilityName: "Pickens County Jail",
    address: "188 Cemetery Street, Carrollton, AL 35447",
    phone: "205-367-2000",
    operatedBy: "Pickens County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Pickens County Sheriff's Office runs the county jail at 188 Cemetery Street in Carrollton. The Sheriff's Office answers 205-367-2000 around the clock; visit appointments go through 205-367-2006.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.pcsoal.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits must be booked at least 24 hours ahead by calling 205-367-2006 (weekdays 8 a.m. to 5 p.m.), and only people on the inmate's visitation list (3 family members and 1 minister) can book. Visits run Monday to Friday, 9 to 11 a.m. and 1 to 3 p.m., except holidays and court days; each inmate gets 2 visits of 30 minutes a month. Adult visitors need a photo ID and their Social Security number for a background check, and nothing may be brought in.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.pcsoal.org/visitation-information"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's site does not explain how to add money to an inmate's account. Call the jail at 205-367-2000 to ask.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.pcsoal.org/jail"
      },
      {
        title: "Phone and mail",
        body: "Inmates can make collect calls or use a Securus prepaid account (1-800-844-6591, securustech.net) from the dayroom, 7 a.m. to 10 p.m.; they cannot receive calls, and staff do not pass on messages. Mail must be pre-stamped postcards only, sent to Pickens County Jail, P.O. Box 226, Carrollton, AL 35447.",
        sourceLabel: "Official telephone service page",
        sourceUrl: "https://www.pcsoal.org/telephone-service"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's site does not explain how to post bond. Call the jail at 205-367-2000.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.pcsoal.org/jail"
      },
      {
        title: "Probation office, District Attorney and victim services",
        body: "The Carrollton Field Office of the Alabama Bureau of Pardons and Paroles, 155 Reform Street, Carrollton, AL 35447 (mail: PO Box 81), phone 205.710.6659, is open Monday to Friday from 7:00 a.m. to 4:30 p.m. Pickens is part of the 24th Judicial Circuit with Fayette and Lamar counties. The circuit's community corrections program is listed at 106 Columbus Street E., Fayette, AL 35555, phone (205) 932-5624, and the District Attorney's Victim Services line for the circuit is 205-932-6349. The District Attorney's Restitution Recovery unit, which collects restitution owed to victims by convicted offenders, is at 205-367-9917.",
        sourceLabel:
          "Alabama Bureau of Pardons and Paroles: Carrollton Field Office; ADOC community corrections directory; District Attorney, 24th Judicial Circuit",
        sourceUrl: "https://paroles.alabama.gov/locations/carrollton-field-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Pickens County Jail?",
        answer:
          "Call 205-367-2006 at least 24 hours ahead. You must be on the inmate's visitation list; visits run weekdays 9 to 11 a.m. and 1 to 3 p.m."
      },
      {
        question: "Can I send a letter to a Pickens County inmate?",
        answer:
          "Only pre-stamped postcards, sent to Pickens County Jail, P.O. Box 226, Carrollton, AL 35447."
      },
      {
        question: "How do inmates at the Pickens County Jail make phone calls?",
        answer:
          "Collect calls or a Securus prepaid account (1-800-844-6591). Inmates cannot receive incoming calls."
      },
      {
        question: "What is the Pickens County Jail phone number?",
        answer:
          "Call 205-367-2000, which the Sheriff's Office answers around the clock. Visit appointments use a different line, 205-367-2006, on weekdays from 8 a.m. to 5 p.m. Neither number reaches an inmate: they cannot receive calls, and staff do not pass on messages."
      }
    ]
  },
  "florida/walton-county": {
    facilityName: "Walton County Jail",
    address: "40 Sheriff Circle, DeFuniak Springs, FL 32433",
    phone: "850-892-8196",
    operatedBy: "Walton County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Walton County Sheriff's Office runs the Walton County Jail in DeFuniak Springs, an accredited 596-bed jail for men and women with an average of about 500 people held. The jail offers GED, trade, and treatment programs.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://waltonso.org/jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video, on-site or remote (remote visits are paid by the visitor). On-site video visits run 8:00 to 11:45 a.m. and 1:00 to 4:30 p.m., seven days a week. Contact visits are not allowed except in rare cases with prior approval. Former inmates cannot visit until 60 days after release. One free 15-minute phone call is provided each week when a visitor comes on-site. On-site visitors must wear a shirt and shoes; shorts above mid-thigh and skirts or dresses above the knee are not allowed. Special visit requests go through the Captain or Major.",
        sourceLabel: "Official inmate handbook",
        sourceUrl: "https://waltonso.org/wp-content/uploads/2026/09/Inmate-Handbook-9-21-26.pdf"
      },
      {
        title: "Money and commissary",
        body: "Deposits for bonds, commissary, and phone accounts are made at commissarydeposit.com by choosing Florida and Walton County Jail; there is a fee. Commissary orders placed by Monday 10 p.m. are delivered on Wednesday.",
        sourceLabel: "Official commissary funds page",
        sourceUrl: "https://waltonso.org/deposit-inmate-commissary-funds/"
      },
      {
        title: "Phone and mail",
        body: "Calls, messages, and video run through GettingOut by Telmate, and you must verify your identity before you can communicate. Only inmates can place calls. Personal mail goes to Walton County Jail, Florida, inmate name and booking number, PO Box 247, Phoenix, MD 21131; it is scanned and shown on tablets. Legal mail goes to 40 Sheriff Circle, DeFuniak Springs, FL 32433. To leave an inmate a voicemail of up to 3 minutes, call 1-866-516-0115 and select option 4. To stop calls from an inmate, call the same number from the phone you want blocked and select option 5. When an inmate with no funds calls a number for the first time, the call is free for a brief period, often less than a minute. Questions about remote video visits go to (866) 516-0115, option 2.",
        sourceLabel: "Official inmate communications page",
        sourceUrl: "https://waltonso.org/inmate-calling/"
      },
      {
        title: "Bail and court records",
        body: "The jail accepts bail bonds only from the bondsmen on the Sheriff's approved list; anyone else must bring a certified power of attorney filed with the Walton County Clerk of Court, a valid driver's license, a Florida bail bond license, and full business details. For cash bonds, the same page lists Cash Bonds Online at 1-888-726-6301 or cashbondsonline.com and says to specify Walton County Jail, Florida.",
        sourceLabel: "Official bail bonds page",
        sourceUrl: "https://waltonso.org/bail-bonds/"
      },
      {
        title: "Fees charged to an inmate's account",
        body: "The jail takes its fees out of the inmate's account the same way commissary purchases are deducted. Booking brings a $20.00 initial subsistence fee, and a $2.00 subsistence fee is charged daily. The handbook says no subsistence fees are charged for inmate workers, federal inmates with no local charges, juveniles, overnight holds or weekenders. Medical fees apply whether or not the inmate asked for the visit: sick call $10.00, nurse visit $10.00, staff doctor visit $20.00, prescriptions $5.00 each, emergency dentist $20.00, lab work $10.00, X-ray or scans $50.00, outside doctor $75.00, psychologist $75.00, emergency room visit $125.00, outpatient care $175.00 and hospital inpatient $250.00. The required 14-day health appraisal is free, and the handbook states that all inmates get necessary medical care regardless of ability to pay. Haircuts are $3.00 and copies $0.15 per page.",
        sourceLabel: "Walton County Sheriff's Office: Inmate Handbook (PDF, updated February 2026)",
        sourceUrl: "https://waltonso.org/wp-content/uploads/2026/09/Inmate-Handbook-9-21-26.pdf"
      },
      {
        title: "Lobby kiosk, money orders and debts",
        body: "The inmate handbook lists ways to add money besides the online deposit site. The kiosk in the jail lobby takes cash and debit cards, and Customer Care takes deposits by phone at 1-800-673-7335. A money order can be mailed to the inmate in an envelope with the inmate ID number and the words attention inmate welfare printed on the front, or delivered to the front desk during normal business hours. The sender must sign the money order, and it has to be received the working day before the commissary order day for the money to be usable that week. Cash and payroll checks are not accepted. A percentage of every deposit is applied to any debt the inmate owes the jail, and 50% of the money a person has at booking is deducted when there is debt from a previous booking. Inmates may spend up to $150 a week on food and $150 a week on hygiene items. Inmate funds are not paid out to family members, but they can be used for court or bond payments.",
        sourceLabel: "Walton County Sheriff's Office: Inmate Handbook (PDF, updated February 2026)",
        sourceUrl: "https://waltonso.org/wp-content/uploads/2026/09/Inmate-Handbook-9-21-26.pdf"
      },
      {
        title: "Property pickup and money at release",
        body: "An inmate who wants to release property to someone outside must release all of it, except the clothing needed at release, on a signed Property Release Form. The person collecting it has to call the jail to schedule a time, Monday through Friday between 8 AM and 4 PM, then show a valid ID and sign. Property not picked up within 60 days of release is disposed of. Someone sentenced to state prison must arrange a pickup before transport, or the property goes with them to prison. At release the jail issues a debit card for the money left in the account after any debt is taken out; for a transfer to another facility it sends an agency check with the inmate.",
        sourceLabel: "Walton County Sheriff's Office: Inmate Handbook (PDF, updated February 2026)",
        sourceUrl: "https://waltonso.org/wp-content/uploads/2026/09/Inmate-Handbook-9-21-26.pdf"
      },
      {
        title: "Victim advocate and custody notices",
        body: "The Sheriff's victims' rights page lists the Sheriff's Office Victim Advocate at (850) 951-4952 and the State Attorney's Office in DeFuniak Springs at (850) 892-8080. The same list gives VINE, the custody notification service, at vinelink.com or 1-877-846-3435.",
        sourceLabel: "Walton County Sheriff's Office: Victims' Rights",
        sourceUrl: "https://waltonso.org/victims-rights/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Walton County Jail?",
        answer:
          "By video, either on-site (8:00 to 11:45 a.m. and 1:00 to 4:30 p.m. daily) or remotely for a fee."
      },
      {
        question: "Where do I send mail to a Walton County inmate?",
        answer:
          "Walton County Jail, Florida, inmate name and booking number, PO Box 247, Phoenix, MD 21131. The mail is scanned and shown on tablets."
      },
      {
        question: "How do I put money on a Walton County inmate's account?",
        answer:
          "Through commissarydeposit.com, choosing Florida and Walton County Jail. A fee applies."
      },
      {
        question: "What is the Walton County Jail phone number?",
        answer:
          "The jail's number is 850-892-8196. You cannot call an inmate there, because only inmates can place calls. Calls, messages, and video go through GettingOut by Telmate once you have verified your identity."
      }
    ]
  },
  "georgia/cherokee-county": {
    facilityName: "Cherokee County Adult Detention Center",
    address: "498 Chattin Drive, Canton, GA 30115",
    phone: "678-493-4200",
    operatedBy: "Cherokee Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cherokee Sheriff's Office runs the Adult Detention Center at 498 Chattin Drive in Canton, the same address as its headquarters and visitation center. The main number is 678-493-4200.",
    contactSourceLabel: "Official Sheriff's contact page",
    contactSourceUrl: "https://sheriff.cherokeecountyga.gov/contact_us.php",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video and are scheduled at iWebVisit.com. On-site video visits at the Visitation Center are free, must be booked a day ahead, last up to 30 minutes, and allow two visitors at a terminal; each inmate gets one on-site visit on their assigned day, and there are no visits on Wednesdays. Remote visits cost $6 each, last 15 minutes, and can be booked from one hour to three weeks ahead; an inmate can have three a day. Visitors under 18 need an adult with them. Phones, purses, food, and drinks are not allowed in the visitation area, and visitors can be searched.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://sheriff.cherokeecountyga.gov/jail/visitation.php"
      },
      {
        title: "Money and commissary",
        body: "Inmates cannot hold cash. Family and friends can add money to an inmate's account with a money order, online, or at the ATM in the Adult Detention Center lobby, which takes cash, credit, and debit cards. Cash and personal checks are not accepted by mail. For account questions, call the Inmate Records Manager at 678-493-4209.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://sheriff.cherokeecountyga.gov/jail/inmate.php"
      },
      {
        title: "Phone and mail",
        body: "Personal letters are scanned and delivered electronically. Send them to JAILATM.com - Cherokee Sheriff's Office, inmate name and inmate number, 925B Peachtree St. NE, Box 2062, Atlanta, GA 30309, with a return address; mail without one is not accepted. Legal mail, money orders, and government checks go to the Adult Detention Center instead. Inmates can make collect calls from 6 a.m. to 10 p.m.; for phone accounts, call 877-998-5678.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://sheriff.cherokeecountyga.gov/jail/inmate.php"
      },
      {
        title: "Bail and court records",
        body: "Cash bonds are paid in cash or by cashier's check at the Adult Detention Center, plus a separate $20 state bond fee in exact cash; bonds can also be paid online through Bail.cash. Approved bonding companies charge a non-refundable fee of 15% or at least $50 per charge, and property bonds need the deed, a paid tax receipt, and a current mortgage statement. The Bond Administrator answers at 678-493-4164.",
        sourceLabel: "Official bond page",
        sourceUrl: "https://sheriff.cherokeecountyga.gov/jail/bond.php"
      },
      {
        title: "Criminal clerk lines and Woodstock annex",
        body: "The Cherokee County Clerk of Courts lists a direct line for each division: Superior Court Criminal at 678-493-6508, State Court Criminal/Traffic at 678-493-6550, and Magistrate Court at 678-493-6431. The clerk also keeps an annex at 155 Towne Lake Pkwy, Second Floor, Woodstock GA 30188, with its own phone, 770-501-8904.",
        sourceLabel: "Cherokee County Clerk of Courts: Contact",
        sourceUrl: "https://www.cherokeecourtclerk.com/contact"
      },
      {
        title: "Looking up a court case",
        body: "The clerk's online Docket Feature finds a case by case number or party name and shows its parties, court dates, and judge assignment. The clerk says the search does not take the place of the court file. The complete record can be requested Monday-Friday 8:30am-5:00pm at the Frank C. Mills III Justice Center, 90 North Street, Canton, GA 30114. For problems with the search site, the page gives 678.714.8778.",
        sourceLabel: "Cherokee County Clerk of Courts: Case Search",
        sourceUrl: "https://www.cherokeecourtclerk.com/case-search"
      },
      {
        title: "Superior Court indictments and forms",
        body: "The Superior Court Clerk's Office page posts a list of indictments for each month, the year's Superior Court calendar, and criminal forms that include a fillable Waiver of Arraignment. Court sessions may be held in person or by Zoom, as the judge directs.",
        sourceLabel: "Cherokee County Clerk of Courts: Superior Court Clerk's Office",
        sourceUrl: "https://www.cherokeecourtclerk.com/superior-court-clerks-office"
      },
      {
        title: "Public defender",
        body: "Cherokee County runs its own public defender office, independent of the state circuit system. The Georgia Public Defender Council's directory data lists the office at 90 North St Ste 200, Canton, GA 30114, phone 678-493-6190, fax 678-493-6199.",
        sourceLabel: "Georgia Public Defender Council: Find Your Public Defender",
        sourceUrl: "https://gapubdef.org/find-defender"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Cherokee County Adult Detention Center?",
        answer:
          "Schedule a video visit at iWebVisit.com. On-site visits are free and must be booked a day ahead; remote visits cost $6 for 15 minutes."
      },
      {
        question: "Where do I send a letter to a Cherokee County inmate?",
        answer:
          "JAILATM.com - Cherokee Sheriff's Office, inmate name and inmate number, 925B Peachtree St. NE, Box 2062, Atlanta, GA 30309. Letters are scanned and delivered electronically."
      },
      {
        question: "How do I put money on a Cherokee County inmate's account?",
        answer:
          "Online, by money order, or at the lobby ATM in the Adult Detention Center. Cash and personal checks sent by mail are not accepted."
      },
      {
        question: "How do I post bond in Cherokee County?",
        answer:
          "Pay a cash bond at the Adult Detention Center or online through Bail.cash, or use an approved bonding company. The Bond Administrator answers at 678-493-4164."
      }
    ]
  },
  "georgia/douglas-county": {
    facilityName: "Douglas County Jail",
    address: "8470 Earl D. Lee Blvd., Douglasville, GA 30134",
    phone: "770-942-2121",
    operatedBy: "Douglas County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Douglas County Sheriff's Office runs the Douglas County Jail on Earl D. Lee Boulevard in Douglasville. The Sheriff's Office main number is 770-942-2121, and visitation answers at 770-920-4917.",
    contactSourceLabel: "Official jail information page",
    contactSourceUrl: "https://sheriff.douglas.ga.us/jail-division/jail-information/",
    sections: [
      {
        title: "Visitation",
        body: "Every visit, at home by video or in person at the jail, must be registered online at least 24 hours ahead; visits without registration are no longer allowed, and the last visits start by 7:40 p.m. The dress code rules out low-cut shirts, short shorts, spandex or form-fitting clothes, and clothing with obscene images or words, and pants must be worn at the waist. For help, call 678-486-1273 or 770-920-4917. The jail also offers online visits for attorneys, medical visitors, and clergy. An attorney must register online before a virtual or in-person visit and provide proof of a bar license. In-person professional visits are scheduled only from 8:00am to 5:00pm until further notice.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://sheriff.douglas.ga.us/jail-division/jail-information/"
      },
      {
        title: "Money and commissary",
        body: "Deposits for trust and commissary can be made at gettingout.com or by phone at 866-516-0115, available around the clock. By mail the jail accepts only money orders, addressed on four lines: the inmate's name, Douglas County Jail, Unit # with the inmate's unit number, and 8470 Earl D. Lee Blvd., Douglasville, GA 30134. Commissary deposits can take up to 72 hours to post. For commissary questions, call 770-920-4972 on weekdays from 8 a.m. to 5 p.m. Friends & Family and Inmate Account deposits are available immediately. Monday commissary orders are capped at $75.00 for food and beverage and $55.00 for hygiene and clothing, and must be in by Thursday. The Thursday store sells only soup, snack, and hygiene packs, ordered by Tuesday. A gift pack from JailATM.com can cost up to $40.00, is delivered on Monday, and is limited to one per inmate per week. Money in a Friends & Family communication account cannot be transferred to an inmate's Trust & Commissary account.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://sheriff.douglas.ga.us/jail-division/jail-information/"
      },
      {
        title: "Phone and mail",
        body: "Personal letters are scanned and delivered to the inmate's tablet. Send them to Douglas County, GA, inmate name and booking number, P.O. Box 247, Phoenix, MD 21131, with your full name and street address in the top left corner. Legal mail and books go to the jail itself, addressed to the inmate's name, Douglas County Jail, Unit # with the inmate's unit number, 8470 Earl D. Lee Blvd., Douglasville, GA 30134. Books and magazines must come directly from the publisher or a bookstore with a verifiable return address, must be soft cover, and are limited to three per inmate in a thirty-day period. Only inmates can place calls, through GettingOut; you can leave a voicemail of up to three minutes at 866-516-0115 for $1.25. Mail questions go to 770-920-4974. Reading scanned mail on the tablet costs the inmate nothing. When an inmate with no funds calls you for the first time, the call is free for a brief period, often less than a minute, before you are offered ways to pay. GettingOut messages can be up to 300 characters, and each one is held until the facility approves it. To block inmate calls to your number, call 1-866-516-0115 from that phone.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://sheriff.douglas.ga.us/jail-division/jail-information/"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond. The Sheriff's jail FAQ says bond hearings are held on the third floor of the Douglas County Courthouse (Courtroom #2), 8700 Hospital Dr., beginning at 9:00 a.m. on Monday, Wednesday, and Friday and at 8:30 on Tuesday and Thursday. The county Magistrate Court posts different start times, given in this guide under Bond hearings at Magistrate Court. A property bond needs the deed, a current tax statement, and the latest mortgage statement; printouts from the internet are not accepted. Probation violations have no bond. The page links to CashBondOnline and lists four bonding companies: Best Bonding (770-942-2000), Free at Last Bail Bonds (770-942-2633), AAA Bonding (770-920-2600), and A-1 Bonding (770-949-1580). It does not say how a cash bond is paid at the jail. The Sheriff's Office does not accept payments for citations and refers them to the Douglas County State Court Clerk's Office at 770-489-5232. To prove that someone was in jail during a certain period, request a Proof of Incarceration form in person at the Sheriff's Office Records Division. The jail does not disclose when an inmate will be transported to another facility.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://sheriff.douglas.ga.us/jail-division/jail-information/"
      },
      {
        title: "Bond hearings at Magistrate Court",
        body: "Douglas County Magistrate Court says criminal bond hearings are held in its courtroom in the Douglas County Courthouse at 8:45 a.m. on Monday and at 8:30 a.m. Tuesday through Friday. The Sheriff's jail page lists different start times for these hearings. A person who is arrested appears at a bond hearing unless already released on a pre-set bond, which exists for a few misdemeanor offenses. Someone who is in jail and unable to make bond is entitled to a preliminary hearing if the case has not yet been presented to the Grand Jury and no accusation has been drawn; preliminary hearings are held every Thursday at 1:30 p.m. in the Magistrate Court, third floor of the courthouse. The Magistrate Court Clerk's Office answers at 770-920-7540, Monday through Friday, 8:00 a.m. to 5:00 p.m.",
        sourceLabel: "Douglas County: Magistrate Court",
        sourceUrl: "https://douglascountyga.gov/217/Magistrate-Court"
      },
      {
        title: "Public defender",
        body: "The Douglas County Public Defender's Office represents people prosecuted in the State and Superior Courts of Douglas County. It is on the second floor of the Douglas County Courthouse, 8700 Hospital Drive, Douglasville, GA 30134, phone 770-949-1096, open Monday through Friday, 8 am to 5 pm. To apply, a person completes a financial affidavit in person at the office and must meet the Federal Poverty Guidelines. The $50 application fee can be paid only by cashier's check, cash, or money order. If the applicant is in jail and cannot come in, the office says to call for instructions on how to apply.",
        sourceLabel: "Douglas County: Public Defender",
        sourceUrl: "https://douglascountyga.gov/229/Public-Defender"
      },
      {
        title: "Victim services",
        body: "The District Attorney's Victim-Witness Assistance Program serves crime victims and their families at no cost. Its services include information about the status of the case, notification of upcoming hearings, an advocate to accompany victims to court, and help with crime victims compensation applications and restitution requests. The office is at 8700 Hospital Drive, 2nd Floor, Douglasville, GA 30134, phone 770-920-7292.",
        sourceLabel: "Douglas County: Victim / Witness Services",
        sourceUrl: "https://douglascountyga.gov/209/Victim-Witness-Services"
      },
      {
        title: "Sheriff's records",
        body: "The Sheriff's Office Records Division operates Monday through Friday, from 8:00 am until 5:00 p.m., and accepts no payments after 4:30pm. Open records requests go to records@sheriff.douglas.ga.us or 770-942-2121; the first 15 minutes are free, and after that the cost is $20.21 per hour and $.10 per page copy. A background check costs $20.00 and must be requested before 4:30pm. Card payments are taken in person only, with a $2.00 convenience fee, on Visa, MasterCard, or Discover.",
        sourceLabel: "Douglas County Sheriff's Office: Records Division",
        sourceUrl: "https://sheriff.douglas.ga.us/records-division/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Douglas County Jail?",
        answer:
          "Register online at least 24 hours before the visit, either for a video visit from home or an in-person visit at the jail. For help, call 770-920-4917."
      },
      {
        question: "Where do I send a letter to a Douglas County inmate?",
        answer:
          "Douglas County, GA, inmate name and booking number, P.O. Box 247, Phoenix, MD 21131. Legal mail and books go to the jail: inmate's name, Douglas County Jail, Unit # with the inmate's unit number, 8470 Earl D. Lee Blvd., Douglasville, GA 30134."
      },
      {
        question: "How do I put money on a Douglas County inmate's account?",
        answer:
          "Online at gettingout.com or by phone at 866-516-0115. By mail, the jail takes money orders only."
      },
      {
        question: "When are bond hearings in Douglas County?",
        answer:
          "The county Magistrate Court page says 8:45 a.m. on Monday and 8:30 a.m. Tuesday through Friday, in the Magistrate Court Courtroom at the Douglas County Courthouse. The Sheriff's jail page gives 9:00 a.m. on Monday, Wednesday, and Friday and 8:30 on Tuesday and Thursday, in Courtroom #2 on the third floor."
      }
    ]
  },
  "georgia/athens-clarke-county": {
    facilityName: "Clarke County Jail",
    address: "3015 Lexington Rd, Athens, GA 30605",
    phone: "706-613-3270",
    operatedBy: "Clarke County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Clarke County Sheriff's Office runs the Clarke County Jail at 3015 Lexington Road in Athens. The jail answers at 706-613-3270. The county's online listing shows each person's first charge only, and new bookings appear after a 24-hour delay.",
    contactSourceLabel: "Official inmate mail and telephone page",
    contactSourceUrl: "https://www.accgov.com/1258/Inmate-Mail-Telephone",
    sections: [
      {
        title: "Visitation",
        body: "In-person visits at the jail are for attorneys and other professionals only. Family and friends visit by video through JailATM.com, where you need an account first. Remote video visits cost $3.75 for 15 minutes and run daily from 9 to 11 a.m., 1 to 4 p.m., and 6 to 9 p.m. On-site video visits at the jail are free and follow the inmate's last name: A to J on Tuesdays and Saturdays, K to Z on Wednesdays and Sundays. At on-site video visits, children 12 to 17 need an adult with them and children under 12 cannot visit. New inmates may wait up to 24 hours before they can take a video visit.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.accgov.com/1259/Inmate-Visitation"
      },
      {
        title: "Money and commissary",
        body: "Each inmate can hold up to $200 in a jail account. Cash, credit, or debit deposits are made at the Smart Deposit kiosk in the jail lobby, for a fee. Money orders are no longer accepted, and the jail takes no deposit once the balance reaches $200. Money must arrive by Tuesday at 7 p.m. to be used for that week's commissary.",
        sourceLabel: "Official inmate accounts page",
        sourceUrl: "https://www.accgov.com/1257/Inmate-Accounts"
      },
      {
        title: "Phone and mail",
        body: "Personal letters are scanned and shown to the inmate on a device for 14 days. Send them to JailATM.com - Clarke County Jail, inmate name and inmate number, 925B Peachtree St. NE, Box 2062, Atlanta, GA 30309. Legal mail and official documents go to the jail itself at 3015 Lexington Rd, Athens, GA 30605. Phone accounts are run by Pay Tel: call 1-800-729-8355 or use paytelconnect.com.",
        sourceLabel: "Official inmate mail and telephone page",
        sourceUrl: "https://www.accgov.com/1258/Inmate-Mail-Telephone"
      },
      {
        title: "Bail and court records",
        body: "The county's listing shows each person's first charge only, so someone may face other charges too. First appearance hearings, where bond is considered, are held every day: on weekdays usually at 8:30 a.m. at the Clarke County Courthouse, and on weekends and holidays at the jail. The county site does not explain how to pay a bond; call the jail at 706-613-3270.",
        sourceLabel: "Official current list of inmates page",
        sourceUrl: "https://www.accgov.com/1299/Current-List-of-Inmates-Clarke-County-Ja"
      },
      {
        title: "Public defender",
        body: "Clarke County is in the Western Judicial Circuit, which it shares with Oconee County. The Georgia Public Defender Council's directory data lists the Western Circuit Public Defender at 440 College Avenue, Suite 220, Athens, GA 30601, phone 706-369-6440.",
        sourceLabel: "Georgia Public Defender Council: Find Your Public Defender",
        sourceUrl: "https://gapubdef.org/find-defender"
      }
    ],
    faq: [
      {
        question: "Can I visit someone at the Clarke County Jail in person?",
        answer:
          "No. In-person visits are for attorneys and other professionals. Family and friends use video visits through JailATM.com, free at the jail or $3.75 for 15 minutes from home."
      },
      {
        question: "Where do I send a letter to a Clarke County inmate?",
        answer:
          "JailATM.com - Clarke County Jail, inmate name and inmate number, 925B Peachtree St. NE, Box 2062, Atlanta, GA 30309. Letters are scanned and shown on a device."
      },
      {
        question: "How do I put money on a Clarke County inmate's account?",
        answer:
          "Use the Smart Deposit kiosk in the jail lobby with cash or a card. Money orders are no longer accepted, and accounts top out at $200."
      },
      {
        question: "Why does the roster show only one charge?",
        answer:
          "The county's listing shows each person's first charge only. Call the jail at 706-613-3270 for every charge and bond."
      }
    ]
  },
  "georgia/houston-county": {
    facilityName: "Houston County Detention Center",
    address: "Sheriff's Office: 201 Perry Parkway, Perry, GA 31069",
    phone: "478-218-4900",
    operatedBy: "Houston County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Houston County Sheriff's Office runs the Houston County Detention Center, which opened in 2002 and holds up to 665 men and women aged 17 and older. The Detention Center answers at 478-218-4900.",
    contactSourceLabel: "Official Sheriff page",
    contactSourceUrl: "https://www.houstoncountyga.gov/government/sheriff.cms",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through PayTel. Visitors set up an account at paytel.com and submit a photo and a readable photo ID before they are approved. Inmates can take remote video visits of 20 minutes from their housing units, currently at 30 cents a minute. The lobby video kiosks are out of service for now. Every visit is monitored, and posting pictures or video of a visit ends a visitor's privileges for good. Attorneys and other court personnel visit in person Monday - Friday, 8:00 am to 11:30 am and 1:00 pm to 4:30 pm; any other time needs prior approval. When the lobby kiosks return to service, a lobby visit will be one 30-minute visit per week on the jail's visitation schedule. Inmates and visitors who break the conduct rules can lose visitation for no less than 30 days.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.houstoncountyga.gov/government/detention-center.cms"
      },
      {
        title: "Money and commissary",
        body: "The county site does not explain how to put money on an inmate's account. Call the Detention Center at 478-218-4900 to ask.",
        sourceLabel: "Official Sheriff page",
        sourceUrl: "https://www.houstoncountyga.gov/government/sheriff.cms"
      },
      {
        title: "Phone and mail",
        body: "The county site does not post mail rules for the Detention Center. Call 478-218-4900 before you send anything.",
        sourceLabel: "Official Sheriff page",
        sourceUrl: "https://www.houstoncountyga.gov/government/sheriff.cms"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond, but the county site does not explain how to post bond. Call the Detention Center at 478-218-4900 to ask.",
        sourceLabel: "Official Sheriff page",
        sourceUrl: "https://www.houstoncountyga.gov/government/sheriff.cms"
      },
      {
        title: "Bond payment by phone",
        body: "The Houston County Sheriff's Office does not accept bond payments over the phone, and an inmate cannot be bonded out by phone. The county's inmate search page warns that if someone calls asking for payment to release an inmate, you should not give them money or card information.",
        sourceLabel: "Houston County: Inmate Search",
        sourceUrl: "https://www.houstoncountyga.gov/online-services/inmatesearcheu.cms"
      },
      {
        title: "Public defender",
        body: "Houston County has two public defender offices for adults who cannot afford a lawyer. The State Court office handles misdemeanor and traffic offenses in State Court and check cases in Magistrate Court; call (478) 218-4876 to find out whether you qualify. The Superior Court office handles felony charges and answers at (478) 218-4870, and the Indigent Defense Coordinator at (478) 218-4846 is the contact for finding out whether you qualify in Superior Court. Applicants must meet income guidelines, and neither office gives legal advice by telephone.",
        sourceLabel: "Houston County: Public Defender",
        sourceUrl: "https://www.houstoncountyga.gov/government/public-defender.cms"
      },
      {
        title: "State Court arraignments and filing",
        body: "Houston County State Court posts its arraignment dates by year, with a separate list headed Jail Arraignment Dates. Lists for 2027 and 2028 are on the page, and the court says dates may change for holidays and conferences. Since November 12, 2025, all criminal and civil documents in Superior Court and State Court must be submitted electronically through the Benchmark system at court.houstoncountyga.org/BenchmarkWeb. Incarcerated defendants and pro se defendants may file on paper if they lack access to a computer, and each clerk's office has a public access terminal.",
        sourceLabel: "Houston County: State Court",
        sourceUrl: "https://www.houstoncountyga.gov/government/state-court.cms"
      },
      {
        title: "Medical unit and sentenced inmates",
        body: "The Detention Center has a 24-hour medical unit staffed by full-time nursing personnel, physician's assistants, and dentists, and Correct Health provides mental health services. People sentenced on misdemeanor charges can serve up to one year at the Detention Center. People sentenced to the Georgia Department of Corrections for felonies are held until GDC can receive them.",
        sourceLabel: "Houston County: Detention Center",
        sourceUrl: "https://www.houstoncountyga.gov/government/detention-center.cms"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Houston County Detention Center?",
        answer:
          "By video through PayTel. Set up an account at paytel.com with a photo and a readable photo ID; remote visits last 20 minutes."
      },
      {
        question: "How do I reach the Houston County Detention Center?",
        answer:
          "Call the Detention Center at 478-218-4900. That is also the number to use for questions about inmate money, mail, and posting bond, none of which the county site explains. The Sheriff's Office is at 201 Perry Parkway, Perry, GA 31069."
      },
      {
        question: "How do I find out about bond in Houston County?",
        answer:
          "The roster shows each bond the portal lists. For how to post it, call the Detention Center at 478-218-4900."
      }
    ]
  },
  "georgia/catoosa-county": {
    facilityName: "Catoosa County Jail",
    address: "5842 Highway 41, Ringgold, GA 30736",
    phone: "706-935-2424",
    operatedBy: "Catoosa County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Catoosa County Sheriff's Office runs the Catoosa County Jail next to its office at 5842 Highway 41 in Ringgold. The jail opened in 2002, holds up to 248 men and women, and takes arrests from across the county, including Fort Oglethorpe and Ringgold. The jail lobby is staffed from 8:30 a.m. to 5 p.m. on weekdays; after hours, an intercom under the reception counter reaches the jail control room.",
    contactSourceLabel: "Official jail general information page",
    contactSourceUrl: "https://www.catoosacountysheriff.com/general-information/",
    sections: [
      {
        title: "Visitation",
        body: "Visits run daily from 9:30 a.m. to 9:30 p.m. and last 20 minutes. Sign up on the scheduler in the visitation room or at inmatesales.com. Visits can be cancelled or delayed for security reasons, and breaking the rules posted in the visitation room ends the visit.",
        sourceLabel: "Official jail general information page",
        sourceUrl: "https://www.catoosacountysheriff.com/general-information/"
      },
      {
        title: "Money and commissary",
        body: "The jail does not accept property drop-offs. Inmates order commissary, hygiene items, and clothing from a kiosk in each cell block, and family and friends can order items at team3.inmatecanteen.com to be shipped straight to the inmate. Cash held for an inmate is released only to a bonding company to post bond.",
        sourceLabel: "Official jail general information page",
        sourceUrl: "https://www.catoosacountysheriff.com/general-information/"
      },
      {
        title: "Phone and mail",
        body: "Letters and envelopes are not delivered; only postcards up to 5 by 7 inches are accepted. Inmates can also get paid electronic messages through the jail kiosk, set up at inmatesales.com with a valid email address. Phones in each dorm are on from after breakfast until dinner and again after dinner until 9:30 p.m.; calls are collect or paid from a phone account set up at inmatesales.com. Inmates on disciplinary separation get the phone for one hour per day, at a time set daily.",
        sourceLabel: "Official jail general information page",
        sourceUrl: "https://www.catoosacountysheriff.com/general-information/"
      },
      {
        title: "Bail and court records",
        body: "Bonds and bond conditions are set at First Appearance Hearings, held by video with the Magistrate Judge. The Sheriff's First Appearance Hearings page gives the time as 1:00 p.m. Monday through Friday, and on weekends or other times the judge sets; the jail's general information FAQ says most hearings are at 1:30 pm. Many people cannot bond out before that hearing, and the public can watch it at the Magistrate Courtroom in the Catoosa County Courthouse. Bonds can be posted as a property bond (Georgia property only), through a bonding company approved by the Sheriff, or in cash with exact change; checks and cards are not accepted. Every bond also needs a $20 state fee paid in cash. For a property bond on Catoosa County property, the net worth must be double the bond amount and the taxes paid up to date, and the Sheriff's Office checks the value itself. Georgia property in another county is handled at that county's Sheriff's Office. After a bond is posted there is no set time for release. Someone who signed a property bond can surrender the defendant only if that person is in the Catoosa jail or is brought there; the jail has a bond surrender form. When a bonding company surrenders a bond, the person who paid gets no money back unless the company agrees. The jail does not set or give out court dates: for state or county charges they come from the District Attorney's office at (706) 965-9055 or the State Solicitor at (706) 965-4477, and for an arrest by a city officer from that city's court.",
        sourceLabel: "Official jail general information and First Appearance Hearings pages",
        sourceUrl: "https://www.catoosacountysheriff.com/general-information/"
      },
      {
        title: "Medication and property",
        body: "Medication for an inmate must be dropped off to medical staff between 7 am and 7 pm, in the prescribed bottle with the inmate's name on it. Medication older than 30 days, or a prescription that has not been filled, is refused. Items an inmate had at arrest are released only when keeping them causes a hardship for the family, and the inmate must request that exception through the kiosk. When an inmate is sent to another facility, only the person the inmate designates may collect the property left behind, and property not collected after thirty (30) days is destroyed.",
        sourceLabel: "Catoosa County Sheriff's Office: Jail General Information",
        sourceUrl: "https://www.catoosacountysheriff.com/general-information/"
      },
      {
        title: "Power of attorney, furloughs, and impounded vehicles",
        body: "The jail notarizes a power of attorney for an inmate only for care of children and guardianship. It does not authorize furloughs; a request must go through the inmate's attorney. To find an impounded vehicle, call the Dispatch center at (706) 935-2323. Jail records are requested through the Open Records Request link on the Sheriff's website, under Submit a Request and the Sheriff's Office Records tab.",
        sourceLabel: "Catoosa County Sheriff's Office: Jail General Information",
        sourceUrl: "https://www.catoosacountysheriff.com/general-information/"
      },
      {
        title: "Court clerk",
        body: "The Clerk of Superior Court for Catoosa County manages the Superior, State, and Juvenile courts from 875 Lafayette Street, Ringgold, GA 30736. The office answers at (706) 935-4231 and is open Monday through Friday 8:30am - 5:00pm, excluding legal holidays and mandatory training hours.",
        sourceLabel: "GSCCCA clerk directory: Catoosa County",
        sourceUrl: "https://www.gsccca.org/clerks/clerk-results?cid=23"
      },
      {
        title: "Public defender",
        body: "Catoosa County is in the Lookout Mountain Judicial Circuit. The Georgia Public Defender Council's directory data lists the circuit's Catoosa County office at 875 LaFayette Street, Ringgold, GA 30736, phone 706-935-3400, and the main circuit office at 101 Napier Street, LaFayette, GA 30739, phone 706-638-3290.",
        sourceLabel: "Georgia Public Defender Council: Find Your Public Defender",
        sourceUrl: "https://gapubdef.org/find-defender"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Catoosa County Jail?",
        answer:
          "Daily from 9:30 a.m. to 9:30 p.m., for 20 minutes. Sign up on the scheduler in the visitation room or at inmatesales.com."
      },
      {
        question: "Can I send a letter to a Catoosa County inmate?",
        answer:
          "Only postcards up to 5 by 7 inches are accepted; letters and envelopes are not delivered. Electronic messages can be sent through inmatesales.com."
      },
      {
        question: "How do I post bond at the Catoosa County Jail?",
        answer:
          "With a Georgia property bond, an approved bonding company, or exact cash, plus a $20 state fee in cash. Bonds are set at the First Appearance Hearing."
      }
    ]
  },
  "georgia/toombs-county": {
    facilityName: "Charles Durst Detention Center",
    address: "357 N.W. Broad St, Lyons, GA 30436",
    phone: "912-526-1002, ext. 24",
    operatedBy: "Toombs County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Toombs County Sheriff's Office runs the Charles Durst Detention Center, a 220-bed jail in the Sheriff's Office complex at 357 N.W. Broad Street in Lyons. It holds people arrested by the Sheriff's Office, the Lyons and Vidalia police, and state agencies in the county. Detention Center administration answers at 912-526-1002, ext. 24, and non-emergency dispatch at 912-526-9292.",
    contactSourceLabel: "Official Sheriff's contact page",
    contactSourceUrl: "https://www.toombscosheriff.org/contact-us/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through Jail ATM and are started by the visitor; the inmate needs your email address to reach you. Remote visits from a phone or computer are allowed any day from 7 a.m. to 11 p.m. while the inmate's kiosk is free. Free on-site visits from the lobby kiosks are on Tuesday and Friday from 3 to 5 p.m. and Wednesday from 9 to 11 a.m., must be booked a day ahead by calling Correct Solutions at 1-877-618-3516, and are cancelled for court conflicts and holidays. Special religious or legal visits are set up by emailing the jail through the Send us a message link on the Helpful Information page.",
        sourceLabel: "Official Detention Center helpful information page",
        sourceUrl: "https://www.toombscosheriff.org/divisions/detention-center/helpful-information/"
      },
      {
        title: "Money and commissary",
        body: "Money can be deposited online, at the kiosk in the jail lobby during business hours, or at the night lobby kiosk at the front of the building after hours. Money orders made out to the inmate can be mailed to 357 NW Broad St., Lyons, GA 30436 and are posted within 48 business hours. A care package can be ordered once a week.",
        sourceLabel: "Official ways to send money page",
        sourceUrl:
          "https://www.toombscosheriff.org/divisions/detention-center/ways-to-send-money-online/"
      },
      {
        title: "Phone and mail",
        body: "Family can set up a phone account at csgpay.com to receive calls, or inmates can pay for calls from their jail funds. The Sheriff's site does not post mail rules; call the Detention Center at 912-526-1002, ext. 24, before sending a letter.",
        sourceLabel: "Official Detention Center helpful information page",
        sourceUrl: "https://www.toombscosheriff.org/divisions/detention-center/helpful-information/"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond, and the Sheriff's site keeps a list of approved bonding companies. For how to post bond, call the Detention Center at 912-526-1002, ext. 24.",
        sourceLabel: "Official Detention Center helpful information page",
        sourceUrl: "https://www.toombscosheriff.org/divisions/detention-center/helpful-information/"
      },
      {
        title: "Front office, kiosks, and property",
        body: "The Detention Center's family resource guide gives the Front Office hours as Monday to Friday, 8am-5pm. On the general assistance line, 912-526-1002, option 1 is the Front Office and option 3 is Records. The Front Office Lobby kiosk takes deposits 8a-5p Monday - Friday. The after-hours lobby, inside the secured door at the front of the facility, is open 7 days a week outside business hours, and you ring the buzzer for entry. The jail does not accept drop-offs at the front office; inmates buy underclothes on store call. An inmate can release personal property within 8 business days of intake by filling out a Property Release on the kiosk in the cell. The person collecting it needs proper identification, and clothing is not released.",
        sourceLabel:
          "Toombs County Sheriff: Detention Center Inmate Family & Friend Resource Guide (brochure as of 2-14-25)",
        sourceUrl:
          "https://www.toombscosheriff.org/wp-content/uploads/2025/02/TCDC-Brochure-as-of-2-14-25.docx"
      },
      {
        title: "Messages through Inmate Inbox",
        body: "Inmate Inbox, at inmateinbox.com, carries emails and photos between an inmate and family. The jail's guide puts the cost of a message at approximately the cost of a stamp, with photos at an added fee. Correct Solutions, the phone and video visitation provider, handles call quality problems directly at 1-877-618-3516.",
        sourceLabel:
          "Toombs County Sheriff: Detention Center Inmate Family & Friend Resource Guide (brochure as of 2-14-25)",
        sourceUrl:
          "https://www.toombscosheriff.org/wp-content/uploads/2025/02/TCDC-Brochure-as-of-2-14-25.docx"
      },
      {
        title: "Bonding companies and bonds over $15,000",
        body: "Bonds over $15,000, transfer bonds included, must be approved during business hours. To start the approval, contact the front office Monday-Friday, 9am to 4pm, with the property address, verification of ownership, and willingness to sign a lien on the property for the amount of the bond. The approved bonding companies, on a list updated 10-09-2024, are All Out Bail Bonds (912-403-3050), Georgia Girl Bail Bonds at 334 NW Broad St in Lyons (912-526-3733), Gonzalez Bonding (912-557-4712), and Jail Break Bonding (912-237-1299).",
        sourceLabel:
          "Toombs County Sheriff: Detention Center Inmate Family & Friend Resource Guide (brochure as of 2-14-25)",
        sourceUrl:
          "https://www.toombscosheriff.org/wp-content/uploads/2025/02/TCDC-Brochure-as-of-2-14-25.docx"
      },
      {
        title: "After release",
        body: "Someone released after hours collects the money left on their jail account at the front office during business hours, and it is paid as a debit card. A store-call order already placed cannot be cancelled; it can be picked up the following Wednesday or Monday at the Front Office during business hours. A person released on felony charges gets the court date by mail and should update their address with the Clerk of Court if it differs from the bond paperwork.",
        sourceLabel: "Toombs County Sheriff: What Happens After My Family Member Gets Out Of Jail?",
        sourceUrl:
          "https://www.toombscosheriff.org/divisions/detention-center/what-happens-after-my-family-member-gets-out-of-jail/"
      },
      {
        title: "Victim notification",
        body: "The Toombs County Detention Center uses Georgia VINE to report offender custody status. Registration is free, confidential, and open to anyone at vinelink.com, and the VINE mobile app sends a notification when an inmate is released or transferred. VINE support answers at (833) 216-6670.",
        sourceLabel: "Toombs County Sheriff: VINE - Victim Notification System",
        sourceUrl: "https://www.toombscosheriff.org/vine-victim-notification-system/"
      },
      {
        title: "Court clerk",
        body: "The Clerk of Superior Court for Toombs County manages the Superior, State, Juvenile, and Magistrate courts at 100 Courthouse Sq., Lyons, GA 30436. The office answers at (912) 526-3501 and is open 8:30am - 5:00pm, Monday - Friday.",
        sourceLabel: "GSCCCA clerk directory: Toombs County",
        sourceUrl: "https://www.gsccca.org/clerks/clerk-results?cid=138"
      },
      {
        title: "State Court, Magistrate, and probation numbers",
        body: "The Detention Center's agency list gives Toombs County State Court at 912-526-3803 and the Magistrate at 912-526-8984. For probation or parole, it lists DCS at 478-289-2409.",
        sourceLabel: "Toombs County Sheriff: Other Agency Resources",
        sourceUrl:
          "https://www.toombscosheriff.org/divisions/detention-center/other-agency-resources/"
      },
      {
        title: "Public defender",
        body: "Toombs County is in the Middle Judicial Circuit. The Georgia Public Defender Council's directory data lists the circuit's Toombs County office at 360 Bulldog Road, Suite A, Lyons, GA 30436, phone 912-526-9405, and the main office at 120 North Main Street, Swainsboro, GA 30401, phone 478-237-9014.",
        sourceLabel: "Georgia Public Defender Council: Find Your Public Defender",
        sourceUrl: "https://gapubdef.org/find-defender"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Toombs County jail?",
        answer:
          "Remote video visits any day from 7 a.m. to 11 p.m.; free on-site visits Tuesday and Friday 3 to 5 p.m. and Wednesday 9 to 11 a.m., booked a day ahead."
      },
      {
        question: "How do I send money to a Toombs County inmate?",
        answer:
          "Online, at the lobby kiosks, or by mailing a money order made out to the inmate to 357 NW Broad St., Lyons, GA 30436."
      },
      {
        question: "How do I reach the Toombs County Detention Center?",
        answer: "Call Detention Center administration at 912-526-1002, ext. 24."
      }
    ]
  },
  "south-carolina/anderson-county": {
    facilityName: "Anderson County Detention Center",
    address: "1009 David Lee Coffee Place, Anderson, SC 29625",
    phone: "864-260-4201",
    operatedBy: "Anderson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Anderson County Sheriff's Office Detention Division runs the county detention center, which holds about 400 people on an average day and takes in about 4,500 new arrests a year. The division also handles courthouse security and transport. For general information about the detention center, call 864-260-4201 or email DetentionCenterInfo@andersonsheriff.com.",
    contactSourceLabel: "Official Detention Bureau page",
    contactSourceUrl: "https://www.andersonsheriff.org/copy-of-detention-bureau",
    sections: [
      {
        title: "Visitation",
        body: "Each inmate gets one 30-minute visit a week, so visits have to be arranged between the inmate and family. Only the up to ten people on the inmate's visitation list, set at intake and changeable every 90 days, can visit, and a visitor who arrives after the slot has passed is turned away. Adults need photo ID and can be searched; bags, phones, cameras, and weapons are not allowed, and revealing clothing ends the visit. For visitation problems, call 864-260-4363. Visitors entering the facility can be pat-down searched; a visitor may refuse, but refusing ends visiting privileges for that day. Children must be kept under supervision during the visit.",
        sourceLabel: "Official visitor information page",
        sourceUrl: "https://www.andersonsheriff.org/visitor-info"
      },
      {
        title: "Money and commissary",
        body: "Money for an inmate's commissary account can be added online through McDaniel Supply Company with the inmate's name and ID number, for a fee from $3.95 (up to $25) to $10.95 (up to $300). Money orders mailed to the detention center on the inmate's behalf are also accepted. The online fee is $3.95 for $10.00-$25.00, $6.95 for $25.01-$100.00, $8.95 for $100.01-$200.00, and $10.95 for $200.01-$300.00. A money order goes directly to the detention center with no other correspondence in the envelope; the Greensboro mail processing center does not take money orders, cash, or personal checks.",
        sourceLabel: "Official visitor information page",
        sourceUrl: "https://www.andersonsheriff.org/visitor-info"
      },
      {
        title: "Phone and mail",
        body: "Personal mail is scanned and must be sent to Anderson County Sheriff's Office Detention Center, SC, PO Box 18247, Greensboro, NC 27419, with Facility ID 5005, the detainee's name and ID number, and a full return address; personal mail sent to the jail itself is returned. Calls and messages are the fastest way to reach a detainee and are set up at paytelconnect.com. Each envelope can hold 10 pages or less, no larger than 8.5 by 11 inches, and may include photos, drawings, or greeting cards; Polaroid photos, glitter, glue, and tape are not allowed. The paper mail is destroyed after scanning, so originals of important documents should not be sent. Legal mail is the only mail accepted at the jail: mark the envelope Legal Mail and address it to Anderson County Sheriff's Office Detention Center, the detainee's full name, 1009 David Lee Coffee Place, Anderson, SC 29625. Books, magazines, and newspapers are not accepted at the mail processing center. A photo sent through the Pay Tel Connect app costs the sender $0.25 once approved. After release, a former detainee can ask for digital copies of scanned mail by emailing releasedinmatemail@andersonsheriff.com with the facility name, their name and ID number, and an email address for the download link.",
        sourceLabel: "Official visitor information page",
        sourceUrl: "https://www.andersonsheriff.org/visitor-info"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond. The county does not explain how to pay a bond, so call the detention center at 864-260-4201 to ask. Bond Court times and contacts are in this guide under Bond Court.",
        sourceLabel: "Official Detention Bureau page",
        sourceUrl: "https://www.andersonsheriff.org/copy-of-detention-bureau"
      },
      {
        title: "Bond Court",
        body: "Anderson County Bond Court is at 2404 North Main Street, Anderson, SC 29621, phone 864.231.3119. The county lists its bonding hours as daily at 6:30 am and 4:00 pm. The Summary Court at that address lists a criminal bond court on Tuesday at 9 am. Three outlying summary courts list their own: Belton on Tuesday at 9:00 am, Williamston on Wednesday at 10:00 am, and Powdersville-Piedmont on Tuesday or Wednesday at 2:00 pm. The Honea Path Magistrate's office is closed until further notice, and the county says its cases will be rescheduled and notifications sent.",
        sourceLabel: "Anderson County: Magistrates",
        sourceUrl: "https://www.andersoncountysc.org/departments-a-z/magistrates/"
      },
      {
        title: "Public defender",
        body: "The 10th Judicial Circuit Public Defender serves Anderson and Oconee counties from 500 S. McDuffie St., Anderson SC 29624, phone (864) 260-4048, Monday to Friday, 8:30 a.m. to 5:00 p.m. For someone in jail, the office's jail coordinator usually visits within 48 hours of arrest to ask whether they want an attorney appointed. Someone out on bond with pending charges applies in person at the Clerk of Court office in the main courthouse, 100 South Main St, Anderson, with copies of all warrants, tickets, and citations and proof of income. The Clerk's office charges a non-refundable $40 fee to apply.",
        sourceLabel: "Anderson County: Public Defender",
        sourceUrl: "https://www.andersoncountysc.org/departments-a-z/public-defender/"
      },
      {
        title: "Clerk of Court",
        body: "The state court directory lists the Anderson County Clerk of Court at Post Office Box 8002, Anderson, SC 29622, office (864) 260-4053. The Anderson County Courthouse is at 100 South Main Street, Anderson, SC 29624, in the 10th Judicial Circuit.",
        sourceLabel: "South Carolina Judicial Branch: Courthouse Search - Anderson County",
        sourceUrl: "https://www.sccourts.org/courts/courthouse-search/anderson/"
      },
      {
        title: "Victim services",
        body: "Sheriff's Office Victim Services is at 1019 David Lee Coffee Place, Anderson, SC 29625, phone (864) 260-1067. The same page lists the 10th Judicial Circuit Solicitor's Office at 100 South Main Street, (864) 260-4046, and Summary Court for restraining orders at 2404 North Main Street, (864) 260-4055.",
        sourceLabel: "Anderson County Sheriff's Office: Victim Services",
        sourceUrl: "https://www.andersonsheriff.org/victim-services"
      }
    ],
    faq: [
      {
        question: "How often can I visit someone at the Anderson County Detention Center?",
        answer:
          "Once a week for 30 minutes, and only if you are on the inmate's visitation list of up to ten people."
      },
      {
        question: "Where do I send a letter to an Anderson County detainee?",
        answer:
          "Anderson County Sheriff's Office Detention Center, SC, PO Box 18247, Greensboro, NC 27419, with Facility ID 5005 and the detainee's name and ID number."
      },
      {
        question: "How do I put money on an Anderson County inmate's account?",
        answer:
          "Online through McDaniel Supply Company with the inmate's name and ID number, or by mailing a money order to the detention center."
      }
    ]
  },
  "south-carolina/pickens-county": {
    facilityName: "Pickens County Detention Center",
    address: "701 South Catherine Street, Pickens, SC 29671",
    phone: "864-898-5500",
    operatedBy: "Pickens County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Pickens County Sheriff's Office runs the Pickens County Detention Center at 701 South Catherine Street in Pickens, which opened in 2019 and holds up to 363 people. It holds people arrested by the Sheriff's Office, the police in Central, Clemson, Easley, Liberty, and Pickens, Clemson University police, the Highway Patrol, SLED, and SCDNR. The Sheriff's Office non-emergency line is 864-898-5500.",
    contactSourceLabel: "Official Detention and Judicial Services page",
    contactSourceUrl:
      "https://pickenssheriff.com/divisions/detention__judicial_services_division/index.php",
    sections: [
      {
        title: "Visitation",
        body: "Public visits are by video, Monday to Friday from 8 a.m. to 4 p.m., with none scheduled after 3:40 p.m., and each inmate can have two a day. Book at least 24 hours ahead with a Securus account, or on the lobby kiosk during those hours; you get a PIN you need for the visit. Visits from home also go through Securus, need a photo of your driver's license, and cost a fee. For visitation problems, call 864-898-1434.",
        sourceLabel: "Official visitation policy and at-home visitation pages",
        sourceUrl:
          "https://pickenssheriff.com/divisions/detention__judicial_services_division/visitation_policy.php"
      },
      {
        title: "Money and commissary",
        body: "Money can be added at the banking kiosk in the detention center lobby with cash or a card (you need the inmate's MNI number, kept in a notebook beside the kiosk), online through GovPayNow with facility code 5500, or by mailing a U.S. Postal money order. The jail accepts no property for inmates except prescribed medication, and books must come straight from the publisher.",
        sourceLabel: "Official detention FAQ page",
        sourceUrl:
          "https://pickenssheriff.com/divisions/detention__judicial_services_division/faq.php"
      },
      {
        title: "Phone and mail",
        body: "Inmates call collect through Securus or with phone cards bought from commissary. The jail lists legal mail, publications sent by a publisher or authorized retailer, and money orders as the mail it accepts, addressed with your full name and address, the inmate's full name, ID number, and housing unit, and Pickens County Detention, 701 S. Catherine St., Pickens, SC 29671. Call 864-898-5500 before sending a personal letter.",
        sourceLabel: "Official contacting inmates page",
        sourceUrl:
          "https://pickenssheriff.com/divisions/detention__judicial_services_division/contacting_inmates.php"
      },
      {
        title: "Bail and court records",
        body: "Magistrates set bonds at 9 a.m. and 4 p.m., seven days a week, and arraigned inmates who are eligible are released at those times. Someone charged by a city police department is taken back to that city's recorder to finish their paperwork.",
        sourceLabel: "Official detention FAQ page",
        sourceUrl:
          "https://pickenssheriff.com/divisions/detention__judicial_services_division/faq.php"
      },
      {
        title: "Bond Court, clerk, and city courts",
        body: "The state court directory lists Pickens County Bond Court at 310 West Main Street, Liberty, SC 29657-1022, office (864) 898-5551, the address and phone it also gives for the Liberty Summary Court. It lists the Pickens County Clerk of Court at PO Box 215, Pickens, SC 29671-0215, office (864) 898-5857, and the Pickens County Courthouse at 214 E. Main Street, Pickens, SC 29671, in the 13th Judicial Circuit. Its municipal court listings are Central, 1067 West Main Street, (864) 639-6381; Clemson, 1250 Tiger Boulevard, Suite 3, (864) 653-2045; Clemson University, 191 Old Greenville Highway, (864) 656-5258; and Easley, 220 North West Main Street, (864) 855-7915.",
        sourceLabel: "South Carolina Judicial Branch: Courthouse Search - Pickens County",
        sourceUrl: "https://www.sccourts.org/courts/courthouse-search/pickens/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Pickens County Detention Center?",
        answer:
          "By video, Monday to Friday from 8 a.m. to 4 p.m., booked at least 24 hours ahead through Securus."
      },
      {
        question: "When is bond set in Pickens County?",
        answer: "Magistrates set bonds at 9 a.m. and 4 p.m., seven days a week."
      },
      {
        question: "How do I put money on a Pickens County inmate's account?",
        answer:
          "At the lobby kiosk with cash or a card, online through GovPayNow with facility code 5500, or with a U.S. Postal money order by mail."
      }
    ]
  },
  "south-carolina/oconee-county": {
    facilityName: "Oconee County Detention Center",
    address: "300 South Church St, Walhalla, SC 29691",
    phone: "864-638-4228",
    operatedBy: "Oconee County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Oconee County Sheriff's Office runs the Oconee County Detention Center at 300 South Church Street in Walhalla, the same address as the Sheriff's Office. The detention center answers at 864-638-4228, and its administrative office at 864-638-4105.",
    contactSourceLabel: "Official Sheriff's contact page",
    contactSourceUrl: "https://www.oconeelaw.com/contactus",
    sections: [
      {
        title: "Visitation",
        body: "Visits and phone service are run by Encartele and are booked only online, through the Cidnet visitor site. On-site visits are free, last 30 minutes, and are allowed twice a week; anyone entering the visitation area must wear a mask. Remote video visits from a phone, tablet, or computer also last 30 minutes, and there is no weekly limit on how many a visitor pays for.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.oconeelaw.com/jail"
      },
      {
        title: "Money and commissary",
        body: "Money can be added at the kiosk at the detention center's front entrance with cash or a card, for a fee, or online through the Jail Pack Store. Money orders by mail are accepted only from family and friends who live outside South Carolina; the envelope needs the inmate's name and a return address. Commissary from McDaniel Supply Company is delivered on Fridays, and family can also order snack packs to be sent to an inmate.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.oconeelaw.com/jail"
      },
      {
        title: "Phone and mail",
        body: "Inmates can receive letters, cards, and postcards addressed to the inmate's name, Oconee County Detention Center, 300 S Church St, Walhalla SC 29691; only some inmates may receive photos. Phone accounts can be funded at the lobby kiosk, online, or through Encartele at 888-984-1903.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.oconeelaw.com/jail"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond, but the Sheriff's site does not explain how to post bond. Call the detention center at 864-638-4228 to ask.",
        sourceLabel: "Official Sheriff's contact page",
        sourceUrl: "https://www.oconeelaw.com/contactus"
      },
      {
        title: "Bond Court and magistrates",
        body: "The state court directory lists Oconee County Bond Court at the Oconee Detention Center, 300 South Church Street, Walhalla, SC 29691-2126, office (864) 638-4633, with a mailing address of 208 Booker Drive, Walhalla, SC 29691-2278. The county's magistrates are in Walhalla at 208 Booker Drive, (864) 638-4125; in Seneca at 207 East North 1st Street, Suite A, (864) 888-1460; and in Westminster at 1606 East Main Street, (864) 647-5998.",
        sourceLabel: "South Carolina Judicial Branch: Courthouse Search - Oconee County",
        sourceUrl: "https://www.sccourts.org/courts/courthouse-search/oconee/"
      },
      {
        title: "Clerk of Court",
        body: "The Oconee County Clerk of Court is at 205 W Main St., Walhalla, SC 29691, open Monday - Friday, 8:30AM - 5:00PM. The office phone is 864-638-4280.",
        sourceLabel: "Oconee County: Clerk of Court",
        sourceUrl: "https://oconeesc.com/departments/clerk-of-court"
      },
      {
        title: "Public defender",
        body: "Oconee County shares the 10th Judicial Circuit Public Defender with Anderson County; the office phone is (864) 260-4048. The office says it is not appointed to cases in any municipality in Oconee County at this time. A person charged in a city court there should appear at the hearing and ask that court to appoint an attorney.",
        sourceLabel: "Anderson County: Public Defender (10th Judicial Circuit)",
        sourceUrl: "https://www.andersoncountysc.org/departments-a-z/public-defender/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Oconee County Detention Center?",
        answer:
          "Book online through the Cidnet visitor site. On-site visits are free, last 30 minutes, and are allowed twice a week; remote video visits are paid."
      },
      {
        question: "Where do I send a letter to an Oconee County inmate?",
        answer: "Inmate name, Oconee County Detention Center, 300 S Church St, Walhalla SC 29691."
      },
      {
        question: "How do I put money on an Oconee County inmate's account?",
        answer:
          "At the front-entrance kiosk with cash or a card, or online through the Jail Pack Store. Mailed money orders are accepted only from senders outside South Carolina."
      }
    ]
  },
  "south-carolina/laurens-county": {
    facilityName: "Johnson Detention Center",
    address: "154 Templeton Rd, Laurens, SC 29360",
    phone: "864-683-4055",
    operatedBy: "Laurens County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Laurens County Sheriff's Office runs the Johnson Detention Center at 154 Templeton Road in Laurens. The detention center answers at 864-683-4055, booking at 864-683-4783, and the visitation office at 864-683-4785.",
    contactSourceLabel: "Official jail information page",
    contactSourceUrl: "https://www.laurenscountysheriff.org/jail-info",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video, either from home or on a kiosk at the detention center, from 8 to 10:30 a.m. and 1 to 3:30 p.m., during the inmate's recreation time. Every visit must be set up at least 24 hours ahead through Combined Public Communications at 1-877-570-4268, the Inmate Sales app, or cpcjail.com. Visits are monitored and recorded; inmates on disciplinary status cannot visit, and people listed as victims cannot visit. For questions, call 864-683-4785. An off-site visit needs a smartphone or a personal computer with video capability.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.laurenscountysheriff.org/jail-info"
      },
      {
        title: "Money and commissary",
        body: "Canteen accounts are run by McDaniel Supply through mcdanielsupplyco.net or jailpackstore.com, or by phone at 912-427-9022. Money can also be added at the kiosk in the detention center lobby or by mailing a money order with the inmate's name on it. Canteen is delivered on Mondays and Thursdays.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.laurenscountysheriff.org/jail-info"
      },
      {
        title: "Phone and mail",
        body: "Inmates can receive postcards only; letters in envelopes and packages are not accepted. Address postcards to the inmate's name, Laurens County Detention Center, PO Box 329, Laurens, SC 29360.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.laurenscountysheriff.org/jail-info"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond. On weekends and county holidays, bond court is held at 9 a.m. only. For bond questions, call the detention center at 864-683-4055.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.laurenscountysheriff.org/jail-info"
      },
      {
        title: "Bond Court, magistrate, and clerk",
        body: "The state court directory lists Laurens County Bond Court at 154 Templeton Road, Laurens, SC 29360-4002, the detention center's street address, office (864) 683-4485. Clinton has a municipal bond court of its own at 211 North Broad Street, Clinton, SC 29325-2303, office (864) 833-7500. The Laurens Township Magistrate is at 100 Hillcrest Square, Laurens, SC 29360-2340, office (864) 681-5689. The Clerk of Court is listed at PO Box 287, Laurens, SC 29360-0287, office (864) 984-3538, and the Laurens County Courthouse at 100 Hillcrest Square, Suite B, Laurens, SC 29360, in the 8th Judicial Circuit.",
        sourceLabel: "South Carolina Judicial Branch: Courthouse Search - Laurens County",
        sourceUrl: "https://www.sccourts.org/courts/courthouse-search/laurens/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Laurens County jail?",
        answer:
          "By video from 8 to 10:30 a.m. and 1 to 3:30 p.m., booked at least 24 hours ahead through Combined Public Communications."
      },
      {
        question: "Can I send a letter to a Laurens County inmate?",
        answer:
          "Only postcards are accepted, addressed to the inmate's name, Laurens County Detention Center, PO Box 329, Laurens, SC 29360."
      },
      {
        question: "When is bond court in Laurens County?",
        answer: "On weekends and county holidays, bond court is held at 9 a.m. only."
      }
    ]
  },
  "south-carolina/union-county": {
    facilityName: "Union County Detention Center",
    address: "1657 Jonesville Highway, Union, SC 29379",
    phone: "864-429-2818",
    operatedBy: "Union County Detention Center",
    reviewedAt: "January 2, 2027",
    overview:
      "Union County runs the Union County Detention Center at 1657 Jonesville Highway in Union. Its pretrial and work camp divisions hold about 100 people on average: people awaiting trial, people serving sentences of 90 days or less from the Summary and General Sessions courts, Family Court sentences, and up to 20 state inmates who work while serving their sentence. The detention center director answers at 864-429-2818.",
    contactSourceLabel: "Official Detention Center page",
    contactSourceUrl: "https://gearupunionsc.com/departments/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "County-sentenced and pretrial inmates are visited by video, from home or on site. Visits are not booked at the detention center; set them up with a CIDNET account at customer.cidnet.net or by calling 888-984-1903. State inmates have visitation on Saturdays from noon to 3 p.m. A victim or co-defendant in the inmate's case cannot visit or send mail, and visits can be cancelled or shortened for safety.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://gearupunionsc.com/departments/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Orders and deposits to an inmate's account go through McDaniel's Supply at jailpackstore.com or 800-822-9388.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://gearupunionsc.com/departments/detention-center"
      },
      {
        title: "Phone and mail",
        body: "The phone system is also run through CIDNET (customer.cidnet.net or 888-984-1903). All incoming mail is inspected before it is delivered, and mail is not limited without clear cause. The county page does not give a mailing format; call 864-429-2818 before sending.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://gearupunionsc.com/departments/detention-center"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond, but the county page does not explain how to post bond. Call the detention center at 864-429-2818 to ask.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://gearupunionsc.com/departments/detention-center"
      },
      {
        title: "Bond Court, magistrate, and clerk",
        body: "The state court directory lists Union County Bond Court and the Union Magistrate at the Union County Courthouse, 210 West Main Street, Union, SC 29379-2215, office (864) 429-1648. It lists the Union County Clerk of Court at PO Box 703, Union, SC 29379-0703, office (864) 429-1630. City charges go to municipal courts: the City of Union's at 215 Thompson Blvd., Union, SC 29379-2266, office (864) 429-1713, and Jonesville's at 131 North Main Street, office (864) 674-5746. Union County is in the 16th Judicial Circuit.",
        sourceLabel: "South Carolina Judicial Branch: Courthouse Search - Union County",
        sourceUrl: "https://www.sccourts.org/courts/courthouse-search/union/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Union County Detention Center?",
        answer:
          "By video, booked through CIDNET at customer.cidnet.net or 888-984-1903; visits are not scheduled at the detention center."
      },
      {
        question: "How do I put money on a Union County inmate's account?",
        answer: "Through McDaniel's Supply at jailpackstore.com or 800-822-9388."
      },
      {
        question: "How do I reach the Union County Detention Center?",
        answer:
          "The detention center director answers at 864-429-2818, and the building is at 1657 Jonesville Highway in Union. Video visits and phone service are not arranged through that number; those go through CIDNET at 888-984-1903."
      }
    ]
  },
  "south-carolina/colleton-county": {
    facilityName: "Colleton County Detention Center",
    address: "22 Klein St., Walterboro, SC 29488",
    phone: "843-549-5742",
    operatedBy: "Colleton County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Colleton County Sheriff's Office runs the county detention center at 22 Klein Street in Walterboro. The detention center answers at 843-549-5742.",
    contactSourceLabel: "Official Sheriff's divisions page",
    contactSourceUrl: "https://www.colletoncounty.org/sheriffs-office/sheriffs-divisions",
    sections: [
      {
        title: "Visitation",
        body: "Family and friends visit by video, scheduled through the video visitation link on the Sheriff's divisions page, which opens the vendor site smartjailmail.com. The page's link labelled CCSO Detention Center rules and procedures opens that vendor site too, and the county page itself carries no rules text. Attorneys schedule visits through SmartCommunications or by calling 843-549-5742.",
        sourceLabel: "Official Sheriff's divisions page",
        sourceUrl: "https://www.colletoncounty.org/sheriffs-office/sheriffs-divisions"
      },
      {
        title: "Money and commissary",
        body: "Cash, credit cards, or debit cards can be put on an inmate's account at the kiosk in the lobby at 22 Klein St., open 8 a.m. to 5 p.m. on weekdays and 7:30 to 9 a.m. and 5:30 to 7 p.m. on weekends and holidays. Money can also be sent online by card through McDaniel Supply Company.",
        sourceLabel: "Official Sheriff's divisions page",
        sourceUrl: "https://www.colletoncounty.org/sheriffs-office/sheriffs-divisions"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's page does not give mail or phone rules for inmates. Call the detention center at 843-549-5742 before sending anything.",
        sourceLabel: "Official Sheriff's divisions page",
        sourceUrl: "https://www.colletoncounty.org/sheriffs-office/sheriffs-divisions"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge or warrant with its bond, but the Sheriff's page does not explain how to post bond. Call the detention center at 843-549-5742 to ask.",
        sourceLabel: "Official Sheriff's divisions page",
        sourceUrl: "https://www.colletoncounty.org/sheriffs-office/sheriffs-divisions"
      },
      {
        title: "Bond hearings",
        body: "Colleton County Magistrate's Court holds bond hearings twice a day: in the morning between 9:00 am and 10:30 am and in the afternoon between 3:00 pm and 4:30 pm. Hearings at other times happen only in rare circumstances. The court says to contact the Detention Center at (843) 549-5742 to verify bond hearing times. The Magistrate's Court is at 40 Klein Street, in the Jessie D. Padgett Building, open Monday - Friday 8AM - 5PM, and its Criminal/Traffic Jail Bond Clerk is at 843-549-1140, extension 6953. Cases can be looked up on the SC Judicial Department's Public Index by choosing Colleton County.",
        sourceLabel: "Colleton County: Magistrate",
        sourceUrl: "https://www.colletoncounty.org/magistrate"
      },
      {
        title: "Clerk of Court and General Sessions",
        body: "The Colleton County Clerk of Court's office keeps the records of criminal cases heard in General Sessions court, including sentence sheets, arrest warrants, bonds, and indictments. The office is at 101 Hampton Street, Walterboro, SC 29488, open Monday - Friday 8:00AM-5:00PM, phone 843-549-5791. General Sessions fines are paid there in cash or by money order; personal checks are not accepted. Scheduling of General Sessions Court is handled by the Solicitor's Office.",
        sourceLabel: "Colleton County: Clerk of Court",
        sourceUrl: "https://www.colletoncounty.org/clerk-court"
      }
    ],
    faq: [
      {
        question: "How do I put money on a Colleton County inmate's account?",
        answer:
          "At the lobby kiosk at 22 Klein St. in Walterboro with cash or a card, or online through McDaniel Supply Company."
      },
      {
        question: "How do I reach the Colleton County Detention Center?",
        answer:
          "Call the detention center at 843-549-5742; it is at 22 Klein St. in Walterboro. Use that number before sending mail or to ask about bond, since the Sheriff's page covers neither. Attorneys can call it to schedule visits."
      }
    ]
  },
  "ohio/clermont-county": {
    facilityName: "Clermont County Jail",
    address: "4700 East Filager Road, Batavia, OH 45103",
    phone: "513-732-7500",
    operatedBy: "Clermont County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Clermont County Sheriff's Office runs the county jail at 4700 East Filager Road in Batavia, next to the Municipal Courthouse and the Sheriff's Office. The jail answers at 513-732-7500.",
    contactSourceLabel: "Official Corrections FAQ",
    contactSourceUrl: "https://clermontsheriff.org/corrections-frequently-asked-questions",
    sections: [
      {
        title: "Visitation",
        body: "There is no open visitation. Visit days depend on where the inmate is housed, and the inmate schedules the visit with jail staff and then tells the visitor the day and time. Jail staff will not give out an inmate's visitation schedule.",
        sourceLabel: "Official Corrections FAQ",
        sourceUrl: "https://clermontsheriff.org/corrections-frequently-asked-questions"
      },
      {
        title: "Money and commissary",
        body: "Jail staff cannot take money or money orders for inmates. Money can be added online at accesscorrections.com, by phone to Access Corrections at 1-866-345-1884, at the cash or card kiosk in the jail's main lobby, or by a money order sent through the U.S. Postal Service to the inmate in care of the Clermont County Jail, with the inmate's name written on the money order. The FAQ does not say who the money order should be made payable to. The account pays for snacks, phone cards, and magazines; the jail supplies basic needs. The only items the jail accepts for an inmate are medically necessary devices such as prosthetics, contact lenses and glasses. People being sent to a state institution generally cannot take personal property with them and may call family to pick it up.",
        sourceLabel: "Official Corrections FAQ",
        sourceUrl: "https://clermontsheriff.org/corrections-frequently-asked-questions"
      },
      {
        title: "Phone and mail",
        body: "Letters from family and friends go to the inmate's name and ID, Clermont County Jail, OH, PO Box 76550, Highland Heights, KY 41076. Legal mail and money orders go to the inmate's name and ID, Clermont County Jail, 4700 Filager Rd, Batavia, OH 45103. Every letter must have a return address. An inmate gets two free local phone calls at booking. The FAQ's rate table lists local calls at 0.10 per minute on a prepaid card or a 2.00 flat rate for direct pay or collect, and state-to-state calls at 0.20 per minute prepaid or direct pay and 0.25 per minute collect. You can buy an inmate a $5, $10 or $20 phone card at the kiosk in the jail's South Lobby, or set up a direct pay account at inmatesales.com. Staff pass a phone message to an inmate only for a verifiable family emergency. To block calls to your number, or for a billing problem, the FAQ names Combined Public Communications at 859-441-5554.",
        sourceLabel: "Official Corrections FAQ",
        sourceUrl: "https://clermontsheriff.org/corrections-frequently-asked-questions"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's FAQ does not explain how to post bond; it points to the jail inmate search and to the Common Pleas and Municipal Clerks of Court for charges, court dates and bond amounts. To be told when someone is released, the FAQ gives VINE at 800-770-0192 or vinelink.com.",
        sourceLabel: "Official Corrections FAQ",
        sourceUrl: "https://clermontsheriff.org/corrections-frequently-asked-questions"
      },
      {
        title: "Where bond is posted",
        body: "The Clermont County Municipal Clerk of Court's Traffic & Criminal office is at 4430 State Route 222, Batavia, Ohio 45103. Its posted bond posting hours are Monday - Friday 8:00am - 4:30pm and Saturday & Sunday 7:00am - 4:00pm. In the office the Clerk takes credit card, cash, check and money order, with checks and money orders made payable to Clermont County Municipal Court. The Clerk's phone directory lists a Bond Information Line at 513-732-8006 and the Traffic/Criminal desk at 513-732-7290.",
        sourceLabel:
          "Clermont County Municipal Clerk of Court: Locations and Hours; Phone Directory; Criminal Division",
        sourceUrl: "https://municipalclerk.clermontcountyohio.gov/locations/"
      },
      {
        title: "Municipal Court",
        body: "Clermont County Municipal Court has jurisdiction over traffic and non-traffic misdemeanors and holds preliminary hearings in felony cases. Its Traffic & Criminal clerk's office is open Monday - Friday 8:00am - 4:30pm, excluding observed holidays.",
        sourceLabel: "Clermont County Municipal Clerk of Court",
        sourceUrl: "https://municipalclerk.clermontcountyohio.gov/"
      },
      {
        title: "Common Pleas Clerk of Courts",
        body: "Criminal cases in Common Pleas Court are kept by the Clerk's General Division (Civil & Criminal) in the Common Pleas Courthouse, 270 East Main Street, Batavia, Ohio 45103. Its hours are Monday - Friday, 7:30am - 4:00pm, excluding observed holidays.",
        sourceLabel: "Clermont County Common Pleas Clerk of Courts: Locations and Hours",
        sourceUrl: "https://commonpleasclerk.clermontcountyohio.gov/locations/"
      },
      {
        title: "Public defender",
        body: "The Clermont County Public Defender's Office is at 302 E. Main St., Batavia, Ohio 45103, 513-732-7223. Apply at the 302 Main Street office for felony, juvenile and contempt cases, or at its Municipal Court office for misdemeanors; eligibility is decided from a Financial Disclosure Form. The office tells people not to wait until the court date to apply. It also says that after an arrest the initial appearance takes place within 48 hours.",
        sourceLabel: "Clermont County Public Defender",
        sourceUrl: "https://publicdefender.clermontcountyohio.gov/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Clermont County Jail?",
        answer:
          "The inmate schedules the visit with jail staff and tells you the day and time; there is no open visitation."
      },
      {
        question: "Where do I send mail to a Clermont County inmate?",
        answer:
          "Personal letters go to the inmate's name and ID, Clermont County Jail, OH, PO Box 76550, Highland Heights, KY 41076, with a return address."
      },
      {
        question: "How do I put money on a Clermont County inmate's account?",
        answer:
          "Online at accesscorrections.com, by phone at 1-866-345-1884, at the jail lobby kiosk, or by USPS money order."
      },
      {
        question: "What do the bond types mean in Clermont County?",
        answer:
          "The Clermont County Public Defender explains them this way. An O.R. bond means release without paying money, though a cosigner may be required. A 10% bond is met by posting 10% of the bond amount. A cash, professional or real estate bond requires the entire amount, a bondsman, or Clermont County real estate with equity of twice the bond amount."
      }
    ]
  },
  "ohio/licking-county": {
    facilityName: "Licking County Justice Center",
    address: "Sheriff's Office: 155 E Main St., Newark, OH 43055",
    phone: "740-670-5501",
    operatedBy: "Licking County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Licking County Sheriff's Office runs the Licking County Justice Center in Newark. The Sheriff's pages give the office address, 155 E Main St., but not a separate street address for the jail. The Justice Center answers questions at 740-670-5501.",
    contactSourceLabel: "Official Jail Inmate Information page",
    contactSourceUrl: "https://lickingcounty.gov/depts/sheriff/jail_inmate/default.htm",
    sections: [
      {
        title: "Visitation",
        body: "Family and friends visit by video. Register for free at icsolutions.com and choose Register for Visitation; only the main visitor has to register. Visits last 30 minutes, are booked at least 12 hours and up to two weeks ahead, and run every day from 8:15 to 10:45 a.m., 11:15 a.m. to 3:45 p.m., 4:15 to 5:15 p.m., and 5:45 to 10 p.m. Attorneys with a current Bar ID can visit clients 7 days a week, only during these hours: 6:00 AM - 7:45 AM, 8:15 AM - 10:30 AM, 11:30 AM - 3:45 PM and 5:30 PM - 10:30 PM. Two adults and two children can visit at one time, and children of every age count toward that total. Minors 16 and over may register and visit by themselves. A visit is marked missed once a visitor or inmate is 25 minutes late, and arriving late does not restart the 30 minutes.",
        sourceLabel: "Official Jail Inmate Information page",
        sourceUrl: "https://lickingcounty.gov/depts/sheriff/jail_inmate/default.htm"
      },
      {
        title: "Money and commissary",
        body: "Commissary is offered twice a week through Keefe Commissary Network. Deposits are taken around the clock online at Access Corrections, by phone at 866-345-1884, or at the kiosk in the Visitation Lobby. Phone accounts are set up through ICSolutions at icsolutions.com or 1-888-506-8407.",
        sourceLabel: "Official Jail Inmate Information page",
        sourceUrl: "https://lickingcounty.gov/depts/sheriff/jail_inmate/default.htm"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to Smart Communications / Licking Co Jus Ctr, the inmate's name and booking ID, PO Box 9160, Seminole, FL 33775-9137. The inmate's name and booking number must be on the envelope, and the sender's full name and address are required. Cards and photos up to 5 by 7 inches are allowed; packages, cash, checks, and books are not. Legal mail and court papers go to the facility directly. Family and friends can leave an inmate a 30 second voice mail for $1.00 by calling (740) 870-0707; it takes a prepaid account with available funds and the inmate's ID number. Inmates without funds can still call collect, and the jail does not take messages for inmates. Senders can open a free MailGuard Tracker account at smartjailmail.com to see delivery status and get a notice if mail is rejected. Every Saturday the vendor gives each inmate one free outgoing and one free incoming electronic message. After release, a person can log in at smartinmate.com with their inmate number and password to download their photos, messages and postal mail for free. Incoming mail without a return address is returned to the post office.",
        sourceLabel: "Official Jail Inmate Information page",
        sourceUrl: "https://lickingcounty.gov/depts/sheriff/jail_inmate/default.htm"
      },
      {
        title: "Bail and court records",
        body: "The inmate list shows bond amounts inside each charge's court notes, but the Sheriff's page does not explain how to post bond. Call the Justice Center at 740-670-5501 to ask.",
        sourceLabel: "Official Jail Inmate Information page",
        sourceUrl: "https://lickingcounty.gov/depts/sheriff/jail_inmate/default.htm"
      },
      {
        title: "Medical care",
        body: "The Sheriff's page says no inmate is denied medical, dental or mental health services because of inability to pay. Inmates get a physical and mental health assessment within 14 days of incarceration; a dentist is in-house every 2 weeks and a psychiatrist every week.",
        sourceLabel: "Licking County Sheriff's Office: Jail Inmate Information",
        sourceUrl: "https://lickingcounty.gov/depts/sheriff/jail_inmate/default.htm"
      },
      {
        title: "Licking County Municipal Court",
        body: "Licking County Municipal Court, in Newark, serves all of Licking County and has jurisdiction over traffic offenses and misdemeanor criminal cases. Its Clerk of Courts is at 40 West Main Street, 3rd Floor, Newark, Ohio 43055, phone (740) 670-7800, open Mon - Fri 8:00 AM to 4:30 PM and closed daily noon to 1:00 PM. The court's page has a Records Search/Online Payments link, live YouTube links for its courtrooms, and criminal forms that include a Court Appointed Attorney Form (Affidavit of Indigency) and a Lost Bond Receipt Affidavit.",
        sourceLabel: "City of Newark: Licking County Municipal Court",
        sourceUrl: "https://www.newarkohio.gov/licking-county-municipal-court/"
      },
      {
        title: "Common Pleas Clerk of Courts",
        body: "The Common Pleas Clerk of Courts' General Division, in the main courthouse on the square, handles civil and criminal cases. The Clerk lists its civil and criminal office at 1 Courthouse Square, Newark, OH 43055, phone 740-670-5791, hours 8:00 - 4:30, Monday through Friday. Court records are searched through the Common Pleas Case Records Search on the Clerk's site, and court costs billed in a case can be paid in person, by mailed check or money order, or online.",
        sourceLabel: "Licking County Clerk of Courts",
        sourceUrl: "https://lickingcounty.gov/depts/clerk/"
      },
      {
        title: "Victim advocate and records lines",
        body: "The Sheriff's Office lists a Victim Advocate at (740) 670-5545 and its Civil/Records Division at (740) 670-5541.",
        sourceLabel: "Licking County Sheriff's Office",
        sourceUrl: "https://lickingcounty.gov/depts/sheriff/default.htm"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Licking County Justice Center?",
        answer:
          "By video, after a free registration at icsolutions.com; book at least 12 hours ahead for a 30-minute visit."
      },
      {
        question: "Where do I send mail to a Licking County inmate?",
        answer:
          "To Smart Communications / Licking Co Jus Ctr, the inmate's name and booking ID, PO Box 9160, Seminole, FL 33775-9137."
      },
      {
        question: "How do I put money on a Licking County inmate's account?",
        answer:
          "Online at Access Corrections, by phone at 866-345-1884, or at the Visitation Lobby kiosk."
      }
    ]
  },
  "ohio/lake-county": {
    facilityName: "Lake County Adult Detention Facility",
    address: "104 East Erie Street, Painesville, OH 44077",
    phone: "440-350-5601",
    operatedBy: "Lake County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Lake County Sheriff's Office Corrections Division runs the Lake County Adult Detention Facility, a five-story brick building at 104 East Erie Street in Painesville that opened in January 1990. The Corrections Division answers at 440-350-5601; questions about a bond go to 440-350-5602.",
    contactSourceLabel: "Official Corrections Division page",
    contactSourceUrl: "https://www.lakecountyohio.gov/sheriff/corrections-division/",
    sections: [
      {
        title: "Visitation",
        body: "Men are visited Monday, Tuesday, Thursday, and Friday from 1 to 2:30 p.m. and 6 to 8 p.m., and Sunday from 8 to 10:30 a.m., 1 to 2:30 p.m., and 6 to 8 p.m. Women are visited Wednesday from 1 to 2:30 p.m. and 6 to 8 p.m., and Saturday from 8 to 10:30 a.m., 1 to 2:30 p.m., and 6 to 8 p.m. Each inmate gets two 15-minute visits a week, which can be combined into one half-hour visit. Visitors must be 18 or older and show a driver's license or state ID; passports are not accepted. No one is let in later than 15 minutes before visiting ends.",
        sourceLabel: "Official inmate visiting page",
        sourceUrl: "https://www.lakecountyohio.gov/sheriff/inmate-visiting/"
      },
      {
        title: "Money and commissary",
        body: "Money can be put on an inmate's account at the kiosks in the jail's front lobby, or by money order mailed to 104 East Erie Street; personal checks are not accepted. Inmates order commissary once a week on the tablet system. The jail does not accept items for inmates, except prescription medication in its original bottle.",
        sourceLabel: "Official jail FAQ",
        sourceUrl:
          "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/2023-Jails-Most-Frequently-Asked-Questions.pdf"
      },
      {
        title: "Phone and mail",
        body: "Letters and postcards go to Lake County Adult Detention Facility, the inmate's name and ID number, PO Box 9137, Seminole, FL 33775-9137; they are scanned so the inmate can read them on a kiosk or tablet. Legal mail, court papers, and money orders go to the facility at 104 E. Erie St., Painesville, OH 44077. Inmates can make collect calls every day from 8 a.m. to 10:45 p.m.",
        sourceLabel: "Official inmate mail notice",
        sourceUrl:
          "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2021/12/30151102/Inmate-Mail-Change-August-2021.pdf"
      },
      {
        title: "Bail and court records",
        body: "Bonds are set by the court. Call 440-350-5602 to find out a bond amount and whether it can be posted at the jail; you may be sent to the court or the arresting agency. Once a bond is paid, the person is released as soon as possible.",
        sourceLabel: "Official jail FAQ",
        sourceUrl:
          "https://wpassets.lakecountyohio.gov/wp-content/uploads/sites/46/2023/01/30151009/2023-Jails-Most-Frequently-Asked-Questions.pdf"
      },
      {
        title: "Posting bond at Painesville Municipal Court",
        body: "Painesville Municipal Court, 7 Richmond Street, Painesville, OH 44077, posts bond posting hours of Monday, Tuesday, Wednesday 8:00 am - 4:00 pm and Thursday and Friday 8:00 am - 3:30 pm; the bond desk number is (440) 392-5901. Accepted forms of payment are cash, cashier's check, debit, money order or credit card, and picture identification is required to post in your own name. A bond posted in your name comes back as a check at the end of the case, less 10% and state fees; the court's example is a $5000 bond with a 10% option plus $64 state fees, where you post $564 and $450 is returned. If you owe the court money on a case of your own, the bond is applied to that balance first. A bond posted in the defendant's name is applied to fines and costs before anything is refunded. If the defendant misses a hearing or breaks bond conditions, the bond is forfeited and the person who posted it in their own name is liable for the balance. To collect a refund, bring the original bond receipt and picture identification. If the case is bound over, the money moves to the Lake County Court of Common Pleas.",
        sourceLabel: "Painesville Municipal Court: Bond Posting Information (PDF, 5/25)",
        sourceUrl: "https://painesvillemunicipalcourt-ohio.gov/pdf/bondPosting-20250512.pdf"
      },
      {
        title: "Painesville Municipal Court and its misdemeanor bond schedule",
        body: "Painesville Municipal Court handles misdemeanors, traffic and ordinance violations and preliminary hearings in felony cases for Concord Township, Fairport Harbor Village, Grand River Village, Leroy Township, Madison Township, Madison Village, North Perry Village, Painesville City, Painesville Township, Perry Township and Perry Village. Its criminal and traffic number is (440) 392-5900. The bond schedule on the court's site, which shows no effective date, lists non-traffic misdemeanors for Ohio residents from $1,500 - 10% for a minor misdemeanor to $5,000 - 10% for a first or second degree misdemeanor, plus state fees, with higher amounts for non-Ohio residents. The schedule says any bond may instead be personal recognizance at the discretion of the arresting authority, and a judge can set a different bond in a given case.",
        sourceLabel: "Painesville Municipal Court: About the Court; Bond Schedule",
        sourceUrl: "https://painesvillemunicipalcourt-ohio.gov/bond.php"
      },
      {
        title: "Willoughby Municipal Court",
        body: "Willoughby Municipal Court, 4000 Erie Street, Willoughby, OH 44094, phone 440-953-4150, tries misdemeanors, ordinance violations and traffic cases for the cities of Eastlake, Kirtland, Wickliffe, Willoughby, Willoughby Hills and Willowick and the villages of Kirtland Hills, Lakeline, Timberlake and Waite Hill. It is open Monday - Friday, 8:00 a.m. - 4:30 p.m.",
        sourceLabel: "Willoughby Municipal Court",
        sourceUrl: "https://www.willoughbycourt.com/"
      },
      {
        title: "Public defender",
        body: "Painesville Municipal Court's Financial Disclosure Form is the application for a public defender there. The instructions state a $25 application fee, say a Court Deputy Clerk reviews the form, and ask applicants to wait 3 business days before calling the Public Defender's office. They give the Lake County Public Defender as 100 W. Erie Street, Painesville, OH 44077, (440) 350-3200.",
        sourceLabel: "Painesville Municipal Court: Financial Disclosure Form instructions (PDF)",
        sourceUrl:
          "https://painesvillemunicipalcourt-ohio.gov/pdf/financialDisclosureInstructions-20250219.pdf"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Lake County jail?",
        answer:
          "Visiting days depend on the inmate: men on Monday, Tuesday, Thursday, Friday, and Sunday, women on Wednesday and Saturday. Each inmate gets two 15-minute visits a week."
      },
      {
        question: "Where do I send mail to a Lake County inmate?",
        answer:
          "To Lake County Adult Detention Facility, the inmate's name and ID number, PO Box 9137, Seminole, FL 33775-9137."
      },
      {
        question: "How do I find out a Lake County inmate's bond?",
        answer:
          "Bond amounts are set by the court, and the Corrections Division takes bond questions at 440-350-5602. Staff can tell you the amount and whether it can be posted at the jail. You may be directed to the court or the arresting agency instead."
      }
    ]
  },
  "ohio/tuscarawas-county": {
    facilityName: "Tuscarawas County Jail",
    address: "Sheriff's Office: 2295 Reiser Ave SE, New Philadelphia, OH 44663",
    phone: "330-339-7783",
    operatedBy: "Tuscarawas County Sheriff's Office",
    reviewedAt: "December 6, 2026",
    overview:
      "The Tuscarawas County Sheriff's Office runs the county jail in New Philadelphia. The Sheriff's pages give the office address, 2295 Reiser Ave SE, and use it for inmate mail, but do not list a separate jail address. The jail answers at 330-339-7783.",
    contactSourceLabel: "Official Jail Overview page",
    contactSourceUrl:
      "https://www.co.tuscarawas.oh.us/government/sheriff/divisions/jail/jail_overview.php",
    sections: [
      {
        title: "Visitation",
        body: "Family and friends visit by video, set up through the video visitation link on the Sheriff's Jail Overview page. Clergy and attorneys can see inmates from 7:30 to 10:15 a.m., 11:30 a.m. to 3:45 p.m., and 5:30 to 10:30 p.m., or use video visitation too.",
        sourceLabel: "Official Jail Overview page",
        sourceUrl:
          "https://www.co.tuscarawas.oh.us/government/sheriff/divisions/jail/jail_overview.php"
      },
      {
        title: "Money and commissary",
        body: "Inmates with money on their account can order commissary twice a week. Money can be added at any hour by calling 866-345-1884, online at accesscorrections.com, or at the kiosk in the Sheriff's Office front lobby. Only life-sustaining medication approved by the medical staff is accepted for inmates; call 330-339-7783, weekdays 8 a.m. to 2 p.m.",
        sourceLabel: "Official Jail Overview page",
        sourceUrl:
          "https://www.co.tuscarawas.oh.us/government/sheriff/divisions/jail/jail_overview.php"
      },
      {
        title: "Phone and mail",
        body: "Mail goes to the inmate's full name, Tuscarawas County Sheriff's Office, 2295 Reiser Ave SE, New Philadelphia, OH 44663. All inmate calls are collect; a debit account can be set up with ICS Solutions at 888-506-8407 or icsolutions.com, which can also block unwanted calls.",
        sourceLabel: "Official Jail Overview page",
        sourceUrl:
          "https://www.co.tuscarawas.oh.us/government/sheriff/divisions/jail/jail_overview.php"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's pages do not explain how to post bond. Call the jail at 330-339-7783 to ask.",
        sourceLabel: "Official Jail Overview page",
        sourceUrl:
          "https://www.co.tuscarawas.oh.us/government/sheriff/divisions/jail/jail_overview.php"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Tuscarawas County Jail?",
        answer: "By video, through the video visitation link on the Sheriff's Jail Overview page."
      },
      {
        question: "Where do I send mail to a Tuscarawas County inmate?",
        answer:
          "To the inmate's full name, Tuscarawas County Sheriff's Office, 2295 Reiser Ave SE, New Philadelphia, OH 44663."
      },
      {
        question: "How do I put money on a Tuscarawas County inmate's account?",
        answer:
          "By phone at 866-345-1884, online at accesscorrections.com, or at the Sheriff's Office lobby kiosk."
      }
    ]
  },
  "ohio/knox-county": {
    facilityName: "Knox County Jail",
    address: "11540 Upper Gilchrist Road, Mount Vernon, OH 43050",
    phone: "740-399-3940",
    operatedBy: "Knox County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Knox County Sheriff's Office Jail Division runs the Knox County Jail at 11540 Upper Gilchrist Road in Mount Vernon. The jail answers at 740-399-3940.",
    contactSourceLabel: "Official Jail Division page",
    contactSourceUrl: "https://www.co.knox.oh.us/327/Jail-Division",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video from 9 a.m. to 10 p.m., seven days a week, with some block-out times. Visitors can use the video terminal in the jail lobby or visit remotely from a computer, tablet, or phone through Jail ATM. A clear photo ID is required to be approved, such as a driver's license, state ID, government ID, or passport.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.co.knox.oh.us/327/Jail-Division"
      },
      {
        title: "Money and commissary",
        body: "Money can be added to an inmate's account through the link on the Jail Division page. If the inmate owes jail fees, money put on the account goes to that debt first. Medical visits, sick calls, and some other services carry a co-pay taken from the commissary account.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.co.knox.oh.us/327/Jail-Division"
      },
      {
        title: "Phone and mail",
        body: "Personal mail is not accepted at the jail. Letters go to Knox County Jail, Ohio, the inmate's name and ID number, P.O. Box 16120, Jonesboro, AR 72401, with the sender's full name and address in the top left corner. Questions about inmate phone calls go to ICS at 1-800-506-8407.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.co.knox.oh.us/327/Jail-Division"
      },
      {
        title: "Bail and court records",
        body: "The Jail Division page does not explain how to post bond. Call the jail at 740-399-3940 to ask.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.co.knox.oh.us/327/Jail-Division"
      },
      {
        title: "Mount Vernon Municipal Court",
        body: "Misdemeanor and traffic cases from anywhere in Knox County go to the Criminal and Traffic Division of Mount Vernon Municipal Court, which also holds bond and preliminary hearings for felony cases. The court is at 5 North Gay Street, Third Floor, Mount Vernon, OH 43050, phone 740-393-9510. The Clerk of Court's office is open Monday through Friday, 8 am to 4 pm, closed all federal holidays, and takes payments there by credit card, cash, check or money order.",
        sourceLabel: "Mount Vernon Municipal Court: Criminal & Traffic Division; Clerk of Court",
        sourceUrl: "https://www.mountvernonmunicipalcourt.org/168/Criminal-Traffic-Division"
      },
      {
        title: "Misdemeanor bail schedule",
        body: "Mount Vernon Municipal Court's bail schedule for misdemeanor charges, effective 06/01/26, opens with the statement that personal recognizance is the rule. Its table of amounts for Knox County residents runs from $250.00 for an M4 to $1,000.00 for an M1, with higher figures for people from out of county or out of state. Domestic violence and protection order charges are handled separately: where the schedule's listed risk factors apply, the person is held with no bond if the court will be open again within two court days. The jail administrator may also hold someone for a bond hearing, for instance after a history of failing to appear. These are schedule amounts for the time before a hearing, and the judge can set a different bond.",
        sourceLabel: "Mount Vernon Municipal Court: Bail Schedule (eff. 06/01/26) (PDF)",
        sourceUrl:
          "https://www.mountvernonmunicipalcourt.org/DocumentCenter/View/191/Mount-Vernon-Municipal-Court-Bail-Schedule-6126-PDF"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Knox County Jail?",
        answer:
          "By video from 9 a.m. to 10 p.m. every day, in the jail lobby or remotely through Jail ATM."
      },
      {
        question: "Where do I send mail to a Knox County inmate?",
        answer:
          "To Knox County Jail, Ohio, the inmate's name and ID number, P.O. Box 16120, Jonesboro, AR 72401."
      },
      {
        question: "Where is the Knox County Jail?",
        answer: "At 11540 Upper Gilchrist Road, Mount Vernon, OH 43050; the phone is 740-399-3940."
      }
    ]
  },
  "ohio/ashland-county": {
    facilityName: "Ashland County Jail",
    address: "Sheriff's Office: 1205 East Main Street, Ashland, OH 44805",
    phone: "419-281-9009",
    operatedBy: "Ashland County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Ashland County Sheriff's Office Corrections Division runs the Ashland County Jail, the only full-service jail in the county, which opened in 2001 with room for 127 people. The Sheriff's page gives the office address, 1205 East Main Street, but not a separate jail address. Corrections answers around the clock at 419-281-9009.",
    contactSourceLabel: "Official Corrections page",
    contactSourceUrl: "https://www.ashlandcountysheriff.org/corrections",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through ICSolutions and last 30 minutes. Visitors register at icsolutions.com and schedule at least 24 hours and up to two weeks ahead. Off-site visits from home cost $10; visits on the two kiosks at the Sheriff's Office are free. Minors stay with the adult visitor, though visitors 16 and older may register on their own. The page lists visit times under headings marked SAT & SUN: off-site visits 8:00am - 11:25am, 1:00pm - 2:05pm, 3:30pm - 4:35pm and 6:00pm - 10:00pm, and on-site visits 6:00pm - 8:50pm. No separate weekday times are shown. A visit can also be scheduled on the registration computer in the night lobby, and you need your visitor code to log in at a kiosk.",
        sourceLabel: "Official Corrections page",
        sourceUrl: "https://www.ashlandcountysheriff.org/corrections"
      },
      {
        title: "Money and commissary",
        body: "Cash or card deposits can be made at the kiosk in the night lobby, open around the clock, for a $4 fee, or through Access Corrections online or at 866-345-1884. Personal checks and money orders are not accepted. Commissary orders go out Monday and Thursday mornings, and a $50 package can be ordered once a quarter through ashlandpackages.com or 1-800-546-6283. An inmate who is sentenced, pleads guilty or is held for a probation violation is charged a $40.00 booking fee, and medical fees and haircuts may be charged to the same account. If the inmate owes money from a previous booking, 100% of new deposits go to that debt. Money left on the account at release is returned on a debit card; if the inmate is moved to another facility, the jail sends the money there.",
        sourceLabel: "Official Corrections page",
        sourceUrl: "https://www.ashlandcountysheriff.org/corrections"
      },
      {
        title: "Phone and mail",
        body: "Letters go to Ashland County Sheriff's Office, the inmate's name and ID number, PO Box 247, Phoenix, MD 21131; mail is scanned to the inmate's tablet. Only standard envelopes and 4x6 photos are accepted. Calls go through ICSolutions at 21 cents a minute, up to 15 minutes, from 7:30 a.m. to 10:30 p.m.; accounts are set up at icsolutions.com or 1-888-506-8407. Inmate calls display 419-685-9191, and the first minute of an inmate's first call out is free. A 30 second voicemail for an inmate costs $1.00: call 419-685-9191 with the inmate's ID number and your prepaid account PIN. Collect calls only go through to a traditional wire-line number. Tablets have a free side and a pay side at $0.05 per minute.",
        sourceLabel: "Official Corrections page",
        sourceUrl: "https://www.ashlandcountysheriff.org/corrections"
      },
      {
        title: "Bail and court records",
        body: "The portal lists the bond set for each charge, but the Sheriff's page does not explain how to post it. Call Corrections at 419-281-9009 to ask.",
        sourceLabel: "Official Corrections page",
        sourceUrl: "https://www.ashlandcountysheriff.org/corrections"
      },
      {
        title: "Property, paperwork and work release",
        body: "The jail takes no drop-off items except medical items, and it does not accept underclothes, shirts or socks, which are sold on commissary. For property to be released to a friend or family member, the inmate has to put in writing who gets it and what is to be released. Paperwork that an inmate must sign or have notarized has to go through the inmate's attorney. The Sheriff's page states that the Work Release Program has been suspended indefinitely.",
        sourceLabel: "Ashland County Sheriff's Office: Corrections",
        sourceUrl: "https://www.ashlandcountysheriff.org/corrections"
      },
      {
        title: "Ashland Municipal Court",
        body: "Misdemeanor criminal cases, ordinance violations and traffic violations that occur within Ashland County are heard by the Criminal/Traffic Division of Ashland Municipal Court, 1209 East Main Street, Ashland, OH 44805, phone (419) 289-8137, open Monday - Friday 8 AM-4:30 PM. The court's Criminal Traffic: Bonds page lists the surety bail bond agencies and agents registered with it.",
        sourceLabel: "Ashland Municipal Court",
        sourceUrl: "https://www.ashlandmunicourt.com/"
      },
      {
        title: "Misdemeanor bond schedule",
        body: "Ashland Municipal Court's Criminal Bond and Waiver Schedule, effective January 4, 2027, applies when a summons or an O.R. bond is not appropriate. It lists a $5,000.00 bond for an M-1, payable at 10% as $554.00 including $54.00 in fees, down to a $1,000.00 bond for an M-4, payable at 10% as $154.00. The schedule allows no bond until a bond hearing for domestic violence, aggravated menacing, stalking and several other listed offenses. The court can set a different bond at that hearing or in any case.",
        sourceLabel:
          "Ashland Municipal Court: 2027 Traffic, Criminal and Speed Bond and Waiver Schedules (PDF)",
        sourceUrl:
          "https://www.ashlandmunicourt.com/wp-content/uploads/2026/12/2027-01-04-Updated-Court-Schedules_Part1-1.pdf"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Ashland County Jail?",
        answer:
          "By 30-minute video visit through ICSolutions, scheduled at least 24 hours ahead; kiosk visits at the Sheriff's Office are free."
      },
      {
        question: "Where do I send mail to an Ashland County inmate?",
        answer:
          "To Ashland County Sheriff's Office, the inmate's name and ID number, PO Box 247, Phoenix, MD 21131."
      },
      {
        question: "How do I put money on an Ashland County inmate's account?",
        answer:
          "At the night lobby kiosk, online through Access Corrections, or by phone at 866-345-1884."
      }
    ]
  },
  "ohio/paulding-county": {
    facilityName: "Paulding County Jail",
    address: "Sheriff's Office: 500 East Perry Street, Paulding, OH 45879",
    phone: "419-399-2170",
    operatedBy: "Paulding County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Paulding County Sheriff's Office runs the Paulding County Jail, which reopened as a full-service jail in 2017 and holds up to 52 people. The Sheriff's site gives the office address, 500 East Perry Street in Paulding, but not a separate jail address. The jail answers at 419-399-2170.",
    contactSourceLabel: "Official Corrections page",
    contactSourceUrl: "https://www.pauldingohsheriff.com/corrections/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are scheduled through ICSolutions, which the Sheriff's site links under Jail Information. The site does not post visiting hours; call the jail at 419-399-2170 to ask.",
        sourceLabel: "Official Sheriff's Office site",
        sourceUrl: "https://www.pauldingohsheriff.com/"
      },
      {
        title: "Money and commissary",
        body: "Commissary money and bonds go through Access Corrections, and jail fees can be paid online through the county's LexisNexis payment page. Both are linked under Jail Information on the Sheriff's site.",
        sourceLabel: "Official Sheriff's Office site",
        sourceUrl: "https://www.pauldingohsheriff.com/"
      },
      {
        title: "Phone and mail",
        body: "Prepaid phone service is bought through ICSolutions. The Sheriff's site does not post a mailing address for inmates; call the jail at 419-399-2170 before sending mail.",
        sourceLabel: "Official Sheriff's Office site",
        sourceUrl: "https://www.pauldingohsheriff.com/"
      },
      {
        title: "Bail and court records",
        body: "The portal lists the bond set for each charge, and the Sheriff's site points to Access Corrections for bonds. Call the jail at 419-399-2170 with questions.",
        sourceLabel: "Official Sheriff's Office site",
        sourceUrl: "https://www.pauldingohsheriff.com/"
      },
      {
        title: "Paulding County Municipal Court",
        body: "Paulding County Municipal Court covers all of Paulding County, and its criminal division handles misdemeanor criminal cases. The court is at 201 East Caroline St. Suite 2, Paulding, Ohio 45879, phone (419) 399-5370. Monday - Friday the lobby is open 8:30am - 4:00pm and phones are answered 8:00am - 4:30pm; it is closed weekends and legal holidays. Personal checks are not accepted.",
        sourceLabel: "Paulding County Municipal Court",
        sourceUrl: "https://pauldingcountycourt.com/"
      },
      {
        title: "County Clerk of Courts",
        body: "The county's officials page lists the Paulding County Clerk of Courts at 115 N Williams St, Room 104, Paulding, OH 45879, with 419-399-8210 for its Legal Division and hours of Monday through Friday, 8:00 A.M. - 4:30 P.M.",
        sourceLabel: "Paulding County, Ohio: Officials",
        sourceUrl: "https://www.pauldingcountyoh.com/officials-2/"
      },
      {
        title: "Misdemeanor bond schedule",
        body: "The Municipal Court's posted bond schedule, effective February 17, 2017, runs from $3,000 with 10% ($300.00) for a fourth degree misdemeanor to $11,250 with 10% ($1,125.00) for a first degree misdemeanor. It is the court's standing schedule, and the judge can set a different bond in a particular case.",
        sourceLabel: "Paulding County Municipal Court: Bond Schedule, Waiver Schedule & Costs",
        sourceUrl: "https://pauldingcountycourt.com/bond.php"
      },
      {
        title: "Victim advocate",
        body: "The Sheriff's Crime Victims' Rights page lists a Victim's Advocate at 303 West Harrison Street, Paulding, Ohio 45879, phone (419) 399-4476. The Municipal Court describes its Victims Assistance Unit, reached at the same number, as crisis intervention 24/7 for rape victims and for domestic violence victims seeking shelter.",
        sourceLabel:
          "Paulding County Sheriff's Office: Crime Victims' Rights; Paulding County Municipal Court: Victims Assistance Unit",
        sourceUrl: "https://www.pauldingohsheriff.com/links-2/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Paulding County Jail?",
        answer: "Visits are scheduled through ICSolutions; call the jail at 419-399-2170 for hours."
      },
      {
        question: "How do I put money on a Paulding County inmate's account?",
        answer:
          "Through Access Corrections, which the Sheriff's site links for commissary and bonds."
      },
      {
        question: "How do I reach the Paulding County Jail?",
        answer:
          "Call 419-399-2170. The Sheriff's Office is at 500 East Perry Street, Paulding, OH 45879."
      }
    ]
  },
  "illinois/menard-county": {
    facilityName: "Menard County Detention Facility",
    address: "315 South Sixth Street, Petersburg, IL 62675",
    phone: "217-632-2273",
    operatedBy: "Menard County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Menard County Sheriff's Office runs the Menard County Detention Facility at 315 South Sixth Street in Petersburg, along Illinois Route 97. It opened in 1984, is staffed around the clock, and holds people arrested or sentenced locally along with some held for federal prosecution. The jail answers at 217-632-2273; the Sheriff's office is on the second floor of the courthouse at 102 South Seventh Street.",
    contactSourceLabel: "Official Sheriff's page",
    contactSourceUrl: "https://menardcountyil.com/elected-officials/sh/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are on Sunday from 1:30 to 4 PM and Wednesday from 6 to 8 PM, one 20-minute visit per person each visiting day. Sign-in starts half an hour before. There are no contact visits; visitors need photo ID, may be searched, and must be 18 or come with a legal guardian. Electronic devices are not allowed in the booths. Attorneys may visit at any time, and clergy at any time that does not disrupt jail operations. No one is let into the lobby before the 30-minute sign-in period.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://menardcountyil.com/elected-officials/sh/"
      },
      {
        title: "Money and commissary",
        body: "Stellar Services runs commissary. Money can be added online through JailATM or at the kiosk in the jail lobby, and correctional staff take money orders at the window. Clothing and hygiene items are not accepted from outside; they are bought through commissary. Prescription medication may be left with the jail staff.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://menardcountyil.com/elected-officials/sh/"
      },
      {
        title: "Phone and mail",
        body: "NCIC Inmate Communications runs the phone system, and phone cards are not accepted. The Sheriff's page does not post a mailing address for inmates; call the jail at 217-632-2273 before sending mail. Soft-cover books left at the jail go to the jail library.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://menardcountyil.com/elected-officials/sh/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's page says cash and credit card payments for inmates, including for bonds, go in the lobby kiosk, and that online bonding is done through JailATM. It does not describe current pretrial release practice. The portal lists the bond set for each charge. Court security officers screen people at the north entrance of the courthouse, and cell phones are not allowed in the courtroom.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://menardcountyil.com/elected-officials/sh/"
      },
      {
        title: "Pretrial release",
        body: "Illinois Courts states that the Pretrial Fairness Act took effect on Sept. 18, 2023, after the Illinois Supreme Court found it constitutional on July 18, 2023, and that the Supreme Court established an Office of Statewide Pretrial Services as part of new pretrial release processes. The Menard County Sheriff's page, which still speaks of bonds, does not say how this applies to someone held in Petersburg.",
        sourceLabel: "Illinois Courts: Additional Pretrial Resources",
        sourceUrl:
          "https://www.illinoiscourts.gov/courts/additional-resources/pretrial-resources/additional-pretrial-resources"
      },
      {
        title: "Circuit Clerk",
        body: "The Menard County Circuit Clerk files all new court cases, criminal cases included. The office is on the 2nd floor of the Menard County Courthouse, 102 South Seventh Street, Petersburg, Illinois 62675, and is open Monday through Friday, 8:00 a.m. to 4:00 p.m. Its phone is (217) 632-2615 and its fax is (217) 632-4124.",
        sourceLabel: "Menard County: Circuit Court Clerk",
        sourceUrl: "https://menardcountyil.gov/elected-officials/circuit-court-clerk"
      },
      {
        title: "Public defender",
        body: "The Menard County Public Defender represents people charged with a criminal offense that can bring incarceration who are unable to retain a private attorney. The county says a public defender should be available at the first court appearance. The office lists P.O. Box 471, Petersburg, IL 62675, phone 217/622-8951, with hours by appointment.",
        sourceLabel: "Menard County: Public Defender",
        sourceUrl: "https://menardcountyil.gov/departments/public-defender/"
      },
      {
        title: "At the courthouse",
        body: "Illinois Courts lists free parking in the lot on the north side of the Menard County Courthouse and on the streets around the square. The waiting room is in the third-floor lobby. Anyone who needs an interpreter is told to notify the Circuit Clerk's office, the court bailiffs, or the judge.",
        sourceLabel: "Illinois Courts: Menard County Courthouse",
        sourceUrl:
          "https://www.illinoiscourts.gov/courts-directory/103/Menard-County-Courthouse/court/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Menard County jail?",
        answer:
          "Sunday 1:30 to 4 PM and Wednesday 6 to 8 PM, one 20-minute visit each day. Sign-in opens half an hour before, and there are no contact visits."
      },
      {
        question: "How do I put money on a Menard County inmate's account?",
        answer:
          "Online through JailATM, at the lobby kiosk, or with a money order handed to staff at the window."
      },
      {
        question: "How do I reach the Menard County jail?",
        answer: "Call 217-632-2273. The jail is at 315 South Sixth Street, Petersburg, IL 62675."
      }
    ]
  },
  "north-carolina/catawba-county": {
    facilityName: "Catawba County Detention Facility",
    address: "Sheriff's Office: 100 Government Drive, Building E, Newton, NC 28658",
    phone: "828-465-8999",
    operatedBy: "Catawba County Sheriff's Office",
    reviewedAt: "December 9, 2026",
    overview:
      "The Catawba County Sheriff's Office runs the Catawba County Detention Facility on the county government campus in Newton. Built in 1980 and expanded in 2007 and 2021, it now holds up to 579 people and has about 100 staff. The Sheriff's page gives the office address, 100 Government Drive, Building E, but not a separate jail street address. The facility answers at 828-465-8999.",
    contactSourceLabel: "Official Detention General Information page",
    contactSourceUrl:
      "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/",
    sections: [
      {
        title: "Visitation",
        body: "Onsite visits are booked on Paytelconnect.com at least one day ahead, between 8 AM and 9 PM, and each person gets one 15-minute visit a week. Visitors need photo ID, and a missed time slot uses up that week's visit. Paid remote visits on the jail's tablets run from 6 AM to 9:45 PM, up to 30 minutes a session.",
        sourceLabel: "Official Detention General Information page",
        sourceUrl:
          "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
      },
      {
        title: "Money and commissary",
        body: "Cash can go on a person's account at the ATM in the detention facility lobby, which also takes credit cards, or online at jailpackstore.com, where commissary can be ordered too. Money orders are mailed to Catawba County Detention, Attn: Trust Funds, P.O. Box 385, Newton, NC 28658.",
        sourceLabel: "Official Detention General Information page",
        sourceUrl:
          "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
      },
      {
        title: "Phone and mail",
        body: "Phone service is through Pay-tel. Personal mail is scanned: address it to Catawba County Detention Facility, the person's name and inmate ID number, Facility ID Number 5029, PO Box 18247, Greensboro, NC 27419, with a full return address. Legal mail goes to the facility at P.O. Box 385, Newton, NC 28658, marked Legal Mail. Letters are limited to 10 pages per envelope.",
        sourceLabel: "Official Detention General Information page",
        sourceUrl:
          "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's page lists the Magistrate's Office at 828-695-6119 in Newton and 828-327-9093 in Hickory, and the Clerk of Court at 828-695-6100.",
        sourceLabel: "Official Detention General Information page",
        sourceUrl:
          "https://www.catawbacountync.gov/county-services/sheriffs-office/detention-facilities/general-information/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Catawba County jail?",
        answer:
          "Book an onsite visit on Paytelconnect.com at least a day ahead; each person gets one 15-minute visit a week. Paid tablet visits run from 6 AM to 9:45 PM."
      },
      {
        question: "Where do I send mail to a Catawba County inmate?",
        answer:
          "Personal mail goes to the scanning center at PO Box 18247, Greensboro, NC 27419, with the person's name, inmate ID, and Facility ID 5029. Legal mail goes to P.O. Box 385, Newton, NC 28658."
      },
      {
        question: "How do I reach the Catawba County jail?",
        answer:
          "The detention facility answers at 828-465-8999. It sits on the county government campus in Newton; the Sheriff's page gives the office address, 100 Government Drive, Building E, but no separate street address for the jail."
      }
    ]
  },
  "tennessee/fayette-county": {
    facilityName: "Fayette County Jail",
    address:
      "Sheriff's Office: Fayette County Criminal Justice Center, 705 Justice Drive, Somerville, TN 38068",
    phone: "901-465-3456",
    operatedBy: "Fayette County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Fayette County Sheriff's Office runs the Fayette County Jail. The Sheriff's Office is at the Fayette County Criminal Justice Center, 705 Justice Drive, Somerville; its main line is 901-465-3456, and booking answers at 901-465-5247.",
    contactSourceLabel: "Official County Jail page",
    contactSourceUrl: "https://fcsotn.org/county-jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are set up through GTL (ViaPath). The Sheriff's page does not list visiting hours.",
        sourceLabel: "Official County Jail page",
        sourceUrl: "https://fcsotn.org/county-jail"
      },
      {
        title: "Money and commissary",
        body: "Money can be added online at correctpay.com or at the kiosk in the jail lobby, which takes cash, debit, and credit cards.",
        sourceLabel: "Official County Jail page",
        sourceUrl: "https://fcsotn.org/county-jail"
      },
      {
        title: "Phone and mail",
        body: "Phone calls and tablets are set up at web.connectnetwork.com. Mail has been scanned since 2025: address it to Fayette County Jail, TN, the person's name and inmate ID, P.O. Box 247, Phoenix, MD 21131. No physical mail, newspapers, books, or magazines are allowed, and inmates read their scanned mail on a ViaPath tablet.",
        sourceLabel: "Official County Jail page",
        sourceUrl: "https://fcsotn.org/county-jail"
      },
      {
        title: "Bail and court records",
        body: "Bond is set throughout the day; people booked after 8 PM have bond set the next day. The jail portal shows the bond. Cash bonds up to a set limit can be paid at the lobby kiosk Monday through Friday, 8:30 AM to 4:30 PM. The Sheriff's Office says to contact Booking to verify the correct amount before posting a bond. Bonding companies certified to post bonds at the Fayette County Detention Center are on a list that is available to inmates.",
        sourceLabel: "Official County Jail page",
        sourceUrl: "https://fcsotn.org/county-jail"
      },
      {
        title: "Booking on a misdemeanor citation",
        body: "Someone issued a misdemeanor citation who reports to the jail for booking must bring a $10 booking fee in cash, exact change only. A person without the fee is not processed and is turned away, and there is no ATM in the jail lobby or anywhere at the Criminal Justice Center. The Sheriff's Office asks people to call Booking before reporting. Government-issued photo identification and a copy of the citation are listed as optional.",
        sourceLabel: "Fayette County Sheriff's Office: County Jail",
        sourceUrl: "https://fcsotn.org/county-jail"
      },
      {
        title: "What not to send to the Phoenix, MD address",
        body: "The jail's mail notice limits the Phoenix, MD address to personal mail such as letters, pictures, and drawings. Checks, money orders, and attorney-client privileged mail must not be sent there; the notice says to follow the facility's own guidelines for those. Mail should carry the complete facility name and state with no abbreviations, the inmate's full name and identifier, and the sender's full name and physical address. Mail delivery problems go to TextBehind support at info@TextBehind.com.",
        sourceLabel: "Fayette County Sheriff's Office: FCDC Inmate Mail Notice (PDF)",
        sourceUrl:
          "https://fcsotn.org/images/document/12959550/FCDC_Inmate_Mail_Notice_2Jan2025.pdf"
      },
      {
        title: "Court clerk and online payments",
        body: "Fayette County's Circuit & General Sessions Court page lists the General Sessions Court Clerk at 705 Justice Drive, Somerville, TN 38068, the same address as the Criminal Justice Center, phone 901-465-5205. The office is open Monday to Friday, 8:30 a.m. to 4:30 p.m. Court fines, fees, and costs can be paid online at courtfeepay.com by selecting Make a Payment, then choosing Tennessee and Fayette County. Court records can be searched by case or party name at fayette.tncrtinfo.com.",
        sourceLabel: "Fayette County, Tennessee: Circuit & General Sessions Court",
        sourceUrl: "https://fayettetn.us/departments/circuit-general-sessions-court/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Fayette County, TN jail?",
        answer:
          "Visits are arranged through GTL (ViaPath). The Sheriff's page lists no visiting hours, so check with the Sheriff's Office at 901-465-3456 or booking at 901-465-5247 before making plans."
      },
      {
        question: "Where do I send mail to a Fayette County, TN inmate?",
        answer:
          "Mail is scanned: Fayette County Jail, TN, the person's name and inmate ID, P.O. Box 247, Phoenix, MD 21131."
      },
      {
        question: "How do I reach the Fayette County, TN jail?",
        answer: "Call the Sheriff's Office at 901-465-3456, or booking at 901-465-5247."
      }
    ]
  },
  "kentucky/grayson-county": {
    facilityName: "Grayson County Detention Center",
    address: "320 Shaw Station Rd., Leitchfield, KY 42754",
    phone: "270-259-3636",
    operatedBy: "Grayson County Jailer",
    reviewedAt: "January 2, 2027",
    overview:
      "The Grayson County Jailer runs the Grayson County Detention Center in Leitchfield. The main (men's) facility is at 320 Shaw Station Rd., 270-259-3636; the female facility is at 300 Shaw Station Road, 270-971-2072; and the annex is at 203 S Heyser Dr., 270-259-8160. The jail also houses state and federal inmates.",
    contactSourceLabel: "Official Contact Us page",
    contactSourceUrl: "https://gcdetention.com/contact-us/",
    sections: [
      {
        title: "Visitation",
        body: "Visits last 15 minutes. County and state inmates have visits on Wednesdays and Saturdays, and federal inmates on Fridays and Sundays, from 8:30 to 10:30 a.m. and 12:30 to 3:00 p.m. Central Time. At the annex, window visits are Thursdays after 3:30 p.m., Saturdays, and Sundays, and contact visits are on Saturdays.",
        sourceLabel: "Official Contact Us page",
        sourceUrl: "https://gcdetention.com/contact-us/"
      },
      {
        title: "Money and commissary",
        body: 'Money can be deposited at the on-site JailATM kiosk from Tech Friends or online at jailatm.com. Postal money orders can be mailed to the jail addressed to "Inmate Accounts," in an envelope with no other mail.',
        sourceLabel: "Official Services page",
        sourceUrl: "https://gcdetention.com/posting-bonds/"
      },
      {
        title: "Phone and mail",
        body: "Phone service is through Combined Public Communications (CPC), 1-877-570-4268, with in-cell phones in permanent housing units. All mail except legal mail is opened and searched. Paper, stamps, envelopes, pens, photos, stickers, musical or recording cards, and large envelopes are not allowed. A newly admitted person is allowed calls to an attorney or a family member, generally within one hour of arrival, until one call is completed. People in isolation are taken to a phone at least once a week for a call of at least five minutes.",
        sourceLabel: "Official Services page",
        sourceUrl: "https://gcdetention.com/posting-bonds/"
      },
      {
        title: "Bail and court records",
        body: "Under an agreement with the Grayson County Circuit Clerk, the jail accepts District and Circuit ROR bonds, and District and Circuit cash bonds after the Clerk's office closes. Surety and partially secured bonds are posted at the Circuit Clerk's office. After regular business hours and on weekends, the jail may contact the Circuit Clerk for approval of Circuit surety and partially secured bonds, and the final decision rests with the Clerk. The jail posts the local court days: Grayson County Circuit Court on the 1st and 3rd Tuesday of every month, and District Court every Thursday.",
        sourceLabel: "Official Services page",
        sourceUrl: "https://gcdetention.com/posting-bonds/"
      },
      {
        title: "Fees charged to inmates",
        body: "The jail's posted fees are $35.00 per weekend for weekenders, $85.00 for the first weekend of work release (drug test included), $27.50 per day for work release with housing, and a $10.00 nurse fee. Anyone on work release has to provide an approved work schedule before booking. Inmates are subject to $20 drug testing at any time and pay their own doctor, hospital, dentist, optometrist, and pharmacy fees. Up to 50% of any money deposited on an inmate's account is taken for previous debt.",
        sourceLabel: "Grayson County Detention Center: Services",
        sourceUrl: "https://gcdetention.com/posting-bonds/"
      },
      {
        title: "Property",
        body: "Property is accepted by mail or at the bonding window only for the first 14 days of confinement; after that, items are bought from the commissary. Drop-off at the bonding window is Monday to Friday between 8:00 a.m. and 3:00 p.m. (CST), and nothing is taken at the visitation desk. The permitted items are 1 plain wedding band, 10 photos no larger than 5x7 (no photocopies or Polaroids), 3 white T-shirts without pockets, 5 pairs of white socks, 5 pairs of white underwear, and 2 pairs of white long john thermals. A mailed package needs a verifiable name and address, and packages from third-party vendors such as Amazon or Walmart.com are returned unopened. After release, property has to be picked up or mailed out within 30 days or it is destroyed. The jail's Services page separately lists photos as not allowed in the mail.",
        sourceLabel: "Grayson County Detention Center: Property",
        sourceUrl: "https://gcdetention.com/grayson-county-detention-centers-allowable-items/"
      },
      {
        title: "Attorney visits",
        body: "Attorneys can visit clients any day of the week. Attorney video conferences are booked by email to video@gcdetention.com; a first-time user sends a driver's license, bar card, and affiliated agency, and same-day video conferences are not authorized.",
        sourceLabel: "Grayson County Detention Center: Services",
        sourceUrl: "https://gcdetention.com/posting-bonds/"
      },
      {
        title: "Public defender",
        body: "Public defenders for Grayson County come from the Department of Public Advocacy's Elizabethtown Trial Office, 226 S Mulberry St., Elizabethtown, KY 42701, phone 833-385-6056. The same office serves Breckinridge, Hardin, LaRue, and Meade Counties.",
        sourceLabel: "Kentucky Department of Public Advocacy: Elizabethtown Trial Office",
        sourceUrl:
          "https://dpa.ky.gov/kentucky-department-of-public-advocacy/findhelp/find-a-dpa-office/elizabethtown-trial-office/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Grayson County jail?",
        answer:
          "County and state inmates have 15-minute visits on Wednesdays and Saturdays, and federal inmates on Fridays and Sundays, from 8:30 to 10:30 a.m. and 12:30 to 3:00 p.m. Central Time."
      },
      {
        question: "How do I put money on a Grayson County inmate's account?",
        answer:
          'Use the JailATM kiosk at the jail or jailatm.com, or mail a postal money order addressed to "Inmate Accounts."'
      },
      {
        question: "How do I reach the Grayson County jail?",
        answer: "Call the main facility at 270-259-3636, or the female facility at 270-971-2072."
      }
    ]
  },
  "indiana/jefferson-county": {
    facilityName: "Jefferson County Jail",
    address: "1150 JA Berry Lane, Madison, IN 47250",
    phone: "812-265-2649",
    operatedBy: "Jefferson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jefferson County Sheriff's Office Jail Division runs the Jefferson County Jail in Madison. The county lists the Jail Control and Communication Center at 1150 JA Berry Lane, 812-265-2649; the Jail Commander answers at 812-274-3962, ext. 1201.",
    contactSourceLabel: "Official Visitation page",
    contactSourceUrl: "https://www.jeffersoncounty.in.gov/312/Visitation",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video, Monday through Sunday from 9 a.m. to 9:30 p.m., and last 15 minutes. They are booked online or at the kiosk, ideally 24 hours ahead, not by phone. Each person gets one free onsite visit a week; remote visits cost money through Combined Public Communications (inmatesales.com, 1-866-340-7879). Onsite visitors need ID. An inmate may have 3 visitors per session. Every adult, 18 or older, needs their own scheduled visit, and up to 3 children may visit with a registered adult; children under 18 must be with a parent or guardian and present an ID card. The inmate decides who gets the one free visit each week. Jail staff do not tell an inmate about a scheduled visit, and a visit missed because the inmate is at court is canceled or rescheduled.",
        sourceLabel: "Official Visitation page",
        sourceUrl: "https://www.jeffersoncounty.in.gov/312/Visitation"
      },
      {
        title: "Money and commissary",
        body: "Deposits are made online at jailatm.com or at the ATM kiosk in the Sheriff's Office lobby; the jail does not take cash or money orders for commissary. JailATM answers at 812-627-5476. Glasses and medication are the only items that can be dropped off at the jail. No reading material may be brought in; inmates have access to books inside the jail once a week.",
        sourceLabel: "Official Inmate Information page",
        sourceUrl: "https://www.jeffersoncounty.in.gov/273/Inmate-Information-Roster"
      },
      {
        title: "Phone and mail",
        body: "Calls are collect calls placed by the inmate; to block a number, contact the Jail Division. The county's mailing address for inmates is the person's first and last name, C/O Jefferson County Jail, 317 Walnut Street, Madison, IN 47250, with the sender's full name and return address. No payments, stickers, glitter, cards, coloring pages, or Polaroid photos. Mail with no return address is placed in the inmate's property until release, and other mail that breaks the rules is returned to the sender. Nothing may be written on the envelope besides the sender's and the inmate's information. Staff do not pass messages to inmates, apart from emergencies approved by the Jail Commander.",
        sourceLabel: "Official Inmate Information page",
        sourceUrl: "https://www.jeffersoncounty.in.gov/273/Inmate-Information-Roster"
      },
      {
        title: "Bail and court records",
        body: "Before the initial hearing, and whenever the Clerk's Office is closed, the county says bond can be paid with cash at the Sheriff's Office 24/7. The same page also says a bond paid at the Jefferson County Jail must be paid with a debit or credit card, and it does not reconcile the two statements. After the initial hearing, bond can be paid at the Clerk's Office, which charges a $5.00 fee on all bonds; the receipt is brought to the Sheriff's Office Jail Division, where jail staff verify it before the release. Any bond over $10,000 is paid at the Clerk's Office. A bond cannot be split between cash and a card, and photo ID is required.",
        sourceLabel: "Official Inmate Information page",
        sourceUrl: "https://www.jeffersoncounty.in.gov/273/Inmate-Information-Roster"
      },
      {
        title: "Medical co-pays",
        body: "Quality Correctional Care provides medical services at the jail, with medical personnel available 24 hours a day. Inmates are charged co-pays: $15 for a doctor or nurse visit, $15 for a dentist visit, $15 for a new prescription, $15 for monthly refills, and $7.50 for over-the-counter medication.",
        sourceLabel: "Jefferson County Sheriff: Inmate Information & Roster",
        sourceUrl: "https://www.jeffersoncounty.in.gov/273/Inmate-Information-Roster"
      },
      {
        title: "Which court hears the case",
        body: "Jefferson Circuit Court handles murder and Level 1 to 4 felony cases. Its office is at 300 E Main Street, Room 300, Madison, IN 47250, phone 812-265-8930. Jefferson Superior Court handles misdemeanors and Level 5 and 6 felonies from Room 205 of the same building, phone 812-265-8914. The county notes there are occasional exceptions.",
        sourceLabel: "Jefferson County: Circuit & Superior Courts",
        sourceUrl: "https://jeffersoncounty.in.gov/537/Circuit-Superior-Courts"
      },
      {
        title: "Clerk's Office",
        body: "The Clerk of the Circuit and Superior Courts is at 300 E Main Street, Room 203, Madison, IN 47250. The county lists the office hours as 8 a.m. to 4 p.m., the phone as 812-265-8922, and the fax as (812)273-5428. The Clerk asks people to verify the cause number and payment amount with the office before paying.",
        sourceLabel: "Jefferson County: Clerk",
        sourceUrl: "https://jeffersoncounty.in.gov/158/Clerk"
      },
      {
        title: "Public defender",
        body: "The Jefferson County Public Defender's Office is at 307 Jefferson Street, Madison, IN 47250, phone 812-801-2090, fax 812-801-2089. It represents indigent people in criminal, juvenile, and civil appointments.",
        sourceLabel: "Jefferson County: Public Defender's Office",
        sourceUrl: "https://jeffersoncounty.in.gov/613/Public-Defenders-Office"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Jefferson County, IN jail?",
        answer:
          "Book a 15-minute video visit online or at the kiosk, ideally 24 hours ahead; visits run daily from 9 a.m. to 9:30 p.m."
      },
      {
        question: "How do I put money on a Jefferson County, IN inmate's account?",
        answer:
          "Use jailatm.com or the ATM kiosk in the Sheriff's Office lobby. Cash and money orders are not accepted."
      },
      {
        question: "How do I reach the Jefferson County, IN jail?",
        answer:
          "The county lists the Jail Control and Communication Center at 812-265-2649, at 1150 JA Berry Lane in Madison. The Jail Commander has a separate line, 812-274-3962, ext. 1201. Visits cannot be booked by phone; that is done online or at the kiosk."
      }
    ]
  },
  "indiana/wayne-county": {
    facilityName: "Wayne County Detention Center",
    address: "Sheriff's Office: 200 E Main Street, Richmond, IN 47374",
    phone: "765-973-9393",
    operatedBy: "Wayne County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Wayne County Sheriff's Office runs the Wayne County Detention Center in Richmond. The Sheriff's site gives the office address, 200 E Main Street, and its line, 765-973-9393 (8 a.m. to 5 p.m. weekdays), but not a separate jail street address. Jail information answers at 765-973-9397.",
    contactSourceLabel: "Official Bonding page",
    contactSourceUrl: "https://www.sheriff.co.wayne.in.us/bonding",
    sections: [
      {
        title: "Visitation",
        body: "The jail encourages remote video visits, which are set up at cpcjail.com. Video visits, on site and remote, run every day from 7:00 a.m. to 12:45 p.m., 1:30 to 5:45 p.m., and 6:30 to 10:45 p.m.; a block from 11:30 p.m. to 2:30 a.m. is for lockdown visitation only. Each visit runs 15 minutes, and an off-site visit is charged at $.39 per minute. On site, no more than 4 visitors may see an inmate, children included, and a general population inmate is allowed one visit every six hours. Visitors 18 and older show a driver's license or state identification card; those 17 and younger are signed in by name and date of birth. Bags, purses, cell phones, strollers, car seats, food, and drinks cannot be brought in. A visit can be denied when the visitor is a known victim in the inmate's case, when a no-contact, restraining, or protective order exists between the two, or when the visitor was a victim of domestic violence involving the inmate within the last six months.",
        sourceLabel: "Official Visitation page",
        sourceUrl: "https://www.sheriff.co.wayne.in.us/visitation"
      },
      {
        title: "Money and commissary",
        body: "Money can be deposited at any hour at the Turn Key Corrections kiosk in the lobby, which takes cash and cards but gives no receipt, or online at inmatecanteen.com (kiosk problems: 1-715-386-5700). Commissary orders are processed every Tuesday at 11 a.m. and handed out on Friday or Saturday. A second lobby kiosk, run by Combined Public Communications, takes deposits to an inmate's phone PIN debit account at any hour and does give a receipt; problems with it go to 1-877-570-4268.",
        sourceLabel: "Official Leaving Money for an Inmate page",
        sourceUrl: "https://www.sheriff.co.wayne.in.us/inmateMoney"
      },
      {
        title: "Phone and messages",
        body: "Phones run through Combined Public Communications (CPC) from 7 a.m. to 11 p.m.; calls are collect unless the person has money on a PIN debit account. Emails, photo emails, and text messages can be sent through inmatecanteen.com. The Sheriff's site does not give a postal mailing address for inmates. Each inmate is given a PIN for the phone system at admission, and with money on the PIN debit account can call cell phones. Call blocks and refunds are handled by CPC at 1-877-570-4268.",
        sourceLabel: "Official Inmate Phones page",
        sourceUrl: "https://www.sheriff.co.wayne.in.us/inmatePhones"
      },
      {
        title: "Bail and court records",
        body: "Bond is paid at a kiosk in the Detention Center lobby, 24 hours a day; credit card and remote bonds are not accepted. For the bond amount, type, and charges, call jail information at 765-973-9397. The amount, type of bond, and charges can also be checked in person at the jail information window. The Sheriff's Office says the inmate is released as soon as possible after the bond is paid.",
        sourceLabel: "Official Bonding page",
        sourceUrl: "https://www.sheriff.co.wayne.in.us/bonding"
      },
      {
        title: "Indigent commissary and missing items",
        body: "An inmate with less than $1.00 on their account for a week or longer is treated as indigent and can order from an indigent list at no cost. Turn Key Corrections does not refund money for missing or damaged items; it replaces them the following week, and the inmate has to report the problem to commissary staff before going back to the housing unit. Items that family and friends buy on inmatecanteen.com are added to the inmate's order for that week.",
        sourceLabel: "Wayne County Sheriff: Commissary Information",
        sourceUrl: "https://www.sheriff.co.wayne.in.us/commissary"
      }
    ],
    faq: [
      {
        question: "How do I post bond at the Wayne County, IN jail?",
        answer:
          "Use the kiosk in the Detention Center lobby, open 24 hours a day. Credit card and remote bonds are not accepted."
      },
      {
        question: "How do I put money on a Wayne County, IN inmate's account?",
        answer: "Use the Turn Key Corrections kiosk in the lobby or inmatecanteen.com."
      },
      {
        question: "How do I reach the Wayne County, IN jail?",
        answer: "Call jail information at 765-973-9397, or the Sheriff's Office at 765-973-9393."
      }
    ]
  },
  "louisiana/st-charles-parish": {
    facilityName: "Nelson Coleman Correctional Center",
    address: "5061 Highway 3127, Killona, LA 70057",
    phone: "985-783-1164",
    operatedBy: "St. Charles Parish Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The St. Charles Parish Sheriff's Office runs the Nelson Coleman Correctional Center at 5061 Highway 3127 in Killona, open 24 hours a day (985-783-1164). It opened in 2001, holds up to 600 people, and averages about 550. The Sheriff's site does not give mail, deposit, or phone instructions, so call the jail for those.",
    contactSourceLabel: "Official Corrections page",
    contactSourceUrl: "https://www.stcharlessheriff.org/116/Corrections",
    sections: [
      {
        title: "Visits and court appearances",
        body: "The jail has video visitation and video arraignment. The Sheriff's site does not list a visiting schedule, rules, or the company that runs the visits; ask the jail at 985-783-1164.",
        sourceLabel: "Official Corrections page",
        sourceUrl: "https://www.stcharlessheriff.org/116/Corrections"
      },
      {
        title: "Medical care and programs",
        body: "The jail clinic has doctors, nurses, a dentist, pharmacists, and an x-ray technician. Care it cannot give is sent to a state hospital. More than 80 volunteers lead religious services.",
        sourceLabel: "Official Religious and Medical Services page",
        sourceUrl: "https://www.stcharlessheriff.org/119/Religious-Medical-Services"
      },
      {
        title: "Fines and bond refunds",
        body: "The Sheriff's Bonds and Fines Section is on the second floor of the courthouse at 15045 River Road, Hahnville, open 8 a.m. to 4:30 p.m. on weekdays (985-783-1151). It takes traffic and criminal fines in person, by mail to P.O. Box 426, Hahnville, LA 70057, or online through nCourt. Bond refunds go out twice a month. A voice recording of traffic fine amounts is available 24 hours a day at (985) 783-6437.",
        sourceLabel: "Official Bonds and Fines page",
        sourceUrl: "https://www.stcharlessheriff.org/109/Bonds-Fines"
      },
      {
        title: "Records requests",
        body: "A public records request to the Sheriff's Office must be in writing and identify the records wanted. Mail it to the St. Charles Parish Sheriff's Office, P.O. Box 426, Hahnville, LA 70057, or deliver it in person at 260 Judge Edward Dufresne Parkway, Luling, LA 70070; a request sent any other way is not treated as received. Initial incident reports and motor vehicle crash reports can be viewed or bought in person at the Records Division on the 3rd floor of the Hahnville courthouse, 15045 River Road. Copies cost $1 per page, and audio or video recordings cost $1 per minute plus $10 per disk. Apart from the initial report, criminal offense records generally are not public until the case is adjudicated, and reports identifying juvenile offenders are released only on a court order. The Legal Affairs Division answers questions at (985) 783-6237, Monday through Friday, 8:00 am to 4:30 pm.",
        sourceLabel: "St. Charles Parish Sheriff: Public Records and Legal Affairs",
        sourceUrl: "https://www.stcharlessheriff.org/95/Public-Records-and-Legal-Affairs"
      },
      {
        title: "Classes and work programs",
        body: "The jail holds regular classes for inmates such as Alcoholics Anonymous. It also has outreach, work, and work release programs, which the Sheriff describes on a separate Outreach and Worker Programs page.",
        sourceLabel: "St. Charles Parish Sheriff: Programs",
        sourceUrl: "https://www.stcharlessheriff.org/118/Programs"
      },
      {
        title: "Public defender",
        body: "St. Charles Parish is District 29 of the state public defender system. The district's main office is at 13309 River Road, Luling, LA 70070, phone (985) 331-5170, fax (985) 785-6831. It is open Monday through Thursday 8:30am to 4:00pm and Friday 8:30am to 1:00pm.",
        sourceLabel: "Louisiana Office of the State Public Defender: District 29",
        sourceUrl: "https://www.statepublicdefender.la.gov/district-offices/district-29/"
      },
      {
        title: "Clerk of Court and District Attorney",
        body: "The state corrections department lists the St. Charles Parish Clerk of Court at (985) 783-6632, P.O. Box 424, Hahnville, LA 70057. It lists the District Attorney at (985) 783-6263, P.O. Box 680, Hahnville, LA 70057-0680.",
        sourceLabel: "Louisiana Department of Public Safety and Corrections: St. Charles Parish",
        sourceUrl: "https://doc.la.gov/location/st-charles-parish"
      }
    ],
    faq: [
      {
        question: "Where is the St. Charles Parish jail?",
        answer:
          "The Nelson Coleman Correctional Center is at 5061 Highway 3127, Killona, LA 70057. It answers at 985-783-1164, 24 hours a day."
      },
      {
        question: "How do I pay a St. Charles Parish fine or get a bond refund?",
        answer:
          "Contact the Sheriff's Bonds and Fines Section at 15045 River Road, Hahnville, 985-783-1151. Fines can also be paid online through nCourt; bond refunds are issued twice a month."
      },
      {
        question: "How do I send money or mail to someone in the St. Charles Parish jail?",
        answer: "The Sheriff's site does not explain this. Call the jail at 985-783-1164 and ask."
      }
    ]
  },
  "louisiana/st-john-the-baptist-parish": {
    facilityName: "Lt. Sherman Walker Correctional Facility",
    address: "100 Deputy Barton Granier Dr., LaPlace, LA 70068",
    phone: "985-359-8622",
    operatedBy: "St. John the Baptist Parish Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The St. John the Baptist Parish Sheriff's Office runs the Lt. Sherman Walker Correctional Facility at 100 Deputy Barton Granier Drive in LaPlace. It opened in February 1997 as a 300-bed jail. The Corrections Division and booking desk answer at 985-359-8622. The Sheriff's site does not give visiting, phone, mail, or bond instructions, so call the jail for those.",
    contactSourceLabel: "Official Parish Prison page",
    contactSourceUrl: "https://stjohnsheriff.org/crime-arrests/parish-prison/",
    sections: [
      {
        title: "Money and commissary",
        body: "A kiosk in the intake and booking lobby takes cash only, at any hour, and the money posts at once; you need the person's CCN number. Card deposits can be made online through Forecomm Solutions and also post at once. Money orders can be mailed and take one to three business days. The Sheriff's site does not list fees.",
        sourceLabel: "Official Inmate Money and Commissary page",
        sourceUrl: "https://stjohnsheriff.org/inmate_money_and_commissary/"
      },
      {
        title: "Jail contacts and booking",
        body: "The Corrections Division and the booking desk share the number 985-359-8622 (booking also answers at 985-359-8623); the fax is 985-653-7418. The state Department of Corrections lists the jail as the Sherman Walker Correctional Center at 985-359-8716.",
        sourceLabel: "Official Division Directory",
        sourceUrl: "https://stjohnsheriff.org/about-us/division-directory/"
      },
      {
        title: "Victim notification",
        body: "The Sheriff points victims to Louisiana's victim notification program, LAVNS, at 1-866-528-6748 or through VINE. For help, call 985-652-9513, extension 8702. A forgotten LAVNS PIN can be retrieved in person, with identification, at the Sheriff's Data Processing Division, Monday through Friday, 8:30am to 4:30pm, excluding holidays.",
        sourceLabel: "Official Victim Notification page",
        sourceUrl: "https://stjohnsheriff.org/louisiana-victims-notification-program/"
      },
      {
        title: "Records requests",
        body: "A record check costs $10 a person. Printed documents up to five pages cost $25, a CD costs $50, and mailing adds $10. Six or more printed pages cost $25.00 plus $1.00 for each page over five, and fingerprinting, when it is required, adds a $10.00 processing fee. Someone asking for a check on another person must provide that person's signed release.",
        sourceLabel: "Official Public Records page",
        sourceUrl: "https://stjohnsheriff.org/public-records-request-cost-requirements/"
      },
      {
        title: "Bonds, fines, and records offices",
        body: "Tickets, bonds, and fines are handled by the Sheriff's Administrative Civil Services in the Percy Hebert Building, 1801 West Airline Highway, LaPlace; the division's number is (985) 652-9513. The Records Division is in the same building at (985) 359-8873, fax 985-652-7916.",
        sourceLabel: "St. John the Baptist Parish Sheriff: Division Directory",
        sourceUrl: "https://stjohnsheriff.org/about-us/division-directory/"
      },
      {
        title: "Clerk of Court",
        body: "The Clerk of Court has an office at the Edgard Courthouse, 2393 Highway 18, Edgard, LA 70049, and one at 1811 W. Airline Hwy., LaPlace, LA 70068. Hours are Monday through Friday, 8:30 a.m. to 4:30 p.m., and the LaPlace office closes from 12 to 1 each day. The phone numbers are 985.497.3331 in Edgard and 985.652.8041 in LaPlace, and mail goes to P.O. Box 280, Edgard, LA 70049. For an expungement, the form has to be filled out before it is brought in, because the clerk's staff cannot help complete it, and the Sheriff's Office supplies the fingerprints and arrest report that go with it.",
        sourceLabel: "St. John the Baptist Parish Clerk of Court: Criminal",
        sourceUrl: "https://www.sjbparishclerk.gov/criminal"
      },
      {
        title: "Public defender",
        body: "The District 40 public defender office serves the parish from 75 Dominican Drive, Suite 202, La Place, LA 70068, phone (985) 651-6677. Office hours are Monday through Thursday 9:00am to 4:30 pm and Friday 9:00am to 12:30pm.",
        sourceLabel: "Louisiana Office of the State Public Defender: District 40",
        sourceUrl: "https://www.statepublicdefender.la.gov/district-offices/district-40/"
      }
    ],
    faq: [
      {
        question: "How do I put money on a St. John the Baptist Parish inmate's account?",
        answer:
          "Use the cash-only kiosk in the booking lobby with the person's CCN number, deposit by card online through Forecomm Solutions, or mail a money order."
      },
      {
        question: "How do I reach the St. John the Baptist Parish jail?",
        answer: "Call the Corrections Division and booking desk at 985-359-8622."
      },
      {
        question:
          "How do I find out when someone is released from the St. John the Baptist Parish jail?",
        answer:
          "Register with Louisiana's victim notification line, LAVNS, at 1-866-528-6748, or through VINE."
      }
    ]
  },
  "louisiana/iberville-parish": {
    facilityName: "Iberville Parish Jail",
    address: "59605 Bayou Road, Plaquemine, LA 70765",
    phone: "225-687-3553",
    operatedBy: "Iberville Parish Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Iberville Parish Sheriff's Office runs the Iberville Parish Jail on Bayou Road in south Plaquemine. It holds up to 120 men and women, books people arrested in the parish, and handles their bonds. Inmate records and the jail commissary answer at 225-687-3553. The Sheriff's site does not give visiting, phone, mail, or deposit instructions, so call the jail for those.",
    contactSourceLabel: "Louisiana Department of Corrections parish page",
    contactSourceUrl: "https://doc.la.gov/location/iberville-parish",
    sections: [
      {
        title: "Jail contacts",
        body: "Inmate records at the jail answer at 225-687-3553. The Sheriff's main office is at 58050 Meriam Street in Plaquemine and answers at 225-687-5100 or 1-800-577-4873. The same list gives separate lines for warrants, 225-687-5120, and criminal records, 225-687-5125.",
        sourceLabel: "Official Contact Us page",
        sourceUrl: "https://ibervillesheriff.com/contact-us/"
      },
      {
        title: "Booking and bonds",
        body: "The jail processes everyone arrested in the parish and handles bonding. The Sheriff's site does not give bond hours, payment methods, or a bond desk number; ask the jail at 225-687-3553.",
        sourceLabel: "Official Corrections and Parish Jail page",
        sourceUrl: "https://ibervillesheriff.com/department/corrections-parish-jail/"
      },
      {
        title: "Records requests",
        body: "The Sheriff's Office takes public records requests through an online form, which lists jail and booking records among the record types and sends the records by email; fees may apply. Video requests get a cost estimate first and are paid by business check or money order.",
        sourceLabel: "Official Public Records Request page",
        sourceUrl: "https://ibervillesheriff.com/public-records-request/"
      },
      {
        title: "Money and commissary",
        body: "The jail commissary answers at 225-687-3553. The Sheriff's site does not name a deposit company or kiosk or list fees, so call that number before you send money.",
        sourceLabel: "Official Contact Us page",
        sourceUrl: "https://ibervillesheriff.com/contact-us/"
      },
      {
        title: "State listing: jail fax, clerk, and district attorney",
        body: "The state corrections department lists the jail's fax as (225) 687-5295 and its address as P.O. Box 449, 59605 Bayou Road, Plaquemine, LA 70765. The listing does not say whether letters to inmates should use the P.O. box. It gives the Clerk of Court at (225) 687-5160, P.O. Box 423, Plaquemine, LA 70764, and the District Attorney at (225) 687-5210, P.O. Drawer 880, Plaquemine, LA 70765-0880.",
        sourceLabel: "Louisiana Department of Public Safety and Corrections: Iberville Parish",
        sourceUrl: "https://doc.la.gov/location/iberville-parish"
      },
      {
        title: "Public defender",
        body: "Public defense in Iberville Parish comes from District 18, which also covers Pointe Coupee and West Baton Rouge parishes. The Iberville Parish office is at 58065 Meriam Street, Plaquemine, LA 70764, phone (225) 238-5080, open Monday through Friday 9:00am to 5:00pm.",
        sourceLabel: "Louisiana Office of the State Public Defender: District 18",
        sourceUrl: "https://www.statepublicdefender.la.gov/district-offices/district-18/"
      }
    ],
    faq: [
      {
        question: "Where is the Iberville Parish jail?",
        answer:
          "The Iberville Parish Jail is at 59605 Bayou Road, Plaquemine, LA 70765. It answers at 225-687-3553."
      },
      {
        question: "How do I ask for Iberville Parish jail or booking records?",
        answer:
          "Use the Sheriff's online public records request form and choose jail or booking records. Records are sent by email, and fees may apply."
      },
      {
        question: "How do I visit, call, or send money to someone in the Iberville Parish jail?",
        answer: "The Sheriff's site does not explain this. Call the jail at 225-687-3553 and ask."
      }
    ]
  },
  "louisiana/assumption-parish": {
    facilityName: "Assumption Parish Detention Center",
    address: "233 Highway 1008, Napoleonville, LA 70390",
    phone: "985-369-7283",
    operatedBy: "Assumption Parish Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Assumption Parish Sheriff's Office runs the Assumption Parish Detention Center at 233 Highway 1008 in Napoleonville (985-369-7283). It is a medium-security jail for 128 people, and everyone arrested in the parish by state or local officers is booked there. Some inmates work on a trustee detail that maintains the jail and parish property. The Sheriff's site does not give visiting, phone, mail, deposit, or bond instructions, so call the jail for those.",
    contactSourceLabel: "Official Contact Us page",
    contactSourceUrl: "https://www.assumptionsheriff.com/contact-us/",
    sections: [
      {
        title: "Visits, calls, and mail",
        body: "The Sheriff's site does not give a visiting schedule or phone and mail rules; call the Detention Center at 985-369-7283 before you go. Women and juveniles who are arrested are housed in other parishes' facilities, so ask where the person is held.",
        sourceLabel: "Official Divisions page",
        sourceUrl: "https://www.assumptionsheriff.com/about-us/divisions/"
      },
      {
        title: "Jail and Sheriff's Office contacts",
        body: "The Detention Center answers at 985-369-7283; its fax is 985-369-9782. The Sheriff's administrative office is at 112 Franklin Street in Napoleonville and answers at 985-369-7281. Mail for the Sheriff's Office goes to P.O. Box 69, Napoleonville, LA 70390.",
        sourceLabel: "Official Contact Us page",
        sourceUrl: "https://www.assumptionsheriff.com/contact-us/"
      },
      {
        title: "Victim notification and state prisoners",
        body: "The Louisiana Automated Victim Notification System tells registered victims when a person's custody status changes; it answers at 866-528-6748. People serving state sentences are found through the Department of Corrections offender locator at 225-383-4580, which is updated every 24 hours and does not cover people awaiting trial or serving parish sentences. Callers to the locator need the person's DOC number or their name and date of birth, and it gives the housing assignment, the facility's address, a contact phone number, and the projected release date. LAVNS is also online at vinelink.com, where many local jurisdictions show a person's custody and case status until the person is sentenced to state custody.",
        sourceLabel: "Official Locate a DOC Inmate page",
        sourceUrl: "https://www.assumptionsheriff.com/services/locate-a-doc-inmate/"
      },
      {
        title: "Fines and criminal records",
        body: "The Sheriff's Civil and Administrative Division collects fines and keeps criminal records. The Sheriff's site gives no payment steps or request form for either; call the administrative office at 985-369-7281.",
        sourceLabel: "Official Divisions page",
        sourceUrl: "https://www.assumptionsheriff.com/about-us/divisions/"
      },
      {
        title: "Public defender",
        body: "Assumption Parish belongs to public defender District 23, along with Ascension and St. James parishes. The district lists an Assumption location at the Assumption Parish Courthouse, 4809 Highway 1, 2nd Floor, Napoleonville, LA 70390. The only phone number on the district's page, (225) 647-9673, is given for its Gonzales office at the Ascension Parish Courthouse Annex.",
        sourceLabel: "Louisiana Office of the State Public Defender: District 23",
        sourceUrl: "https://www.statepublicdefender.la.gov/district-offices/district-23/"
      },
      {
        title: "Clerk of Court and District Attorney",
        body: "The state corrections department's listing for Assumption Parish gives the Clerk of Court at (985) 369-6653, fax (985) 369-2032, P.O. Box 249, Napoleonville, LA 70390. The District Attorney is listed at (225) 473-6777, 305 Chetimatches Street, Donaldsonville, LA 70346.",
        sourceLabel:
          "Louisiana Department of Public Safety and Corrections: Assumption Parish jails and offices",
        sourceUrl: "https://doc.la.gov/location/assumption-jails-offices/"
      }
    ],
    faq: [
      {
        question: "Where is the Assumption Parish jail?",
        answer:
          "The Assumption Parish Detention Center is at 233 Highway 1008, Napoleonville, LA 70390. It answers at 985-369-7283."
      },
      {
        question: "Are women held at the Assumption Parish Detention Center?",
        answer:
          "No. The Sheriff's Office says women and juveniles who are arrested are housed at facilities in surrounding parishes."
      },
      {
        question: "How do I visit, call, or send money to someone in the Assumption Parish jail?",
        answer: "The Sheriff's site does not explain this. Call the jail at 985-369-7283 and ask."
      }
    ]
  },
  "wisconsin/dunn-county": {
    facilityName: "Dunn County Jail",
    address: "615 Stokke Parkway, Menomonie, WI 54751",
    phone: "715-232-2220",
    operatedBy: "Dunn County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Dunn County Jail is at 615 Stokke Parkway in Menomonie and holds sentenced and unsentenced men and women. It answers at 715-232-2220. The county's Jail page links the Current Inmate List this roster comes from, which is updated each morning between 5 and 7 a.m.",
    contactSourceLabel: "Official Jail page",
    contactSourceUrl: "https://dunncountywi.gov/jail",
    sections: [
      {
        title: "Visits",
        body: "Public visits are by video. Every visitor registers first with the jail's video provider, NCIC, and submits the documents it asks for; once approved, visits can be scheduled right away, for up to 30 minutes each. Visiting hours are 5 a.m. to 10:15 p.m., except 11 a.m. to noon and 4 to 5 p.m. On-site visits are limited to three a week; off-site visits have no limit. NCIC customer service is 1-800-943-2189. Attorneys, ministers, counselors, and other recognized professionals can visit daily from 8:30 a.m. to 10 p.m., outside meal times. Attorneys can also schedule video visits online after registering with NCIC; those visits are free and not recorded, between 5 a.m. and 10:15 p.m.",
        sourceLabel: "Official Jail page",
        sourceUrl: "https://dunncountywi.gov/jail"
      },
      {
        title: "Phone calls and messages",
        body: "Inmates cannot receive calls, though approved inmates can get voicemail messages. They call out from phones in each housing area or from tablets, through NCIC prepaid calling: $0.16 a minute within the United States, $0.25 to Mexico and Canada, and $0.35 elsewhere, with no connection fee. Three-way calls are prohibited. The same NCIC account pays for video visits at $0.30 a minute, messages at $0.25 each, and picture or video messages at $0.35 each. Accounts are set up online with NCIC or at 1-800-943-2189.",
        sourceLabel: "Official Prepaid Phone Services page",
        sourceUrl:
          "https://dunncountywi.gov/index.asp?SEC=%7BDE58ACC8-BF74-40B9-AEB1-0AF600BE29D9%7D"
      },
      {
        title: "Adding money and posting bond",
        body: "Money can be added at the kiosk in the jail lobby, with a $2 fee per transaction and a 10% surcharge on credit cards; by money order mailed to the inmate at 615 Stokke Pkwy., Suite D100, Menomonie, WI 54751; or online through JailATM, where fees may apply. Bond can be posted at the kiosk or through JailATM: apply the funds to the inmate's bond so they go straight to it and are not taken for debts. Emails and images can be sent to inmates through a JailFunds account, where fees may apply.",
        sourceLabel: "Official Inmate Funds and Email page",
        sourceUrl:
          "https://dunncountywi.gov/index.asp?SEC=%7B8700FD54-9456-4E35-AB6F-E608DBA80786%7D"
      },
      {
        title: "Jail contacts",
        body: "The jail is at 615 Stokke Parkway, Menomonie, WI 54751. Its phone and auto attendant are at 715-232-2220 and its fax is 715-232-1845; the jail nurse is at 715-231-2943.",
        sourceLabel: "Official Jail page",
        sourceUrl: "https://dunncountywi.gov/jail"
      },
      {
        title: "Huber work release and jail fees",
        body: "The court may give a person sentenced to the Dunn County Jail Huber (work release) privileges. The county's posted costs are $105 a week for a sentenced inmate, $140 a week for in-county Huber, and $175 a week for out-of-county Huber, plus a $30 Huber processing fee and an electronic monitor processing fee of $35 in county or $100 out of county. Every sentenced inmate pays a $25.00 deposit when reporting to the jail. Huber payments are made weekly and the bill has to stay current for the privilege to continue; inmates released for childcare or school are billed the same as those who work. Since January 1, 2024, an inmate with Huber work release must have an electronic monitoring unit when the conditions in the jail's memo apply.",
        sourceLabel: "Dunn County: Huber/Work Release",
        sourceUrl: "https://dunncountywi.gov/huber"
      },
      {
        title: "Clerk of Courts and court dates",
        body: "The Clerk of Circuit Courts is at the jail's street address, 615 Stokke Parkway, in Suite 1500, open Monday through Friday from 8:00am to 4:30pm; phone (715) 232-2611, fax (715) 232-6888. Court dates are shown on each case at wcca.wicourts.gov, and the Clerk's office can be called if you cannot find the case number. The criminal lines are 715-231-6630 for Branch I, 715-231-6624 for Branch II, and 715-231-6623 for Branch III. People who turn in the Clerk's reminder form get a text message at 6:00 p.m. two days before a scheduled hearing.",
        sourceLabel: "Dunn County: Clerk of Courts",
        sourceUrl: "https://dunncountywi.gov/clerkofcourts"
      },
      {
        title: "Public defender and warrants",
        body: "Dunn County sends people who cannot afford a lawyer to the State Public Defender's Hudson office, 2100 O'Neil Rd, Suite 400, Hudson, WI 54016, phone 715-650-9777. Representation is not automatic: you meet with the office and complete a financial application. If the Public Defender is unable to appoint a lawyer, form GF-152A asks the court for one, and it is filed with the Dunn County Clerk of Courts in person, by mail, by fax at 715-232-6888, or by eFiling. About a Dunn County warrant, call the Clerk of Courts at 715-232-2611 and press 0, Monday through Friday from 8:00 a.m. to 4:30 p.m.; after hours the county says to contact the jail at 715-232-2220 to turn yourself in.",
        sourceLabel: "Dunn County: Criminal Cases",
        sourceUrl: "https://dunncountywi.gov/criminal_cases"
      },
      {
        title: "Programs in the jail",
        body: "Education classes meet Monday and Wednesday, 10 to 11:45 for women and 12:30 to 2pm for men, and are open to inmates 21 and older preparing for the GED. Alcoholics Anonymous meets every other Wednesday at 6:00 p.m. for men and once a month for women. The Jail Substance Use Program offers free recovery services. Alcohol and drug assessments ordered by a court or by probation and parole are done at the jail by Arbor Place, and the inmate pays Arbor Place in advance.",
        sourceLabel: "Dunn County: Jail Programs",
        sourceUrl: "https://dunncountywi.gov/index.asp?SEC={DE929EA4-77AC-44AA-9363-9447F8087AD0}"
      }
    ],
    faq: [
      {
        question: "Where is the Dunn County jail?",
        answer:
          "The Dunn County Jail is at 615 Stokke Parkway, Menomonie, WI 54751. It answers at 715-232-2220."
      },
      {
        question: "How do I visit someone in the Dunn County jail?",
        answer:
          "Visits are by video. Register with the jail's video provider, NCIC, and once approved schedule visits of up to 30 minutes between 5 a.m. and 10:15 p.m., except 11 a.m. to noon and 4 to 5 p.m. On-site visits are limited to three a week."
      },
      {
        question: "How do I post bond at the Dunn County jail?",
        answer:
          "Use the kiosk in the jail lobby or pay online through JailATM, and apply the funds to the inmate's bond so they go straight to it."
      }
    ]
  },
  "florida/flagler-county": {
    facilityName: "Sheriff Perry Hall Inmate Detention Facility",
    address: "1002 Justice Lane, Bunnell, FL 32110",
    phone: "386-437-4116",
    operatedBy: "Flagler County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Flagler County Sheriff's Office runs the Sheriff Perry Hall Inmate Detention Facility, also called the Flagler County Inmate Facility, at 1002 Justice Lane in Bunnell. It has 15 housing units and room for 400 people, sentenced and awaiting trial.",
    contactSourceLabel: "Official Court and Detention page",
    contactSourceUrl: "https://flaglersheriff.com/divisions/court-and-detention/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video at the Video Visitation Center, 1001 Justice Lane, Bunnell, (386) 586-4871, from 9 to 11 a.m. and 1 to 4 p.m., Monday through Friday. Each inmate may have two 60-minute visits a week. Bring a valid government photo ID; car keys and ID are the only items allowed. A visit can be scheduled online, by calling 386-586-4871, or in person at the receptionist desk in the front lobby at 1001 Justice Lane; same-day appointments are first-come, first-served. Children of any age may take part when an adult is with them. A visit is denied if the visitor is a victim of a violent crime involving the inmate, or if an injunction or a judge's no-contact order stands between them. Private attorneys and public defenders may visit at any time, subject to space.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://flaglersheriff.com/divisions/court-and-detention/jail-visitation/"
      },
      {
        title: "Money and commissary",
        body: "Money can be added at the lobby kiosk at 1001 Justice Lane (cash or card, weekdays 8 a.m. to 5 p.m.), online at AccessCorrections.com, by phone at 1-866-345-1884, in cash at CashPayToday retailers, or by money order mailed to the facility payable to the Flagler County Inmate Trust Fund. The kiosk accepts cash only in $5, $10, $20, $50 and $100 bills and posts funds to the account in real time. A mailed money order must arrive before 4:00 pm on Tuesday to be available for commissary purchases on Wednesday, and it must carry the sender's name and return address and the inmate's name. Phone deposits take Visa and MasterCard. CashPayToday retailers take cash only and scan a barcode that you get by registering at cashpaytoday.com.",
        sourceLabel: "Official inmate funds page",
        sourceUrl: "https://flaglersheriff.com/inmate-funds"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to Flagler County Jail, inmate name and ID, P.O. Box 16120, Jonesboro, AR 72401; it is scanned and delivered on tablets. The sender's full name and address must be on the envelope. Legal mail goes to Flagler County Jail, 1002 Justice Lane, Bunnell, FL 32110. Mail is processed daily, Monday through Saturday except holidays, and inmates can retrieve it the same day. Books, magazines and other publications sent to an inmate or brought to the front lobby are refused and returned to the sender. Cash and personal checks are returned along with the letter.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://flaglersheriff.com/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "Bonds and cash are accepted 24 hours a day. A cash bond is the full amount; a surety bond goes through a bonding agency registered with the Flagler County Clerk of Court. To confirm someone is in jail before posting bond, call (386) 437-4116. Credit card bonds go through Access Corrections. The bond amount is set by a judge or taken from an established bond schedule. A cash bond is refunded at the end of the case, less any court costs or fines a judge orders taken out, and refunds are made at the Flagler County Clerk of Court's Office at the Flagler County Courthouse. Inmate Facility staff cannot recommend a bonding agency.",
        sourceLabel: "Official bail and bond page",
        sourceUrl: "https://flaglersheriff.com/bail-bond-info"
      },
      {
        title: "Medical concerns and the family hotline",
        body: "Family members can call a 24-hour Jail Medical Hotline, (386) 263-6260, with concerns about an inmate that they feel may need immediate attention. The Inmate Medical Section itself is at (386) 586-4867, where an answering machine is checked frequently. Medical staff cannot give out medical information without the inmate's written consent. The Sheriff's Office says no inmate is refused medical care because of insufficient funds, and it lists these services as free of charge: intake screenings, medical histories and physicals, medical emergencies, chronic illnesses, follow-up care, referred illnesses and mental health services.",
        sourceLabel: "Flagler County Sheriff's Office: Inmate Medical Services",
        sourceUrl: "https://flaglersheriff.com/divisions/court-and-detention/medical/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Flagler County jail?",
        answer:
          "By video at the Video Visitation Center, 1001 Justice Lane, Bunnell, weekdays 9 to 11 a.m. and 1 to 4 p.m."
      },
      {
        question: "Where do I send mail to a Flagler County inmate?",
        answer:
          "Flagler County Jail, inmate name and ID, P.O. Box 16120, Jonesboro, AR 72401. Legal mail goes to 1002 Justice Lane, Bunnell."
      },
      {
        question: "When can bond be posted at the Flagler County jail?",
        answer:
          "Any hour of any day; bonds and cash are accepted 24 hours a day. A cash bond means the full amount, while a surety bond goes through a bonding agency registered with the Flagler County Clerk of Court. Before posting, call (386) 437-4116 to confirm the person is in jail."
      },
      {
        question: "What is the Flagler County jail phone number?",
        answer:
          "The facility's number is (386) 437-4116, which is also the number to call to confirm someone is in jail before posting bond. The Video Visitation Center at 1001 Justice Lane has its own line, (386) 586-4871."
      }
    ]
  },
  "kansas/atchison-county": {
    facilityName: "Atchison County Jail",
    address: "518 Parallel Street, Atchison, KS 66002",
    phone: "913-804-6080",
    operatedBy: "Atchison County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Atchison County Sheriff's Office runs the 74-bed Atchison County Jail, which holds local, state, and federal detainees but no juveniles. The office and jail share one number, 913-804-6080; office hours are 8 a.m. to 5 p.m. on weekdays.",
    contactSourceLabel: "Official jail division page",
    contactSourceUrl: "https://www.atcosheriffks.org/jail-division",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through HomeWAV, either at the kiosk in the lobby or from home after you set up an account at homewav.com or in the HomeWAV app. Visitors must be 18 or come with a parent or guardian. Two people can join a visit; a child under 6 on a lap does not count. A dress code applies, and food and drinks are not allowed.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.atcosheriffks.org/inmate-visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by SUMMIT. Deposits can be made at the lobby kiosk with cash or a card, with no fee, or online through Correct Pay, where fees may apply. Staff do not take cash, checks, or money orders.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.atcosheriffks.org/inmate-commissary"
      },
      {
        title: "Phone and mail",
        body: "Calls, video visits, messaging, and tablets all go through HomeWAV; add money with HomeWAV funds or PayNearMe. Mail goes to the inmate's name, Atchison County Sheriff's Office, 518 Parallel Street, Atchison, KS 66002, by U.S. mail only. Letters and postcards need a readable return name and address; anything with marker, crayon, stickers, tape, or staples is turned away. Legal mail must be clearly marked.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.atcosheriffks.org/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "Call the jail at 913-804-6080 before you come to post bond, then use the control tower window at the main entrance. Cash bonds must be the exact amount. Surety bonds have to come from a bondsman approved by the Atchison County District Court.",
        sourceLabel: "Official bond information page",
        sourceUrl: "https://www.atcosheriffks.org/inmate-bond-information"
      },
      {
        title: "Bond supervision fees and court payments",
        body: "A person released on supervised bond may owe Atchison County Community Corrections a bond supervision fee of $15 per week of applicable bond supervision. That fee is paid to Community Corrections itself, by debit or credit card in person at its office or by money order made payable to Atchison County Community Corrections; its payment page says cash and personal checks are not listed as accepted. The page adds that fees owed to Court Services should not be paid to Community Corrections. Court costs and fines, restitution, booking/fingerprint fees and BIDS attorney and application fees are paid through the District Court: online at the Kansas Courts Central Payment Center, in person at the Atchison County District Court Clerk, 423 N. 5th Street, Atchison, KS 66002, or by mail to Kansas Courts Central Payment Center, P.O. Box 750200, Topeka, KS 66675-0200.",
        sourceLabel: "Atchison County Community Corrections: Payment Information",
        sourceUrl: "https://www.atchisoncountyks.org/1764/Payment-Information"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Atchison County Jail?",
        answer:
          "Visits are by video through HomeWAV, at the lobby kiosk or from home with a HomeWAV account."
      },
      {
        question: "How do I put money on an Atchison County inmate's account?",
        answer:
          "Use the lobby kiosk, which takes cash or a card with no fee, or deposit online through Correct Pay."
      },
      {
        question: "Where do I send a letter to an Atchison County inmate?",
        answer:
          "Inmate's name, Atchison County Sheriff's Office, 518 Parallel Street, Atchison, KS 66002, by U.S. mail with a return address."
      },
      {
        question: "How do I post bond in Atchison County?",
        answer:
          "Call 913-804-6080 first, then go to the control tower window at the main entrance with the exact cash amount or an approved bondsman."
      }
    ]
  },
  "kansas/leavenworth-county": {
    facilityName: "Leavenworth County Jail",
    address: "601 South 3rd Street, Leavenworth, KS 66048",
    phone: "913-682-5724",
    operatedBy: "Leavenworth County Sheriff's Office",
    reviewedAt: "November 4, 2026",
    overview:
      "The Leavenworth County Sheriff's Office runs the county jail at the Justice Center in Leavenworth. It holds people awaiting trial, people arrested on warrants, people serving county sentences, and people held for parole, probation, the state prison system, or other agencies. The office answers at 913-682-5724 around the clock.",
    contactSourceLabel: "Official detention FAQ",
    contactSourceUrl: "https://www.lvsheriff.org/faqs-detention",
    sections: [
      {
        title: "Visitation",
        body: "Every visit is by video through HomeWAV. The kiosks in the Justice Center lobby are free from 8 a.m. to 4:30 p.m. on weekdays, except holidays; schedule an on-site visit through HomeWAV and wait for the inmate to confirm it. Visits from home run 8 a.m. to 9 p.m. every day and are paid by the visitor. HomeWAV support is 844-394-6639.",
        sourceLabel: "Official detention FAQ",
        sourceUrl: "https://www.lvsheriff.org/faqs-detention"
      },
      {
        title: "Money and commissary",
        body: "Add money through the jailATM website or at the kiosk at the front of the Justice Center. The jail does not take packages or commissary care packages; the inmate orders items from their own account. Money orders go by mail to 601 S. 3rd St., Attn: Jail Clerk, Leavenworth, KS 66048.",
        sourceLabel: "Official detention FAQ",
        sourceUrl: "https://www.lvsheriff.org/faqs-detention"
      },
      {
        title: "Phone and mail",
        body: "Calls cost 20 cents a minute for voice and 25 cents for video, and HomeWAV messages are 25 cents each. You can set up your own account so the inmate can call you without spending their own funds. Personal mail is scanned by TextBehind and goes to the inmate's first and last name and inmate ID, Leavenworth County Sheriff's Office, P.O. Box 247, Phoenix, MD 21131, with your full name and return address. Envelopes missing any of that are thrown away unopened.",
        sourceLabel: "Official detention FAQ",
        sourceUrl: "https://www.lvsheriff.org/faqs-detention"
      },
      {
        title: "Bail and court records",
        body: "Bonds are posted in the Bonding Room on the east side of the Justice Center, off Second Street at the back of the sally port circle; do not park in the circle drive. Bring the exact cash amount, since staff cannot make change, or pay by card through GovPayNet at 877-392-2455. The Sheriff's Office lists the bonding companies authorized for the district and city courts.",
        sourceLabel: "Official detention FAQ",
        sourceUrl: "https://www.lvsheriff.org/faqs-detention"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Leavenworth County Jail?",
        answer:
          "Through HomeWAV video: free at the Justice Center lobby kiosks on weekdays, or paid from home from 8 a.m. to 9 p.m. daily."
      },
      {
        question: "How do I put money on a Leavenworth County inmate's account?",
        answer: "Use jailATM online or the kiosk at the front of the Justice Center."
      },
      {
        question: "Where do I send a letter to a Leavenworth County inmate?",
        answer:
          "Inmate's full name and inmate ID, Leavenworth County Sheriff's Office, P.O. Box 247, Phoenix, MD 21131, with your full return address."
      },
      {
        question: "How do I post bond in Leavenworth County?",
        answer:
          "Go to the Bonding Room on the east side of the Justice Center with the exact cash amount or an authorized bondsman, or pay by card at 877-392-2455."
      }
    ]
  },
  "kansas/jefferson-county": {
    facilityName: "Jefferson County Jail",
    address: "1360 Walnut, Oskaloosa, KS 66066",
    phone: "785-863-2765",
    operatedBy: "Jefferson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jefferson County Sheriff's Office runs the county jail in Oskaloosa, where everyone arrested in the county is booked. Men and women are housed apart. The Sheriff's Office answers at 785-863-2765 around the clock; office hours are 8 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.jeffersoncountykssheriff.com/contact",
    sections: [
      {
        title: "Visitation",
        body: "In-person visits are suspended, so all visits are by video. Register and get approved at inmatesales.com or at the kiosks in the Sheriff's Office; Inmate Sales support is 866-340-7879. Visits last 25 minutes and must be booked 24 hours ahead. Remote visits cost 20 cents a minute any day, and on-site kiosk visits are free every day but Monday and Friday. Each inmate gets two of each type a week.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.jeffersoncountykssheriff.com/jail"
      },
      {
        title: "Money and commissary",
        body: "Put money on an inmate's account at the kiosk in the Sheriff's Office lobby or at JailATM.com. Money orders can also be mailed in; cash and personal checks are sent back. Families may drop off up to six pairs each of white socks, white T-shirts, and white underwear, and six white bras without underwire.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.jeffersoncountykssheriff.com/jail"
      },
      {
        title: "Phone and mail",
        body: "Tablet accounts are funded through Combined Public Communications at inmatesales.com or 877-998-5678; the Sheriff's Office cannot add money or fix those accounts. Mail must come by U.S. mail with the inmate's full name and your full name and return address. No stamps, writing paper, magazines, glitter, or stickers; photos are allowed if they are not obscene.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.jeffersoncountykssheriff.com/jail"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call the Sheriff's Office at 785-863-2765 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official contact page",
        sourceUrl: "https://www.jeffersoncountykssheriff.com/contact"
      },
      {
        title: "County Attorney",
        body: "The Jefferson County Attorney's Office prosecutes crimes committed in the county. It is at 300 Jefferson St., Suite 200, P.O. Box 351, Oskaloosa, KS 66066, phone (785) 863-2251, open Monday - Friday 8:00 am - 4:00 pm.",
        sourceLabel: "Jefferson County, KS: County Attorney's Office",
        sourceUrl: "https://www.jfcountyks.com/118/County-Attorney"
      },
      {
        title: "Public defender",
        body: "A Topeka office covers the most serious Jefferson County cases: the state indigent-defense board says its Northeast Kansas Conflicts Public Defender Office represents people charged with high level felonies in the county. The board lists it at 700 SW Jackson St, Suite 1001, Topeka, KS 66603, 785-296-4402.",
        sourceLabel:
          "Kansas State Board of Indigents' Defense Services: The History of Public Defense in Kansas",
        sourceUrl: "https://www.ksbids.gov/the-history-of-public-defense-in-kansas"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Jefferson County Jail?",
        answer:
          "By video only. Register at inmatesales.com or the lobby kiosk and book at least 24 hours ahead."
      },
      {
        question: "How do I put money on a Jefferson County inmate's account?",
        answer:
          "Three ways work: the kiosk in the Sheriff's Office lobby, JailATM online, or a money order sent by mail. Cash and personal checks that arrive by mail are sent back. Tablet accounts are separate and are funded through Combined Public Communications at 877-998-5678."
      },
      {
        question: "Where do I send a letter to a Jefferson County inmate?",
        answer:
          "Use U.S. mail with the inmate's full name and your full return address. The jail page does not print a mailing address, so call 785-863-2765 to confirm it."
      },
      {
        question: "How do I post bond in Jefferson County?",
        answer: "Call the Sheriff's Office at 785-863-2765; the site does not post bond steps."
      }
    ]
  },
  "missouri/stone-county": {
    facilityName: "Stone County Jail",
    address: "110 S. Maple Street, Galena, MO 65656",
    phone: "417-357-6652",
    operatedBy: "Stone County Sheriff's Office",
    reviewedAt: "November 3, 2026",
    overview:
      "The Stone County Sheriff's Office runs the county jail from its building on the southeast corner of the Galena town square. The jail answers at 417-357-6652 around the clock; the Sheriff's business office is at 417-357-6116.",
    contactSourceLabel: "Official FAQ page",
    contactSourceUrl: "https://www.stonecountymosheriff.com/faqs",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's Office does not post visiting rules or hours online. Call the jail at 417-357-6652 before you go to ask how and when visits work.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.stonecountymosheriff.com/faqs"
      },
      {
        title: "Money and commissary",
        body: "The Jail Division page points families to Smart Deposit for commissary money and to HomeWAV for phone time. Call the jail at 417-357-6652 if a deposit does not show up.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.stonecountymosheriff.com/jail-division"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, c/o Stone County Jail, PO Box 245, Galena, MO 65656, and include your name; mail with no sender name is refused. Write in blue or black ink. Up to 10 photos no larger than 4 by 6 inches are allowed, but no Polaroids. Packages, cards, magazines, and computer-printed pages are not accepted. Peel-and-stick stamps can be mailed in, up to 40 at a time.",
        sourceLabel: "Official inmate mail guidelines",
        sourceUrl: "https://www.stonecountymosheriff.com/jail-inmate-mail-guidelines"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call the jail at 417-357-6652 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.stonecountymosheriff.com/faqs"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Stone County Jail?",
        answer: "Visiting rules are not posted online. Call the jail at 417-357-6652."
      },
      {
        question: "How do I put money on a Stone County inmate's account?",
        answer: "Use Smart Deposit for commissary and HomeWAV for phone time."
      },
      {
        question: "Where do I send a letter to a Stone County inmate?",
        answer:
          "Inmate's name, c/o Stone County Jail, PO Box 245, Galena, MO 65656. Use blue or black ink and include your name."
      },
      {
        question: "How do I post bond in Stone County?",
        answer: "Call the jail at 417-357-6652; the site does not post bond steps."
      }
    ]
  },
  "missouri/lawrence-county": {
    facilityName: "Lawrence County Jail",
    address: "1525 Missouri Drive, Mt. Vernon, MO 65712",
    phone: "417-466-2131",
    operatedBy: "Lawrence County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Lawrence County Sheriff's Office runs the county jail in Mt. Vernon. The jail is inside the Law Enforcement Center at 1525 Missouri Drive, which the Sheriff's Office has occupied since December 2024 and which replaced the jail built in 1986. Everyone arrested in the county is booked there except on Aurora and Monett city charges. It holds men and women awaiting trial, serving sentences, or waiting for transfer to the Missouri Department of Corrections. The office answers at 417-466-2131 around the clock.",
    contactSourceLabel: "Official jail division page",
    contactSourceUrl: "https://www.lawrencecosheriff.com/jail-division",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's Office does not post visiting rules or hours online. Call 417-466-2131 before you go to ask how and when visits work.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.lawrencecosheriff.com/jail-division"
      },
      {
        title: "Money and commissary",
        body: "Add money with cash or a card at the ATM in the jail lobby, or online through Tiger Deposits, where you can also order commissary items. Jail staff cannot take money from the public, and items cannot be brought in. Any balance left at release goes onto a debit card.",
        sourceLabel: "Official notice of commissary",
        sourceUrl: "https://www.lawrencecosheriff.com/notice-of-commissary"
      },
      {
        title: "Phone and mail",
        body: "Inmates call out on the jail phone system and can buy $5 and $10 phone cards from the jail, which cost 4 cents a minute less than collect or prepaid calls. Mail is postcards only, sent through the U.S. Postal Service.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.lawrencecosheriff.com/jail-division"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call 417-466-2131 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.lawrencecosheriff.com/faqs"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Lawrence County Jail?",
        answer:
          "No visiting rules or hours are posted online by the Sheriff's Office. Before you make the trip, call 417-466-2131, which is answered around the clock, and ask how and when visits work. Do not plan on bringing anything for the inmate; items cannot be brought in."
      },
      {
        question: "How do I put money on a Lawrence County inmate's account?",
        answer:
          "Use the ATM in the jail lobby or Tiger Deposits online. Jail staff cannot take money."
      },
      {
        question: "Can I send a letter to a Lawrence County inmate?",
        answer: "Only postcards are accepted, sent through the U.S. Postal Service."
      },
      {
        question: "How do I post bond in Lawrence County?",
        answer:
          "Nothing on the Sheriff's site covers posting bond. The office at 417-466-2131 answers at all hours and is the place to ask what the bond amount is and how it can be paid."
      }
    ]
  },
  "missouri/lewis-county": {
    facilityName: "Lewis County Jail",
    address: "107 S. Washington, Monticello, MO 63457",
    phone: "573-767-5287",
    operatedBy: "Lewis County Sheriff's Office",
    reviewedAt: "November 4, 2026",
    overview:
      "The Lewis County Sheriff's Office runs the Lewis County Jail in Monticello, open since 1997. It holds up to 18 people, usually 9 to 13, mostly on pretrial state charges, and also houses inmates for neighboring counties and towns. The office sits behind the courthouse and is open around the clock at 573-767-5287.",
    contactSourceLabel: "Official FAQ page",
    contactSourceUrl: "https://www.lewiscosheriff.org/faq",
    sections: [
      {
        title: "Visitation",
        body: "Visits are video calls on Saturdays and Sundays from noon to 4:30 p.m. Call the jail at 573-767-5287 to set up a time.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.lewiscosheriff.org/faq"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Tiger Commissary, where family and friends can order items for an inmate.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.lewiscosheriff.org/jail"
      },
      {
        title: "Phone and mail",
        body: "The site does not post phone or mail rules. Call 573-767-5287 before sending mail or setting up calls.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.lewiscosheriff.org/faq"
      },
      {
        title: "Bail and court records",
        body: "The court sets the bond type. A cash or cash-only bond can be paid only in cash; a corporate surety bond can be posted by a bail bonding company; property and signature bonds need court approval. Money or property put up for bond can be applied to fines, costs, or restitution.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.lewiscosheriff.org/faq"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Lewis County Jail?",
        answer:
          "By video call on Saturdays and Sundays from noon to 4:30 p.m. Call 573-767-5287 to book."
      },
      {
        question: "How do I put money on a Lewis County inmate's account?",
        answer:
          "Family and friends can order commissary items for an inmate through Tiger Commissary. For any other question about an inmate's account, call the Sheriff's Office at 573-767-5287, which is open around the clock."
      },
      {
        question: "Where is the Lewis County Sheriff's Office?",
        answer: "107 S. Washington in Monticello, behind the courthouse. It is open 24 hours a day."
      },
      {
        question: "How do I post bond in Lewis County?",
        answer:
          "Cash bonds take cash only; corporate surety bonds can go through a bonding company. Call 573-767-5287 with questions."
      }
    ]
  },
  "missouri/morgan-county": {
    facilityName: "Morgan County Adult Detention Center",
    address: "211 East Newton Street, Suite 2, Versailles, MO 65084",
    phone: "573-378-5481",
    operatedBy: "Morgan County Sheriff's Office",
    reviewedAt: "November 5, 2026",
    overview:
      "The Morgan County Sheriff's Office runs the Adult Detention Center in Versailles. The office answers at 573-378-5481 around the clock; administrative hours are 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official adult detention center page",
    contactSourceUrl: "https://www.morgancountymoso.org/adult-detention-center",
    sections: [
      {
        title: "Visitation",
        body: "There are no contact visits. Video visits are offered seven days a week and are scheduled through CIDNet. Call 573-378-5481 to confirm current visiting times.",
        sourceLabel: "Official adult detention center page",
        sourceUrl: "https://www.morgancountymoso.org/adult-detention-center"
      },
      {
        title: "Money and commissary",
        body: "Deposit money through Access Corrections at the lobby kiosk, by phone at 866-345-1884, or at accesscorrections.com. Over-the-counter medicine cannot be brought in and has to be ordered from commissary. Property is not accepted in the lobby unless the jail administrator approves it first.",
        sourceLabel: "Official adult detention center page",
        sourceUrl: "https://www.morgancountymoso.org/adult-detention-center"
      },
      {
        title: "Phone and mail",
        body: "Calls and video run through CIDNet; family members set up a profile at cidnet.com to add money. Address mail to the inmate's name and booking number, 211 East Newton Street, Suite 2, Versailles, MO 65084, with your full name and return address. All incoming and outgoing mail is searched for contraband.",
        sourceLabel: "Official adult detention center page",
        sourceUrl: "https://www.morgancountymoso.org/adult-detention-center"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call 573-378-5481 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official adult detention center page",
        sourceUrl: "https://www.morgancountymoso.org/adult-detention-center"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Morgan County jail?",
        answer: "By video through CIDNet, seven days a week. There are no contact visits."
      },
      {
        question: "How do I put money on a Morgan County inmate's account?",
        answer:
          "Through Access Corrections: the lobby kiosk, 866-345-1884, or accesscorrections.com."
      },
      {
        question: "Where do I send a letter to a Morgan County inmate?",
        answer:
          "Inmate's name and booking number, 211 East Newton Street, Suite 2, Versailles, MO 65084."
      },
      {
        question: "How do I post bond in Morgan County?",
        answer:
          "Posting bond is not explained on the Sheriff's site. Call 573-378-5481 to get the bond amount and find out how to pay it. That line is answered around the clock, though administrative hours are 8 a.m. to 4 p.m. on weekdays."
      }
    ]
  },
  "missouri/andrew-county": {
    facilityName: "Andrew County Jail",
    address: "400 East Main Street, Savannah, MO 64485",
    phone: "816-324-4114",
    operatedBy: "Andrew County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Andrew County Sheriff's Office runs an 84-bed jail at 400 East Main Street in Savannah, open 24 hours a day. Besides Andrew County inmates, it holds people for nearby cities and counties, including Holt, Clinton, and Jackson counties in Missouri and Wyandotte County, Kansas. The jail administrator answers at 816-324-4114.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.andrewcountysheriff.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "On-site visits are Saturday and Sunday from 8:30 to 11:30 a.m. and 1 to 4:30 p.m. Off-site visits run Monday through Friday from 11 a.m. to 8 p.m. and are set up through NCIC at ncic.com. Religious services are held on Thursdays, and Muslim services on Fridays.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.andrewcountysheriff.org/jail"
      },
      {
        title: "Money and commissary",
        body: "Add money at the kiosk in the Sheriff's Office lobby or online through NCIC. Hygiene items and over-the-counter medicine such as ibuprofen are bought from commissary, not brought in.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.andrewcountysheriff.org/jail"
      },
      {
        title: "Phone and mail",
        body: "Inmates send mail on postcards. On visiting days, or within 48 hours of booking, you can drop off prescription medicine in a labeled container, legal papers, up to five unframed photos, and plain white underwear, socks, and T-shirts (white long johns in winter only). Books, games, and other clothing are not accepted. The site does not explain inmate phone calls; call the jail at 816-324-4114.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.andrewcountysheriff.org/jail"
      },
      {
        title: "Bail and court records",
        body: "The jail page lists local bonding agents for Andrew and Buchanan counties, and a full list of qualified bonding agents is available from the Office of State Courts Administrator in Jefferson City.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.andrewcountysheriff.org/jail"
      },
      {
        title: "Court days",
        body: "The Andrew County Associate Division calls its criminal and traffic docket every Tuesday. Its civil docket is called every Monday and Friday, and municipal court for the City of Savannah and Country Club Village is held every first Tuesday of the month. The county's Circuit Court page gives this as a standing schedule and does not tie it to a year. Court clerks are on the 2nd floor of the Andrew County Court House, 411 Court St. in Savannah. The building is open 8 AM to 4:20 PM, and the county notes that individual offices have differing hours.",
        sourceLabel: "Andrew County MO: Andrew County Circuit Court",
        sourceUrl: "https://andrewcounty.org/offices/circuit-court/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Andrew County Jail?",
        answer:
          "On-site on Saturday and Sunday, 8:30 to 11:30 a.m. and 1 to 4:30 p.m.; off-site on weekdays from 11 a.m. to 8 p.m. through NCIC."
      },
      {
        question: "How do I put money on an Andrew County inmate's account?",
        answer: "Use the kiosk in the Sheriff's Office lobby or add it online through NCIC."
      },
      {
        question: "What can I bring for an Andrew County inmate?",
        answer:
          "On visiting days or within 48 hours of booking: prescription medicine, legal papers, up to five unframed photos, and plain white underwear, socks, and T-shirts."
      },
      {
        question: "Where is the Andrew County Jail?",
        answer:
          "The jail is at 400 East Main Street, Savannah, MO 64485, and it is open 24 hours a day. The kiosk for adding money is in the Sheriff's Office lobby. To reach the jail administrator by phone, call 816-324-4114."
      }
    ]
  },
  "missouri/callaway-county": {
    facilityName: "Callaway County Jail",
    address: "Sheriff's Office: 1201 State Road O, Fulton, MO 65251",
    phone: "573-642-7291",
    operatedBy: "Callaway County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Callaway County Sheriff's Office in Fulton runs the county jail and publishes a current inmate roster. The Sheriff's Office answers 573-642-7291 around the clock; its administrative office is open 8:00 a.m. to 5:00 p.m.",
    contactSourceLabel: "Official Sheriff's Office contact",
    contactSourceUrl: "https://www.callawaysheriff.org/inmate-visitation",
    sections: [
      {
        title: "Visitation",
        body: "Phone calls and video visits go through NCIC Inmate Communications during the jail's normal inmate schedule. Remote video visits need an account at ncic.com and carry a fee. One free video visit a week is available at the kiosk in the Sheriff's Office lobby, scheduled at least 24 hours ahead at ncic.com. Jail staff cannot pass messages to inmates.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.callawaysheriff.org/inmate-visitation"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's pages do not explain how to put money on an inmate's account. Call 573-642-7291 to ask.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.callawaysheriff.org/inmate-visitation"
      },
      {
        title: "Phone and mail",
        body: "Calls from inmates are collect calls. The jail accepts postcards only, except legal mail, addressed to the inmate's name, C/O Callaway County Jail, PO Box 817, Fulton, MO 65251.",
        sourceLabel: "Official mail policy",
        sourceUrl: "https://www.callawaysheriff.org/mail-policy"
      },
      {
        title: "Bail and court records",
        body: "Inmates allowed a cash or surety bond can call a bonding agent of their choice collect; jail staff cannot recommend one. Cash bonds must be cash or a certified bank check, and the jail does not take cards. On 13th Circuit Court charges, the bonding agent must be one approved by that court.",
        sourceLabel: "Official bonding page",
        sourceUrl: "https://www.callawaysheriff.org/inmate-bonding"
      },
      {
        title: "Public defender and finding a courtroom",
        body: "Callaway County's FAQ page places the Public Defender's Office at 2800 Cardinal Dr, Fulton, MO 65251, phone 573-592-4155. On the day of court, lists are posted on the courtroom doors. Someone whose name is not on a list should go to the Circuit Clerk's Office in the Justice Center, 5 E. 2nd Street, Fulton; for details of an earlier court date the page gives 573-642-0780.",
        sourceLabel: "Callaway County, Missouri: County FAQ",
        sourceUrl: "https://callawaycounty.org/county-faq/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Callaway County Jail?",
        answer:
          "Schedule a video visit through ncic.com. One visit a week at the Sheriff's Office lobby kiosk is free if booked 24 hours ahead; remote visits cost a fee."
      },
      {
        question: "How do I post bond at the Callaway County Jail?",
        answer:
          "Pay a cash bond with cash or a certified bank check (no cards), or use a bonding agent; on 13th Circuit Court charges the agent must be court-approved."
      },
      {
        question: "Where do I send mail to a Callaway County inmate?",
        answer:
          "Postcards only, to the inmate's name, C/O Callaway County Jail, PO Box 817, Fulton, MO 65251."
      },
      {
        question: "What is the Callaway County Sheriff's Office number?",
        answer:
          "Call 573-642-7291, which is answered around the clock; the administrative office is open 8:00 a.m. to 5:00 p.m. Jail staff cannot pass messages to inmates, so that line will not get word to someone in custody."
      }
    ]
  },
  "missouri/saline-county": {
    facilityName: "Saline County Jail",
    address: "Sheriff's Office: 1915 W. Arrow St., Marshall, MO 65340",
    phone: "660-886-5512",
    operatedBy: "Saline County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Saline County Sheriff's Office in Marshall runs the county jail, which has eight men's pods, one women's pod, and three holding cells. The Sheriff's Office answers 660-886-5512 around the clock.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.salinecountysheriff.com/jail",
    sections: [
      {
        title: "Visitation",
        body: "Since September 28, 2026, calls, video visits, visitation, and messages all run through the HomeWAV app. For visitation changes, call the Sheriff's Office at 660-886-5511. People on probation or parole, co-defendants, victims, people out on bond, and anyone with an active warrant are denied visits.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.salinecountysheriff.com/jail"
      },
      {
        title: "Money and commissary",
        body: "Money for inmates is handled only through the HomeWAV app; the lobby kiosk has been removed. The only property allowed in is eyeglasses, contact lenses, sealed contact solution, and dentures. Paperback books are accepted as donations to the jail, and an inmate may keep a softcover Bible.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.salinecountysheriff.com/jail"
      },
      {
        title: "Phone and mail",
        body: "Personal mail must be a plain white postcard no larger than 5 by 7 inches, addressed to Saline County Jail, the inmate's name, P.O. Box 366, Marshall, MO 65340 (no inmate number needed). Postcards with stickers, labels, stains, plastic wrap, or prohibited images are returned. Calls go through the HomeWAV app.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.salinecountysheriff.com/jail"
      },
      {
        title: "Bail and court records",
        body: "Bonds are taken 24 hours a day, 7 days a week. Cash bonds must be the exact amount in cash, with a valid ID; cards and checks are not accepted. Bondsmen must be approved by the Saline County Court, and the list of approved bondsmen is kept at the Sheriff's front window.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.salinecountysheriff.com/jail"
      },
      {
        title: "Bond money and criminal court days",
        body: "The 15th Judicial Circuit's local court rules, effective January 1, 2024, allow a bond to be posted with the clerk of the court or with the local sheriff, in the form of payment approved by the office that receives it. All bond money is treated as the defendant's funds, and the receipt is issued in the defendant's name. When the case is disposed of, the clerk first deducts and keeps any unpaid fines and costs, then refunds the balance to the defendant or to a payee the defendant designates. Criminal law days for Saline County (Division IV) are the 2nd and 4th Monday of the month unless the Circuit Judge designates other days. Arraignments, pleas, sentencings, and probation-revocation hearings can be set on law days.",
        sourceLabel:
          "15th Judicial Circuit: Local Court Rules (posted by the Saline County Circuit Clerk), Rules 2.3, 2.4 and 67.1",
        sourceUrl:
          "https://www.salinecountymo.gov/_files/ugd/7b400b_a954ff8c48c54fb3be52a444355294b1.pdf"
      }
    ],
    faq: [
      {
        question: "How do I send mail to someone in the Saline County jail?",
        answer:
          "Only plain white postcards up to 5 by 7 inches, to Saline County Jail, the inmate's name, P.O. Box 366, Marshall, MO 65340."
      },
      {
        question: "How do I put money on a Saline County inmate's account?",
        answer: "Through the HomeWAV app. The jail no longer has a lobby kiosk."
      },
      {
        question: "How is bond posted at the Saline County jail?",
        answer:
          "Any time, day or night, in exact cash with a valid ID, or through a bondsman approved by the Saline County Court."
      },
      {
        question: "What is the Saline County Sheriff's Office phone number?",
        answer:
          "The main number is 660-886-5512, and someone answers it around the clock. Questions about visitation changes go to a second Sheriff's Office line, 660-886-5511. The office is at 1915 W. Arrow St. in Marshall."
      }
    ]
  },
  "missouri/cape-girardeau-county": {
    facilityName: "Cape Girardeau County Jail",
    address: "Sheriff's Office: 216 North Missouri, Jackson, MO 63755",
    phone: "573-243-3551",
    operatedBy: "Cape Girardeau County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cape Girardeau County Sheriff's Office in Jackson runs the county jail. The Jail Division answers at 573-243-3551 (option 1) and by email at contactjail@capecountysheriff.org; the Sheriff's Office line is answered 24 hours a day.",
    contactSourceLabel: "Official jail information page",
    contactSourceUrl: "https://www.capecountysheriff.org/inmate-facility-information",
    sections: [
      {
        title: "Visitation",
        body: "Video visits and e-messages run through Securus (support line 877-578-3658); visitors need an account with a clear photo ID and a photo of themselves. The jail page still carries a COVID-era notice that lobby video visits are canceled and off-site video visits continue, so call the Jail Division before going in person.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.capecountysheriff.org/inmate-facility-information"
      },
      {
        title: "Money and commissary",
        body: "Money can be added online through Access Corrections, by phone at 636-888-7004, or at the kiosk in the Sheriff's Office main lobby.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.capecountysheriff.org/inmate-facility-information"
      },
      {
        title: "Phone and mail",
        body: "Detainees can make only collect calls, through Securus (800-844-6591). All non-legal mail must be a plain white postcard no larger than 5 by 7 inches, sent to the detainee's name and ID number, Cape Girardeau County Jail, C/O Securus Digital Mail Center, PO Box 25957, Tampa, FL 33622. Officers do not pass on phone messages.",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.capecountysheriff.org/inmate-facility-information"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's jail page does not explain how to post bond. Call the Jail Division at 573-243-3551 (option 1).",
        sourceLabel: "Official jail information page",
        sourceUrl: "https://www.capecountysheriff.org/inmate-facility-information"
      },
      {
        title: "Circuit Clerk phone lines",
        body: "The Circuit Clerk's office is in Suite 129 of the Cape Girardeau County Courthouse, 203 N High in Jackson, and answers on separate lines by case type. Criminal Divisions I & II are at (573) 243-1755, Misdemeanors/Traffic at (573) 243-8446, and the Civil Division at (573) 335-8253.",
        sourceLabel: "Cape Girardeau County: Circuit Clerk",
        sourceUrl: "https://www.capecounty.us/circuit-clerk/"
      },
      {
        title: "Public defender",
        body: "The county's FAQ page says the Public Defender can be reached by calling 243-3949. The page prints its local numbers without an area code, and the number is given here as printed. For which courtroom a case is in, the same page sends callers to the Circuit Clerk's Office at 243-8446.",
        sourceLabel: "Cape Girardeau County: Frequently Asked Questions (FAQ)",
        sourceUrl: "https://www.capecounty.us/faq"
      }
    ],
    faq: [
      {
        question: "How do I send mail to someone in the Cape Girardeau County Jail?",
        answer:
          "Only plain white postcards up to 5 by 7 inches, to the detainee's name and ID number, Cape Girardeau County Jail, C/O Securus Digital Mail Center, PO Box 25957, Tampa, FL 33622."
      },
      {
        question: "How do I put money on a Cape Girardeau County inmate's account?",
        answer:
          "Online through Access Corrections, by phone at 636-888-7004, or at the Sheriff's Office lobby kiosk."
      },
      {
        question: "What do the numbers in front of Cape Girardeau County charges mean?",
        answer:
          "They are Missouri statute numbers. In 579.015-001, 579.015 is the section of the Revised Statutes of Missouri and the part after the dash is the state charge code for the exact offense."
      },
      {
        question: "What is the Cape Girardeau County Jail phone number?",
        answer:
          "Call 573-243-3551 and press option 1 for the Jail Division. Officers do not pass phone messages to detainees, who can make only collect calls through Securus (800-844-6591). Call the Jail Division before going in person for a visit."
      }
    ]
  },
  "missouri/caldwell-county": {
    facilityName: "Caldwell County Detention Center",
    address: "280 W. Main Street, Kingston, MO 64650",
    phone: "816-586-5245",
    operatedBy: "Caldwell County Sheriff's Department",
    reviewedAt: "January 2, 2027",
    overview:
      "The Caldwell County Sheriff's Department runs the 178-bed Caldwell County Detention Center in Kingston, opened in 2004 for people held before trial and short sentences. It holds men and women from Caldwell County, other local counties, and the U.S. Marshals Service.",
    contactSourceLabel: "Official Detention Center page",
    contactSourceUrl: "https://www.caldwellcosdmo.gov/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's visitation page is not published yet. Call the Detention Center at 816-586-5245 before planning a visit.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.caldwellcosdmo.gov/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Commissary and inmate banking run through Stellar Services. Add money at jailatm.com with a debit or credit card, at the 24-hour kiosk in the Detention Center lobby, or by money order with the inmate's name in the Pay To line, mailed to Caldwell County Detention Center, Attn: Administration / Finance Office, PO Box 38, Kingston, MO 64650. Stellar Services: (870) 627-5476.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.caldwellcosdmo.gov/commissary"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's site does not give phone or mail rules for inmates; the email and video options on jailatm.com are not available for this jail. Call 816-586-5245 before sending mail.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.caldwellcosdmo.gov/commissary"
      },
      {
        title: "Bail and court records",
        body: "Cash bonds can be posted at the Detention Center or through its lobby kiosk, open 24 hours (cash, credit, or debit). For bond information call 816-586-5245 or check the case on courts.mo.gov. The search linked from the Sheriff's bonds page is for people held on Caldwell County charges. To find out whether someone is held at the Detention Center on another county's charges or on federal charges, the page says to contact the detention center at (816) 586-5245.",
        sourceLabel: "Official bonds page",
        sourceUrl: "https://www.caldwellcosdmo.gov/bonds"
      },
      {
        title: "Board bills after release",
        body: "People jailed on Caldwell County charges are billed for the cost of their imprisonment, including medical and prescription fees; the Sheriff's Department cites RSMo 221.070 and RSMo 221.120. After release the person is expected to contact the Sheriff's Department immediately to get the bill and arrange payment. An unpaid debt may be forwarded to the courts for judgment or to a collection agency. Bills can be paid in person at the Sheriff's office, 54 N. Franklin Street, Kingston, Monday through Friday, 8:00 am to 4:00 pm, with cash, a cashier's check, or a money order. Payments by mail must be a cashier's check or money order made out to the Caldwell County Sheriff's Department, PO Box 158, Kingston, MO 64650. Do not mail cash, and personal checks are not accepted. Board bill questions go to the Office Administrator at (816) 586-2681.",
        sourceLabel: "Caldwell County Sheriff's Department: Board Bill Services",
        sourceUrl: "https://www.caldwellcosdmo.gov/board-bill-services"
      },
      {
        title: "Getting property back",
        body: "Clothing and other personal property that was on a person at arrest, and is not part of a criminal investigation, is turned over to the jail; ask the Detention Center about it at (816) 586-5245. Property classified as evidence stays with the Sheriff's Department until the case has been adjudicated and all court proceedings are complete, or the statute of limitations has expired. The Property & Evidence Officer then sends the owner on file a Property / Evidence Return letter. The owner calls the officer at (816) 586-2681 for an appointment and brings a valid state ID and the letter; some items also need proof of ownership. Medications, tobacco, food, and beverages are not returned, and unclaimed property can be forfeited or disposed of after 30 days.",
        sourceLabel: "Caldwell County Sheriff's Department: Property & Evidence",
        sourceUrl: "https://www.caldwellcosdmo.gov/property-evidence"
      },
      {
        title: "Victim's Advocate",
        body: "The Caldwell County Victim's Advocate works from the 2nd floor of the Caldwell County Courthouse, 49 East Main Street, Kingston, and answers at (816) 586-2142. Office hours are Monday through Friday, 8 am to 12 pm and 1 pm to 4:30 pm. The office helps people who have been physically abused or stalked complete Order of Protection applications, gives victims information and support through the court process, and acts as a liaison with the Prosecutor's office. An advocate can go to court with a victim but cannot give legal advice.",
        sourceLabel: "Caldwell County Sheriff's Department: Victim's Advocate",
        sourceUrl: "https://www.caldwellcosdmo.gov/victims-advocate"
      }
    ],
    faq: [
      {
        question: "How do I put money on a Caldwell County inmate's account?",
        answer:
          "At jailatm.com, at the 24-hour lobby kiosk, or by money order mailed to the Detention Center's finance office at PO Box 38, Kingston, MO 64650."
      },
      {
        question: "How do I post bond at the Caldwell County Detention Center?",
        answer:
          "Cash bonds can be posted at the Detention Center or through its lobby kiosk, available 24 hours a day."
      },
      {
        question: "Who is held at the Caldwell County Detention Center?",
        answer:
          "Men and women from Caldwell County, other local counties, and the U.S. Marshals Service, held before trial or on short sentences."
      },
      {
        question: "What is the Caldwell County Detention Center phone number?",
        answer:
          "The Detention Center is at 816-586-5245. Use it for bond information, and before planning a visit or sending mail, because the Sheriff's site has not published visiting or mail rules. Questions about inmate banking can go to Stellar Services at (870) 627-5476."
      },
      {
        question: "Will the Caldwell County Sheriff's Department call me to collect a payment?",
        answer:
          "No. The Sheriff's Department says no member of the department will ever contact you by phone to ask for payment information. Many fines and court costs can be paid online through Missouri Courts at courts.mo.gov, where paying by credit or debit card adds a convenience fee based on the amount."
      }
    ]
  },
  "missouri/crawford-county": {
    facilityName: "Crawford County Detention Center",
    address: "212 Third Street, Steelville, MO 65565",
    phone: "573-775-2825",
    operatedBy: "Crawford County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Crawford County Sheriff's Office runs the Crawford County Detention Center in Steelville, which holds up to 126 people, including state, city, and federal pretrial detainees. The Sheriff's Office answers at 573-775-2825 around the clock; office hours are 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.crawfordcountyso.org/contact",
    sections: [
      {
        title: "Visitation",
        body: "Free video visits are offered in the main lobby every day from 10 a.m. to 4 p.m., first come, first served.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.crawfordcountyso.org/jail-division"
      },
      {
        title: "Money and commissary",
        body: "Add money to a detainee's account through City Tele Coin, online or in its iOS or Android app. Detainees can move the money between phone, media, and commissary, and once deposited it belongs to them; the jail does not give out account details.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.crawfordcountyso.org/jail-division"
      },
      {
        title: "Phone and mail",
        body: "Phones run through City Tele Coin; buy calling or media time on its website or app. New detainees get two free calls a calendar year, and pod phones are on 9 a.m. to 10 p.m. Monday through Thursday and 9 a.m. to 11 p.m. on weekends and holiday eves. Personal mail must be a pre-stamped postcard no larger than 4 by 6 inches, with no perfume, liquids, or glossy pictures; letters and greeting cards are not accepted. Up to ten 4-by-6 photos can be on file at a time. Books must be paperbacks shipped straight from a bookstore. Send mail to the jail at 212 Third Street, Steelville, MO 65565.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.crawfordcountyso.org/jail-division"
      },
      {
        title: "Bail and court records",
        body: "Bond can be posted 24 hours a day, and every bond condition, including a working GPS monitor, must be met before release. Cash-only bonds take cash or a cashier's check, never a personal check; surety bonds need a professional bond agent. Bonds for people in custody can also be paid online at allpaid.com with the case number and bond amount, for a service fee, and every bond carries a $10 fee.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://www.crawfordcountyso.org/jail-division"
      },
      {
        title: "Paying court costs",
        body: "Crawford County court balances can be checked and paid through the PayByWeb feature in Case.net, where the county falls under the 42nd Circuit. The Circuit Clerk's site lists a .50 flat fee for an electronic check there; debit and credit card transactions start at $1.25 for transactions up to $50.00, and transactions over $100.00 have a fee of 2.35%. The court also takes debit and credit cards directly, by phone with a card in the caller's own name or at missouripayments.com. On those payments the processor charges a convenience fee of $2.00 up to $50.00 and 4% of the payment above $50.00. The case number is required so the payment is applied to the right fees.",
        sourceLabel: "Crawford County Circuit Clerk: home page",
        sourceUrl: "https://crawfordcountymocircuitclerk.com/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Crawford County jail?",
        answer:
          "Free video visits run in the main lobby every day from 10 a.m. to 4 p.m., first come, first served."
      },
      {
        question: "How do I put money on a Crawford County detainee's account?",
        answer:
          "Deposit through City Tele Coin online or in its app. The money can be used for phone, media, and commissary."
      },
      {
        question: "Can I send a letter to someone in the Crawford County jail?",
        answer:
          "Only pre-stamped postcards up to 4 by 6 inches are accepted for personal mail; letters and greeting cards are not."
      },
      {
        question: "How do I post bond in Crawford County?",
        answer:
          "Bond can be posted around the clock with cash or a cashier's check, through a bond agent, or online at allpaid.com with the case number."
      },
      {
        question: "Which building is Crawford County criminal court in?",
        answer:
          "The Circuit Clerk's site says the Criminal Division is in the annex that holds Associate Division III, at 111 Third Street in Steelville, next to the Crawford County Courthouse on its east side. The clerk describes it as the building with the green awning. The criminal line there is 573.775.2149."
      }
    ]
  },
  "oklahoma/craig-county": {
    facilityName: "Craig County Jail",
    address: "Vinita, OK 74301",
    phone: "918-256-6466",
    operatedBy: "Craig County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Craig County Sheriff's Office runs the county jail in Vinita. The Sheriff's Office is on the first floor of the Craig County Courthouse, 210 W. Delaware, Suite 101, and its main line is 918-256-6466; administration works 8:30 a.m. to 4:30 p.m. on weekdays and dispatch is staffed around the clock.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://craigcountyso.com/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Visits run through Prodigy: set up an account, add money, and you get a text with a link when a video call comes in. On-site visits at the Prodigy kiosk in the jail visitation room are 8:30 a.m. to 4:15 p.m. on weekdays. Off-site visits run 6 a.m. to 11 p.m. daily, except 1:30 to 3:30 p.m. on Tuesdays and Thursdays.",
        sourceLabel: "Official visitation and mail page",
        sourceUrl: "https://craigcountyso.com/inmate-mail-visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Prodigy Solutions. Add money at the jail from 8:30 a.m. to 4:30 p.m. on weekdays with cash or a card at the lobby kiosk, or bring a money order made out to the inmate. Call 918-256-6466 during those hours with questions.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://craigcountyso.com/inmate-commissary"
      },
      {
        title: "Phone and mail",
        body: "Personal mail is scanned and delivered to kiosks or tablets, and the original is destroyed. Send it through jailATM.com or to JailATM.com – Craig County Jail, the inmate's ID number and full name, 12101 N. MacArthur Blvd. Ste. A, Box #421, Oklahoma City, OK 73162. The inmate's name and ID must be printed on the outside. Legal and commercial mail still goes to the Craig County Jail itself; the Oklahoma City address is only for other mail. The inmate ID number can be found on jailATM.com or the Sheriff's inmate search.",
        sourceLabel: "Official visitation and mail page",
        sourceUrl: "https://craigcountyso.com/inmate-mail-visitation"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office lists the licensed bondsmen in Craig County. Bonds that are not filled out or notarized properly are not accepted by the court clerk, and the bondsman is responsible for the paperwork.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://craigcountyso.com/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "Craig and Nowata counties share one Oklahoma Indigent Defense System (OIDS) contractor, whose listed address is in Oklahoma City; the OIDS Craig page has the name and phone number. A Craig County defendant who cannot afford a lawyer asks for OIDS by filing an application for court-appointed counsel at the Court Clerk's office in the county courthouse. There is a $40.00 fee to apply, and the applicant may ask that it be deferred to the end of the case. From the jail, ask staff for the application and ask them to deliver the completed form to the Court Clerk. The OIDS Non-Capital Trial main office in Norman is at 405-801-2655.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Craig County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/craig.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Craig County Jail?",
        answer:
          "Through Prodigy video visits: on site on weekdays from 8:30 a.m. to 4:15 p.m., or from home daily from 6 a.m. to 11 p.m."
      },
      {
        question: "How do I put money on a Craig County inmate's account?",
        answer:
          "Use the lobby kiosk at the jail on weekdays, or bring a money order made out to the inmate."
      },
      {
        question: "Where do I send a letter to a Craig County inmate?",
        answer:
          "JailATM.com – Craig County Jail, inmate ID and full name, 12101 N. MacArthur Blvd. Ste. A, Box #421, Oklahoma City, OK 73162."
      },
      {
        question: "Where is the Craig County Sheriff's Office?",
        answer: "In the Craig County Courthouse, 210 W. Delaware, Suite 101, Vinita, OK 74301."
      }
    ]
  },
  "oklahoma/noble-county": {
    facilityName: "Noble County Jail",
    address: "Perry, OK 73077",
    phone: "580-336-3517",
    operatedBy: "Noble County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Noble County Sheriff's Office runs the county jail in Perry. The Sheriff's Office is at 721 Cedar Street, and the jail answers at 580-336-3517, extension 2; administration works 8:30 a.m. to 4:30 p.m. on weekdays and dispatch is staffed around the clock.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.noblecosook.gov/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through Prodigy Solutions and are recorded. Sign up at prodigysales.com and schedule at least 24 hours ahead; visitors need a valid ID and a headshot photo. Anyone released from this jail cannot visit for six months.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.noblecosook.gov/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Prodigy Solutions; order online or bring a money order made out to the inmate. Books, including Bibles, must be new paperbacks shipped directly from Amazon or a publisher. Call 580-336-3517, extension 2, from 8:30 a.m. to 4 p.m. on weekdays with questions.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.noblecosook.gov/commissary"
      },
      {
        title: "Phone and mail",
        body: "Phone and tablet time are set up through Prodigy, the same provider as visits. The site does not post mail rules or a mailing address; call the jail before sending mail.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.noblecosook.gov/visitation"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office lists the licensed bondsmen in Noble County. Bonds that are not filled out or notarized properly are not accepted by the court clerk, and the bondsman is responsible for the paperwork.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.noblecosook.gov/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "In Noble County, the Oklahoma Indigent Defense System (OIDS) provides the lawyer when a judge finds that a defendant cannot afford one. The Noble County contractor receives mail in Perry, and OIDS publishes the attorney's name and phone on its page for the county. Applications for court-appointed counsel are picked up and filed at the Court Clerk's office in the courthouse. The $40.00 application fee is paid to the Court Fund, and the applicant may ask to have it deferred until the end of the case. A person in the jail can ask jail staff for an application and ask that they deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Noble County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/noble.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Noble County Jail?",
        answer:
          "By video through Prodigy; sign up at prodigysales.com and book at least 24 hours ahead."
      },
      {
        question: "How do I put money on a Noble County inmate's account?",
        answer:
          "Order commissary online through Prodigy or bring a money order made out to the inmate."
      },
      {
        question: "Can I send books to a Noble County inmate?",
        answer: "Only new paperbacks shipped directly from Amazon or a publisher."
      },
      {
        question: "Where is the Noble County Sheriff's Office?",
        answer:
          "You will find it at 721 Cedar Street in Perry, OK 73077. Administration works 8:30 a.m. to 4:30 p.m. on weekdays, and dispatch is staffed around the clock. The jail is reached at 580-336-3517, extension 2."
      }
    ]
  },
  "oklahoma/washington-county": {
    facilityName: "Washington County Jail",
    address: "Bartlesville, OK 74003",
    phone: "918-332-4011",
    operatedBy: "Washington County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Washington County Sheriff's Office runs the county jail in Bartlesville. The Sheriff's Office is at 611 SW Adams Blvd.; the jail answers at 918-332-4011, the office at 918-332-4000, and dispatch at 918-338-4001 around the clock. Administration works 8:30 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.washingtoncosheriff.com/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "In-house visits are no-contact, last 15 minutes, and must be booked ahead by calling 918-337-2800. Each inmate gets one free visit every 30 days, and more cost $10 each; there are at most two visits a weekend, one on Saturday and one on Sunday. One adult and one child may visit, with photo ID, and phones are not allowed. Video visits go through City Tele Coin: one 10-minute visit a day for visitors on the approved list. The Sheriff also lists a phone visit: each inmate gets one free 15-minute visit each calendar month, for which the visitor comes to the Sheriff's Office front lobby on a Saturday or Sunday, and the inmate is responsible for scheduling it. For in-house visits, visitors are not allowed in the lobby until five minutes before the scheduled time, and they wash their hands in the lobby bathroom and use hand sanitizer before visiting. Only keys and a wallet are allowed in the lobby.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.washingtoncosheriff.com/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary and deposits are handled by Tiger Commissary; add money online with a credit or debit card. Money orders are not accepted. Money left on the account at release can be collected only by the inmate.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.washingtoncosheriff.com/commissary"
      },
      {
        title: "Phone and mail",
        body: "Address letters to Washington County Sheriff's Office, the inmate's name, 611 SW Adams Blvd., Bartlesville, OK 74003, with the full name and address of both sender and inmate. Mail is scanned and delivered electronically. Anyone released from this jail cannot write to an inmate for six months without approval. Video calls and messages go through the City Tele Coin app.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.washingtoncosheriff.com/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office lists the licensed bondsmen in Washington County. Bonds that are not filled out or notarized properly are not accepted by the court clerk, and the bondsman is responsible for the paperwork.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.washingtoncosheriff.com/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "The Oklahoma Indigent Defense System (OIDS) contractor for Washington County uses a Bartlesville mailing address; see the OIDS Washington page for the name and telephone number of whoever holds the contract now. Appointment is made by the judge, who considers the defendant's application for court-appointed counsel; the form asks about assets, liabilities, and sources of income. It is filed with the Court Clerk at the courthouse in Bartlesville. OIDS says the application has a $40.00 fee and that a request can be made to defer the fee until the end of the case. Inside the jail, staff can be asked for the application and asked to deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Washington County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/washington.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Washington County Jail?",
        answer:
          "Book an in-house visit by calling 918-337-2800, or set up a video visit through City Tele Coin."
      },
      {
        question: "How do I put money on a Washington County inmate's account?",
        answer:
          "Online through Tiger Commissary with a credit or debit card; money orders are not accepted."
      },
      {
        question: "Where do I send mail to a Washington County inmate?",
        answer:
          "Washington County Sheriff's Office, the inmate's name, 611 SW Adams Blvd., Bartlesville, OK 74003."
      },
      {
        question: "What is the jail's phone number?",
        answer:
          "The jail answers at 918-332-4011. Other lines: the Sheriff's Office at 918-332-4000, dispatch around the clock at 918-338-4001, and 918-337-2800 to book an in-house visit."
      }
    ]
  },
  "oklahoma/mayes-county": {
    facilityName: "Mayes County Jail",
    address: "Sheriff's Office: 1 Court Place, Suite 150, Pryor, OK 74361",
    phone: "918-825-6500",
    operatedBy: "Mayes County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Mayes County Sheriff's Office in Pryor runs the county jail and publishes a current inmate roster. The jail answers 918-825-6500, and the Sheriff's Office is reachable around the clock at 918-825-3535.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.mayessheriff.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "Video visits run through the Prodigylink app on a phone or computer. Inmates can call whenever they are in the day room.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.mayessheriff.org/jail"
      },
      {
        title: "Money and commissary",
        body: "Deposits to inmate accounts are made online at tigerdeposits.com. Commissary is delivered on Tuesdays and Fridays, and families can send a care package through tigercommissary.com.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.mayessheriff.org/jail"
      },
      {
        title: "Phone and mail",
        body: "Phone time and video visits use a Prodigy account at prodigytel.com, which can include friends and family (1-866-700-4545). The Sheriff's jail page does not give mail rules; call 918-825-6500 before sending mail.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.mayessheriff.org/jail"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's jail page does not explain how to post bond. Call the jail at 918-825-6500 to ask.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.mayessheriff.org/jail"
      },
      {
        title: "Court-appointed lawyer",
        body: "Mayes and Rogers counties are covered by the Oklahoma Indigent Defense System (OIDS) trial office in Claremore, 16382 East State Highway 20, Claremore, OK 74019, 918-965-3800. To have OIDS appointed, a Mayes County defendant files an application for court-appointed counsel with the Court Clerk in Pryor. The fee for the application is $40.00, and the applicant may ask that it be deferred until the end of the case. Someone in the jail who has not been given an application by the judge can ask jail staff for one and ask them to deliver it to the Court Clerk. OIDS says a defendant cannot get its lawyer directly by calling or writing, and that it refers callers to the judge in the county where they are charged.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Mayes County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/mayes.html"
      }
    ],
    faq: [
      {
        question: "How do I video visit someone at the Mayes County jail?",
        answer:
          "Video visits happen in the Prodigylink app, on a phone or a computer. You need a Prodigy account, the same one used for phone time, and it can include friends and family. Prodigy's number is 1-866-700-4545."
      },
      {
        question: "How do I put money on a Mayes County inmate's account?",
        answer:
          "Deposit online at tigerdeposits.com. Commissary arrives Tuesdays and Fridays; care packages go through tigercommissary.com."
      },
      {
        question: "What is the Mayes County jail phone number?",
        answer: "918-825-6500. The Sheriff's Office 24-hour line is 918-825-3535."
      }
    ]
  },
  "oklahoma/custer-county": {
    facilityName: "Custer County Jail",
    address: "300 North 7th Ave., Arapaho, OK 73620",
    phone: "580-323-1616",
    operatedBy: "Custer County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Custer County Sheriff's Office runs the county jail in Arapaho. The Sheriff's Office is at 580-323-1616, administration is open 8:30 a.m. to 4:30 p.m. on weekdays, and dispatch answers around the clock.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://custercountysheriffok.gov/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video and are recorded, through Prodigy Solutions. Sign up on the Prodigy website with a valid ID and a plain headshot photo, and book every visit, online or on-site, at least 24 hours ahead. Each inmate gets one 15-minute visit a week. On-site visits use the kiosk in the visitation room, two visitors per machine, and are free: weekdays from 4:30 to 6:30 p.m. and Saturday from 9 a.m. to 5 p.m. Phones, cameras, lighters, tobacco, and e-cigarettes are not allowed, and anyone released from this jail cannot visit for six months.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://custercountysheriffok.gov/visitation"
      },
      {
        title: "Money and commissary",
        body: "Add money at the kiosk in the Sheriff's Office lobby, open 24 hours; before 8 a.m., after 4 p.m., or on weekends, push the button at the door to be let in. Money can also be added online with a credit card, or by mailing a money order with the inmate's name on it to PO Box 40, Arapaho, OK 73620, addressed to the inmate. Money orders are not accepted at the front desk. For questions, call 580-323-1616 from 8:30 a.m. to 4:30 p.m. on weekdays. Inmates cannot release or transfer funds from their accounts.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://custercountysheriffok.gov/commissary"
      },
      {
        title: "Phone and mail",
        body: "Address letters to Custer County Jail, the inmate's name, 300 North 7th Ave., Arapaho, OK 73620, with the full name and address of both sender and inmate. Use a #10 envelope or smaller with no more than 50 cents of postage, and no drawings, stickers, or perfume on it, or the letter is sent back. Photos can be no larger than 4 by 6 inches, and Polaroids are not accepted. No greeting cards, staples, blank paper, envelopes, stamps, or printed social media posts. The site does not explain inmate phone calls; call the jail at 580-323-1616.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://custercountysheriffok.gov/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts, and the Sheriff's site does not explain how to post bond. Call the Sheriff's Office at 580-323-1616 to ask about a bond and how to post it.",
        sourceLabel: "Official contact page",
        sourceUrl: "https://custercountysheriffok.gov/contact-us"
      },
      {
        title: "Court-appointed lawyer",
        body: "Custer County is served by the Oklahoma Indigent Defense System's regional trial office in Clinton: 823 Frisco Ave, Clinton, OK 73601, 580-323-2951. The same office covers Washita, Beckham, Roger Mills, and Ellis counties. The judge appoints the office after reviewing an application for court-appointed counsel that the defendant files with the Court Clerk in Arapaho. The applicant may ask for the $40.00 application fee to be deferred until the end of the case. An inmate who wants to apply and has not received the form from the judge can request it from jail staff and ask them to deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Custer County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/custer.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Custer County Jail?",
        answer:
          "Visits are by video through Prodigy and must be booked 24 hours ahead. On-site kiosk visits are free, weekdays 4:30 to 6:30 p.m. and Saturday 9 a.m. to 5 p.m."
      },
      {
        question: "How do I put money on a Custer County inmate's account?",
        answer:
          "Use the 24-hour lobby kiosk, deposit online with a credit card, or mail a money order with the inmate's name to PO Box 40, Arapaho, OK 73620."
      },
      {
        question: "Where do I send a letter to a Custer County inmate?",
        answer:
          "Custer County Jail, inmate's name, 300 North 7th Ave., Arapaho, OK 73620, in a #10 envelope or smaller."
      },
      {
        question: "How do I find out a bond amount in Custer County?",
        answer: "The roster does not list bond amounts. Call the Sheriff's Office at 580-323-1616."
      }
    ]
  },
  "oklahoma/jackson-county": {
    facilityName: "Jackson County Jail",
    address: "600 S Main St., Altus, OK 73521",
    phone: "580-482-0408",
    operatedBy: "Jackson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jackson County Sheriff's Office runs the county jail on South Main Street in Altus. The Sheriff's main line is 580-482-0408, and administrative hours are 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.jacksoncountyso.com/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through Prodigy; there are no in-person visits. Set up a Prodigy account, verify your identity with a copy of your driver's license and a profile photo, and add money to a prepaid account. Approval takes 3 to 5 business days, and every visit must be booked at least 24 hours ahead. Visitors must be 18 or come with a parent or legal guardian, and all visits are monitored and recorded. Prodigy support is at 866-700-4545.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://www.jacksoncountyso.com/inmate-mail-visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary and deposits go through Prodigy Solutions. Add money online, or at the lobby kiosk at the jail, open 24 hours, with cash or a card. Orders must be in by Monday at 5 a.m. for Tuesday delivery.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.jacksoncountyso.com/commissary-web-deposits"
      },
      {
        title: "Phone and mail",
        body: "Address letters to c/o Jackson County Sheriff's Office, the inmate's name, 600 S Main St., Altus, OK 73521, with your first and last name and return address, or the letter is sent back. All mail is opened and checked. No newspapers, magazines, Polaroids, pens, stamps, envelopes, blank paper, or musical cards, and no more than 3 to 5 photos per letter; only items that can be scanned are processed. For phone calls, call the jail at 580-482-0408.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://www.jacksoncountyso.com/inmate-mail-visitation"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. Call the Sheriff's Office at 580-482-0408 to ask about a bond. The Sheriff's Office lists registered bondsmen; a bond that is not filled out or notarized properly will not be accepted by the court clerk, and the defendant can be arrested again. Bonds need case numbers once charges are filed.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.jacksoncountyso.com/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "The Oklahoma Indigent Defense System (OIDS) has a regional trial office in Altus at 123 W Commerce St, Suite 100, Altus, OK 73521, 580-782-2429. It handles Jackson County along with Tillman, Kiowa, Greer, and Harmon counties. Appointment is decided by a judge from the defendant's application for court-appointed counsel, which is filed at the Jackson County Court Clerk's office. The application fee is $40.00 and goes to the Court Fund; a request can be made to defer it until the case ends. A person held at the jail who wants to apply should ask jail staff for the application and ask them to deliver it to the Court Clerk. OIDS points to oscn.net and odcr.com for looking up a court date, and says someone without internet access may contact the Court Clerk's office for it.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Jackson County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/jackson.html"
      },
      {
        title: "Posting bail and custody updates",
        body: "The Sheriff's Jail FAQ says bail for someone in custody can be posted by visiting the jail or the courthouse and following the bail posting procedures there, or through a bail bondsman. The FAQ does not say which forms of payment are taken. It also says the jail sends its custody information to VINELink, which can be used to receive updates on whether a person is still held.",
        sourceLabel: "Jackson County Sheriff's Office: Jail FAQs",
        sourceUrl: "https://www.jacksoncountyso.com/jail-faqs"
      }
    ],
    faq: [
      {
        question: "Can I visit someone at the Jackson County Jail in person?",
        answer:
          "No. All visits are by video through Prodigy, need approval first, and must be booked at least 24 hours ahead."
      },
      {
        question: "How do I put money on a Jackson County inmate's account?",
        answer:
          "Deposit online through Prodigy, or use the lobby kiosk at the jail, which takes cash and cards. Commissary orders are due Monday at 5 a.m."
      },
      {
        question: "Where do I send a letter to a Jackson County inmate?",
        answer:
          "c/o Jackson County Sheriff's Office, inmate's name, 600 S Main St., Altus, OK 73521."
      },
      {
        question: "How do I find out a bond amount in Jackson County?",
        answer:
          "The roster does not list bond amounts. Call the Sheriff's Office at 580-482-0408, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/major-county": {
    facilityName: "Major County Jail",
    address: "500 E Broadway #4, Fairview, OK 73737",
    phone: "580-227-4471",
    operatedBy: "Major County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Major County Sheriff's Office runs the county jail in Fairview. The main line is 580-227-4471; press 2 for the jail. Administration is open 8:30 a.m. to 4:30 p.m. on weekdays, and dispatch answers around the clock.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.majorcosheriff.com/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through City Tele Coin, either online from home or at the jail's kiosk. Visits at the jail are by appointment only on Sundays from 2 to 4 p.m., closed on holidays, and last 15 minutes, with one visit every seven days per inmate. Visitors must be 18 with a state photo ID, or come with an adult who has one, and each visitor gets a records and warrant check. Phones, cameras, food, drinks, and tobacco are not allowed past the lobby. Inmates who cannot pay may ask for a free online visit.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.majorcosheriff.com/visitation"
      },
      {
        title: "Money and commissary",
        body: "Each inmate has a commissary account through Jail ATM, and family can add money or order commissary online. An inmate can spend up to $200 a week. Orders are placed on Thursdays and must be called in by 9 a.m. that day.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.majorcosheriff.com/inmate-commissary"
      },
      {
        title: "Phone and mail",
        body: "Every envelope needs the first and last name and full address of both sender and inmate. Photos must be printed on paper and no larger than 4 by 6 inches. No greeting cards, stickers, metal, scents, blank paper, envelopes, stamps, or printed social media posts or clippings. The site does not list a separate mailing address or explain inmate phone calls; call the jail at 580-227-4471, option 2, before sending mail. Messages can also be sent through City Tele Coin.",
        sourceLabel: "Official visitation and mail page",
        sourceUrl: "https://www.majorcosheriff.com/visitation"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. Call the jail at 580-227-4471, option 2, to ask about a bond. The Sheriff's Office lists registered bondsmen; a bond that is not filled out or notarized properly will not be accepted by the court clerk, and the defendant can be arrested again. Bonds need case numbers once charges are filed.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.majorcosheriff.com/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "The Oklahoma Indigent Defense System (OIDS) office that covers Major County is in Woodward: 1111 Hillcrest Dr, Woodward, OK 73801, 580-331-6305. It also serves Woodward, Woods, and Dewey counties. Calling OIDS does not get a lawyer appointed; it refers callers to the judge in the county where they are charged. The way in is an application for court-appointed counsel filed with the Court Clerk in Fairview, with a $40.00 fee that the applicant may ask to defer until the end of the case. Someone in custody can ask jail staff for the application and ask them to deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Major County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/major.html"
      },
      {
        title: "Medical fees",
        body: "The jail takes medical fees from the inmate's commissary account. The posted prices are $93 for an office visit with the physician, $5-10 for a prescription, and $0.35 for over-the-counter medication; being seen by the medical assistant or nurse costs nothing. Fees for an inmate deemed indigent are added to court costs and fines. Outside medication needs approval from medical staff and must be in the original prescription bottle with the inmate's name on the label. The page gives (580) 227-4471 for medical staff.",
        sourceLabel: "Major County Sheriff's Office: Inmate Medical Services",
        sourceUrl: "https://www.majorcosheriff.com/medical-services"
      },
      {
        title: "Money at release and personal items",
        body: "The Sheriff's FAQ says money remaining on an inmate's account at release may be put on a debit card, and that there are no cash withdrawals from inmate accounts. Personal items cannot be brought to the jail for an inmate; allowed items are bought through commissary.",
        sourceLabel: "Major County Sheriff's Office: Frequently Asked Questions",
        sourceUrl: "https://www.majorcosheriff.com/faqs"
      },
      {
        title: "Victim services",
        body: "Victim services at the Major County Sheriff's Office are handled by a victims' advocate, reached at (580) 227-4471. The advocate's services can include accompaniment to law enforcement interviews and court dates, notice of changes in a case's status, and transportation to court. To follow the custody status of someone held in a county jail, the page directs victims to VINELink. The District 26 District Attorney's Victim/Witness Coordinator is at 500 E. Broadway, Fairview, (580) 227-4665.",
        sourceLabel: "Major County Sheriff's Office: Victim Services",
        sourceUrl: "https://www.majorcosheriff.com/victim-services"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Major County Jail?",
        answer:
          "Visits are by video through City Tele Coin. At the jail, visits are by appointment on Sundays from 2 to 4 p.m. and last 15 minutes."
      },
      {
        question: "How do I put money on a Major County inmate's account?",
        answer:
          "Add money or order commissary online through Jail ATM. Orders must be called in by 9 a.m. on Thursday, up to $200 a week."
      },
      {
        question: "How do I send mail to a Major County inmate?",
        answer:
          "Put the full name and address of both sender and inmate on the envelope, and call the jail at 580-227-4471, option 2, to confirm where to send it."
      },
      {
        question: "How do I find out a bond amount in Major County?",
        answer:
          "The roster does not list bond amounts. Call the jail at 580-227-4471, option 2, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/greer-county": {
    facilityName: "Greer County Jail",
    address: "105 S. Pennsylvania Ave., Mangum, OK 73554",
    phone: "580-782-3065",
    operatedBy: "Greer County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Greer County Sheriff's Office runs the county jail in Mangum, in use since 1920. It holds men and women and has room for up to 43 people. The Sheriff's main line is 580-782-3065, and the office is open 8 a.m. to 4 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.greercountysheriff.org/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through City Tele Coin; there are no in-person visits. Create an account on the City Tele Coin website or app and choose the Greer County facility. Visitors must be 18 or come with a parent or legal guardian. Every visit is monitored and recorded, and the jail can end a visit at any time or take away visiting privileges for breaking the rules.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://www.greercountysheriff.org/mail-visitation-rules"
      },
      {
        title: "Money and commissary",
        body: "Each inmate has a commissary account through JailATM. Family can add money or order commissary online through JailATM. Orders are due by Tuesday at 7 a.m.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.greercountysheriff.org/commissary-web-deposits"
      },
      {
        title: "Phone and mail",
        body: "Address letters to c/o Greer County Sheriff's Office, the inmate's name, 105 S. Pennsylvania Ave., Mangum, OK 73554, with your first and last name and return address, or the letter is sent back. All mail is opened and checked. No newspapers, magazines, Polaroids, stamps, envelopes, blank paper, or musical cards, and no more than 3 to 5 photos per letter; only items that can be scanned are processed. Messages can also be sent through City Tele Coin. For phone calls, call the jail at 580-782-3065.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://www.greercountysheriff.org/mail-visitation-rules"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. Call the Sheriff's Office at 580-782-3065 to ask about a bond. The Sheriff's Office lists registered bondsmen; a bond that is not filled out or notarized properly will not be accepted by the court clerk, and the defendant can be arrested again. Bonds need case numbers once charges are filed.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.greercountysheriff.org/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "Greer County cases are handled by the Oklahoma Indigent Defense System's regional trial office in Altus, which also covers Jackson, Tillman, Kiowa, and Harmon counties: 123 W Commerce St, Suite 100, Altus, OK 73521, 580-782-2429. A defendant who cannot afford a lawyer applies in Mangum by filing an application for court-appointed counsel with the Court Clerk. OIDS says the application has a $40.00 fee and that the applicant may ask for the fee to be deferred until the end of the case. In custody, the application comes either from the judge around the time of the initial appearance or from jail staff on request, and jail staff can be asked to deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Greer County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/greer.html"
      },
      {
        title: "Victim services",
        body: "The Greer County Sheriff's Office says a Victims of Crime Act grant pays for a full-time victim advocate on its staff; the contact it lists for victim services is (580) 782-3065. Its page sends people who want electronic updates on the custody status of someone in a county jail to VINELink. It also lists the District 3 District Attorney's Victim/Witness Coordinator at 106 E. Jefferson, Room 6, Mangum, (580) 782-3653.",
        sourceLabel: "Greer County Sheriff's Office: Victim Services",
        sourceUrl: "https://www.greercountysheriff.org/victim-services"
      }
    ],
    faq: [
      {
        question: "Can I visit someone at the Greer County Jail in person?",
        answer:
          "No. All visits are by video through City Tele Coin. Visitors must be 18 or come with a parent or legal guardian."
      },
      {
        question: "How do I put money on a Greer County inmate's account?",
        answer:
          "Add money or order commissary online through JailATM. Commissary orders are due Tuesday by 7 a.m."
      },
      {
        question: "Where do I send a letter to a Greer County inmate?",
        answer:
          "c/o Greer County Sheriff's Office, inmate's name, 105 S. Pennsylvania Ave., Mangum, OK 73554."
      },
      {
        question: "How do I find out a bond amount in Greer County?",
        answer:
          "The roster does not list bond amounts. Call the Sheriff's Office at 580-782-3065, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/love-county": {
    facilityName: "Love County Justice Center",
    address: "8339 US Highway 77, Marietta, OK 73448",
    phone: "580-276-3150",
    operatedBy: "Love County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Love County Sheriff's Office runs the Love County Justice Center, the county jail on US Highway 77 in Marietta. The main line is 580-276-3150; press 2 for the jail. Dispatch answers around the clock at 580-276-5898, and administration is open 8:30 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.lovecosheriff.com/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video and are recorded, through Prodigy Solutions. Sign up on the Prodigy website with a valid ID and a plain headshot photo, and book every visit, online or on-site, at least 24 hours ahead. Each inmate gets one 15-minute visit a week. On-site visits use the kiosk in the visitation room, two visitors per machine, and are free: weekdays from 2 to 6:30 p.m., and Saturday and Sunday from 8:30 a.m. to 6:30 p.m. Laptops, tablets, lighters, tobacco, and e-cigarettes are not allowed.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.lovecosheriff.com/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Benchmark. Add money with cash or a card at the lobby kiosk, open 24 hours a day, or online. Orders must be in by Monday at 8 a.m. for that week's delivery. For questions, call 580-276-3150, option 2, from 8:30 a.m. to 4:30 p.m. on weekdays.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.lovecosheriff.com/commissary"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, Love County Justice Center, 8339 US-77, Marietta, OK 73448, with the full name and address of both sender and inmate. Photos can be no larger than 4 by 6 inches, and Polaroids are not accepted. No greeting cards, stickers, staples, scents, blank paper, envelopes, stamps, or printed social media posts. Softcover books must come new from a publisher or a store such as Amazon or Barnes & Noble. The site does not explain inmate phone calls; call the jail at 580-276-3150, option 2. An inmate may have two personal books and two religious books at a time. Hardcover books are put in the inmate's property until release, and extra books must be picked up from the facility or they are disposed of. Staff can take up to 48 hours, not counting weekends and holidays, to process a book. Blank paper, envelopes, and stamps can be bought through commissary.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.lovecosheriff.com/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. Call the jail at 580-276-3150, option 2, to ask about a bond. The Sheriff's Office lists registered bondsmen; a bond that is not filled out or notarized properly will not be accepted by the court clerk, and the defendant can be arrested again. Bonds need case numbers once charges are filed.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.lovecosheriff.com/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "Love County shares its Oklahoma Indigent Defense System (OIDS) contractor with Carter, Johnston, Marshall, and Murray counties. The contractor's office is in Ardmore, and the OIDS page for Love County says who it is and how to reach the office. A person charged in Love County applies at the Court Clerk's office in the Marietta courthouse, where the application for court-appointed counsel can be picked up and filed. Applying costs $40.00, and the applicant may ask to put the fee off until the end of the case. If the person is held in the Justice Center, jail staff can be asked for the application and asked to deliver it to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Love County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/love.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Love County jail?",
        answer:
          "Visits are by video through Prodigy and must be booked 24 hours ahead. On-site kiosk visits are free, weekdays 2 to 6:30 p.m. and weekends 8:30 a.m. to 6:30 p.m."
      },
      {
        question: "How do I put money on a Love County inmate's account?",
        answer:
          "Use the lobby kiosk, which takes cash and cards and is open 24 hours, or deposit online. Commissary orders are due Monday at 8 a.m."
      },
      {
        question: "Where do I send a letter to a Love County inmate?",
        answer: "Inmate's name, Love County Justice Center, 8339 US-77, Marietta, OK 73448."
      },
      {
        question: "How do I find out a bond amount in Love County?",
        answer:
          "The roster does not list bond amounts. Call the jail at 580-276-3150, option 2, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/ottawa-county": {
    facilityName: "Ottawa County Jail",
    address: "28 B St SE, Miami, OK 74354",
    phone: "918-542-2806",
    operatedBy: "Ottawa County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Ottawa County Sheriff's Office runs the county jail in Miami. The Sheriff's main line is 918-542-2806 and the non-emergency number is 918-542-5585. Administration is open Monday through Thursday from 9 a.m. to 5 p.m. and Friday from 9 a.m. to 3 p.m.; dispatch answers around the clock.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.ottawacountysook.gov/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video and are recorded, through Prodigy Solutions. Sign up on the Prodigy website with a valid ID and a plain headshot photo, and book every visit, online or on-site, at least 24 hours ahead. Each inmate gets one 15-minute visit a week. On-site visits use the lobby kiosk, Monday through Friday from 9 a.m. to 5 p.m., two visitors per machine, and are free. Phones, cameras, lighters, tobacco, and e-cigarettes are not allowed, and anyone released from this jail cannot visit for 90 days.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.ottawacountysook.gov/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary and deposits go through Prodigy. Money orders are not accepted: add money online with a credit or debit card, or use the Prodigy kiosk in the lobby, which also takes cash. Orders must be in by Tuesday at 10 a.m.; later orders wait until the next week. Money left on the account at release can only be collected by the inmate.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.ottawacountysook.gov/commissary"
      },
      {
        title: "Phone and mail",
        body: "Mail goes to Prodigy Solutions, then the inmate's name, PO Box 1498, Chickasha, OK 73018, with the full name and address of both sender and inmate on the envelope. Photos must be on photo paper and no larger than 4 by 6 inches. No lipstick, scents, stickers, or metal, and no printed social media posts or newspaper clippings. Former inmates cannot write to anyone in the jail for six months after release. The site does not explain inmate phone calls; call the jail at 918-542-2806.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.ottawacountysook.gov/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. Call the jail at 918-542-2806 to ask about a bond. The Sheriff's Office lists registered bondsmen; a bond that is not filled out or notarized properly will not be accepted by the court clerk, and the defendant can be arrested again. Bonds need case numbers once charges are filed.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.ottawacountysook.gov/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "Ottawa County's contract attorney for the Oklahoma Indigent Defense System (OIDS) is listed in Miami, and the OIDS Ottawa page carries the attorney's name, office address, and phone. OIDS takes a case after a judge has considered the defendant's application and appointed it. The application for court-appointed counsel is filed with the Court Clerk at the courthouse, with a $40.00 fee or a request that the fee be deferred until the case ends. From inside the jail, the application can be requested from jail staff and handed back to them for delivery to the Court Clerk. OIDS also says its offices will help someone who has trouble finding a court date online.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Ottawa County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/ottawa.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Ottawa County Jail?",
        answer:
          "Visits are by video through Prodigy and must be booked 24 hours ahead. On-site visits at the lobby kiosk run Monday through Friday, 9 a.m. to 5 p.m., and are free."
      },
      {
        question: "How do I put money on an Ottawa County inmate's account?",
        answer:
          "Deposit online through Prodigy with a card, or use the lobby kiosk, which takes cash and cards. Money orders are not accepted."
      },
      {
        question: "Where do I send a letter to an Ottawa County inmate?",
        answer: "Prodigy Solutions, inmate's name, PO Box 1498, Chickasha, OK 73018."
      },
      {
        question: "How do I find out a bond amount in Ottawa County?",
        answer:
          "The roster does not list bond amounts. Call the jail at 918-542-2806, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/muskogee-county": {
    facilityName: "Muskogee County Jail",
    address: "122 South 3rd Street, Muskogee, OK 74401",
    phone: "918-682-7851",
    operatedBy: "Muskogee County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Muskogee County Sheriff's Office runs the county jail on South 3rd Street in Muskogee. The jail's line is 918-682-7851; the Sheriff's Office at 220 State Street answers at 918-687-0202, with administration open 8:30 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.muskogeeso.org/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Family and friends visit online only, through NCIC Inmate Communications; there are no in-person visits for personal visitors, so do not come to the jail to visit. Create an account on the NCIC website and follow its steps to schedule a visit. Visits can be restricted or suspended for security or discipline. In-person visits are limited to attorneys and other approved professionals, who should call the jail to arrange access.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.muskogeeso.org/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary orders close at lockdown on Wednesday night and are usually delivered on Friday, or the next business day after a holiday. Add money at the lobby kiosk, which takes cash or credit cards, online through JailATM, or by mailing a money order with the inmate's name. Money orders sent to the Longview mail center are returned.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.muskogeeso.org/commissary"
      },
      {
        title: "Phone and mail",
        body: "Since September 24, 2026, mail sent straight to the jail is returned. Send letters to the inmate's name and SO number, Muskogee County Jail, PO Box 591, Longview, Texas 75606, with a full return address. Each letter is scanned for the inmate: no more than five pages up to 8.5 by 11 inches, writing on the front only, and one photo per mailing, or the whole letter is sent back. Do not send legal or medical mail, magazines, books, or money orders to Longview. Legal and medical mail goes to the inmate's name and SO number, Muskogee County Jail, 122 S. 3rd St., Muskogee, OK 74401, and magazines, newspapers, and books are sent directly to the jail. Messages, photos, and documents can also be sent through the NCIC messaging system for 25 to 35 cents each. Nothing mailed to the Longview address comes back: the original is destroyed after it has been processed, photographs included, and the page says items will not be returned or reimbursed. Inmates view the scanned mail on a kiosk inside the jail.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.muskogeeso.org/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts, and the Sheriff's site does not explain how to post bond. Call the jail at 918-682-7851 to ask about a bond and how to post it.",
        sourceLabel: "Official contact page",
        sourceUrl: "https://www.muskogeeso.org/contact-us"
      },
      {
        title: "Court-appointed lawyer",
        body: "Defendants in Muskogee County who cannot afford to hire a lawyer are represented through the Oklahoma Indigent Defense System (OIDS). One Muskogee-based contractor handles Haskell and Muskogee counties; the current attorney's name and phone number appear on the OIDS Muskogee page. The application for court-appointed counsel is available at the Court Clerk's office and is filed there. It comes with a $40.00 fee that goes to the Court Fund; the applicant may ask that the fee wait until the end of the case. Someone in the jail should ask jail staff for the application, unless the judge supplies one around the time of the initial appearance, and ask staff to deliver it to the Court Clerk once it is filled out.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Muskogee County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/muskogee.html"
      }
    ],
    faq: [
      {
        question: "Can I visit someone at the Muskogee County Jail in person?",
        answer:
          "No. Family and friends visit online only through NCIC. In-person visits are limited to attorneys and approved professionals."
      },
      {
        question: "How do I put money on a Muskogee County inmate's account?",
        answer:
          "Use the lobby kiosk (cash or card), deposit online through JailATM, or mail a money order with the inmate's name. Commissary orders close Wednesday night."
      },
      {
        question: "Where do I send a letter to a Muskogee County inmate?",
        answer:
          "Inmate's name and SO number, Muskogee County Jail, PO Box 591, Longview, Texas 75606. Mail sent directly to the jail is returned."
      },
      {
        question: "How do I find out a bond amount in Muskogee County?",
        answer: "The roster does not list bond amounts. Call the jail at 918-682-7851."
      }
    ]
  },
  "oklahoma/sequoyah-county": {
    facilityName: "Sequoyah County Jail",
    address: "119 South Oak Street, Sallisaw, OK 74955",
    phone: "918-776-9028",
    operatedBy: "Sequoyah County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Sequoyah County Sheriff's Office in Sallisaw runs the county jail. The jail's own line is 918-776-9028; the Sheriff's Office main number is 918-775-1214 and dispatch is 918-775-9155.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://scsok.org/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Video visits are open seven days a week from 8 a.m. to 10:30 p.m. through City Tele Coin: set up a direct-pay account on the City Tele Coin website or app and choose the Sequoyah County facility; the live hotline is 318-746-1114. For visits at the jail, register in the lobby with a passport or government photo ID. Only one adult visits at a time, juveniles need a parent, guardian, or custodian with them, and each visit lasts 15 minutes. Food, drinks, bags, phones, and cameras are not allowed in the visitation area, and visitors may be searched.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://scsok.org/inmate-mail-visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Benchmark Commissary Services, and orders are due by Friday at 4 p.m. Money orders are not accepted: add money online with a debit or credit card, or use the kiosk in the jail lobby, the only way to leave money at the jail. Money left on the account at release can only be collected by the inmate; after a weekend release, it can be picked up Tuesday through Friday, 8:30 a.m. to 4:30 p.m.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://scsok.org/inmate-commissary"
      },
      {
        title: "Phone and mail",
        body: "Inmate calls go through City Tele Coin; set up a prepaid account online or at 318-746-1114. Staff open and inspect general mail and may read it, and mail can be returned, kept with the inmate's property, or sent to the District Attorney if it breaks the rules. Photos must be 4 by 6 inches or smaller, unframed, not from an instant camera, and not sexual or gang-related. Legal mail is opened only in front of the inmate. Call the jail at 918-776-9028 to confirm the mailing address. Soft-covered books can be sent directly from a publisher or bookstore, and an inmate may keep three books at a time, puzzle books included; extra books go into the inmate's property and may be swapped out. Periodicals need approval in advance through an Inmate Request Form, and a subscription must be paid for by family or friends. Stamps, paper, and envelopes arriving by mail are returned to the sender because they are sold through commissary. An inmate whose account has shown less than $15.00 for thirty days is considered indigent and can request free writing supplies, which are issued every Friday.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://scsok.org/inmate-mail-visitation"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. Call the jail at 918-776-9028 to ask about a bond. The Sheriff's Office lists registered bondsmen; a bond that is not filled out or notarized properly will not be accepted by the court clerk, and the defendant can be arrested again. Bonds need case numbers once charges are filed.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://scsok.org/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "For Sequoyah County cases, a court-appointed lawyer comes through the Oklahoma Indigent Defense System (OIDS). Sequoyah County has its own contract attorney, identified on the OIDS county page together with a mailing address and phone number. The defendant asks for appointment by filing an application for court-appointed counsel with the Court Clerk in Sallisaw, and a judge rules on it. The fee to apply is $40.00, and deferral until the end of the case can be requested. Sheriffs, jailers, and court clerks typically keep the forms on hand, according to OIDS, and a person in custody can ask jail staff to deliver the completed application to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Sequoyah County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/sequoyah.html"
      },
      {
        title: "Victim services",
        body: "The Sheriff's Office employs a full-time Victim Service Specialist, reached at (918) 817-9229, whose help can include safety planning, emergency protective order applications, case status updates, and court accompaniment. For updates on the custody status of someone held in a county jail, the Sheriff's page points to VINELink at vinelink.vineapps.com/state/OK or the VINELink phone app. The District 27 District Attorney's Victim/Witness Coordinator is at 120 E Chickasaw Ave., Sallisaw, (918) 775-9131.",
        sourceLabel: "Sequoyah County Sheriff's Office: Victim Services",
        sourceUrl: "https://scsok.org/victim-services"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Sequoyah County Jail?",
        answer:
          "Video visits run daily from 8 a.m. to 10:30 p.m. through a City Tele Coin account. At the jail, register in the lobby with a photo ID; visits last 15 minutes and one adult visits at a time."
      },
      {
        question: "How do I put money on a Sequoyah County inmate's account?",
        answer:
          "Deposit online with a debit or credit card, or use the kiosk in the jail lobby. Money orders are not accepted. Commissary orders are due by Friday at 4 p.m."
      },
      {
        question: "How do inmates make phone calls in Sequoyah County?",
        answer:
          "Calls go through City Tele Coin. Set up a prepaid account online or by calling 318-746-1114."
      },
      {
        question: "How do I find out a bond amount in Sequoyah County?",
        answer:
          "The roster does not list bond amounts. Call the jail at 918-776-9028, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/canadian-county": {
    facilityName: "Canadian County Jail",
    address: "304 N. Evans, El Reno, OK 73036",
    phone: "405-422-3188",
    operatedBy: "Canadian County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Canadian County Jail in El Reno has 194 beds and holds both people awaiting trial and people serving sentences. The Sheriff's Office main line, 405-262-3434, is at 208 West Rogers.",
    contactSourceLabel: "Official jail information page",
    contactSourceUrl: "https://ccsheriff.net/jail-information",
    sections: [
      {
        title: "Visitation",
        body: "Family and friends visit by video through Prodigy: create your own account at prodigysales.com, or call Prodigy support at 866-700-4545 for help. Remote visits are not allowed from 11 a.m. to 1 p.m., 5 to 7 p.m., or 10 p.m. to 7 a.m. Visitors must be 18 or come with a parent or legal guardian, and the dress code bars things like short shorts, halter tops, and see-through clothing. Anyone released from this jail cannot visit for six months. Out-of-state family can ask the Jail Administrator for a one-time special visit with at least 24 hours' notice. Attorneys schedule visits through Judicial Services at 405-295-6216 or 405-434-2829.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://ccsheriff.net/inmate-mail-visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary and deposits are handled by Prodigy Solutions, and orders are due each Tuesday. Money orders are not accepted. Add money online with a debit or credit card, or use the kiosk in the jail lobby, which takes cash and cards. Money left on the account at release can only be collected by the inmate.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://ccsheriff.net/inmate-commissary"
      },
      {
        title: "Phone and mail",
        body: "Address letters to Canadian County Jail, the inmate's name and PID number, 304 N. Evans, El Reno, Oklahoma 73036. Mail is scanned and read on the Prodigy kiosk, except legal mail and allowed publications. Up to three photos per envelope, none larger than 4 by 6 inches and no Polaroids; no stamps, stickers, blank paper or envelopes, staples, clippings, perfume, or anything printed from the internet. Each adult mails their own signed letter. Inmates can get two paperback books a month shipped straight from an online bookseller. Anyone released from the jail cannot write to an inmate for six months without the Jail Administrator's approval.",
        sourceLabel: "Official mail and visitation page",
        sourceUrl: "https://ccsheriff.net/inmate-mail-visitation"
      },
      {
        title: "Bail and court records",
        body: "The inmate search does not show bond amounts. The Court Clerk says cash bonds must be posted in cash, not checks, money orders, or cards, before 3:30 p.m., and bondsmen post bonds at the jail. The bonds desk is at 405-295-6259.",
        sourceLabel: "Official Court Clerk page",
        sourceUrl: "https://www.canadiancounty.org/157/Court-Clerk"
      },
      {
        title: "Court-appointed lawyer",
        body: "Canadian County has its own Oklahoma Indigent Defense System (OIDS) trial office in El Reno, at 220 N Admire Ave, El Reno, OK 73036, 405-295-2782. OIDS represents defendants once a judge has found they cannot afford to hire a lawyer. To be considered, file an application for court-appointed counsel at the Court Clerk's office; the applicant may ask that the $40.00 application fee be deferred to the end of the case. In custody, ask jail staff for the application and ask them to deliver it to the Court Clerk if a judge has not already provided one. The form is Form 13.3 on the Court of Criminal Appeals website.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Canadian County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/canadian.html"
      },
      {
        title: "Paying fines and court costs",
        body: "Court-ordered fines, fees, and costs in criminal cases are paid to the Court Clerk's Cost Administration Department in the Judicial Building, 301 N Choctaw, El Reno. It takes payments Monday through Friday from 8:00 AM until 4:00 PM by money order, cashier's check, Discover, Visa, Mastercard, or American Express. The cardholder must be present when a card is used in person, and credit card payments are also accepted over the telephone. Assessments are due on the day of sentencing unless Cost Administration gives the defendant a payout option approved by the sentencing judge or the Cost Judge; payout plans are not automatic. No appointments are made, and defendants are seen first come, first served.",
        sourceLabel: "Canadian County Court Clerk: Criminal Department",
        sourceUrl: "https://www.canadiancounty.org/1074/Criminal"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Canadian County Jail?",
        answer:
          "Set up your own video visitation account with Prodigy at prodigysales.com. Remote visits are blocked from 11 a.m. to 1 p.m., 5 to 7 p.m., and 10 p.m. to 7 a.m."
      },
      {
        question: "How do I put money on a Canadian County inmate's account?",
        answer:
          "Deposit online through Prodigy with a debit or credit card, or use the kiosk in the jail lobby, which takes cash and cards. Money orders are not accepted."
      },
      {
        question: "Where do I send a letter to a Canadian County inmate?",
        answer:
          "Canadian County Jail, the inmate's name and PID number, 304 N. Evans, El Reno, Oklahoma 73036. Mail is scanned and read on the Prodigy kiosk."
      },
      {
        question: "How do I find out a bond amount in Canadian County?",
        answer:
          "The roster does not list bond amounts. Cash bonds are posted in cash before 3:30 p.m. through the Court Clerk (bonds desk 405-295-6259), and bondsmen post at the jail."
      }
    ]
  },
  "oklahoma/carter-county": {
    facilityName: "Carter County Jail",
    address: "100 South Washington, Ardmore, OK 73401",
    phone: "580-223-6014",
    operatedBy: "Carter County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Carter County Sheriff's Office in Ardmore runs the county jail. Its administration office is open 9 a.m. to 4 p.m., Monday through Friday, and dispatch answers around the clock at the main line, 580-223-6014.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.cartercountysheriff.us/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "Personal visits and inmate phone service both go through NCIC Inmate Communication Systems. Create an account on the NCIC website, choose the Carter County facility and the inmate, then pick a date and time for a video visit. The same account is used for calls and to add money to an inmate's phone account. Attorney and counsel visits are scheduled with the jail administrator.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.cartercountysheriff.us/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Tiger Commissary, which sells food, clothing, and hygiene items. Family and friends order online from the Tiger website by searching the inmate's last name; orders have to be in by Sunday at 4:30 p.m. and are handed out on Wednesday. Tiger also takes online deposits to an inmate's account.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.cartercountysheriff.us/commissary"
      },
      {
        title: "Phone and mail",
        body: "Every envelope needs the full first and last name and full address of both the sender and the inmate. Photos are accepted on photo paper up to 4 by 6 inches, as long as they are not graphic or suggestive. Do not send blank paper, envelopes, or stamps, stickers or anything metallic, printed social media pages or newspaper clippings, or anything with lipstick or scent. Mail that breaks these rules gets a rejection notice. For questions, or to confirm the mailing address, contact the jail administrator through the main line.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.cartercountysheriff.us/inmate-phones-mail"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office posts a list of licensed bondsmen registered in Carter County. A bond that is not filled out or notarized properly will not be accepted or filed by the court clerk, and the defendant can be arrested again; bonds also need case numbers once charges are filed. The inmate search does not show bond amounts, so call 580-223-6014 to ask.",
        sourceLabel: "Official bondsmen page",
        sourceUrl: "https://www.cartercountysheriff.us/bondsmen"
      },
      {
        title: "Court-appointed lawyer",
        body: "The Oklahoma Indigent Defense System (OIDS) lists an Ardmore contractor for Carter County and four other counties (Johnston, Love, Marshall, and Murray). Look on the OIDS Carter page for the contractor's name, office address, and phone. OIDS is appointed by the judge after the defendant files an application for court-appointed counsel with the Carter County Court Clerk. The application carries a $40.00 fee; the applicant may ask for it to be deferred until the case ends. People held in the jail can ask staff there for the form and for it to be delivered to the Court Clerk. OIDS notes that a judge may take a posted bond into account when deciding whether someone qualifies, though a bond cannot be the only factor in the decision.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Carter County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/carter.html"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Carter County Jail?",
        answer:
          "Set up an account with NCIC Inmate Communication Systems, choose the Carter County facility and the inmate, and book a video visit. Attorneys schedule visits with the jail administrator."
      },
      {
        question: "How do I put money on a Carter County inmate's account?",
        answer:
          "Use Tiger Commissary online. You can order commissary items, due by Sunday at 4:30 p.m. and delivered Wednesday, or make a deposit. Phone money goes through NCIC."
      },
      {
        question: "What can I mail to a Carter County inmate?",
        answer:
          "Letters with full names and addresses for sender and inmate, and photos on photo paper no bigger than 4 by 6. No blank paper, stamps, stickers, clippings, or scented items."
      },
      {
        question: "How do I find out a bond amount in Carter County?",
        answer:
          "The roster does not list bond amounts. Call the Sheriff's Office at 580-223-6014, and see the Sheriff's list of registered bondsmen if you plan to use one."
      }
    ]
  },
  "oklahoma/seminole-county": {
    facilityName: "Seminole County Jail",
    address: "211 E. 2nd Street, Wewoka, OK 74884",
    phone: "405-257-5445",
    operatedBy: "Seminole County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Seminole County Sheriff's Office runs the county jail from its office at 211 E. 2nd Street in Wewoka, which is also the jail's mailing address. The main number is 405-257-5445, and the contact page lists the jail at 405-257-6235.",
    contactSourceLabel: "Official contact page",
    contactSourceUrl: "https://www.seminolecosheriff.com/contact-us",
    sections: [
      {
        title: "Visitation",
        body: "All personal visits go through NCIC Inmate Communication Systems. Create an NCIC account, select the Seminole County facility, then the inmate, and pick a date and time. The Sheriff's Office does not post visiting hours, so the open times are the ones NCIC shows when you book. Attorneys and counsel schedule their visits with the jail administrator.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.seminolecosheriff.com/visitation"
      },
      {
        title: "Money and commissary",
        body: "Commissary is run by Benchmark Commissary Services, and orders must be in by 4 p.m. on Friday. Money goes on an inmate's account as an online deposit with a credit or debit card. Money orders are not accepted. Money left on the account at release goes only to the inmate; after a weekend release it can be picked up Tuesday to Friday, 8:30 a.m. to 4:30 p.m.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://www.seminolecosheriff.com/commissary"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, care of the Seminole County Sheriff's Office, 211 E. 2nd, Wewoka, OK 74884. Put your own first and last name and return address on every letter, or it will be sent back. All mail is opened and checked for contraband, and only items that can be scanned are processed. Do not send newspapers, magazines, Polaroids, more than 3 to 5 photos, pens, pencils, stamps, envelopes, blank paper, or musical cards. Inmates cannot write to other inmates. The Sheriff's Office does not post phone rules online, so call 405-257-5445.",
        sourceLabel: "Official inmate mail page",
        sourceUrl: "https://www.seminolecosheriff.com/inmate-mail"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bond instructions online. Call 405-257-5445 for the bond on a booking and how to post it. Report requests go to the administrative assistant, by email or in person during business hours. Some reports can be emailed, some need a subpoena, and the first copy is free to victims.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.seminolecosheriff.com/faqs"
      },
      {
        title: "Court-appointed lawyer",
        body: "One contract attorney covers Hughes and Seminole counties for the Oklahoma Indigent Defense System (OIDS), the state agency that defends people who cannot afford a lawyer. The attorney's name, Seminole mailing address, and phone number are on the OIDS page for the county. A defendant applies by completing an application for court-appointed counsel and filing it at the Court Clerk's office in Wewoka. The applicant may ask that the $40.00 fee that comes with the application be deferred until the end of the case. OIDS says that in some counties judges hand the application to people in custody around the initial appearance, and that elsewhere the person should ask jail staff for it and ask them to deliver the finished form to the Court Clerk.",
        sourceLabel:
          "Oklahoma Indigent Defense System: Seminole County coverage page and How Do I page",
        sourceUrl: "https://oklahoma.gov/oids/about/nct-coverage-map/seminole.html"
      }
    ],
    faq: [
      {
        question: "How do I schedule a visit at the Seminole County jail?",
        answer:
          "Make an account with NCIC Inmate Communication Systems, choose the Seminole County facility and the inmate, and book an open date and time. Attorneys schedule through the jail administrator instead."
      },
      {
        question: "How do I address a letter to a Seminole County inmate?",
        answer:
          "Write the inmate's name, then c/o Seminole County Sheriff's Office, 211 E. 2nd, Wewoka, OK 74884. Your first and last name and return address must be on it, or it will be returned."
      },
      {
        question: "Can I send a money order to an inmate in Seminole County?",
        answer:
          "No. The jail does not accept money orders. Add money online with a credit or debit card instead."
      },
      {
        question: "When is the commissary order deadline in Seminole County?",
        answer:
          "Commissary orders through Benchmark Commissary Services must be placed by 4 p.m. on Friday."
      }
    ]
  },
  "minnesota/otter-tail-county": {
    facilityName: "Otter Tail County Jail",
    address: "416 South Mill Street, Fergus Falls, MN 56537",
    phone: "218-998-8556",
    operatedBy: "Otter Tail County Sheriff's Office",
    reviewedAt: "October 11, 2026",
    overview:
      "The Otter Tail County Jail in Fergus Falls was built in 1987 and holds up to 111 people. Besides the county's own sentenced and unsentenced inmates, it houses people for other counties, the Department of Corrections, Immigration, and the U.S. Marshals. The jail's line is 218-998-8556; the Sheriff's Office is at 218-998-8555.",
    contactSourceLabel: "Official county jail page",
    contactSourceUrl: "https://ottertailcounty.gov/public-safety-law/detention/county-jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video and are scheduled through an NCIC account, which has to be approved before you can visit. On-site video visits at the jail are free: Wednesday and Thursday 2 to 4:30 p.m. and 6:30 to 10:30 p.m., and Saturday 9:30 to 11:30 a.m. and 2 to 4:30 p.m. Off-site video visits run daily from 8 to 11:30 a.m., 12:30 to 4:30 p.m., and 6:30 to 10:30 p.m.",
        sourceLabel: "Official county jail page",
        sourceUrl: "https://ottertailcounty.gov/public-safety-law/detention/county-jail/"
      },
      {
        title: "Money and commissary",
        body: "Nothing may be brought in for an inmate. Canteen money buys snacks, pop, writing materials, and extra hygiene items from vending machines. Add it with cash or a card at the kiosk in the jail's public lobby, with a card online through Inmate Canteen, or by mailing a money order. People convicted of a crime are billed $20 a day for their stay after release and have 90 days to pay or set up payments.",
        sourceLabel: "Official jail FAQ page",
        sourceUrl: "https://ottertailcounty.gov/public-safety-law/detention/jail-faqs/"
      },
      {
        title: "Phone and mail",
        body: "Inmates use wall phones and tablets from NCIC; fund a prepaid account at 1-800-943-2189 or through NCIC. Since July 21, 2025, regular mail goes to a scanning center: Inmate Name and PIN#, Otter Tail County Jail, PO Box 591, Longview, Texas 75606. Include the inmate's name, jail or booking number, and your return address. Letters can be up to 5 pages, letter size, written on the front only, with one photo per mailing. Mail sent to Longview is scanned, then destroyed and never returned. Legal and medical mail, magazines, newspapers, and books go to the jail in Fergus Falls instead. NCIC messages cost $0.25, and photo messages $0.35.",
        sourceLabel: "Official mail guidelines",
        sourceUrl: "https://ottertailcounty.gov/wp-content/uploads/2018/07/New-Mail-Guidelines.pdf"
      },
      {
        title: "Bail and court records",
        body: "Within 48 hours of arrest, a judge sees the inmate or reviews the arrest at a first appearance hearing. These hearings are held at 11 a.m. on business days in the Courthouse and are open to the public. The judge can release the inmate, set bail or bond, or keep them in custody. Court Administration schedules first appearances, and you can call the jail at 218-998-8556 before 11 a.m. to ask whether the inmate is going to court that day.",
        sourceLabel: "Official jail FAQ page",
        sourceUrl: "https://ottertailcounty.gov/public-safety-law/detention/jail-faqs/"
      }
    ],
    faq: [
      {
        question: "Where do I mail a letter to an Otter Tail County inmate?",
        answer:
          "Regular mail goes to Inmate Name and PIN#, Otter Tail County Jail, PO Box 591, Longview, Texas 75606, where it is scanned and delivered electronically. Legal and medical mail goes to the jail itself in Fergus Falls."
      },
      {
        question: "When can I visit someone in the Otter Tail County Jail?",
        answer:
          "Free on-site video visits run Wednesday and Thursday 2 to 4:30 p.m. and 6:30 to 10:30 p.m., and Saturday 9:30 to 11:30 a.m. and 2 to 4:30 p.m. Off-site video visits run daily in three blocks between 8 a.m. and 10:30 p.m. Schedule either kind through NCIC."
      },
      {
        question: "How do I put money on an inmate's canteen account in Otter Tail County?",
        answer:
          "Use the kiosk in the jail's public lobby (cash or card), pay online through Inmate Canteen, or mail a money order."
      },
      {
        question: "When does a new arrestee see a judge in Otter Tail County?",
        answer:
          "Within 48 hours, at a first appearance hearing held at 11 a.m. on business days in the Courthouse. Call the jail at 218-998-8556 before 11 a.m. to ask whether the inmate is on that day's list."
      }
    ]
  },
  "minnesota/sherburne-county": {
    facilityName: "Sherburne County Jail",
    address: "13880 Business Center Drive, Elk River, MN 55330",
    phone: "763-765-3800",
    operatedBy: "Sherburne County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Sherburne County Jail in Elk River is a 732-bed regional jail. Besides people held by Sherburne County, it houses detainees for Immigration and Customs Enforcement, the U.S. Marshals, the Bureau of Indian Affairs, and other agencies, and holds more than 500 federal detainees on an average day. Call the jail at 763-765-3800.",
    contactSourceLabel: "Official posting bail page",
    contactSourceUrl: "https://www.co.sherburne.mn.us/906/Posting-Bail-Bond",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video and must be scheduled ahead through NCIC; walk-ins are not allowed. On-site video visits at Door I of the Sherburne County Government Center are free, one 30-minute visit a day, Monday to Friday at 8:30, 9:30, and 10:30 a.m., 12:30 p.m., and 3:30 p.m. Bring a government photo ID, and leave phones, other electronics, and tobacco behind; no storage is provided. Remote visits cost $0.27 a minute, must be booked 24 hours ahead, and run 8:30 a.m. to 8:50 p.m., up to five a day.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.co.sherburne.mn.us/419/Visitation"
      },
      {
        title: "Money and commissary",
        body: "Money goes on an inmate's account through Access Corrections: online, by phone at 866-345-1884, or with cash or a card at the kiosks in the jail lobby and the video visitation area. Each method charges a fee. Money orders and checks sent by mail are returned or placed in the inmate's property. The account pays for commissary items such as snacks, pop, haircuts, and stamps, and it is closed at release or transfer with a check or debit card issued to the inmate.",
        sourceLabel: "Official inmate accounts page",
        sourceUrl: "https://www.co.sherburne.mn.us/313/Inmate-Accounts"
      },
      {
        title: "Phone and mail",
        body: "Inmates call out through NCIC prepaid accounts (account.ncic.com or 1-800-943-2189) at $0.16 a minute in the U.S.; they cannot receive calls. If an inmate has called you before, you can leave a voicemail at 800-943-2189 for $1.50. Mail must carry the inmate's name and SPN and your name and return address on the front. Each letter may hold up to five items, including at most four photos no larger than 4 by 6 inches, nothing larger than 8.5 by 11. Inmates receive copies, and originals are destroyed after 30 days. Do not send cash, checks, money orders, stamps, blank paper, books, newspapers, or magazines. NCIC messages cost $0.25, or $0.35 with a photo.",
        sourceLabel: "Official phone and mail page",
        sourceUrl: "https://www.co.sherburne.mn.us/314/Inmate-Phone-Email-Provider-Mail"
      },
      {
        title: "Bail and court records",
        body: "Bail can be paid 24 hours a day in the jail lobby at Door D. The Sheriff's Office takes only cash in the exact bail amount, with no checks or cards, and you must show a current government photo ID. To ask about bail by phone, call the jail at 763-765-3800 with the inmate's full name and date of birth ready.",
        sourceLabel: "Official posting bail page",
        sourceUrl: "https://www.co.sherburne.mn.us/906/Posting-Bail-Bond"
      }
    ],
    faq: [
      {
        question: "How do I post bail at the Sherburne County Jail?",
        answer:
          "Come to the jail lobby at Door D, open 24 hours, with cash in the exact amount and a current government photo ID. Checks and cards are not accepted. Call 763-765-3800 first to confirm the amount."
      },
      {
        question: "When are on-site visits at the Sherburne County Jail?",
        answer:
          "Free 30-minute video visits are held Monday to Friday at 8:30, 9:30, and 10:30 a.m., 12:30 p.m., and 3:30 p.m., at Door I of the Government Center. Schedule through NCIC; walk-ins are not allowed."
      },
      {
        question: "Can I mail money to an inmate in Sherburne County?",
        answer:
          "No. Money orders and checks sent by mail are returned or put in the inmate's property. Use Access Corrections online, by phone at 866-345-1884, or at the jail lobby kiosk."
      },
      {
        question: "How do I find someone held by ICE at the Sherburne County Jail?",
        answer:
          "The jail houses ICE detainees. The Sheriff's Office points families to ICE's online detainee locator, which shows people currently in ICE custody and those released from it in the past 60 days. ICE's page for the jail says to call (763) 765-3800 between 8 a.m. and 4 p.m. for information about a detainee, with the person's names, date of birth, and country of birth ready. It lists the St. Paul Field Office main phone as (612) 409-7799."
      }
    ]
  },
  "minnesota/kandiyohi-county": {
    facilityName: "Kandiyohi County Jail",
    address: "2201 23rd St. NE, Willmar, MN 56201",
    phone: "320-214-6700",
    operatedBy: "Kandiyohi County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Kandiyohi County Sheriff's Office runs the county jail at 2201 23rd St. NE in Willmar, which also houses ICE detainees for the St. Paul field office. The jail's main line is 320-214-6700; inmate information is extension 3600, and programs staff are at extensions 3616, 3665, and 3633.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.kcmn.us/departments/sheriff/departments/jail.php",
    sections: [
      {
        title: "Visitation",
        body: "Family and friends visit by video after registering at team3.inmatecanteen.com with an email address and ID number; visitors must be 18 or older, and anyone on probation needs written approval from their probation officer. Visits run daily, including weekends and holidays, from 8 a.m. to 9 p.m., except 11 a.m. to 12:30 p.m. and 4:30 to 6:30 p.m. Each inmate gets 30 minutes every 8 hours. From home it costs $0.39 a minute; at the stations in the jail lobby it is free, but there are no lobby visits after 4:30 p.m. on Fridays. ICE detainees and state prison inmates can also have at least one-hour, behind-the-glass visits on Saturdays and Sundays, one a day, with ID.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kcmn.us/departments/sheriff/departments/jail.php"
      },
      {
        title: "Money and commissary",
        body: "Bring cash to the money kiosk at the jail entrance; it takes bills only, no coins, and the deposit reaches the inmate's account right away. Money can also be added online at inmatecanteen.com. Do not choose the Communications Account if the money is meant for the inmate's own account. Inmates can buy phone cards through the canteen.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kcmn.us/departments/sheriff/departments/jail.php"
      },
      {
        title: "Phone and mail",
        body: "The jail does not take phone calls for inmates and relays only emergency messages, at 320-214-6700 ext. 3600. To receive calls, set up a prepaid account with Securus at 1-800-844-6591, or buy prepaid phone cards from Securus or Inmate Canteen. Inmates can also send a limited number of text messages and receive non-confidential messages on tablets through Securus. The mail rules the jail posts are written for ICE detainees: include the last four digits of the detainee's A-number and your name and address, and do not mail cash. All incoming mail is opened and inspected for contraband.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kcmn.us/departments/sheriff/departments/jail.php"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bail steps for county inmates online, so call the jail at 320-214-6700. For ICE detainees, delivery bonds are posted at ICE bond acceptance offices, Monday to Friday from 9 a.m. to 3 p.m., by money order, cashier's check, or certified check; bonds of $10,000 or more need a single cashier's or certified check payable to the U.S. Department of Homeland Security or Immigration and Customs Enforcement.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kcmn.us/departments/sheriff/departments/jail.php"
      }
    ],
    faq: [
      {
        question: "When are video visits at the Kandiyohi County Jail?",
        answer:
          "Every day from 8 a.m. to 9 p.m., except 11 a.m. to 12:30 p.m. and 4:30 to 6:30 p.m. Register first at team3.inmatecanteen.com. Lobby visits are free; visits from home cost $0.39 a minute."
      },
      {
        question: "How do I put money on a Kandiyohi County inmate's account?",
        answer:
          "Use the bills-only kiosk at the jail entrance in Willmar, or deposit online at inmatecanteen.com. Avoid the Communications Account if the money should go to the inmate."
      },
      {
        question: "Can I call an inmate at the Kandiyohi County Jail?",
        answer:
          "No. The jail does not take calls for inmates and passes on emergency messages only, at 320-214-6700 ext. 3600. Fund a Securus prepaid account (1-800-844-6591) so the inmate can call you."
      },
      {
        question: "Does the Kandiyohi County Jail hold ICE detainees?",
        answer:
          "Yes. The jail houses ICE detainees for the St. Paul field office. For information about an ICE detainee held there, ICE says to call the jail at (320) 214-6700 ext. 3600 with the person's full name, any aliases, date of birth, and country of birth ready. ICE lists the St. Paul Field Office main phone as (612) 409-7799."
      }
    ]
  },
  "minnesota/washington-county": {
    facilityName: "Washington County Jail",
    address: "15015 62nd St. N., Stillwater, MN 55082",
    phone: "651-430-7900",
    operatedBy: "Washington County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Washington County Jail is a 228-bed direct-supervision jail in the Law Enforcement Center in Stillwater, open since June 1993. It holds men and women, both awaiting trial and sentenced, and runs a separate eight-day holding unit for juveniles. The jail has its own kitchen, laundry, and medical unit with a dentist's office.",
    contactSourceLabel: "Official inmate information page",
    contactSourceUrl: "https://washingtoncountymn.gov/3214/Inmate-Information",
    sections: [
      {
        title: "Visitation",
        body: "You have to be on the inmate's visiting list, and staff cannot tell you who is on it. In-person visits are Friday through Monday from 6 to 10 p.m., and Saturday and Sunday from 8:30 to 10:30 a.m.; families with children get priority on weekend visits. Bring a government photo ID with your date of birth and expect a metal detector. Video visits through InmateCanteen.com cost $0.39 a minute and need approval from Jail Administration. Call 651-430-7900 before you go to make sure visiting has not been canceled. Free lockers in the jail lobby hold outer clothing, cell phones, purses, and keys. A visitor who breaks a jail rule is asked to leave and banned from visiting for a minimum of 30 days. A person who was arrested and housed in the jail cannot visit an inmate within 60 days of that arrest, and inmates in segregation are allowed one pre-approved visit per week.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://washingtoncountymn.gov/3214/Inmate-Information"
      },
      {
        title: "Money and commissary",
        body: "Put money on an inmate's account at the kiosk in the jail lobby, with cash ($2.00 fee, no monthly limit) or a credit card ($8.95 fee, $150 per card each month), or online at InmateCanteen.com ($8.95 fee). Deposits for one inmate are capped at $300 every 14 days. Do not mail money. Prescription medication can be dropped off with jail staff once the jail nurse approves it.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://washingtoncountymn.gov/3214/Inmate-Information"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's full name, Washington County Jail, 15015 62nd St. N., P.O. Box 3801, Stillwater, MN 55082. Mail is opened, scanned, and delivered electronically; the originals go into the inmate's property. Inmates cannot make collect calls. Calls are paid from a debit account that friends and family fund at InmateCanteen.com, which also handles emails ($0.16) and photos ($0.32).",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://washingtoncountymn.gov/3214/Inmate-Information"
      },
      {
        title: "Bail and court records",
        body: "Bail on Washington County cases is posted at Court Administration in the courthouse on weekdays from 8 a.m. to 4:15 p.m., and at the Jail Administration window in the Law Enforcement Center after hours and on weekends. The lobby kiosk takes bail around the clock, with a $1,000 limit on credit cards. In person, bring cash or a certified cashier's check for the exact amount; approved bonding agents can also post bonds. Receiving the court update, processing, and release can take four to six hours. The kiosk accepts only bills of $20 or higher and adds an $8.95 fee to credit card transactions; the wall phone in the lobby reaches Master Control for the bail amount. Bail on a warrant from another Minnesota county is taken at the Jail Administration window 24 hours a day, but only while the person is in custody at the Washington County Jail. Bail is not accepted for out-of-state warrants.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://washingtoncountymn.gov/3214/Inmate-Information"
      },
      {
        title: "Release and property",
        body: "Sentenced inmates are generally released after 8:30 a.m. They come out to the jail lobby, which has a phone for free local calls and collect calls. Cab companies pick up at the jail, and BG Transport serves trips of up to 25 miles from the Law Enforcement Center. An inmate who is intoxicated, under the influence of drugs, or vulnerable due to mental health issues is released only to a sober adult who presents a valid driver's license. For property pickup, the inmate makes a written request 24 hours in advance, and the person picking up shows a valid government picture ID with date of birth. Single keys and money can be released separately; all other items go out at the same time, and the inmate keeps one full set of clothing at the jail. Clothing can be dropped off for Sentence to Service or Work Release inmates, up to five sets, and for a jury trial once a trial date is set, up to three sets.",
        sourceLabel: "Washington County Sheriff: Inmate Information",
        sourceUrl: "https://washingtoncountymn.gov/3214/Inmate-Information"
      },
      {
        title: "Turning in on a warrant",
        body: "A person with a warrant can turn themselves in at the Jail Division by checking in at the Jail window in the main lobby by 5:45 a.m. on any weekday except holidays. The Sheriff's Office tries to get the person on that day's court docket, and same-day appearances are not guaranteed. Visitors who need help communicating can call the jail's Deaf and Hard of Hearing Coordinator at 651-430-7927.",
        sourceLabel: "Washington County Sheriff: Jail",
        sourceUrl: "https://washingtoncountymn.gov/3197/Jail"
      },
      {
        title: "Work release, home monitoring, and Sentence to Service",
        body: "Work release and home monitoring both have to be ordered by the sentencing judge. Each requires meeting the program criteria, going through orientation, and paying a daily fee, and home monitoring needs cell phone reception. Sentence to Service is managed by Washington County Community Corrections and must also be court-ordered; people who do not qualify for outside crews may work in the jail laundry or kitchen.",
        sourceLabel: "Washington County Sheriff: Jail Programs",
        sourceUrl: "https://washingtoncountymn.gov/3216/Jail-Programs"
      },
      {
        title: "Victim and witness services",
        body: "The County Attorney's Victim/Witness advocates give victims case status and upcoming court dates and times. The office is in the Law Enforcement Center, 15015 62nd Street North, Stillwater, MN 55082, open Monday-Friday, 8 a.m.-4:30 p.m., at 651-430-6115. A recorded message at 651-430-6156, available after 5 p.m. the night before a court date, confirms whether a case is still on the calendar.",
        sourceLabel: "Washington County Attorney: Victim/Witness",
        sourceUrl: "https://www.washingtoncountymn.gov/415/Victim-Witness"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Washington County Jail?",
        answer:
          "In person, Friday through Monday from 6 to 10 p.m. and weekends from 8:30 to 10:30 a.m. You must be on the inmate's visiting list. Video visits are available through InmateCanteen.com at $0.39 a minute."
      },
      {
        question: "How do I put money on an inmate's account in Washington County?",
        answer:
          "Use the lobby kiosk at the Law Enforcement Center in Stillwater (cash or card) or InmateCanteen.com. No more than $300 can go to one inmate every 14 days, and money sent by mail is not accepted."
      },
      {
        question: "What is the mailing address for Washington County Jail?",
        answer:
          "Inmate's full name, Washington County Jail, 15015 62nd St. N., P.O. Box 3801, Stillwater, MN 55082. Letters are scanned and delivered to the inmate electronically."
      },
      {
        question: "Where do I post bail in Washington County?",
        answer:
          "At Court Administration in the courthouse on weekdays until 4:15 p.m., or at the jail's lobby kiosk and Jail Administration window after hours. Call 651-430-7900 first on weekends or after 4 p.m."
      }
    ]
  },
  "minnesota/dakota-county": {
    facilityName: "Dakota County Jail",
    address: "1580 Highway 55, Hastings, MN 55033",
    phone: "651-438-4800",
    operatedBy: "Dakota County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Dakota County Jail is a 263-bed direct-supervision jail in the Law Enforcement Center at 1580 Highway 55 in Hastings. Correctional deputies staff each housing unit around the clock. Jail information is at 651-438-4800, and the Sheriff's Office main line is 651-438-4700.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video at the kiosks in the Law Enforcement Center in Hastings, daily from 7:30 to 9:45 a.m., 3 to 4:45 p.m., and 7 to 9:45 p.m. A visit lasts up to 20 minutes and can't start after the end time. Visitors must be 18 or older, or come with an adult, and may be asked for photo ID. Video visits from home and email messages are set up through Inmate Canteen. All visits can be monitored or recorded. Accepted identification is a valid driver's license, a state identification card with picture and signature, or another ID with a picture, physical description, and signature. Short shorts, bikini tops, and other revealing clothing are not permitted. A visitor under the influence of alcohol or drugs is denied the visit, and food and beverages are not allowed in the visiting area.",
        sourceLabel: "Official jail visitation page",
        sourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail/visitation"
      },
      {
        title: "Money and commissary",
        body: "Deposit cash or a credit card at the kiosk in the jail lobby at 1580 Highway 55, which is open 24 hours and credits the account right away, or deposit online through Inmate Canteen. Money orders made out to the inmate can also be mailed to the jail's P.O. box. Inmates use their funds for canteen orders such as postage-paid envelopes and snacks, and for calls, texts, and email. Turnkey Corrections handles account questions at 715-952-9622.",
        sourceLabel: "Official mail and money page",
        sourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail/mail-money"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, Dakota County Law Enforcement Center, P.O. Box 247J, Hastings, MN 55033. Letters, photos, and plain greeting cards are accepted. Stamps, envelopes, blank paper, newspapers, books, magazines, cash, checks, and cards with glitter, glue, or music are not. Calls, texts, and email run through accounts that family funds at Inmate Canteen.",
        sourceLabel: "Official mail and money page",
        sourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail/mail-money"
      },
      {
        title: "Bail and court records",
        body: "Cash bail on Dakota County charges is paid at District Court, 1560 Highway 55 in Hastings, weekdays from 8 a.m. to 4:30 p.m. After 4:30 p.m. and on weekends and holidays, the jail lobby takes bail in cash, in the exact amount. Bail on another county's warrant is taken only while the person is held in the Dakota County Jail. A bonding agent can post a bond instead of cash bail.",
        sourceLabel: "Official posting bail page",
        sourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail/posting-bail"
      },
      {
        title: "Jail fees",
        body: "The jail's fee list shows a $25 booking fee, $25 per day for pay for stay, and $25 per day for work release. The booking fee is charged to each person booked for confinement and not released when booking is finished. It may be refunded to someone who was not charged, was acquitted, or had the charges dismissed, using the Booking Fee Refund Form. A person who cannot afford the jail fees can ask for a waiver with the Jail Fee Waiver Form; the Sheriff's Office considers inability to pay, undue hardship, or extenuating circumstances.",
        sourceLabel: "Dakota County Sheriff: Jail Fees",
        sourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail/fees"
      },
      {
        title: "Property and medical items",
        body: "The jail accepts only prescription medications, eyeglasses, and other necessary medical equipment for an inmate, each approved by medical unit staff. Medication is dropped off in a clean, appropriately marked prescription container. Property left behind at release must be picked up within 90 days of the release date, by the former inmate or by a person listed on the property release form the inmate completed before release, who brings personal identification. For property confiscated at arrest, contact the police department that made the arrest. Inmates may have no more than 10 photographs, sent through the U.S. Postal Service, and no Polaroids.",
        sourceLabel: "Dakota County Sheriff: Inmate Property",
        sourceUrl: "https://dakotacountymn.gov/residents/public-safety-justice/jail/inmate-property"
      },
      {
        title: "Victim and witness support",
        body: "Victim witness advocates in the Dakota County Attorney's Office explain court procedures and victims' rights, give case updates, and help with requesting restitution and writing victim impact statements. The Victim-Witness Program is at 651-438-4471 or attorney@co.dakota.mn.us.",
        sourceLabel: "Dakota County Attorney: Crime Victim and Witness Support",
        sourceUrl:
          "https://dakotacountymn.gov/residents/public-safety-justice/victim-witness-support"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Dakota County Jail?",
        answer:
          "Video visits at the Law Enforcement Center in Hastings run daily from 7:30 to 9:45 a.m., 3 to 4:45 p.m., and 7 to 9:45 p.m., up to 20 minutes each. Visits from home are set up through Inmate Canteen."
      },
      {
        question: "How do I put money on an inmate's account in Dakota County?",
        answer:
          "Use the 24-hour kiosk in the jail lobby at 1580 Highway 55 in Hastings (cash or card), deposit online through Inmate Canteen, or mail a money order made out to the inmate."
      },
      {
        question: "What is the mailing address for Dakota County Jail?",
        answer:
          "Inmate's name, Dakota County Law Enforcement Center, P.O. Box 247J, Hastings, MN 55033. Do not send stamps, envelopes, blank paper, books, magazines, or cash."
      },
      {
        question: "Where do I post bail in Dakota County?",
        answer:
          "At District Court, 1560 Highway 55 in Hastings, on weekdays from 8 a.m. to 4:30 p.m. After hours and on weekends, the jail lobby takes exact-amount cash bail. A bonding agent can post a bond instead."
      },
      {
        question: "What time are people released from the Dakota County Jail?",
        answer:
          "Most inmates are released at about 5 a.m. unless a court order specifies a time. People serving a Dakota County sentence who are boarded at another facility are released under that facility's procedures. The county suggests staying in contact with the inmate toward the end of the sentence to learn the scheduled release time."
      },
      {
        question: "What help does the Dakota County Jail give deaf or hard-of-hearing inmates?",
        answer:
          "Sign language and oral interpreters, videophones, a TTY, and other services are available to deaf and hard-of-hearing inmates free of charge. Inmates or their family members can tell jail staff which aids are needed at any time. The jail's Coordinator of Accessible Communication Services is at 651-438-4834."
      }
    ]
  },
  "minnesota/benton-county": {
    facilityName: "Benton County Jail",
    address: "581 Highway 23, Foley, MN 56329",
    phone: "320-968-8180",
    operatedBy: "Benton County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Benton County Sheriff's Office Jail Division holds up to 102 inmates in Foley, and its staff also provide court security and transport prisoners. The Sheriff's Office is at 581 Highway 23 in Foley. Jail administration can be reached at 320-968-8180, Monday through Friday from 8 a.m. to 4 p.m.",
    contactSourceLabel: "Official Jail Division page",
    contactSourceUrl: "https://www.bentoncountymn.gov/220/Jail-Division",
    sections: [
      {
        title: "Visitation",
        body: "Visiting is Tuesday from 8 to 10 p.m., Thursday from 1 to 4 p.m., and Saturday from 8:30 to 11:30 a.m., by appointment only. Call 320-968-8180 on a weekday between 8 a.m. and 4 p.m., at least 24 hours ahead. You must already be on the inmate's approved visitor list, which the inmate requests with your full name, date of birth, address, and phone number. Visits last 20 minutes, and no visits start in the last 15 minutes of a period. Adults need government ID; anyone under 18 must come with a parent or legal guardian, who brings a birth certificate. The adult who brings a minor must be on the inmate's visitor list too, and the birth certificate is required at every visit. Cut-off shorts, tube tops, half shirts, see-through clothing and mesh shirts are not allowed; clothes must be loose fitting and footwear is mandatory.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.bentoncountymn.gov/220/Jail-Division"
      },
      {
        title: "Money and commissary",
        body: "A TurnKey Corrections kiosk in the jail lobby takes cash and credit card deposits to an inmate's account. Deposits can also be made online through the Inmate Canteen website, which requires an account.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.bentoncountymn.gov/220/Jail-Division"
      },
      {
        title: "Phone and mail",
        body: "Address letters to Benton County Jail, the inmate's name, P.O. Box 159, Foley, MN 56329. Letters, cards, and drawings must come through the U.S. Postal Service and cannot be dropped off at visits. To leave a phone message, call 320-818-0338, enter the first three letters of the inmate's last name, and speak for up to 20 seconds.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.bentoncountymn.gov/220/Jail-Division"
      },
      {
        title: "Bail and court records",
        body: "The roster shows the bonds set for each person, including when none is allowed. The county does not post how bonds are paid, so call jail administration at 320-968-8180 to ask.",
        sourceLabel: "Official Jail Division page",
        sourceUrl: "https://www.bentoncountymn.gov/220/Jail-Division"
      },
      {
        title: "Court fines",
        body: 'Fines are paid at the counter in the Courts Facility Building, 615 Highway 23 E in Foley, open 8 a.m. to 4:30 p.m. Monday through Friday, excluding holidays. To pay by mail, make a check or money order payable to "Minnesota Court Payment Center" and send it to P.O. Box 898, Willmar, MN 56201.',
        sourceLabel: "Benton County: Paying Fines",
        sourceUrl: "https://www.bentoncountymn.gov/197/Paying-Fines"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Benton County Jail?",
        answer:
          "Tuesday 8 to 10 p.m., Thursday 1 to 4 p.m., and Saturday 8:30 to 11:30 a.m., by appointment. Call 320-968-8180 at least 24 hours ahead; you must be on the inmate's approved visitor list."
      },
      {
        question: "How do I put money on a Benton County inmate's account?",
        answer:
          "Use the TurnKey kiosk in the jail lobby (cash or credit card) or deposit online through the Inmate Canteen website."
      },
      {
        question: "What is the mailing address for the Benton County Jail?",
        answer:
          "Benton County Jail, the inmate's name, P.O. Box 159, Foley, MN 56329. Mail must come through the U.S. Postal Service."
      },
      {
        question: "Can I leave a message for a Benton County inmate?",
        answer:
          "Yes. Call 320-818-0338, enter the first three letters of the inmate's last name, and leave a message of up to 20 seconds."
      }
    ]
  },
  "minnesota/freeborn-county": {
    facilityName: "Freeborn County Adult Detention Center",
    address: "411 Broadway S, Albert Lea, MN 56007",
    phone: "507-377-4683",
    operatedBy: "Freeborn County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Freeborn County Adult Detention Center is a 138-bed direct supervision jail in the Freeborn County Government Center at 411 Broadway S in Albert Lea. It is run by the Sheriff's Office and also holds federal ICE detainees. Master Control answers at 507-377-4683 and the Intake Unit at 507-377-4681.",
    contactSourceLabel: "Official Adult Detention Center page",
    contactSourceUrl: "https://www.freeborncountymn.gov/296/Adult-Detention-Center",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video. Visiting is free from the stations in the Law Enforcement Center lobby of the Government Center, open Monday through Friday until 4:30 p.m. You can also visit from home through Inmate Canteen (inmatecanteen.com) for a fee. To see someone in the Intake/Release or Segregation units, use the lobby phone to reach Master Control, or call the Intake Unit at 507-377-4681 to set up a remote visit. People in the Intake Unit can't have visits until they have made a first appearance before a Freeborn County judge. Minors must be supervised the whole time, cell phones are not allowed in the visiting rooms, and there is a dress code: no sleeveless or tank tops, hats, shorts, miniskirts, see-through clothing, or camouflage. A Riverside hearing does not count as a first appearance for this rule. Problems setting up an online visiting account go to Turnkey Corrections.",
        sourceLabel: "Official Detainee Visitation sheet",
        sourceUrl: "https://www.freeborncountymn.gov/DocumentCenter/View/9666/Detainee-Visitation"
      },
      {
        title: "Money and commissary",
        body: "The TurnKey kiosk in the Law Enforcement Center lobby takes cash and credit cards; it does not take personal checks or coins. Money orders made out to the detainee can be mailed in. Credit card deposits can also be made online through Turnkey Corrections at team3.inmatecanteen.com.",
        sourceLabel: "Official Detainee Money sheet",
        sourceUrl: "https://www.freeborncountymn.gov/DocumentCenter/View/10814/Detainee-Money"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the detainee's name, PO Box 170, Albert Lea, MN 56007. Mail must come through the U.S. Postal Service and is checked for contraband. Detainees can get letters, plain greeting cards, and up to three photos, but no Polaroids. Phone cards are sold through Reliance Telephone (reliancetelephone.com); to accept collect calls, call 800-896-3201 to set up your number. The jail's inmate voicemail line is 507-391-9296.",
        sourceLabel: "Official Adult Detention Center page",
        sourceUrl: "https://www.freeborncountymn.gov/296/Adult-Detention-Center"
      },
      {
        title: "Bail and court records",
        body: "New arrests go to court Monday through Friday at 11 a.m., usually the day after the arrest and sometimes the second day. There is no court on weekends, holidays, or evenings. People released after their first appearance usually leave between 2 and 3 p.m. The county does not post how bail is paid, so call Master Control at 507-377-4683 to ask.",
        sourceLabel: "Official Adult Detention Center page",
        sourceUrl: "https://www.freeborncountymn.gov/296/Adult-Detention-Center"
      },
      {
        title: "Booking and release",
        body: "At booking a person is fingerprinted and photographed and is allowed an initial phone call afterward. Property is inventoried and stored, and any money goes into the person's account. A detainee leaves after posting bail, finishing a sentence or being released by the court, and the arresting officer may release someone before the first appearance with a future court date. People who have completed a sentence are released during the morning of their last day.",
        sourceLabel: "Freeborn County Sheriff's Office: Arrest and Release Process",
        sourceUrl:
          "https://www.freeborncountymn.gov/DocumentCenter/View/7328/Arrest-Release-Process"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Freeborn County jail?",
        answer:
          "Visits are by video only. Use the free stations in the Law Enforcement Center lobby, Monday through Friday until 4:30 p.m., or visit from home through Inmate Canteen for a fee."
      },
      {
        question: "How do I put money on a Freeborn County detainee's account?",
        answer:
          "Use the TurnKey kiosk in the Law Enforcement Center lobby (cash or credit card), mail a money order made out to the detainee, or deposit online through Inmate Canteen."
      },
      {
        question: "What is the mailing address for the Freeborn County jail?",
        answer:
          "The detainee's name, PO Box 170, Albert Lea, MN 56007. Send it by U.S. mail; Polaroid photos are not accepted."
      },
      {
        question: "Why isn't someone on the Freeborn County list?",
        answer:
          "The county posts a new list on weekday mornings, so people booked since then won't show yet. ICE detainees are not on the county's list; the county points to the ICE online detainee locator for them."
      }
    ]
  },
  "minnesota/cottonwood-county": {
    facilityName: "Cottonwood County Jail",
    address: "902 5th Avenue, Windom, MN 56101",
    phone: "507-831-1375",
    operatedBy: "Cottonwood County Sheriff's Office",
    reviewedAt: "October 22, 2026",
    overview:
      "The Cottonwood County Jail is part of the Sheriff's Office building at 902 5th Avenue in Windom. Enter the Sheriff's Office lobby and go to the front window, where jail staff can help. Jail administration, including Jail Administrator Jason Rupp, can be reached at 507-831-1375.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl:
      "https://www.cottonwoodcountymn.gov/departments/courts___legal/sheriff/jail.php",
    sections: [
      {
        title: "Visitation",
        body: "Visits are free video visits from a kiosk in the Law Enforcement Center: Sunday 8 to 11 a.m. and 1 to 4 p.m., Thursday 1 to 4 p.m. and 7 to 9 p.m., and Saturday 8 to 10 a.m. Sign up at least 24 hours ahead through the Reliance Telephone visitation scheduler. Visitors must be family members 18 or older, though an inmate may also ask for two visitors who aren't family; immediate family means parents, siblings, spouse, children, and grandparents, not in-laws. An inmate's underage children can visit with an adult on the visiting list and must bring a birth certificate. Everyone over 18 needs a government photo ID; work, school, and check-cashing IDs are not accepted. Each visitor gets 20 minutes per visiting day.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cottonwoodcountymn.gov/departments/courts___legal/sheriff/jail.php"
      },
      {
        title: "Money and commissary",
        body: "The kiosk at the jail takes cash and credit cards for deposits to an inmate's account. Money orders and cashier's checks made out to the inmate can be mailed in; personal checks are not accepted. Online deposits go through JailATM. Staff can't discuss an inmate's account with anyone but the inmate.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cottonwoodcountymn.gov/departments/courts___legal/sheriff/jail.php"
      },
      {
        title: "Phone and mail",
        body: "Address mail to the inmate's name, Cottonwood County Jail, 902 5th Avenue, Windom, MN 56101. Only U.S. Postal Service mail is delivered, and all of it is inspected. The jail doesn't accept stamps or envelopes dropped off by visitors; inmates buy them through commissary. Inmate phones only take $10 Reliance phone cards, sold online through Reliance Telephone, and collect calls can be set up at 1-800-896-3201. Staff don't take messages, but you can leave one on the inmate message line at 507-407-2026; those messages are not confidential.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.cottonwoodcountymn.gov/departments/courts___legal/sheriff/jail.php"
      },
      {
        title: "Bail and court records",
        body: 'The roster lists each bail amount set by the court or a warrant, and "ROR" means release on recognizance. The Sheriff\'s Office does not post how bail is paid, so call the jail at 507-831-1375 to ask.',
        sourceLabel: "Official Jail Roster page",
        sourceUrl:
          "https://www.cottonwoodcountymn.gov/departments/courts___legal/sheriff/jail_roster.php"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Cottonwood County Jail?",
        answer:
          "Free video visits run Sunday 8 to 11 a.m. and 1 to 4 p.m., Thursday 1 to 4 p.m. and 7 to 9 p.m., and Saturday 8 to 10 a.m. Sign up at least 24 hours ahead."
      },
      {
        question: "What is the mailing address for the Cottonwood County Jail?",
        answer:
          "The inmate's name, Cottonwood County Jail, 902 5th Avenue, Windom, MN 56101. Send it through the U.S. Postal Service."
      },
      {
        question: "How do I put money on a Cottonwood County inmate's account?",
        answer:
          "Use the kiosk at the jail (cash or credit card), mail a money order or cashier's check made out to the inmate, or deposit online through JailATM."
      },
      {
        question: "Can I leave a message for a Cottonwood County inmate?",
        answer: "Yes. Call the inmate message line at 507-407-2026. Messages are not confidential."
      }
    ]
  },
  "minnesota/hubbard-county": {
    facilityName: "Hubbard County Detention Center",
    address: "301 Court Ave, Park Rapids, MN 56470",
    phone: "218-732-2512",
    operatedBy: "Hubbard County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Hubbard County Sheriff's Office runs the Detention Center in Park Rapids; the county gives its address as 301 Court Ave. Opened in 2006, it has 116 beds and is staffed for up to 60 inmates. The jail answers at 218-732-2512; the Sheriff's Office and dispatch answer at 218-732-3331.",
    contactSourceLabel: "Official Corrections page",
    contactSourceUrl:
      "https://www.hubbardcounty.gov/index.asp?SEC={52FD1C53-B8D1-4691-B7AF-47DE85E0125D}",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video only, 20 minutes each: Sunday and Tuesday from 1 to 3:30 p.m. and Thursday from 7 to 10 p.m. Check in at the Control window in the outer lobby with a photo ID; visitors must be on the inmate's visitor list, and anyone under 18 needs a parent or guardian. Family can also visit from home through inmatecanteen.com. Anyone released from this jail in the last 30 days cannot visit. Visitors may be searched, and refusing a search means the visit is denied. The dress code calls for a sleeved shirt that covers the whole torso, shoes, and pants or shorts or a skirt no more than 6 inches above the knee. Minors must be on the visitor list and can be listed on the same line as the parent or legal guardian.",
        sourceLabel: "Official visitor information page",
        sourceUrl:
          "https://www.hubbardcounty.gov/index.asp?SEC={1C2B4DEC-A734-443D-AA00-469BFD79D542}"
      },
      {
        title: "Money and commissary",
        body: "Put cash in the kiosk in the Sheriff's Office lobby, or add money online with a card at inmatecanteen.com, any time; the vendor charges a fee online. Staff at the window do not take money for inmates. The only items you can drop off are current prescription medication in its original packaging and eyeglasses.",
        sourceLabel: "Official add funds page",
        sourceUrl:
          "https://www.hubbardcounty.gov/index.asp?SEC={31F85513-D597-42E5-8B62-A2A03C3B068C}"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, Hubbard County Detention Center, 301 Court Ave, Park Rapids, MN 56470. Mail is scanned and delivered electronically, so send only letters that fit a regular scanner; cards go into the inmate's property. Packages, magazines, stamps, envelopes, and Polaroids are not accepted. New softcover books may be sent directly from Amazon.com. Mailed money orders, certified cashier's checks and cash are added to the inmate's account or property; personal and third-party checks are not accepted. Envelopes with drawings or symbols on the outside are not delivered, and books from Amazon.com partners or affiliates are refused. To leave a message for an inmate, call the Inmate Message Line at 218-366-0199. To get calls from an inmate, your phone must accept collect calls, which most cell phones do not; a prepaid collect account can be set up with Reliance Telephone at 800-896-3201. If you buy a phone card, getting the PIN to the inmate is up to you, because staff will not relay it. All calls to and from the Detention Center are recorded and monitored.",
        sourceLabel: "Official correspondence page",
        sourceUrl:
          "https://www.hubbardcounty.gov/index.asp?SEC={D5D3F883-3B75-4025-BC5F-91BFF9F87B77}"
      },
      {
        title: "Bail and court records",
        body: "On weekdays from 8:30 a.m. to 4:30 p.m., post bail for a Hubbard County charge at the Clerk of Court on the first floor of the Court House. After hours, or for another county's charge, post it in cash at the Detention Center, which cannot make change. A court-approved bondsman can also help. Bondsmen must be approved by the 9th Judicial District; make arrangements with one before arriving at the Detention Center. Bail for someone held in another county on a Hubbard County charge also has to be posted in person at the Detention Center.",
        sourceLabel: "Official bail page",
        sourceUrl:
          "https://www.hubbardcounty.gov/index.asp?SEC={E17333A0-C576-4828-9075-8A04AD64DE56}"
      },
      {
        title: "Jail fees, Huber and reporting",
        body: "Convicted inmates are charged $15 per day, including days of jail credit. Huber (work release) inmates pay $25 per day in place of that fee, and Huber fees must be paid 2 weeks in advance or Huber release is denied. Huber also requires a clean urine test at the person's own expense and payment in full of any past fees owed to the jail; GPS monitoring may be required and is paid directly to the vendor. The jail bills medical and dental expenses but does not deny care for inability to pay. Any balance unpaid at release is invoiced and goes to collection after 30 days. A person sentenced to serve time must contact the jail before the court's report date; report times are 10:00 AM and 2:00 PM Tuesday through Sunday, and the jail decides the day and time.",
        sourceLabel: "Hubbard County: Detention Center sentencing and fees",
        sourceUrl:
          "https://www.hubbardcounty.gov/index.asp?SEC={12BB8B49-8F69-4BEF-955A-CDD1E185801B}"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Hubbard County Detention Center?",
        answer:
          "By video on Sunday and Tuesday from 1 to 3:30 p.m. and Thursday from 7 to 10 p.m., or from home through inmatecanteen.com."
      },
      {
        question: "How do I put money on a Hubbard County inmate's account?",
        answer: "Cash at the lobby kiosk, or online by card at inmatecanteen.com."
      },
      {
        question: "Where do I send mail to a Hubbard County inmate?",
        answer:
          "The inmate's name, Hubbard County Detention Center, 301 Court Ave, Park Rapids, MN 56470."
      },
      {
        question: "What is the jail's phone number?",
        answer:
          "For the jail, call 218-732-2512. The Sheriff's Office and dispatch use a different number, 218-732-3331. The county's address for the Detention Center is 301 Court Ave in Park Rapids."
      }
    ]
  },
  "minnesota/kanabec-county": {
    facilityName: "Kanabec County Jail",
    address: "100 S. Vine, Mora, MN 55051",
    phone: "320-679-8402",
    operatedBy: "Kanabec County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Kanabec County Sheriff's Office runs the county jail at 100 S. Vine in Mora, licensed by the Minnesota Department of Corrections. The jail answers at 320-679-8402 around the clock, and messages for an inmate can be left at 320-515-2209.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.kanabeccountymn.gov/departments/jail.php",
    sections: [
      {
        title: "Visitation",
        body: "Visiting hours are Sunday and Tuesday from 1 to 4 p.m. and Thursday from 6 to 9 p.m. Register at dispatch with a photo ID; visits last 20 minutes, one inmate per visit, and everyone entering gets a warrant check. Anyone under 18 needs a parent or guardian, and phones and cameras are not allowed.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kanabeccountymn.gov/departments/jail.php"
      },
      {
        title: "Money and commissary",
        body: "Deposit cash at the kiosk in the jail lobby, or add money online through the link on the jail page.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kanabeccountymn.gov/departments/jail.php"
      },
      {
        title: "Phone and mail",
        body: "Send mail to Kanabec County Jail, 100 S. Vine, Mora, MN 55051. Phone cards can be bought online at reliancetelephone.com, which also sets up collect calls from the jail. To leave a message for an inmate, call 320-515-2209.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kanabeccountymn.gov/departments/jail.php"
      },
      {
        title: "Bail and court records",
        body: "Bail on warrants can be posted at the dispatch center inside the jail, 24 hours a day, and a bail bond agent can help.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.kanabeccountymn.gov/departments/jail.php"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Kanabec County Jail?",
        answer: "Sunday and Tuesday from 1 to 4 p.m. and Thursday from 6 to 9 p.m."
      },
      {
        question: "How do I leave a message for a Kanabec County inmate?",
        answer:
          "Messages for an inmate are left at 320-515-2209. That line is separate from the jail's own number, 320-679-8402, which is answered around the clock."
      },
      {
        question: "Where can I post bail in Kanabec County?",
        answer:
          "Bail on warrants can be posted at the dispatch center inside the jail, at 100 S. Vine in Mora, 24 hours a day. A bail bond agent can also help. The jail answers at 320-679-8402 around the clock if you have questions first."
      }
    ]
  },
  "minnesota/meeker-county": {
    facilityName: "Meeker County Jail",
    address: "325 N Sibley Avenue, Litchfield, MN 55355",
    phone: "320-693-5415",
    operatedBy: "Meeker County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Meeker County Sheriff's Office runs the county jail on the main floor of the Justice Center at 325 N Sibley Avenue in Litchfield. The jail answers at 320-693-5415.",
    contactSourceLabel: "Official Jail page",
    contactSourceUrl: "https://www.meekercountymn.gov/303/Jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by appointment only; call the jail at 320-693-5415 at least 24 hours ahead. Hours are Tuesday and Saturday from 9 to 11 a.m. and 1 to 3:15 p.m., and Thursday from 9 to 11 a.m., 1 to 3:15 p.m., and 7 to 9 p.m. Each inmate gets one visit a day of up to 30 minutes. Bring a photo ID; visitors under 18 need an adult and prior approval, and inmates cannot have visitors before their first court appearance.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.meekercountymn.gov/311/Visitation"
      },
      {
        title: "Money and commissary",
        body: "Phone calls, texts, and video visits are provided by Reliance Telephone Services and are fee based. Add funds to an inmate's account at reliancetelephone.com, or call Reliance at 800-896-3201, Monday through Friday from 9 a.m. to 6 p.m. Inmates may not receive incoming calls, but a voicemail can be left for an inmate at 320-434-1240. Inmates can send up to 5 free messages in each 24-hour period to ask for funds, and they can make collect calls. All calls, texts and video messages are recorded and subject to review by jail staff and law enforcement.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.meekercountymn.gov/311/Visitation"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name, c/o Meeker County Jail, 326 N Ramsey, Litchfield, MN 55355; all mail except legal mail is screened.",
        sourceLabel: "Official writing to inmates page",
        sourceUrl: "https://www.meekercountymn.gov/315/Writing-to-Inmates"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's site does not explain how to post bail; call the jail at 320-693-5415. Sentenced inmates are released after 8 a.m. on their release date and can be picked up at the jail entrance.",
        sourceLabel: "Official inmate release times page",
        sourceUrl: "https://www.meekercountymn.gov/305/Inmate-Release-Times"
      },
      {
        title: "Reporting in to serve time",
        body: "Bring $25 for the booking fee; you can also bring cash for canteen and for phone, texting or video calling cards. Prescription medications must be in their valid, current prescription bottle. Personal belongings are not allowed in the jail, and products containing CBD or THC, medical or recreational, are prohibited.",
        sourceLabel: "Meeker County: What to Bring When Reporting In",
        sourceUrl: "https://www.meekercountymn.gov/314/What-to-Bring-When-Reporting-In"
      },
      {
        title: "Pay for Stay",
        body: "The Meeker County Board has authorized a Pay for Stay fee of $25 per day for inmates held in the jail after conviction. Payment arrangements are made before the inmate is released.",
        sourceLabel: "Meeker County: Pay for Stay",
        sourceUrl: "https://www.meekercountymn.gov/309/Pay-for-Stay"
      },
      {
        title: "Huber work release",
        body: "Anyone given Huber work release must meet with the Program Director at least 5 days before starting jail time. A person who skips that meeting is held until employment and paperwork are verified. The Program Director is at 320-693-1742, Monday through Friday from 9 a.m. to 5 p.m.",
        sourceLabel: "Meeker County: Huber-Work Release",
        sourceUrl: "https://www.meekercountymn.gov/304/Huber-Work-Release"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Meeker County Jail?",
        answer:
          "By appointment made at least 24 hours ahead: Tuesday, Thursday, and Saturday mornings and afternoons, plus Thursday evening."
      },
      {
        question: "Where do I send mail to a Meeker County inmate?",
        answer: "The inmate's name, c/o Meeker County Jail, 326 N Ramsey, Litchfield, MN 55355."
      },
      {
        question: "How do I leave a message for a Meeker County inmate?",
        answer:
          "Inmates cannot take incoming calls, but you can leave a voicemail at 320-434-1240. Keep in mind that calls, texts, and video messages at this jail are recorded."
      },
      {
        question: "When are sentenced inmates released?",
        answer:
          "Sentenced inmates are let out after 8 a.m. on their release date, and whoever is picking them up can meet them at the jail entrance. The jail is on the main floor of the Justice Center at 325 N Sibley Avenue in Litchfield; its number is 320-693-5415."
      }
    ]
  },
  "minnesota/wilkin-county": {
    facilityName: "Wilkin County Jail",
    address: "515 Dacotah Ave, Breckenridge, MN 56520",
    phone: "218-643-1205",
    operatedBy: "Wilkin County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Wilkin County Jail, a behavior-based facility with a positive behavior reward system, is at 515 Dacotah Ave in Breckenridge. The correctional facility answers at 218-643-1205.",
    contactSourceLabel: "Official Jail page",
    contactSourceUrl: "https://wilkincounty.gov/countyjail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are Monday through Friday from 1 to 5 p.m., and Saturday and Sunday from 9 to 11:30 a.m. and 1 to 5 p.m. Every visit must be scheduled online through InmateCanteen.com; jail staff do not schedule visits by phone. The Inmate Canteen app also allows video visits from anywhere.",
        sourceLabel: "Official Jail page",
        sourceUrl: "https://wilkincounty.gov/countyjail"
      },
      {
        title: "Money and commissary",
        body: "Add money online at inmatecanteen.com or at the Turnkey kiosk in the public hallway of the jail. Turnkey charges $2.00 on a cash transaction and 10% on a credit card transaction. The jail does not accept checks. Money orders may be mailed in, and the jail is not responsible for cash sent by mail. Deposits go first toward any fees the inmate owes.",
        sourceLabel: "Wilkin County Jail: Inmate Contact, Funds, Visiting, and Property Info",
        sourceUrl: "https://wilkincounty.gov/index.asp?SEC=C191A376-6F7C-4F43-B862-2E9E73F48ABC"
      },
      {
        title: "Phone and mail",
        body: "Address mail to the inmate's full name, C/O Wilkin County Jail, 515 Dacotah Ave, Breckenridge, MN 56520, and send it through the U.S. mail with a return address. All mail is searched. Soft-cover books must come directly from a known retailer, and jail staff must approve the content. Newspaper and magazine clippings and Polaroid pictures are not allowed; scented mail and envelopes with stickers or markings are held in the inmate's property until release. Phone time is bought from Turnkey at 667-265-8182. Each inmate gets one free call at booking and is given a tablet, and calls can generally be placed between 7:00 a.m. and 10:30 p.m. daily. Phone calls, mail, texts and video visits are subject to recording.",
        sourceLabel: "Wilkin County Jail: Inmate Contact, Funds, Visiting, and Property Info",
        sourceUrl: "https://wilkincounty.gov/index.asp?SEC=C191A376-6F7C-4F43-B862-2E9E73F48ABC"
      },
      {
        title: "Bail and court records",
        body: "The jail page does not explain how to post bail; call 218-643-1205. Charge descriptions on this page are shown as the county's report prints them, which can cut long descriptions short; the statute number is complete.",
        sourceLabel: "Official Jail page",
        sourceUrl: "https://wilkincounty.gov/countyjail"
      },
      {
        title: "Jail fees",
        body: "The county's fee list sets a $25.00 booking fee. Pay for stay is $45 per day for in-county inmates and $100 per day for out-of-county inmates, and work release is charged at the same two rates. A work release UA costs $15. Inmate medical fees are billed under state statute.",
        sourceLabel: "Wilkin County Jail: Fees",
        sourceUrl: "https://wilkincounty.gov/index.asp?SEC=7595339F-951E-4553-A234-ADF4FB7E6A0A"
      },
      {
        title: "Property drop-off",
        body: "The jail accepts prescription eyeglasses (no sunglasses), prescription medication in the original pharmacy bottle with the label, work release clothing (three sets at most), jury trial clothing (two sets at most), a photo ID, and medical equipment such as wheelchairs, prosthetics, dentures, nebulizers and CPAP machines. Property left behind after release is held for 90 days and destroyed if it is not claimed.",
        sourceLabel: "Wilkin County Jail: Inmate Contact, Funds, Visiting, and Property Info",
        sourceUrl: "https://wilkincounty.gov/index.asp?SEC=C191A376-6F7C-4F43-B862-2E9E73F48ABC"
      },
      {
        title: "Work release and Sentence to Service",
        body: "A person sentenced with work release should report to the jail directly after court or call the jail for the paperwork. Release privileges may be delayed if this is not set up at least 48 hours in advance. The Sentence to Service/Community Service program lets people sentenced to jail work off pay-for-stay charges and community service hours; it requires an application and a UA drug screen. The contact for both is the jail at 218-643-1205.",
        sourceLabel: "Wilkin County Jail: Programs",
        sourceUrl: "https://wilkincounty.gov/index.asp?SEC=327CD54F-6050-413D-AA5B-BAB59F1BD2B8"
      }
    ],
    faq: [
      {
        question: "How do I schedule a visit at the Wilkin County Jail?",
        answer: "Online through InmateCanteen.com; jail staff do not schedule visits by phone."
      },
      {
        question: "When are visiting hours?",
        answer: "Weekdays 1 to 5 p.m.; Saturday and Sunday 9 to 11:30 a.m. and 1 to 5 p.m."
      },
      {
        question: "Where is the Wilkin County Jail?",
        answer:
          "The jail is at 515 Dacotah Ave, Breckenridge, MN 56520, and answers at 218-643-1205. Visits have to be scheduled online through Inmate Canteen before you come; staff do not schedule them by phone."
      },
      {
        question: "Why do some charge descriptions look cut off?",
        answer:
          "The county's report prints at most 45 characters of each description; the statute number shown beside it is complete."
      }
    ]
  },
  "minnesota/roseau-county": {
    facilityName: "Roseau County Detention Center",
    address: "604 5th Ave SW, Roseau, MN 56751",
    phone: "218-463-1421",
    operatedBy: "Roseau County Sheriff's Office",
    reviewedAt: "November 10, 2026",
    overview:
      "The Roseau County Sheriff's Office runs the Detention Center at 604 5th Ave SW in Roseau. The Sheriff's Office answers at 218-463-1421 and is open 8 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official Sheriff's page",
    contactSourceUrl: "https://www.roseaucountymn.gov/offices/sheriff/index.php",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's page links video visitation through Inmate Canteen. It does not post visiting hours or rules; call the Sheriff's Office at 218-463-1421 before you plan a visit. No one under 18 is allowed into the detention area.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://www.roseaucountymn.gov/offices/sheriff/index.php"
      },
      {
        title: "Money and commissary",
        body: "The county site does not explain how to add money to an inmate's account. Call the Sheriff's Office at 218-463-1421 to ask.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://www.roseaucountymn.gov/offices/sheriff/index.php"
      },
      {
        title: "Phone and mail",
        body: "The county site does not post mail rules or explain inmate phone calls. Call the Sheriff's Office at 218-463-1421 before sending mail.",
        sourceLabel: "Official Sheriff's page",
        sourceUrl: "https://www.roseaucountymn.gov/offices/sheriff/index.php"
      },
      {
        title: "Bail and court records",
        body: "Bail can be posted once the court has set an amount. Pay it in cash at the Court Administration Office in the Roseau County Court House, 606 5th Ave SW, Room 20, from 8 a.m. to 4:30 p.m. on weekdays; at other times, post it at the jail. Bail on another county's case must be posted at the Detention Center, and a bail bond agent can help.",
        sourceLabel: "Official Detention Center page",
        sourceUrl: "https://www.roseaucountymn.gov/government/offices/sheriff/detention_center.php"
      }
    ],
    faq: [
      {
        question: "Where is the Roseau County Detention Center?",
        answer:
          "The Detention Center is at 604 5th Ave SW, Roseau, MN 56751. The Sheriff's Office, which runs it, answers at 218-463-1421 and is open 8 a.m. to 4:30 p.m. on weekdays. The Court House, where bail is paid on weekdays, is at 606 5th Ave SW."
      },
      {
        question: "How do I post bail in Roseau County?",
        answer:
          "In cash at Court Administration, 606 5th Ave SW, Room 20, on weekdays from 8 a.m. to 4:30 p.m.; at other times, at the jail."
      },
      {
        question: "Can I visit someone at the Roseau County Detention Center?",
        answer:
          "The Sheriff's page links video visitation through Inmate Canteen; call 218-463-1421 for hours and rules."
      },
      {
        question: "Can children come into the detention area?",
        answer:
          "No. Nobody under 18 is allowed into the detention area. The Sheriff's page links video visitation through Inmate Canteen but posts no hours or rules for it, so call the Sheriff's Office at 218-463-1421 to ask what is possible for a child."
      }
    ]
  },
  "minnesota/clearwater-county": {
    facilityName: "Clearwater County Jail",
    address: "213 Main Ave. N., Bagley, MN 56621",
    phone: "218-694-6226",
    operatedBy: "Clearwater County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Clearwater County Sheriff's Office runs the county jail in Bagley, which holds adult men and women, both awaiting trial and sentenced. The Sheriff's Office is at 213 Main Avenue North and answers at 218-694-6226.",
    contactSourceLabel: "Official Sheriff's Office page",
    contactSourceUrl: "https://clearwatercountymn.gov/sheriff",
    sections: [
      {
        title: "Visitation",
        body: "Visits are non-contact and last 15 to 20 minutes. Visiting hours are Tuesday 6:30 to 8:30 p.m., Friday 8 to 10 a.m., and Saturday 12:30 to 4:30 p.m. Call to book a visit by noon the day before. Bring a photo ID; visitors get a warrant check, a dress code applies, and minors must come with a parent or guardian. Each inmate can have up to four visits a week. People on felony probation or felony release conditions, and anyone held at this jail in the last six months, cannot visit. A visitor cannot see two or more inmates on the same day unless they are immediate family members. Food, beverages and pets are not allowed.",
        sourceLabel: "Official jail page",
        sourceUrl:
          "https://clearwatercountymn.gov/index.asp?SEC=4EDE8BC4-9827-4EA4-A98B-0F31978FDB51"
      },
      {
        title: "Money and commissary",
        body: "Deposit money online through Inmate Canteen, or in person at the TurnKey kiosk in the jail lobby, which takes cash and credit cards.",
        sourceLabel: "Official jail page",
        sourceUrl:
          "https://clearwatercountymn.gov/index.asp?SEC=4EDE8BC4-9827-4EA4-A98B-0F31978FDB51"
      },
      {
        title: "Phone and mail",
        body: "Leave a voicemail for an inmate at 218-214-7070 with your name, call-back number, and the inmate's name; inmates hear messages during their phone time. Phone cards of $20, $50, or $100 can be bought through Reliance Telephone. Address letters to Clearwater County Jail, the inmate's full name, 213 Main Ave. N., Dept. 101, Bagley, MN 56621. A copy of a purchased phone card is delivered directly to the inmate, and Visa, MasterCard, Discover and American Express are accepted.",
        sourceLabel: "Official jail page",
        sourceUrl:
          "https://clearwatercountymn.gov/index.asp?SEC=4EDE8BC4-9827-4EA4-A98B-0F31978FDB51"
      },
      {
        title: "Bail and court records",
        body: "The inmate list does not show bail amounts, and the county site does not explain how to post bail. Call the Sheriff's Office at 218-694-6226 to ask about bail.",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://clearwatercountymn.gov/sheriff"
      },
      {
        title: "Court and probation contacts",
        body: "The county's phone list gives Court Administration at 218-694-6177, the County Attorney at 218-694-6566 and Probation at 218-694-2200. County offices are at 213 Main Ave North in Bagley, with business hours Monday through Friday from 8 a.m. to 4:30 p.m.",
        sourceLabel: "Clearwater County: Contact",
        sourceUrl: "https://www.clearwatercountymn.gov/contact"
      },
      {
        title: "Victim notification",
        body: "The County Attorney's Office, on the third floor of the courthouse at 213 Main Avenue North, Dept. 301, has a victims advocate on staff. Its page tells victims to call the jail directly at 218-694-6226 for release notification. It also lists the Minnesota Crime Victims Support Line at 866-385-2699 and the Department of Corrections Victim Assistance Program at 800-657-3830.",
        sourceLabel: "Clearwater County: County Attorney",
        sourceUrl: "https://clearwatercountymn.gov/attorney"
      },
      {
        title: "Sentence to Serve",
        body: "Sentence to Serve and community service work are arranged through the probation office. Report before 8:00 a.m. on a scheduled day; anyone late is left behind and the absence counts as unexcused. If you cannot come, call the STS Crew Leader at 218-358-0294 by 7:30 a.m. that day with an explanation. If the Crew Leader has not arrived by 7:15 a.m., the crew is canceled for the day, and you get 2 hours of credit for showing up if you call 218-358-0294 by 9:00 a.m. and leave a voicemail saying you were there.",
        sourceLabel: "Clearwater County: Sentence To Serve",
        sourceUrl:
          "https://clearwatercountymn.gov/index.asp?SEC=0AB98DEC-468C-4AD9-BB4B-9F4694C64A93"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Clearwater County Jail?",
        answer:
          "Tuesday 6:30 to 8:30 p.m., Friday 8 to 10 a.m., and Saturday 12:30 to 4:30 p.m. Call to book by noon the day before and bring a photo ID."
      },
      {
        question: "How do I put money on a Clearwater County inmate's account?",
        answer:
          "Deposit online through Inmate Canteen, or use the TurnKey kiosk in the jail lobby, which takes cash and credit cards."
      },
      {
        question: "Where do I send a letter to a Clearwater County inmate?",
        answer:
          "Clearwater County Jail, inmate's full name, 213 Main Ave. N., Dept. 101, Bagley, MN 56621."
      },
      {
        question: "How do I find out about bail in Clearwater County?",
        answer: "The inmate list does not show bail. Call the Sheriff's Office at 218-694-6226."
      }
    ]
  },
  "minnesota/watonwan-county": {
    facilityName: "Watonwan County Jail",
    address: "715 Third Avenue S, St. James, MN 56081",
    phone: "507-375-1206",
    operatedBy: "Watonwan County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Watonwan County Sheriff's Office runs the county jail in the Law Enforcement Annex of the Watonwan County Courthouse in St. James. The Minnesota Department of Corrections classifies it as a 90 Day Lockup. The jail is staffed around the clock and answers at 507-375-1206; the Sheriff's Office is at 507-375-3121. The jail's administrative office is open Monday through Friday from 7:00 a.m. to 3:00 p.m.",
    contactSourceLabel: "Official county jail page",
    contactSourceUrl: "https://www.watonwancountymn.gov/204/The-County-Jail",
    sections: [
      {
        title: "Visitation",
        body: "Visiting hours are Tuesday and Thursday from 6:30 to 8:30 p.m., Saturday from 2 to 4 p.m. and 6:30 to 8 p.m., and Sunday from 2 to 4 p.m. Only visitors on the inmate's approved list may visit, and everyone must show a valid government photo ID. Visitors must be 18 or older except the inmate's children and siblings, and children must stay with a parent or guardian. Visits last 20 minutes, one per day with the same inmate, and are recorded. Anyone released from the jail cannot visit for 30 days. Inmates are allowed 2 visits per visiting session and may change the visitor list only on the 1st and 3rd Monday of each month. An inmate in disciplinary lockdown loses visits except with an attorney.",
        sourceLabel: "Official inmate visitation page",
        sourceUrl: "https://www.watonwancountymn.gov/342/Inmate-Visitation"
      },
      {
        title: "Money and commissary",
        body: "Deposit money at the Lockdown kiosk in the lobby, which takes cash or a card, or at jailatm.com. Cash deposits cost $3.25, and card deposits $3.25 or 10 percent. Personal checks are not accepted, and officers do not take money directly unless the kiosk is down. Family and friends can also buy canteen items at jailatm.com.",
        sourceLabel: "Official inmate funds sheet",
        sourceUrl: "https://www.watonwancountymn.gov/DocumentCenter/View/6439"
      },
      {
        title: "Phone and mail",
        body: "Officers do not take messages; leave one on the Inmate Message System at 507-229-0122. The jail phones take only phone cards, which family can buy at jailatm.com or reliancetelephone.com; Reliance also handles texting to inmate iPods. Mail goes to the inmate's name, PO Box 168, St. James, MN 56081, by U.S. mail only, and all mail is inspected. An inmate can be given an iPod after booking once a user agreement is signed; texts sent to it are not confidential. Inmates buy stamps and envelopes through the jail commissary.",
        sourceLabel: "Official inmate funds sheet",
        sourceUrl: "https://www.watonwancountymn.gov/DocumentCenter/View/6439"
      },
      {
        title: "Bail and court records",
        body: "The roster lists each person's bail as the jail records it, such as a surety bond with or without conditions. The court's FAQ says a person with a warrant may post bail at a local law enforcement agency or at the Watonwan County Sheriff's department. The site does not list accepted forms of payment; call the jail at 507-375-1206.",
        sourceLabel: "Official county jail page",
        sourceUrl: "https://www.watonwancountymn.gov/204/The-County-Jail"
      },
      {
        title: "Changing a court date",
        body: "Court Administration can continue an arraignment, Rule 5 hearing or Rule 8 hearing one time only, for one week. Any further change has to be agreed to by the prosecuting attorney and approved by the court, and the request must be made in writing. The office tells only the defendant by phone whether there is a warrant; a public terminal can be used to check.",
        sourceLabel: "Watonwan County: Court Administration FAQs",
        sourceUrl: "https://www.watonwancountymn.gov/Faq.aspx?TID=17"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Watonwan County Jail?",
        answer:
          "Tuesday and Thursday from 6:30 to 8:30 p.m., Saturday from 2 to 4 p.m. and 6:30 to 8 p.m., and Sunday from 2 to 4 p.m., if you are on the inmate's approved visitor list."
      },
      {
        question: "How do I put money on a Watonwan County inmate's account?",
        answer:
          "At the lobby kiosk or jailatm.com. Deposits carry a fee, and checks are not accepted."
      },
      {
        question: "Where do I send a letter to a Watonwan County inmate?",
        answer: "Inmate's name, PO Box 168, St. James, MN 56081, by U.S. mail."
      },
      {
        question: "How do I post bail in Watonwan County?",
        answer:
          "The court's FAQ says a person with a warrant may post bail at a local law enforcement agency or at the Watonwan County Sheriff's department. The site gives no other bail steps; the jail answers at 507-375-1206."
      }
    ]
  },
  "minnesota/redwood-county": {
    facilityName: "Redwood County Jail",
    address: "303 E 3rd Street, Redwood Falls, MN 56283",
    phone: "507-637-1313",
    operatedBy: "Redwood County Sheriff's Office",
    reviewedAt: "October 23, 2026",
    overview:
      "The Redwood County Jail is at 303 East 3rd Street in Redwood Falls, connected to the Redwood County Law Enforcement Center; use the entrance on the east side of the building. The jail's number is 507-637-1313, and the Jail Administrator can be reached at 507-637-1343.",
    contactSourceLabel: "Official Sheriff's Office page",
    contactSourceUrl: "https://redwoodcounty-mn.gov/departments/sheriffs-office/",
    sections: [
      {
        title: "Visitation",
        body: "Visiting hours are Saturday 1:30 to 4:30 p.m., Monday 6 to 9 p.m., Tuesday 1:30 to 4:30 p.m., and Friday 1:30 to 4:30 p.m. Visits are by video in the jail lobby and last up to 20 minutes, once a day with any one visitor, and each inmate can have two adult visitors a day. Children under 18 can visit immediate family only during the Saturday period, and children 15 and younger must come with an adult family member. Visitors are registered, may be asked for ID, and are subject to a frisk search; anyone who appears to be under the influence is turned away.",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://redwoodcounty-mn.gov/departments/sheriffs-office/"
      },
      {
        title: "Money and commissary",
        body: "Deposits for an inmate can be made day or night at the kiosk in the jail entrance, or online through JailATM (deposits.jailatm.com).",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://redwoodcounty-mn.gov/departments/sheriffs-office/"
      },
      {
        title: "Phone and mail",
        body: "Phone cards for inmates are sold online through Reliance Telephone. Letters, pictures, and anything else for an inmate must come through the U.S. Postal Service; personal items and food can't be dropped off. The Sheriff's Office mailing address is P.O. Box 47, Redwood Falls, MN 56283; call the jail at 507-637-1313 to confirm how to address mail to an inmate.",
        sourceLabel: "Official Sheriff's Office page",
        sourceUrl: "https://redwoodcounty-mn.gov/departments/sheriffs-office/"
      },
      {
        title: "Bail and court records",
        body: "The roster lists the bail set for each person when there is one. The Sheriff's Office does not post how bail is paid, so call the jail at 507-637-1313 to ask.",
        sourceLabel: "Official In Custody page",
        sourceUrl: "https://redwoodcounty-mn.gov/departments/sheriffs-office/in-custody/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Redwood County Jail?",
        answer:
          "Saturday 1:30 to 4:30 p.m., Monday 6 to 9 p.m., Tuesday 1:30 to 4:30 p.m., and Friday 1:30 to 4:30 p.m. Visits are by video in the jail lobby, up to 20 minutes."
      },
      {
        question: "Can children visit an inmate at the Redwood County Jail?",
        answer:
          "Only during the Saturday visiting period, and only to visit immediate family. Children 15 and younger must come with an adult family member."
      },
      {
        question: "How do I put money on a Redwood County inmate's account?",
        answer:
          "Use the kiosk in the jail entrance, open day and night, or deposit online through JailATM."
      },
      {
        question: "Where is the Redwood County Jail?",
        answer:
          "At 303 East 3rd Street in Redwood Falls, connected to the Law Enforcement Center. Use the east entrance. The jail's number is 507-637-1313."
      }
    ]
  },
  "minnesota/nobles-county": {
    facilityName: "Nobles County Jail",
    address: "1530 Airport Ste 200, Worthington, MN 56187",
    phone: "507-295-5290",
    operatedBy: "Nobles County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Nobles County Jail is in the Prairie Justice Center in Worthington. The jail's phone number is 507-295-5290, and other questions go to the Sheriff's Office at 507-295-5400. Jail staff will not share anything about an inmate's account with anyone but the inmate, and the jail does not take messages for inmates.",
    contactSourceLabel: "Official jail information guide",
    contactSourceUrl: "https://www.co.nobles.mn.us/departments/sheriff/nobles-county-jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visiting hours are Sunday from 9 to 11 a.m. and 7 to 10 p.m., Tuesday from 7 to 10 p.m., and Thursday from 9 to 11 a.m. Every visitor has to register with Reliance Telephone first and book at least four hours before the visiting period, online or at 507-295-5378. Visits last 20 minutes, up to twice a day and four times a week. Bring photo ID. A child under 18 may visit only a parent or legal guardian, must come with a parent or guardian, and needs a birth certificate or guardianship papers; siblings under 18 cannot visit.",
        sourceLabel: "Official jail information guide",
        sourceUrl: "https://www.co.nobles.mn.us/departments/sheriff/nobles-county-jail/"
      },
      {
        title: "Money and commissary",
        body: "Deposits can be made online at jailatm.com or at the kiosk in the main entrance of the Prairie Justice Center, which takes cash and credit cards. The jail also takes money orders and cashier's checks payable to the Nobles County Jail with the inmate's name on them, during visitation or by mail. Personal checks are not accepted.",
        sourceLabel: "Official jail information guide",
        sourceUrl: "https://www.co.nobles.mn.us/departments/sheriff/nobles-county-jail/"
      },
      {
        title: "Phone and mail",
        body: 'Leave a message for an inmate at 507-407-2017; these messages are not confidential. Inmates call out with Reliance phone cards of $10 or $20, sold at the jail or at reliancetelephone.com, and collect calls can be set up at 800-896-3201. Mail must come through the U.S. Postal Service to the inmate\'s name, Nobles County Jail, 1530 Airport Ste 200, Worthington, MN 56187. Personal mail is copied for the inmate and the original destroyed. Photos, books, and magazines are not allowed. Video calls are paid for the same way as texting: choose "Fund Inmate Texting Account" at reliancetelephone.com. Reliance customer service answers Monday through Friday from 8:00 a.m. to 5:00 p.m. Central at 800-896-3201. Inmates buy stamps and envelopes through the jail canteen, and the jail does not accept stamps, envelopes or mail left by visitors.',
        sourceLabel: "Official jail information guide",
        sourceUrl: "https://www.co.nobles.mn.us/departments/sheriff/nobles-county-jail/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post how to post bail. Call the jail at 507-295-5290 to ask about an inmate's bail and how to pay it.",
        sourceLabel: "Official jail information guide",
        sourceUrl: "https://www.co.nobles.mn.us/departments/sheriff/nobles-county-jail/"
      }
    ],
    faq: [
      {
        question: "When are visiting hours at the Nobles County Jail?",
        answer:
          "Sunday 9 to 11 a.m. and 7 to 10 p.m., Tuesday 7 to 10 p.m., and Thursday 9 to 11 a.m. Register with Reliance Telephone and book at least four hours ahead."
      },
      {
        question: "How do I put money on a Nobles County inmate's account?",
        answer:
          "Online at jailatm.com, at the kiosk in the Prairie Justice Center entrance, or with a money order or cashier's check payable to the Nobles County Jail. Personal checks are not accepted."
      },
      {
        question: "What is the mailing address for the Nobles County Jail?",
        answer:
          "The inmate's name, Nobles County Jail, 1530 Airport Ste 200, Worthington, MN 56187. Mail is copied and the originals destroyed."
      },
      {
        question: "Can I leave a message for a Nobles County inmate?",
        answer:
          "Yes, through the inmate message line at 507-407-2017. Messages are not confidential, and jail staff do not take messages."
      }
    ]
  },
  "minnesota/hennepin-county": {
    facilityName: "Hennepin County Adult Detention Center",
    address: "401 South 4th Avenue, Suite 100, Minneapolis, MN 55415",
    phone: "612-348-5112",
    operatedBy: "Hennepin County Sheriff's Office",
    reviewedAt: "October 19, 2026",
    overview:
      "The Hennepin County jail, also called the Adult Detention Center, holds adults accused of crimes before trial in downtown Minneapolis. It is split between two buildings across the street from each other: the Public Safety Facility at 401 South 4th Avenue and Minneapolis City Hall at 350 South 5th Street, both just north of the Government Plaza light rail station. The jail information line is 612-348-5112. The Sheriff's Office warns that it never calls families asking for payment.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.hennepinsheriff.org/jail-warrants/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are 20 minutes by video monitor in room 235 on the second floor of the Public Safety Facility, seven days a week from 7 to 11:30 a.m., 2:30 to 5:30 p.m., and 7:30 to 9:30 p.m. On-site visits are free. Create a visitor profile with Securus Friends & Family, wait for jail staff to approve it, and book at least 24 hours ahead. A detainee can have visitors once a day and up to three times a week. Arrive 10 minutes early with a photo ID; visitors under 18 must come with an adult. Detainees can also make paid video calls to approved Securus accounts.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hennepinsheriff.org/jail-warrants/jail"
      },
      {
        title: "Money and commissary",
        body: "Cash can go into the deposit machine in the Public Safety Facility lobby at any hour, or in the City Hall visiting area weekdays from 7 a.m. to 5 p.m. You need the detainee's exact name and personal identification number (PAK), which is on the roster posted in each lobby. Online deposits go through Access Corrections (choose Hennepin County Adult Detention Center in Downtown Minneapolis). Cash or a money order can also be mailed to 401 S. 4th Ave., Suite 100, Minneapolis, MN 55415. Detainees pay 10% of each withdrawal, up to $10.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hennepinsheriff.org/jail-warrants/jail"
      },
      {
        title: "Phone and mail",
        body: "Detainees can call out, but you cannot call in to them. Questions about collect-call bills, or to block calls, go to Correctional Billing Services. Mail goes through the U.S. Postal Service to the detainee's full name, Hennepin County Public Safety Facility, 401 South 4th Avenue, Minneapolis, MN 55415. Packages have to come straight from a publisher, mail-order bookseller, attorney, or court official, unless they hold something the detainee needs for court or release, such as clothing.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hennepinsheriff.org/jail-warrants/jail"
      },
      {
        title: "Bail and court records",
        body: "Bail is posted 24 hours a day at the in-custody records window in the Public Safety Facility, after weapons screening. Bring the case or warrant number and the exact amount in cash; the jail makes no change, has no cash machine, and does not take checks or cards. A bonding agency can post a bond instead, but the jail will not refer you to one. For bail information by phone, call 612-348-5112 with the detainee's full name and date of birth.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.hennepinsheriff.org/jail-warrants/jail"
      }
    ],
    faq: [
      {
        question: "How do I visit someone in the Hennepin County jail?",
        answer:
          "Set up a Securus Friends & Family visitor profile, wait for jail approval, and book a 20-minute video visit at least 24 hours ahead. Visits are in room 235 of the Public Safety Facility, 401 South 4th Avenue."
      },
      {
        question: "How do I put money on a Hennepin County detainee's account?",
        answer:
          "Use the cash deposit machine at the Public Safety Facility (any hour) or City Hall (weekdays 7 a.m. to 5 p.m.), deposit online through Access Corrections, or mail cash or a money order to 401 S. 4th Ave., Suite 100, Minneapolis, MN 55415."
      },
      {
        question: "Where do I post bail in Hennepin County?",
        answer:
          "At the in-custody records window in the Public Safety Facility, 24 hours a day. Bring the exact amount in cash and the case or warrant number."
      },
      {
        question: "What is the mailing address for the Hennepin County jail?",
        answer:
          "The detainee's full name, Hennepin County Public Safety Facility, 401 South 4th Avenue, Minneapolis, MN 55415."
      }
    ]
  },
  "minnesota/winona-county": {
    facilityName: "Winona County Detention Center",
    address: "203 W. 3rd St., Winona, MN 55987",
    phone: "507-457-6503",
    operatedBy: "Winona County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Winona County Detention Center is the county's new jail at 203 W. 3rd St. in Winona, next to the Sheriff's Office at 201 W. 3rd St. It has 53 cells with 80 beds and runs a Sentence-to-Serve program. The county's Work Release page now describes Huber work release for eligible inmates, while the main jail page still says it is in the working stages. The detention center's phone number is 507-457-6503.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.winonacounty.gov/314/Jail",
    sections: [
      {
        title: "Visitation",
        body: "On-site visiting is Tuesday from noon to 4 p.m., Saturday from 8 a.m. to noon, and Sunday from 6 to 10 p.m. at 203 W. 3rd St. Each person in custody can have two 20-minute visits per visiting day, and the two visits cannot be from the same person. Bring a photo ID, keep children supervised, dress appropriately, and leave electronic devices out of the visiting rooms. Staff can end a visit at any time for safety.",
        sourceLabel: "Official visiting and mailing page",
        sourceUrl: "https://www.winonacounty.gov/316/Inmate-Visiting-Mailing-Procedures"
      },
      {
        title: "Money and commissary",
        body: "The county does not post how to put money on an inmate's account. People in custody can send five free pre-set texts a day from a rented device to ask family and friends for funds. Call the detention center at 507-457-6503 to ask how deposits are made.",
        sourceLabel: "Official visiting and mailing page",
        sourceUrl: "https://www.winonacounty.gov/316/Inmate-Visiting-Mailing-Procedures"
      },
      {
        title: "Phone and mail",
        body: "Send mail to the inmate's name, Winona County Detention Center, 203 W. 3rd Street, Winona, MN 55987. Calls go through Reliance Telephone and are collect, and every call except one to an attorney may be recorded. To set up a phone account or buy a phone card, contact Reliance Telephone at 800-896-3201. Staff do not transfer personal calls to inmates or pass along messages.",
        sourceLabel: "Official visiting and mailing page",
        sourceUrl: "https://www.winonacounty.gov/316/Inmate-Visiting-Mailing-Procedures"
      },
      {
        title: "Bail and court records",
        body: "Bail is posted at the courthouse reception desk, 171 West 3rd Street, Monday through Friday from 8 a.m. to 4 p.m., or at the jail's North Lobby, 203 West 3rd Street, on nights and weekends. Questions about court dates and fines go to Winona County Court Administration at 507-615-5183.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.winonacounty.gov/Faq.aspx?QID=152"
      },
      {
        title: "Work release (Huber)",
        body: "The court must order Work Release (Huber Law) privileges before an inmate can take part. The inmate must also be in good standing with the jail, pass a drug screen (UA) and wear a GPS monitor at their own expense. Questions go to the Program Coordinator at 507-457-6592.",
        sourceLabel: "Winona County: Work Release",
        sourceUrl: "https://www.winonacounty.gov/319/Work-Release"
      },
      {
        title: "Huber release checklist",
        body: "Before a Huber sentence starts, the jail's checklist asks for the court paperwork authorizing release and a letter from the employer on letterhead showing the work schedule, start date, hourly pay, and the workers' compensation insurer and policy number. A clean UA must be given in custody before release for work, at $10 per UA. Anyone driving to work must show a valid driver's license and insurance for the vehicle.",
        sourceLabel: "Winona County Detention Center: Huber Release Checklist (PDF)",
        sourceUrl: "https://www.winonacounty.gov/DocumentCenter/View/3331"
      },
      {
        title: "Court-ordered bookings",
        body: "A person charged with a crime who was never booked has to schedule a time online to be booked, fingerprinted and photographed at the Detention Center. Appointments are offered Tuesdays from 10 a.m. to noon, Saturdays from noon to 2 p.m. and Sundays from 4 to 6 p.m. Bring all court or legal paperwork about the case; without it staff may not be able to process you. There is no fee.",
        sourceLabel: "Winona County: Court Ordered Bookings & Suspense Files",
        sourceUrl: "https://www.winonacounty.gov/617/Court-Ordered-Bookings-Suspense-Files"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Winona County jail?",
        answer:
          "Tuesday noon to 4 p.m., Saturday 8 a.m. to noon, and Sunday 6 to 10 p.m. Each person in custody gets two 20-minute visits per visiting day. Bring a photo ID."
      },
      {
        question: "What is the mailing address for the Winona County jail?",
        answer:
          "The inmate's name, Winona County Detention Center, 203 W. 3rd Street, Winona, MN 55987."
      },
      {
        question: "How do I set up phone calls with a Winona County inmate?",
        answer:
          "Calls are collect through Reliance Telephone. Set up an account or buy a phone card at 800-896-3201."
      },
      {
        question: "Where do I post bail in Winona County?",
        answer:
          "At the courthouse reception desk, 171 West 3rd Street, weekdays 8 a.m. to 4 p.m., or at the jail's North Lobby, 203 West 3rd Street, on nights and weekends."
      }
    ]
  },
  "minnesota/clay-county": {
    facilityName: "Clay County Correctional Facility",
    address: "800 9th St. N., Moorhead, MN 56560",
    phone: "218-299-5163",
    operatedBy: "Clay County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Clay County Correctional Facility in Moorhead is a 220-bed jail that holds men and women at minimum, medium, and maximum custody levels, with an 18-bed behavioral and mental health unit. It is licensed by the Minnesota Department of Corrections. The public lobby is Door 1, open 8 a.m. to 4:30 p.m., and the facility's phone number is 218-299-5163.",
    contactSourceLabel: "Official Correctional Facility page",
    contactSourceUrl: "https://claycountymn.gov/223/Correctional-Facility",
    sections: [
      {
        title: "Visitation",
        body: "Public visits are by video only, on Reliance kiosks, and must be booked with Reliance Telephone at least 20 hours ahead and by 10 p.m. the night before. Visiting runs Monday through Thursday from 9 a.m. to 7:30 p.m. and Friday from 9 a.m. to 4:30 p.m., with time slots set by floor and by odd or even day. The county's Correctional Facility FAQ gives wider hours: Monday through Friday starting at 8 a.m., with the last visit beginning at 8:30 p.m. Each visit lasts about 20 minutes, and most inmates get two a week. Check in at the public lobby at least 10 minutes early with a photo ID if you are 18 or older. Two adults, or one adult with a child in their care, can visit together. Inmate workers and trustees get three visits a week. A visitor may see only one inmate per day, and the adult who brings a child must be the child's legal guardian.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://claycountymn.gov/1501/Schedule-an-Inmate-Visit-or-Video-Visita"
      },
      {
        title: "Money and commissary",
        body: "Inmate accounts are run by Turnkey. You can add money online through Inmate Canteen or at the Turnkey kiosk in the public lobby, which charges $2 for a cash deposit and 10% for a card. Money orders can be mailed, but checks are not accepted. Deposits first pay any fees the inmate owes before they can be spent on commissary or phone time.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://claycountymn.gov/1498/Find-Inmate-Contact-Funds-Visiting-and-P"
      },
      {
        title: "Phone and mail",
        body: "Mail goes through the U.S. Postal Service to the inmate's full name, C/O Clay County Correctional Facility, 800 9th St. N., Moorhead, MN 56560, with a return address. Soft-cover books have to come straight from a retailer, and Polaroids, clippings, and scented mail are not allowed. Calls run through Reliance Telephone, which sells phone time at 800-896-3201. Inmates can call out from 7:30 a.m. to 10:15 p.m. and can check a free voicemail line at 218-303-1674. Each inmate gets one free call when booked. An inmate can also ask to rent a texting device.",
        sourceLabel: "Official inmate information page",
        sourceUrl: "https://claycountymn.gov/1498/Find-Inmate-Contact-Funds-Visiting-and-P"
      },
      {
        title: "Bail and court records",
        body: "Bail is posted in the public lobby. Press the intercom, say who you are bailing out and how much, and wait for staff before you put money into the Turnkey kiosk. If the court order allows it, a bail bondsman can post the bond instead. Release takes several steps after bail is paid, so the person may not walk out right away. For bail paid at the kiosk, Turnkey charges $2.00 on a cash transaction and $8.95 on a credit card transaction.",
        sourceLabel: "Official bail page",
        sourceUrl: "https://claycountymn.gov/1493/How-to-Post-Bail-at-the-Correctional-Fac"
      },
      {
        title: "Property drop-off",
        body: "Six kinds of items can be dropped off for an inmate: prescription eyeglasses (no sunglasses), prescription medication in the original pharmacy bottle with its label (no pill boxes or liquids), work release clothing (3 sets maximum), jury trial clothing (2 sets maximum), a photo ID, and medical equipment such as wheelchairs, prosthetic limbs, dentures, nebulizers and CPAP machines. Property left behind after release is held for 90 days and destroyed if nobody claims it.",
        sourceLabel: "Clay County: Find Inmate Contact, Funds, Visiting, and Property Info",
        sourceUrl: "https://claycountymn.gov/1498/Find-Inmate-Contact-Funds-Visiting-and-P"
      },
      {
        title: "Reporting to serve a sentence",
        body: "Report to the front lobby at Door 1 and use the phone there to tell staff you are reporting to serve. The court sets the report date and time at sentencing, and jail staff cannot change it. Everyone serving a sentence is charged a $20.00 booking fee. Work Release inmates are charged a $20.00 Huber fee for each day out to work, and anyone serving 10 days or less pays it at booking. Program Release carries a $15.00 drug screen, paid up front and again each time a test is requested. Bring prescription medication in its original bottle with your name printed on the label.",
        sourceLabel: "Clay County: Reporting to the Correctional Facility",
        sourceUrl: "https://claycountymn.gov/1495/Reporting-to-the-Correctional-Facility"
      },
      {
        title: "Medical fee and work programs",
        body: "The facility assesses a $5.00 fee for each nurse, doctor or dentist visit request. Sentence to Service, run by the Minnesota Department of Corrections, lets an inmate with court authorization work off fines at $10.00 per hour after a negative drug screen. A person sentenced with work, school or treatment release should report to the facility directly after court or call the Program Director for the paperwork; release privileges may be delayed if this is not set up in advance.",
        sourceLabel: "Clay County: Correctional Facility Programs",
        sourceUrl: "https://claycountymn.gov/1448/Programs"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Clay County jail?",
        answer:
          "Book a video visit with Reliance Telephone at least 20 hours ahead. Visits run Monday through Thursday 9 a.m. to 7:30 p.m. and Friday 9 a.m. to 4:30 p.m. Check in at the lobby 10 minutes early with a photo ID."
      },
      {
        question: "How do I put money on a Clay County inmate's account?",
        answer:
          "Deposit online through Inmate Canteen or at the Turnkey kiosk in the jail lobby, or mail a money order. Checks are not accepted."
      },
      {
        question: "What is the mailing address for the Clay County jail?",
        answer:
          "Inmate's full name, C/O Clay County Correctional Facility, 800 9th St. N., Moorhead, MN 56560. Every letter needs a return address."
      },
      {
        question: "How do I post bail in Clay County?",
        answer:
          "Come to the jail's public lobby, press the intercom, and say who you are bailing out and the amount. Staff will tell you when to pay at the Turnkey kiosk."
      }
    ]
  },
  "iowa/johnson-county": {
    facilityName: "Johnson County Jail",
    address: "511 S. Capitol St., Iowa City, IA 52240",
    phone: "319-356-6025",
    operatedBy: "Johnson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Johnson County Sheriff's Office runs the county jail at 511 S. Capitol St. in Iowa City; its mailing address is PO Box 2540, Iowa City, IA 52244. Jail staff answer questions about an inmate at 319-356-6025, and the jail division's line is 319-356-6020, ext. 5. The Sheriff's roster also includes people boarded in other counties' jails; this page shows only those held at the Johnson County Jail.",
    contactSourceLabel: "Official jail division page",
    contactSourceUrl: "https://johnsoncountyiowa.gov/sheriff/jail-division",
    sections: [
      {
        title: "Visitation",
        body: "Visiting days depend on the first letter of the inmate's last name: A through L on Monday, Wednesday, and Friday; M through Z on Tuesday, Thursday, and Sunday. Visits run 1 to 3 p.m. or 6 to 9 p.m., last 20 minutes in total, and an inmate can have one session a day. Bring a photo ID and sign the log; anyone under 18 must come with a parent or legal guardian. Video visits from home are set up through TEAM3.InmateCanteen.com.",
        sourceLabel: "Official jail division page",
        sourceUrl: "https://johnsoncountyiowa.gov/sheriff/jail-division"
      },
      {
        title: "Money and commissary",
        body: "Canteen accounts run through Inmate Canteen at team3.inmatecanteen.com. Create a user with a valid email address and a password of at least 10 characters; the mobile app no longer works. Anyone with an old inmatecanteen.com account can log in there and is moved to the new site with their balance. Someone reporting to serve a sentence should bring cash only for the accommodation fee.",
        sourceLabel: "Official inmate canteen guide",
        sourceUrl: "https://johnsoncountyiowa.gov/sheriff/jail-division"
      },
      {
        title: "Phone and mail",
        body: "Address letters to the inmate's name at PO Box 2540, Iowa City, IA 52244, with your full name and address as the return address. Letters with stickers, lipstick, perfume, or anything else applied to them are refused. The jail does not accept packages, and books or magazines must come directly from the publisher. For questions about an inmate, call jail staff at 319-356-6025.",
        sourceLabel: "Official jail FAQ",
        sourceUrl: "https://johnsoncountyiowa.gov/sheriff/jail-division-faq"
      },
      {
        title: "Bail and court records",
        body: "Jail staff at 319-356-6025 can tell you whether someone is in custody, what charges they are held on, the bond required for release, and any scheduled release date. They cannot give court information; for that, ask the inmate's attorney or use Iowa Courts Online. People reporting for a sentence bring four sets of all-white underwear, socks, T-shirts, and bras without underwire, cash for the accommodation fee, and medication only in its prescribed bottles; piercings must be removed.",
        sourceLabel: "Official jail FAQ",
        sourceUrl: "https://johnsoncountyiowa.gov/sheriff/jail-division-faq"
      },
      {
        title: "Courthouse entrance and parking",
        body: "The secure entrance to the Johnson County Courthouse is immediately behind the building on the northwest side, and it has a metal detector. Metered spaces line the streets around the Courthouse, but the Federal Building spaces directly across the street and the Federal Building lot are excluded. The other option the court lists is the parking ramp at the corner of Harrison and Dubuque Streets.",
        sourceLabel: "Iowa Judicial Branch: Johnson County (Judicial District 6)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-6/district/6/county/johnson"
      },
      {
        title: "Public defender",
        body: "In Iowa City, the State Public Defender keeps an office at 725 S. Clinton Street, Iowa City, IA 52240. It answers at (319) 535-0311 on weekdays between 8:00 am and 4:30 pm.",
        sourceLabel: "Iowa State Public Defender: Iowa City office",
        sourceUrl: "https://spd.iowa.gov/locations/iowa-city-0"
      }
    ],
    faq: [
      {
        question: "What day can I visit an inmate at the Johnson County Jail?",
        answer:
          "It depends on the inmate's last name: A through L on Monday, Wednesday, and Friday; M through Z on Tuesday, Thursday, and Sunday. Visits run 1 to 3 p.m. or 6 to 9 p.m. and last 20 minutes."
      },
      {
        question: "Where do I mail a letter to a Johnson County inmate?",
        answer:
          "Write the inmate's name, then PO Box 2540, Iowa City, IA 52244, and put your full name and address on the return address. No stickers, lipstick, or perfume on the letter or envelope."
      },
      {
        question: "What should I bring when reporting to serve a sentence in Johnson County?",
        answer:
          "Four sets of all-white underwear, socks, T-shirts, and bras without underwire, cash for the accommodation fee, and any medication in its prescribed bottles. Piercings must be removed before you arrive."
      },
      {
        question: "What can Johnson County jail staff tell me about an inmate?",
        answer:
          "Call 319-356-6025. Staff can say whether the person is in custody, what charges they are held on, the bond required for release, and any scheduled release date, but not court information."
      }
    ]
  },
  "iowa/polk-county": {
    facilityName: "Polk County Jail",
    address: "1985 NE 51st Place, Des Moines, IA 50313",
    phone: "515-323-5400",
    operatedBy: "Polk County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Polk County Jail opened in November 2008 on 40 acres just north of Des Moines. It is the largest jail in Iowa, a 1,500-bed direct-supervision facility with its own kitchen, laundry, and medical services, built so it can add another 1,000 beds. Inmates with federal charges are left off the Sheriff's public listing.",
    contactSourceLabel: "Official detention page",
    contactSourceUrl: "https://www.polkcountyiowa.gov/county-sheriff/detention/",
    sections: [
      {
        title: "Visitation",
        body: "Every visitor has to register with ICSolutions at least 24 hours before the first visit. On-site visits are Sunday from 8:30 to 10:30 a.m. and 12:30 to 2:30 p.m., and Monday through Thursday from 8:30 to 10:30 a.m. and 1 to 2:30 p.m.; there are no on-site public visits Friday or Saturday. Remote video visits run daily from 8:30 a.m. to 9:30 p.m., except 11 a.m. to noon, 3 to 4 p.m., and 5 to 6 p.m., cost $0.25 a minute, and last up to 25 minutes. All visits are recorded.",
        sourceLabel: "Official visiting page",
        sourceUrl: "https://www.polkcountyiowa.gov/county-sheriff/how-do-i/visiting-an-inmate/"
      },
      {
        title: "Money and commissary",
        body: "Deposits to an inmate's commissary account, and CarePack orders, are made through Access Corrections at accesscatalog.com. Money for phone calls goes into a separate ICSolutions account. The Sheriff's Office does not accept packages or other property for inmates, and property for people in custody is released only Monday through Friday, 8 a.m. to 3:45 p.m.",
        sourceLabel: "Official jail how-do-I page",
        sourceUrl: "https://www.polkcountyiowa.gov/county-sheriff/how-do-i/jail-how-do-i/"
      },
      {
        title: "Phone and mail",
        body: "Mail has to come through the U.S. Postal Service with the sender's full name and address on the envelope, addressed to the inmate's complete name, Polk County Jail, 1985 NE 51st Place, Des Moines, IA 50313-2517. Each inmate may keep up to five photos, 4 by 6 inches or smaller, sent by mail; Polaroids are not accepted. Family can leave a 30-second voicemail for an inmate through ICSolutions for $0.25.",
        sourceLabel: "Official jail how-do-I page",
        sourceUrl: "https://www.polkcountyiowa.gov/county-sheriff/how-do-i/jail-how-do-i/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's Office does not post bail steps on its jail pages. Pretrial release can be reached at 515-875-5750, and the Iowa Judicial Branch lists the Polk County Clerk of Court at 515-561-5718. Jail court hearings can be watched on closed-circuit television in the jail lobby.",
        sourceLabel: "Official jail how-do-I page",
        sourceUrl: "https://www.polkcountyiowa.gov/county-sheriff/how-do-i/jail-how-do-i/"
      },
      {
        title: "Criminal Courts Building",
        body: "The Polk County Criminal Courts Building is at 110 6th Avenue in Des Moines, directly across 6th Avenue from the Historic Courthouse at 5th and Mulberry. Everyone entering the courthouses passes through a metal detector. The Iowa Judicial Branch lists a Polk County felony case coordinator at 515-561-5914 and a misdemeanor case coordinator at 515-561-5931.",
        sourceLabel: "Iowa Judicial Branch: Polk County (Judicial District 5)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-5/district/5/county/polk"
      },
      {
        title: "Public defender",
        body: "The State Public Defender's Des Moines Adult office is at 505 Fifth Avenue, Suite 506, Des Moines, IA 50309, phone (515) 207-2840. It is open Monday through Friday, 8:00 am to 4:30 pm.",
        sourceLabel: "Iowa State Public Defender: Des Moines Adult office",
        sourceUrl: "https://spd.iowa.gov/locations/des-moines-adult-0"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Polk County Jail?",
        answer:
          "On-site visits are Sunday through Thursday mornings and early afternoons; remote video visits run daily from 8:30 a.m. to 9:30 p.m. with three one-hour breaks. Register with ICSolutions at least 24 hours ahead."
      },
      {
        question: "How do I put money on an inmate's account in Polk County?",
        answer:
          "Commissary deposits and CarePacks go through Access Corrections at accesscatalog.com. Money for phone calls is added separately through ICSolutions."
      },
      {
        question: "What is the mailing address for Polk County Jail?",
        answer:
          "Inmate's complete name, Polk County Jail, 1985 NE 51st Place, Des Moines, IA 50313-2517. Include your full name and return address, or the letter is sent back."
      },
      {
        question: "Who do I call about a Polk County inmate's court date or release?",
        answer:
          "The Iowa Judicial Branch lists the Polk County Clerk of Court at 515-561-5718. Pretrial Release is at 515-875-5750. The jail's main line is 515-323-5400."
      }
    ]
  },
  "iowa/woodbury-county": {
    facilityName: "Woodbury County Jail",
    address: "3701 28th Street, Sioux City, IA 51105",
    phone: "712-279-6040",
    operatedBy: "Woodbury County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Woodbury County Jail sits inside the Law Enforcement Center in Sioux City, which was finished in 2024. It holds up to 498 people, both awaiting trial and serving sentences, along with federal prisoners kept under a contract with the U.S. Marshals Service. The jail front desk is open 8 to 11 a.m. and again from 12:30 p.m., until 3:30 p.m. Monday through Thursday and 3:15 p.m. on Friday.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.woodburycountyiowa.gov/sheriff/jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video, Monday through Friday, from 10 to 11 a.m. and from 12:30 to 3:15 p.m. Check in at Jail Administration between 9:45 and 10:25 a.m. for the morning block, or between noon and 2:40 p.m. for the afternoon. There are no visits on holidays. Someone who was recently arrested has to wait 90 days after a serious or aggravated misdemeanor arrest and one year after a felony arrest; after a simple misdemeanor, they can visit the next day.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.woodburycountyiowa.gov/sheriff/jail/"
      },
      {
        title: "Money and commissary",
        body: "Jail Administration no longer takes cash. Deposits go through the ATM in the Law Enforcement Center vestibule, open around the clock, or online through Inmate Canteen. Property from home is not accepted either; inmates buy what they need through their commissary account. New soft-cover religious books with a receipt are taken during front desk hours, and on Wednesdays you can drop off up to two new soft-cover books with a receipt. Bring ID to the Jail Administration window.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.woodburycountyiowa.gov/sheriff/jail/"
      },
      {
        title: "Phone and mail",
        body: "Inmate calls are collect through NCIC; set up an account by calling 1-800-943-2189. Personal mail goes to PO Box 591, Longview, TX 75606, where it is scanned for the inmate and then destroyed, photos included. Mail sent anywhere else is returned, and mail without a return name and address is destroyed. Verified attorneys send legal mail, marked as legal mail, to the inmate's name, Woodbury County Jail, PO Box 3083, Sioux City, IA 51102.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.woodburycountyiowa.gov/sheriff/jail/"
      },
      {
        title: "Bail and court records",
        body: "Call 712-279-6040 to confirm a bond amount and the conditions of release. A cash bond is posted with the Woodbury County Clerk of Court, Monday through Friday from 8 a.m. to 4:30 p.m., and at the jail after hours. Approved bondsmen are listed in the local yellow pages.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.woodburycountyiowa.gov/sheriff/jail/"
      },
      {
        title: "Public defender",
        body: "Sioux City has a State Public Defender adult office at 507 7th Street, Suite 300, Sioux City, IA 51101, phone (712) 279-0202. Its posted hours are Monday through Friday, 8:00 am to 4:30 pm.",
        sourceLabel: "Iowa State Public Defender: Sioux City Adult office",
        sourceUrl: "https://spd.iowa.gov/locations/sioux-city-adult-0"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Woodbury County Jail?",
        answer:
          "Video visits run Monday through Friday from 10 to 11 a.m. and 12:30 to 3:15 p.m. Check in at Jail Administration from 9:45 to 10:25 a.m. or noon to 2:40 p.m. No visits on holidays."
      },
      {
        question: "How do I put money on a Woodbury County inmate's account?",
        answer:
          "Use the ATM in the Law Enforcement Center vestibule, which is open 24/7, or deposit online through Inmate Canteen. Jail Administration does not take money."
      },
      {
        question: "Where do I send a letter to a Woodbury County inmate?",
        answer:
          "PO Box 591, Longview, TX 75606. The letter is scanned for the inmate and then destroyed, so do not send originals you want back. Include your name and return address."
      },
      {
        question: "How do I post bond in Woodbury County?",
        answer:
          "Call 712-279-6040 to confirm the amount. Pay a cash bond at the Clerk of Court on weekdays from 8 a.m. to 4:30 p.m., or at the jail after hours."
      }
    ]
  },
  "iowa/clinton-county": {
    facilityName: "Clinton County Jail",
    address: "241 Seventh Avenue North, Clinton, IA 52732",
    phone: "563-242-9211",
    operatedBy: "Clinton County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Clinton County Jail is in the Law Center on Seventh Avenue North in Clinton, the same building as the Sheriff's Office. The business office is open 8 a.m. to 4 p.m., Monday through Friday, and stays open over lunch.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.clintoncounty-ia.gov/sheriff/jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video and are recorded. They run Monday through Friday from 1 to 3:30 p.m., first come, first served, with no visits on holidays. An inmate has to be in general population first and gets two 30-minute visits a week. Create an account on inmatecanteen.com, then sign in at the lobby kiosk and pick the inmate. Adults need a valid state ID, children must come with a parent, grandparent, or legal guardian, and no more than four people can visit at once. Phones and other electronic devices stay in the car, and staff can end a visit over clothing they consider inappropriate. Anyone 17 or younger counts as a child visitor and needs no ID. The dress code bars muscle shirts, halter tops, bare midriffs, dresses, skirts, bathing suits, and shorts that end more than 3 inches above the knee.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://www.clintoncounty-ia.gov/sheriff/visitation/"
      },
      {
        title: "Money and commissary",
        body: "Staff do not take cash or personal checks. Put money on an inmate's account at the cashier machine in the Law Center lobby, which takes debit and credit cards and cash (no $1 bills) for a small fee, or online at inmatecanteen.com. The jail accepts only legal documents and up to five photos no larger than 3 by 5 inches, with no Polaroids; hygiene items are bought through commissary. Money in the account is released only for attorney fees, the inmate's own fines or bond, commissary, and work release payments.",
        sourceLabel: "Official inmate property page",
        sourceUrl: "https://www.clintoncounty-ia.gov/sheriff/inmate_property/"
      },
      {
        title: "Phone and mail",
        body: "Inmates make audio and video calls, texts, and email from tablets between 5 a.m. and 9:45 p.m., every day, and calls may be monitored. Calls are person to person only; three-way calls can cost an inmate phone privileges for good. Staff will not take messages for inmates, so write a letter instead. To block collect calls or sort out a billing problem, call 715-952-9622. Address mail to Clinton County Jail, the inmate's name, P.O. Box 2957, Clinton, IA 52733, with your full name and address on the envelope. Letters without a return address are sent back, and greeting cards larger than 6 by 9 inches go into the inmate's property until release.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.clintoncounty-ia.gov/sheriff/jail/"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge, warrant, or hold with its bond: cash only, cash or surety, or no bond. Call the Sheriff's Office at 563-242-9211 to confirm an amount and how to post it. An inmate can also have money from their own account released to post their own bond.",
        sourceLabel: "Official inmate money page",
        sourceUrl: "https://www.clintoncounty-ia.gov/sheriff/inmate_money/"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Clinton County Jail?",
        answer:
          "Video visits run Monday through Friday from 1 to 3:30 p.m., first come, first served, except holidays. You need an inmatecanteen.com account to sign in at the lobby kiosk, and each inmate gets two 30-minute visits a week."
      },
      {
        question: "How do I put money on a Clinton County inmate's account?",
        answer:
          "Use the cashier machine in the Law Center lobby, which takes cards and cash but not $1 bills, or deposit online at inmatecanteen.com. Staff do not accept cash or personal checks."
      },
      {
        question: "Where do I send a letter to a Clinton County inmate?",
        answer:
          "Clinton County Jail, the inmate's name, P.O. Box 2957, Clinton, IA 52733. Put your full name and return address on the envelope, or the letter is sent back."
      },
      {
        question: "How do I find out a bond amount in Clinton County?",
        answer:
          "The roster shows the bond listed for each charge or hold. Call the Sheriff's Office at 563-242-9211 to confirm it and ask how to post it."
      }
    ]
  },
  "iowa/ida-county": {
    facilityName: "Ida County Jail",
    address: "401 Moorehead Street, Ida Grove, IA 51445",
    phone: "712-364-3146",
    operatedBy: "Ida County Sheriff's Office",
    reviewedAt: "November 5, 2026",
    overview:
      "The Ida County Sheriff's Office runs a small county jail in Ida Grove. The office answers at 712-364-3146, and jail staff can be reached by email at jail@idacountysheriff.us.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.idacountysheriff.us/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits are Thursday afternoons from 2 to 4 p.m., with none when a holiday falls on Thursday. Any other day has to be cleared by the Sheriff or jail staff. Anyone held in the Ida County Jail in the last six months cannot visit. Clergy may visit Monday through Friday with 24 hours' notice.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.idacountysheriff.us/jail"
      },
      {
        title: "Money and commissary",
        body: "Add money to an inmate's commissary account online at mycarepack.com; the jail does not take cash. Orders are collected on Tuesdays and delivered that Friday. The Sheriff's Office can use money in the account to pay what the inmate owes it, such as housing, towing, or medical charges.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.idacountysheriff.us/jail"
      },
      {
        title: "Phone and mail",
        body: "Set up a collect-call account or buy phone cards through Reliance Telephone at reliancetelephone.com or 800-896-3201, which also handles texting and video calls. Mail goes to the inmate's name, Ida County Jail, 401 Moorehead Street, Ida Grove, IA 51445, and is inspected unless it is privileged. Books and magazines may be allowed but become jail property.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.idacountysheriff.us/jail"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call 712-364-3146 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.idacountysheriff.us/faqs"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Ida County Jail?",
        answer:
          "Visiting is on Thursday afternoons from 2 to 4 p.m., and there are no visits when a holiday lands on a Thursday. A visit on any other day must be cleared by the Sheriff or jail staff. People who were held in the Ida County Jail within the last six months cannot visit."
      },
      {
        question: "How do I put money on an Ida County inmate's account?",
        answer:
          "Deposits to the commissary account are made online through mycarepack; cash is not taken at the jail. Orders collected on Tuesdays are delivered that Friday. The Sheriff's Office can apply money in the account to what the inmate owes it, such as housing or medical charges."
      },
      {
        question: "Where do I send a letter to an Ida County inmate?",
        answer: "Inmate's name, Ida County Jail, 401 Moorehead Street, Ida Grove, IA 51445."
      },
      {
        question: "How do I post bond in Ida County?",
        answer:
          "There are no bond instructions on the Sheriff's site. To learn a bond amount and how to pay it, call the Sheriff's Office at 712-364-3146."
      }
    ]
  },
  "iowa/wapello-county": {
    facilityName: "Wapello County Jail",
    address: "330 W 2nd St, Ottumwa, IA 52501",
    phone: "641-684-4350",
    operatedBy: "Wapello County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Wapello County Sheriff's Office runs the 148-bed county jail in the joint Wapello County and City of Ottumwa Law Enforcement Center at 330 W 2nd St in Ottumwa. The jail answers at 641-684-4350 around the clock.",
    contactSourceLabel: "Official Sheriff and Jail page",
    contactSourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visits at the jail are Monday through Thursday, 6:30 to 9 p.m., by phone and video monitor in the jail lobby. You must be on the inmate's visitor list and bring a state photo ID; to get on the list, write the inmate a letter asking to be added. Each inmate gets 30 minutes of visits a week in total, and children must be supervised. Remote video visits run through Prodigy; Prodigy's number is 866-700-4545. Children under 3 do not have to be on the inmate's visitation list. For a remote video visit the inmate places the call; the other person gets a text message or an email with a link and has 2 minutes to join. The lobby ATM is open during regular business hours.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/jail/"
      },
      {
        title: "Money and commissary",
        body: "The jail does not take cash or personal checks, and nothing can be dropped off. Mail a money order or cashier's check to the inmate, send money by card through Smart Deposit (866-394-0490) or Western Union (800-634-3422), or use the kiosk in the jail lobby.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/faq/"
      },
      {
        title: "Phone and mail",
        body: "Inmate calls go through Prodigy and cost 30 cents a minute, or 15 cents a text message. Inmates pay from their commissary account, and family can add phone money at 866-797-5578 or online. To block calls from the jail, call the jail or Prodigy. The site does not list a separate mailing address; mail to the jail at 330 W 2nd St, Ottumwa, IA 52501, and call 641-684-4350 to confirm.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/jail/"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge, warrant, or hold with its bond, but the county site does not explain how to post bond. Call the jail at 641-684-4350 to ask.",
        sourceLabel: "Official Sheriff and Jail page",
        sourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/"
      },
      {
        title: "Victim notification",
        body: "The Sheriff's inmate page lists the VINE line at 1-888-742-8463, an automated system available 24 hours a day, seven days a week. Have the offender's name or offender number ready. Registered victims are called when the offender's status changes, every half hour for 24 hours or until the victim enters their PIN.",
        sourceLabel: "Wapello County Sheriff: Inmates & VINE",
        sourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/inmates/"
      },
      {
        title: "Getting property back",
        body: "Recovered property or evidence is returned by appointment only. Call 641-684-4350 and ask to speak with someone about property return; some property needs a court order before it can be released.",
        sourceLabel: "Wapello County Sheriff and Jail: FAQ",
        sourceUrl: "https://www.wapellocounty.org/sheriff_and_jail/faq/"
      },
      {
        title: "Public defender",
        body: "The State Public Defender's Ottumwa office is at 109 S. Court Street, Ottumwa, IA 52501. Its phone is (641) 682-0203, and its hours are 8:00 am to 4:30 pm on weekdays.",
        sourceLabel: "Iowa State Public Defender: Ottumwa office",
        sourceUrl: "https://spd.iowa.gov/locations/ottumwa-0"
      }
    ],
    faq: [
      {
        question: "When can I visit someone at the Wapello County Jail?",
        answer:
          "Monday through Thursday, 6:30 to 9 p.m., by video in the jail lobby. You must be on the inmate's visitor list and bring a state photo ID."
      },
      {
        question: "How do I put money on a Wapello County inmate's account?",
        answer:
          "Mail a money order or cashier's check, send money through Smart Deposit or Western Union, or use the lobby kiosk. Cash and personal checks are not accepted."
      },
      {
        question: "How much do inmate phone calls cost in Wapello County?",
        answer: "Calls through Prodigy cost 30 cents a minute, and text messages 15 cents each."
      },
      {
        question: "How do I find out about bond in Wapello County?",
        answer:
          "The roster shows each bond the portal lists. For how to post it, call the jail at 641-684-4350."
      }
    ]
  },
  "iowa/marshall-county": {
    facilityName: "Marshall County Jail",
    address: "2369 Jessup Avenue, Marshalltown, IA 50158",
    phone: "641-754-6380",
    operatedBy: "Marshall County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Marshall County Jail is a direct-supervision jail with 200 beds, opened in July 2000 on the former Marshall County Care Facility site in Marshalltown. The Sheriff's business office opens at 8 a.m., Monday through Friday. The site gives two closing times: 4:30 in the page footer and 4:20 p.m. in its FAQ.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.marshallcountysheriff.com/jail/",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video only, either from the jail lobby or remotely through the CIDNET system, which needs data bought by someone outside the jail. Every visitor has to be approved first by sending a copy of a state photo ID through the CIDNET public portal; approval can take 3 to 5 business days. Book a visit at least 24 hours ahead through the portal or by calling 641-754-6380. Visits run 1 to 9 p.m. daily, except during meals and other jail services, last up to 30 minutes, and are recorded. Children under 16 must be the inmate's child, stepchild, sibling, or grandchild, with proof, and come with a parent or legal guardian. A visitor aged 16 to 18 must be approved by their parent or legal guardian. A visitor may see only one inmate per visit. Visitors and anything they bring into the lobby can be searched, and refusing a search means being turned away.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.marshallcountysheriff.com/jail/"
      },
      {
        title: "Money and commissary",
        body: "Commissary orders go out once a week. Money for an inmate's commissary account can be put in the kiosk in the front lobby, which takes cash, Mastercard, and Visa, or deposited online at jailatm.com. Visitors may not bring packages or parcels into the jail building.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.marshallcountysheriff.com/jail/"
      },
      {
        title: "Phone and mail",
        body: "Staff will not pass on messages to inmates; the Sheriff's Office suggests writing the inmate a letter instead. The Sheriff's site lists its address as 2369 Jessup Ave., Marshalltown, Iowa 50158. It does not label a separate address for inmate mail or post mail rules. To get a notice when someone is moved or released, register with the Iowa VINELink network. While the person is in custody, the link to the VINE notification system is on their record in the jail portal.",
        sourceLabel: "Official FAQ",
        sourceUrl: "https://www.marshallcountysheriff.com/faq/"
      },
      {
        title: "Bail and court records",
        body: "The jail portal lists each charge, warrant, or hold with its bond: cash only, cash or surety, cash in the defendant's name only, or no bond. Call the jail at 641-754-6380 to confirm an amount and how to post it.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.marshallcountysheriff.com/jail/"
      },
      {
        title: "Public defender",
        body: "For the State Public Defender in Marshalltown, call (641) 752-0083 or go to 202 W. State Street, Marshalltown, IA 50158. The office is open 8:00 am to 4:30 pm, Monday through Friday.",
        sourceLabel: "Iowa State Public Defender: Marshalltown office",
        sourceUrl: "https://spd.iowa.gov/locations/marshalltown-0"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Marshall County Jail?",
        answer:
          "Get approved first by sending a copy of your state photo ID through the CIDNET public portal, which can take 3 to 5 business days. Then book a video visit at least 24 hours ahead online or at 641-754-6380. Visits run 1 to 9 p.m. daily and last up to 30 minutes."
      },
      {
        question: "How do I put money on a Marshall County inmate's account?",
        answer:
          "Use the kiosk in the jail's front lobby, which takes cash, Mastercard, and Visa, or deposit online at jailatm.com. Commissary orders go out once a week."
      },
      {
        question: "Can I leave a message for a Marshall County inmate?",
        answer:
          "No. Staff do not pass on messages, so write the inmate a letter. The only address on the Sheriff's site is 2369 Jessup Ave., Marshalltown, Iowa 50158; no inmate mail rules are posted."
      },
      {
        question: "How do I find out a bond amount in Marshall County?",
        answer:
          "The roster shows the bond listed for each charge or hold. Call the jail at 641-754-6380 to confirm it and ask how to post it."
      }
    ]
  },
  "arkansas/jefferson-county": {
    facilityName: 'W.C. "Dub" Brassell Adult Detention Center',
    address: "300 East 2nd Avenue, Pine Bluff, AR 71601",
    phone: "870-541-1921",
    operatedBy: "Jefferson County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Jefferson County Sheriff's Office runs the W.C. \"Dub\" Brassell Adult Detention Center in Pine Bluff, a 300-bed jail that opened in 2007. The booking desk is at 870-541-1921 and jail administration at 870-541-4620. The Sheriff's Office FAQ covers video visits, commissary deposits, and bonds.",
    contactSourceLabel: "Official Jefferson County jail page",
    contactSourceUrl: "https://www.jeffcoso.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "Family visits are by video through HomeWAV, seven days a week from 8 to 10 a.m. and 1 to 3 p.m., from home or at the detention center. The HomeWAV account has to be set up before you arrive; it cannot be created at the jail. Setup costs $1.00 and visits $0.50 a minute, and HomeWAV support is at 1-877-241-7559. Family members may not accompany clergy on a visit. Requests for special visits are decided case by case by the sheriff.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.jeffcoso.org/faq"
      },
      {
        title: "Money and commissary",
        body: "There are three ways to add money to a detainee's commissary account: the lobby kiosk at the detention center (cash or debit/credit card), TigerDeposits.com, or a money order mailed with the detainee's first and last name to 300 East 2nd Avenue, Pine Bluff, AR 71601.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.jeffcoso.org/faq"
      },
      {
        title: "Phone and mail",
        body: "Video visits run through HomeWAV monitors in each housing pod; once your account is set up, the detainee's name shows on the pod monitor, so there is no need to call the jail to have a deputy notify them. Money orders are mailed to 300 East 2nd Avenue, Pine Bluff, AR 71601. The Sheriff's Office does not post separate letter rules, so call jail administration at 870-541-4620 before mailing anything else. The Sheriff's Office main line, 870-541-5351, is answered 24 hours.",
        sourceLabel: "Official Jefferson County jail page",
        sourceUrl: "https://www.jeffcoso.org/jail"
      },
      {
        title: "Bail and court records",
        body: 'Most warrants carry a bond set by the court; "No Bond" warrants mean the person stays in custody until seeing a judge. The Sheriff\'s Office lists cash bonds, surety bonds from a licensed bail bond company, and other court-authorized forms of release as ways to meet a bond. Release on recognizance and property bonds are subject to legal requirements, according to the FAQ.',
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.jeffcoso.org/faq"
      },
      {
        title: "Juvenile detention visits",
        body: "Juveniles are held at the Jack Jones Juvenile Justice Center, and its jail administrator's office is at 870-541-8502. General visits there are on weekends only: non-contact visits on Saturday and contact visits on Sunday, both from 2 to 4 p.m. A visit lasts 20 minutes in total, shared by everyone in the session, and no general visits are allowed during a juvenile's first 24 hours in detention. Legal guardians must bring documents showing their guardianship, and juveniles cannot receive incoming phone calls.",
        sourceLabel: "Jefferson County Sheriff's Office: Jail",
        sourceUrl: "https://www.jeffcoso.org/jail"
      },
      {
        title: "Posting bond and paying tickets",
        body: "The Sheriff's Office ticket page says a person who needs to post bond may speak with the person in Dispatch. A ticket received in Jefferson County can be paid online with a credit card at Jeffersoncotix.com.",
        sourceLabel: "Jefferson County Sheriff's Office: Pay Tickets Online",
        sourceUrl: "https://www.jeffcoso.org/pay-tickets"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Jefferson County Jail?",
        answer:
          "Family visits are by HomeWAV video, every day from 8 to 10 a.m. and 1 to 3 p.m. Set up the account at HomeWAV before you go; it costs $1.00 to open and $0.50 a minute. Attorneys may visit any day, preferably during business hours, and clergy may visit for up to 30 minutes during business hours."
      },
      {
        question: "How do I put money on an inmate's account in Jefferson County?",
        answer:
          "Use the kiosk in the detention center lobby (cash or card), deposit online at TigerDeposits.com, or mail a money order with the detainee's first and last name to 300 East 2nd Avenue, Pine Bluff, AR 71601."
      },
      {
        question: "What is the address of the Jefferson County jail in Pine Bluff?",
        answer:
          'The W.C. "Dub" Brassell Adult Detention Center is at 300 East 2nd Avenue, Pine Bluff, AR 71601. Call booking at 870-541-1921 or jail administration at 870-541-4620.'
      },
      {
        question: "How do I post bail at Jefferson County Jail?",
        answer:
          'Bring the bond amount in cash or use a licensed bail bonding company; the Sheriff\'s Office FAQ says release on recognizance and property bonds are subject to legal requirements. Call booking at 870-541-1921 to confirm the bond amount first. A "No Bond" warrant means the person must see a judge before release.'
      }
    ]
  },
  "arkansas/logan-county": {
    facilityName: "Logan County Detention Center",
    address: "201 South Lowder Street, Paris, AR 72855",
    phone: "479-963-3271, ext. 1",
    operatedBy: "Logan County Sheriff's Office",
    reviewedAt: "October 4, 2026",
    overview:
      "The Logan County Sheriff's Office runs a 100-bed detention center in Paris, built in 2019 to replace a 33-bed jail. Logan County has two county seats, Paris and Booneville; most people arrested in the county are booked here, and much of the Paris court docket is heard in a courtroom inside the building.",
    contactSourceLabel: "Official detention center inmate information",
    contactSourceUrl: "https://www.loganso.com/detention-center-inmate-information",
    sections: [
      {
        title: "Visitation",
        body: "Visits are on Wednesdays and Sundays from 1 to 5 p.m. They are not in person: visitors use video kiosks in a room off the front lobby. The inmate schedules the visit from the cellblock kiosk, so the jail cannot book it for you; call 479-963-3271, ext. 1, on the morning of the visit to confirm you are on the list. Visits usually last 10 to 15 minutes.",
        sourceLabel: "Official detention center inmate information",
        sourceUrl: "https://www.loganso.com/detention-center-inmate-information"
      },
      {
        title: "Money and commissary",
        body: "Money is added to an inmate's account through City Tele-Coin, the same service used for at-home video visits. The jail does not accept items for inmates except prescription medication and prescription glasses; no clothing, food, or books.",
        sourceLabel: "Official detention center inmate information",
        sourceUrl: "https://www.loganso.com/detention-center-inmate-information"
      },
      {
        title: "Phone and mail",
        body: "At-home video visits are set up through a City Tele-Coin account. The detention center is at 201 South Lowder Street, Paris, AR 72855. Staff check incoming mail; contraband found in it is seized, and sending contraband into a jail is a Class C felony that the Sheriff's Office investigates.",
        sourceLabel: "Official detention center inmate information",
        sourceUrl: "https://www.loganso.com/detention-center-inmate-information"
      },
      {
        title: "Bail and court records",
        body: "Bonding out and release pickups use the door at the back of the building, next to the sally port; drive around to the right to reach the front lobby instead. For felony cases, the Circuit Clerk is at 479-963-2164 in Paris and 479-675-2894 in Booneville. District Court usually sits Tuesdays in Paris (clerk 479-963-3792) and Thursdays in Booneville (clerk 479-675-4929).",
        sourceLabel: "Official court information page",
        sourceUrl: "https://www.loganso.com/court-information"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Logan County Jail?",
        answer:
          "Wednesdays and Sundays, 1 to 5 p.m., by video kiosk in a room off the front lobby of the detention center in Paris. The inmate schedules the visit, not the jail. Call 479-963-3271, ext. 1, that morning to confirm you are on the list."
      },
      {
        question: "How do I put money on an inmate's account in Logan County?",
        answer:
          "Use City Tele-Coin, the service the Sheriff's Office links for inmate accounts and video visits. The jail does not accept dropped-off items other than prescription medication and prescription glasses."
      },
      {
        question: "Where is the Logan County jail?",
        answer:
          "The Logan County Sheriff's Office and Detention Center is at 201 South Lowder Street in Paris. Visitors park in front and use the lobby doors; people bonding out or being picked up use the release door at the back of the building."
      },
      {
        question: "Who do I call about a Logan County court case?",
        answer:
          "For felony cases, call the Circuit Clerk at 479-963-2164 (Paris) or 479-675-2894 (Booneville). For misdemeanors and traffic cases, call the District Court clerk at 479-963-3792 (Paris) or 479-675-4929 (Booneville)."
      }
    ]
  },
  "arkansas/greene-county": {
    facilityName: "Greene County Detention Center",
    address: "1809 N Rockingchair Road, Paragould, AR 72450",
    phone: "870-239-6334",
    operatedBy: "Greene County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Greene County Sheriff's Office runs the detention center in Paragould, which can hold up to 456 people and averages about 350. Video visits, messages, and deposits go through JailATM, and the Sheriff's Office lists separate addresses for regular mail, legal mail, and money orders.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.greenesoar.gov/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through JailATM (TechFriends), which also handles messages and photos. Create the account at jailatm.com; for problems with the service call JailATM at 870-627-5476. For other questions, call the detention center at 870-239-6334.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.greenesoar.gov/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Commissary is provided by Keefe, and money can be deposited through jailatm.com. Money orders go by mail to Financial Director, 1809 North Rockingchair, Paragould, AR 72450, and must be labeled as a money order. Property and money release is Friday through Sunday, 1 to 4 p.m., with a valid photo ID and a release form signed by the inmate.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.greenesoar.gov/detention-center"
      },
      {
        title: "Phone and mail",
        body: 'Correct Solutions Group runs the inmate phones. Regular mail goes to 500 Amity Road Suite 5B PMB 53, Conway, AR 72032. Legal mail comes from an attorney to 1809 North Rockingchair, Paragould, AR 72450, stamped "Legal Mail"; mail that needs a notary goes to Notary at the same address.',
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.greenesoar.gov/detention-center"
      },
      {
        title: "Bail and court records",
        body: "Cash bonds can be paid at the Sheriff's Office at any time through dispatch, or online through the county's CIS Arkansas payment page, and carry a 10% Arkansas bond fee that is not refunded. Misdemeanor fines are paid at the courthouse, Monday through Friday, 8:30 a.m. to 4:30 p.m. Bond amounts and court dates also appear on the official roster.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.greenesoar.gov/faqs"
      },
      {
        title: "District Court fines",
        body: "The Greene County District Court clerk's office, at 870-239-7507, takes fine payments by money order, cashier's check or debit card, and its page notes a 4.7% processing fee. Fines can also be paid online at myfinepayment.com or by phone at 877-591-8768. The office does not accept cash or personal checks at this time.",
        sourceLabel: "Greene County: District Clerk",
        sourceUrl: "https://greenecounty.arkansas.gov/district-clerk/"
      },
      {
        title: "Public defender",
        body: "The Greene County Public Defender's Office represents people who cannot afford a private lawyer. The county lists its office hours as Monday through Friday, 8:00 a.m. to 2:00 p.m. The county page shows two different phone numbers for the office, so none is given here.",
        sourceLabel: "Greene County: Public Defender",
        sourceUrl: "https://greenecounty.arkansas.gov/public-defender/"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at Greene County Jail?",
        answer:
          "Visits are by video through JailATM. Set up an account at jailatm.com; JailATM's help line is 870-627-5476. The same account handles messages and photos."
      },
      {
        question: "How do I put money on an inmate's account in Greene County?",
        answer:
          'Deposit through jailatm.com, or mail a money order labeled "money order" to Financial Director, 1809 North Rockingchair, Paragould, AR 72450.'
      },
      {
        question: "What is the mailing address for Greene County Detention Center?",
        answer:
          'Regular mail goes to 500 Amity Road Suite 5B PMB 53, Conway, AR 72032, not to the jail. Only legal mail from an attorney, stamped "Legal Mail," goes directly to 1809 North Rockingchair, Paragould, AR 72450.'
      },
      {
        question: "How do I pay a cash bond in Greene County?",
        answer:
          "Pay at the Sheriff's Office in Paragould at any hour through dispatch, or online through the CIS Arkansas payment page for the Greene County Sheriff. Cash bonds carry a 10% Arkansas bond fee that is not refunded."
      }
    ]
  },
  "arkansas/cleburne-county": {
    facilityName: "Cleburne County Detention Center",
    address: "914 South 9th Street, Heber Springs, AR 72543",
    phone: "501-362-2596",
    operatedBy: "Cleburne County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cleburne County Sheriff's Office runs a 70-bed detention center in Heber Springs. It holds only men on a long-term basis; women held long term are housed at the White County Jail in Searcy, and the jail does not house juveniles.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.cleburnearso.gov/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "There are no in-person visits. Family and friends visit by video, seven days a week from 7 a.m. to 10 p.m., from any internet device or from the kiosk in the jail lobby. Video visits and e-messages are set up at jailatm.com.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.cleburnearso.gov/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Cash can be left at the front counter for an inmate's commissary account (the Sheriff's Office FAQ also lists money orders), or deposited at the kiosk in the jail lobby. Inmates use the account for phone cards, underwear, socks, and commissary items. The jail does not accept food or clothing from outside.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.cleburnearso.gov/detention-center"
      },
      {
        title: "Phone and mail",
        body: "Personal mail is sent through jailatm.com or mailed to JailATM.com - Cleburne County Jail, with the inmate's ID and full name, 500 Amity Road, Ste 5B, PMB 53, Conway, AR 72032. It is scanned and delivered on a kiosk or tablet, and the original is destroyed. Legal and commercial mail still goes to the jail in Heber Springs.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.cleburnearso.gov/detention-center"
      },
      {
        title: "Bail and court records",
        body: "Judges set the bond amount and the sheriff decides whether a bond is sufficient. Bond can be posted in full in cash or through a licensed bail bonding company; the Cleburne County Sheriff's Office does not accept so-called sheriff's bonds. A bonding company's fee is not refunded and does not count toward fines, costs or restitution the court orders later. The FAQ says release on a person's own recognizance is rarely authorized for anything but very minor offenses. It also describes Rule 5.2 pretrial release, which is left to the Sheriff for misdemeanors and requires a recommendation from the Prosecuting Attorney for felonies.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.cleburnearso.gov/faqs"
      },
      {
        title: "Weekend visits listed on the FAQ page",
        body: "The Sheriff's Office FAQ page gives a different visiting rule from the detention center page. It lists visits on Saturday and Sunday from 9 a.m. to 4 p.m., 20 minutes long, for people who are on the inmate's visitation list and show ID. Under that rule, visitors for inmates with last names A-M contact the jail on Thursday to arrange a Saturday visit, and visitors for N-Z contact it on Friday for Sunday, between 7:30 a.m. and 7:30 p.m. Both pages are live and they disagree: the detention center page says the jail offers no in-person visits and that all visits go through the kiosk system.",
        sourceLabel: "Cleburne County Sheriff: FAQs",
        sourceUrl: "https://www.cleburnearso.gov/faqs"
      },
      {
        title: "Medical co-pays and inmate work",
        body: "Inmates pay a co-pay for doctor, nurse and dentist visits, and they pay for their own medication and prescriptions. A family member can bring an inmate's medication to the detention center in its original bottle with a prescription that has not expired. Some inmates are allowed to work for the City of Heber Springs and Cleburne County to pay their fines and court costs.",
        sourceLabel: "Cleburne County Sheriff: Detention Center",
        sourceUrl: "https://www.cleburnearso.gov/detention-center"
      },
      {
        title: "District Court",
        body: "Cleburne County District Court is at 922 S 9th Street, Heber Springs, Arkansas 72543. The office phone is 501-362-6585, and office hours are Monday through Friday, 8:30 a.m. to 4:30 p.m. The county page links a yearly court calendar but does not list arraignment days.",
        sourceLabel: "Cleburne County: District Judge",
        sourceUrl: "https://www.cleburnecountyar.com/district-judge"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Cleburne County Jail?",
        answer:
          "Video visits run seven days a week, 7 a.m. to 10 p.m., from home or from the kiosk in the jail lobby. There are no face-to-face visits. Set up the account at jailatm.com."
      },
      {
        question: "How do I put money on an inmate's account in Cleburne County?",
        answer:
          "Leave cash at the front counter of the detention center at 914 South 9th Street in Heber Springs, or use the deposit kiosk in the jail lobby."
      },
      {
        question: "What is the mailing address for Cleburne County Jail?",
        answer:
          "Send personal mail to JailATM.com - Cleburne County Jail, the inmate's ID and full name, 500 Amity Road, Ste 5B, PMB 53, Conway, AR 72032, or send it electronically at jailatm.com. Legal and commercial mail goes directly to the jail."
      },
      {
        question: "Are women held at the Cleburne County jail?",
        answer:
          "Only for a short time. The Cleburne County Detention Center holds men long term; women held long term are housed at the White County Jail in Searcy."
      }
    ]
  },
  "arkansas/sharp-county": {
    facilityName: "Sharp County Detention Center",
    address: "84 Arnhart Street, Ash Flat, AR 72513",
    phone: "870-994-7329",
    operatedBy: "Sharp County Sheriff's Office",
    reviewedAt: "October 14, 2026",
    overview:
      "The Sharp County Detention Center sits directly behind the county courthouse on Arnhart Street in Ash Flat. About 1,100 people were booked there last year, and it holds about 72 on an average day. Ten full-time and four part-time officers staff the jail, and medical staff handle inmates' health care.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.sharpcountysheriff.com/jail",
    sections: [
      {
        title: "Visitation",
        body: "Visits take place in the Sheriff's Office lobby, Monday through Friday from 8 a.m. to 4 p.m., except holidays, and have to be scheduled at least 24 hours ahead. Every inmate gets one free kiosk visit a week. Visitors and their vehicles can be searched while on the property, and passing prohibited items to an inmate is a felony.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.sharpcountysheriff.com/jail"
      },
      {
        title: "Money and commissary",
        body: "Deposits for an inmate's commissary account have to be cash, a cashier's check, or an approved money order. The money goes into the inmate trust fund, and any balance left is paid out by check at release. Food, hygiene items, and clothing can also be ordered for an inmate through Tiger Commissary by choosing the Sharp County Detention Center. Current prescription medicine is accepted only in its original bottle with the directions on it.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.sharpcountysheriff.com/jail"
      },
      {
        title: "Phone and mail",
        body: "Write to the inmate by name, c/o Sharp County Detention Center, P.O. Box 157, Ash Flat, AR 72513. Phone calls, video calls, messages, and movies go through NCIC Inmate Communications; the family sets up the account at ncic.com.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.sharpcountysheriff.com/jail"
      },
      {
        title: "Bail and court records",
        body: "Most warrants carry a bond set by the court, and it has to be posted before release; on a \"No Bond\" warrant the person stays in until seeing a judge. The Sheriff's Office takes cash or a surety bond from a licensed bail bonding company, and generally does not accept own-recognizance or property bonds. Traffic tickets are paid at the District Court Clerk's Office next to the jail, weekdays 8 a.m. to 4 p.m., or by mail to P.O. Box 2, Ash Flat, AR 72513.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.sharpcountysheriff.com/faq"
      }
    ],
    faq: [
      {
        question: "What are the visiting hours at Sharp County Jail?",
        answer:
          "Monday through Friday, 8 a.m. to 4 p.m., except holidays, in the Sheriff's Office lobby in Ash Flat. Schedule the visit at least 24 hours ahead. Each inmate also gets one free kiosk visit a week."
      },
      {
        question: "How do I put money on an inmate's account in Sharp County?",
        answer:
          "Bring cash, a cashier's check, or an approved money order to the detention center at 84 Arnhart Street. To order food, hygiene items, or clothing instead, use Tiger Commissary and pick the Sharp County Detention Center."
      },
      {
        question: "What is the mailing address for Sharp County Jail?",
        answer:
          "Inmate's name, c/o Sharp County Detention Center, P.O. Box 157, Ash Flat, AR 72513."
      },
      {
        question: "What kind of bond does the Sharp County Sheriff accept?",
        answer:
          'Cash, or a surety bond written by a licensed bail bonding company. The Sheriff\'s Office generally does not accept own-recognizance or property bonds, and a "No Bond" warrant means waiting to see a judge.'
      }
    ]
  },
  "arkansas/izard-county": {
    facilityName: "Izard County Detention Facility",
    address: "300 Circle Drive, Melbourne, AR 72556",
    phone: "870-368-4203",
    operatedBy: "Izard County Sheriff's Department",
    reviewedAt: "October 19, 2026",
    overview:
      "The Izard County Detention Facility and Dispatch Center at 300 Circle Drive in Melbourne opened in 2003 and also houses the Sheriff's Department and the District Clerk. The jail holds up to 34 inmates plus four state Act 309 inmates, separated by sex and by violent or non-violent charges. People are held there until they post bond or are sentenced, and those sentenced to the Arkansas Department of Correction wait there for a bed.",
    contactSourceLabel: "Official detention and dispatch page",
    contactSourceUrl: "https://www.izardcountysheriff.org/detention-dispatch-center",
    sections: [
      {
        title: "Visitation",
        body: "Visiting is on Sunday from 8 a.m. to 4 p.m., by appointment only. Call 870-368-4203 by 5 p.m. on Wednesday to book. Each inmate gets one 15-minute visit with up to four visitors, and every visitor needs a valid photo ID, such as an Arkansas driver's license or ID card. Property is not released during visiting hours.",
        sourceLabel: "Official detention and dispatch page",
        sourceUrl: "https://www.izardcountysheriff.org/detention-dispatch-center"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's Department does not post how to put money on an inmate's account. Call the jail at 870-368-4203 before sending or dropping off money.",
        sourceLabel: "Official detention and dispatch page",
        sourceUrl: "https://www.izardcountysheriff.org/detention-dispatch-center"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's Department does not post mail or phone rules for inmates. For questions about an inmate's property or anything else at the jail, call 870-368-4203 and ask for the jail.",
        sourceLabel: "Official detention and dispatch page",
        sourceUrl: "https://www.izardcountysheriff.org/detention-dispatch-center"
      },
      {
        title: "Bail and court records",
        body: "The roster shows the bond listed for each booking, but the Sheriff's Department does not post how bonds are paid. Call 870-368-4203 to confirm the amount and how to post it.",
        sourceLabel: "Official inmate roster",
        sourceUrl: "https://www.izardcountysheriff.org/roster-choose"
      }
    ],
    faq: [
      {
        question: "When can I visit an inmate at the Izard County jail?",
        answer:
          "Sunday from 8 a.m. to 4 p.m., by appointment only. Call 870-368-4203 by 5 p.m. on Wednesday to book a visit."
      },
      {
        question: "How long is a visit at the Izard County jail?",
        answer:
          "One 15-minute visit per inmate, with up to four visitors. Every visitor needs a valid photo ID."
      },
      {
        question: "Where is the Izard County jail?",
        answer:
          "At the Izard County Detention Facility and Dispatch Center, 300 Circle Drive, Melbourne, AR 72556. The phone number is 870-368-4203."
      },
      {
        question: "How do I find out an inmate's bond in Izard County?",
        answer:
          "The bond for each booking is shown on the roster. Call the Sheriff's Department at 870-368-4203 to confirm it and ask how to post it."
      }
    ]
  },
  "arkansas/poinsett-county": {
    facilityName: "Poinsett County Detention Center",
    address: "1500 Justice Drive, Harrisburg, AR 72432",
    phone: "870-578-2116",
    operatedBy: "Poinsett County Sheriff's Office",
    reviewedAt: "November 5, 2026",
    overview:
      "The Poinsett County Sheriff's Office runs the detention center in Harrisburg. It holds people awaiting trial, people arrested on warrants, people serving county or city sentences, and people waiting for a state prison bed or held for other agencies. The Sheriff's Office answers at 870-578-2116; office hours are 8:30 a.m. to 4:30 p.m. on weekdays.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.poinsettsheriffar.gov/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's Office does not post visiting rules or hours online. Call 870-578-2116 before you go to ask how and when visits work.",
        sourceLabel: "Official detention center FAQ",
        sourceUrl: "https://www.poinsettsheriffar.gov/detention-center-faqs"
      },
      {
        title: "Money and commissary",
        body: "Add money online at csgpay.com or at the kiosk in the front lobby of the detention center; you need facility ID 24082 and the inmate's ID number. Money can go on the phone account or the commissary account. Food commissary packages can be sent through Tiger Commissary. Only medications, Bibles, and eyeglasses or contacts can be dropped off.",
        sourceLabel: "Official detention center FAQ",
        sourceUrl: "https://www.poinsettsheriffar.gov/detention-center-faqs"
      },
      {
        title: "Phone and mail",
        body: "Personal mail is scanned by Smart Communications and shown to inmates on the kiosks. Send it to Smart Communications / Poinsett County Detention Center, the inmate's name and booking or ID number, PO Box 9201, Seminole, FL 33775-9201. Inappropriate content is rejected. Up to two softback books can be mailed to the inmate at 1500 Justice Drive, Harrisburg, AR 72432.",
        sourceLabel: "Official detention center FAQ",
        sourceUrl: "https://www.poinsettsheriffar.gov/detention-center-faqs"
      },
      {
        title: "Bail and court records",
        body: "The site does not explain how to post bond. Call 870-578-2116 to ask about a bond amount and how to pay it.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.poinsettsheriffar.gov/detention-center"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Poinsett County Detention Center?",
        answer:
          "Visiting hours and rules are not on the Sheriff's website. Call the Sheriff's Office at 870-578-2116 before you go; office hours are 8:30 a.m. to 4:30 p.m. on weekdays. Only medications, Bibles, and eyeglasses or contacts can be dropped off for an inmate."
      },
      {
        question: "How do I put money on a Poinsett County inmate's account?",
        answer:
          "Use csgpay.com or the lobby kiosk with facility ID 24082 and the inmate's ID number."
      },
      {
        question: "Where do I send a letter to a Poinsett County inmate?",
        answer:
          "Smart Communications / Poinsett County Detention Center, inmate's name and ID number, PO Box 9201, Seminole, FL 33775-9201."
      },
      {
        question: "How do I post bond in Poinsett County?",
        answer:
          "How bond is paid has not been posted by the Sheriff's Office. Ask at 870-578-2116 for the bond amount and the way to pay it. Office hours there are 8:30 a.m. to 4:30 p.m. on weekdays."
      }
    ]
  },
  "arkansas/carroll-county": {
    facilityName: "Carroll County Detention Center",
    address: "205 Hailey Road, Berryville, AR 72616",
    phone: "870-423-2901",
    operatedBy: "Carroll County Sheriff's Office",
    reviewedAt: "November 1, 2026",
    overview:
      "The Carroll County Sheriff's Office and its jail share a building off Highway 62 on Hailey Road in Berryville. Call 870-423-2901 around the clock and press 1 for the jail; administrative hours are 8 a.m. to 4:30 p.m. on weekdays. The jail's email is jail@carrollcountysheriff.net.",
    contactSourceLabel: "Official FAQ page",
    contactSourceUrl: "https://www.carrollcountysheriffar.gov/frequently-asked-questions",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video through Smart Communications. Set up an account on the Smart Communications website to schedule a video visit with an inmate.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.carrollcountysheriffar.gov/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Add money online with a card through Tiger Commissary, or use the kiosk in the Sheriff's Office lobby, which takes cash and cards. The window also takes cash or money orders during regular business hours, but not on weekends or holidays. Family can order food, clothes, and other items for an inmate through Tiger Commissary.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.carrollcountysheriffar.gov/detention-center"
      },
      {
        title: "Phone and mail",
        body: "Inmate phone calls are paid for through a Smart Communications account. Letters do not go to the jail: address them to Smart Communications, Carroll County Detention Center, the inmate's name and booking number, P.O. Box 9119, Seminole, Florida 33775-9119. The booking number is on the inmate roster.",
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.carrollcountysheriffar.gov/frequently-asked-questions"
      },
      {
        title: "Bail and court records",
        body: 'Most warrants carry a bond set by the court; on a "No Bond" warrant the person stays in custody until seeing a judge. The Sheriff\'s Office takes cash or a surety bond from a licensed bail bonding company, and generally does not accept release on own recognizance or a property bond. Call 870-423-2901 for warrant and bond information.',
        sourceLabel: "Official FAQ page",
        sourceUrl: "https://www.carrollcountysheriffar.gov/frequently-asked-questions"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Carroll County Detention Center?",
        answer: "Visits are by video. Set up a Smart Communications account to schedule one."
      },
      {
        question: "How do I put money on a Carroll County inmate's account?",
        answer:
          "Deposit online through Tiger Commissary, use the lobby kiosk, or bring cash or a money order to the window during business hours."
      },
      {
        question: "Where do I send a letter to a Carroll County inmate?",
        answer:
          "Smart Communications, Carroll County Detention Center, inmate's name and booking number, P.O. Box 9119, Seminole, Florida 33775-9119."
      },
      {
        question: "How is bond posted in Carroll County?",
        answer:
          "The Sheriff's Office takes cash or a surety bond from a licensed bail bonding company. Call 870-423-2901 for details."
      }
    ]
  },
  "arkansas/cross-county": {
    facilityName: "Cross County Jail and Detention Center",
    address: "1600 South Falls Blvd, Wynne, AR 72396",
    phone: "870-238-5700",
    operatedBy: "Cross County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Cross County Sheriff's Office runs the county jail and detention center in Wynne, with 14 jailers and 10 dispatcher/matrons under Jail Administrator L.N. Hagler. Men are housed by security risk, women separately, and there are isolation and holding cells. The jail holds people awaiting trial, people serving sentences, and people waiting for transport to the Arkansas Department of Corrections. The Sheriff's Office is at 1600 South Falls Blvd in Wynne, and its non-emergency line, 870-238-5700, is answered 24 hours a day.",
    contactSourceLabel: "Official jail page",
    contactSourceUrl: "https://www.crosscountysheriff.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's Office does not post visiting hours or rules. Call 870-238-5700 before you go to ask whether and when you can visit.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.crosscountysheriff.org/jail"
      },
      {
        title: "Money and commissary",
        body: "Money for an inmate's account and commissary orders go through City Tele Coin (citytelecoin.com), the service the jail page points to.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.crosscountysheriff.org/jail"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's Office does not post mail or phone rules for inmates. Call 870-238-5700 before sending anything to the jail.",
        sourceLabel: "Official jail page",
        sourceUrl: "https://www.crosscountysheriff.org/jail"
      },
      {
        title: "Bail and court records",
        body: "Most warrants carry a bond set by the court, which has to be posted before release. The Sheriff's Office takes cash or a surety bond from a licensed bail bonding company; it does not accept release on own recognizance or property bonds. Someone held on a no-bond warrant stays in jail until they see a judge. The roster does not show bond amounts, so call 870-238-5700 to ask.",
        sourceLabel: "Official frequently asked questions",
        sourceUrl: "https://www.crosscountysheriff.org/frequently-asked-questions"
      },
      {
        title: "District Court in Wynne",
        body: "Wynne District Court sits in the Cross County District Courtroom on Tuesday at 9:00 AM and 1:00 PM and on Thursday at 9:00 AM. Fines can be paid in person, by mail to District Court, 205 Mississippi Street, Wynne, AR 72396, by phone at 1-877-591-8768, or online at myfinepayment.com. Anyone who does not pay a fine has to be in court on the date printed on the citation. The court office answers 870-238-9171 and is open 8:00 AM to 5:00 PM Monday through Thursday and 8:00 AM to 12:00 PM on Friday.",
        sourceLabel: "City of Wynne: District Court",
        sourceUrl: "https://www.cityofwynne.gov/district-court"
      }
    ],
    faq: [
      {
        question: "Where is the Cross County jail?",
        answer:
          "In Wynne. The Cross County Sheriff's Office is at 1600 South Falls Blvd, Wynne, AR 72396, and its non-emergency line, 870-238-5700, is answered 24 hours a day."
      },
      {
        question: "How do I put money on a Cross County inmate's account?",
        answer:
          "Through City Tele Coin, which handles both account deposits and commissary orders for the jail."
      },
      {
        question: "How is bail posted in Cross County?",
        answer:
          "With cash or a surety bond from a licensed bail bonding company. The Sheriff's Office does not take property bonds or release on own recognizance."
      },
      {
        question: "Can I visit an inmate at the Cross County jail?",
        answer:
          "The Sheriff's Office does not post visiting rules. Call 870-238-5700 to ask before you go."
      }
    ]
  },
  "arkansas/lonoke-county": {
    facilityName: "Lonoke County Jail",
    address: "440 Dee Dee Lane, Lonoke, AR 72086",
    phone: "501-676-6494",
    operatedBy: "Lonoke County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Lonoke County Jail is at 440 Dee Dee Lane in Lonoke, run by the Sheriff's Office. It holds people awaiting trial, people serving sentences, and people waiting for transport to the Arkansas Department of Corrections, with separate housing for men by security level, for women, and for isolation. The jail's number is 501-676-6494; the Sheriff's Office answers 501-676-3001 around the clock.",
    contactSourceLabel: "Official Detention page",
    contactSourceUrl: "https://www.lonokeso.org/styled-2/Detention.html",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through the jail's kiosk system; there are no in-person visits. Visits are set up through Smart Jail (smartjail.com), which also handles emails and photos sent to inmates.",
        sourceLabel: "Official Detention page",
        sourceUrl: "https://www.lonokeso.org/styled-2/Detention.html"
      },
      {
        title: "Money and commissary",
        body: "Money for an inmate's account can be deposited through City Tele Coin (citytelecoin.com) or at the kiosk in the jail lobby, which takes cash and credit cards. Hygiene items, food, calling cards, and mail supplies are bought through commissary.",
        sourceLabel: "Official Detention page",
        sourceUrl: "https://www.lonokeso.org/styled-2/Detention.html"
      },
      {
        title: "Phone and mail",
        body: "Calling cards are sold through commissary, and emails and photos can be sent through Smart Jail. The Sheriff's Office does not post a mailing address format for letters, so call the jail at 501-676-6494 before sending mail.",
        sourceLabel: "Official Detention page",
        sourceUrl: "https://www.lonokeso.org/styled-2/Detention.html"
      },
      {
        title: "Bail and court records",
        body: "The roster shows the bond amounts listed for each person. The Sheriff's Office does not post how bonds are paid, so call the jail at 501-676-6494 to ask.",
        sourceLabel: "Official Jail Roster page",
        sourceUrl: "https://www.lonokeso.org/JailLog/JailLog.html"
      },
      {
        title: "Paying fines through the Sheriff's Office",
        body: "The Sheriff's Office accepts credit card payments for fines online through the Relativity Court Payment System, which is linked from its Fines Payments page. Questions about a payment go to the Sheriff's Office at 501-676-3002.",
        sourceLabel: "Lonoke County Sheriff's Office: Fines Payments",
        sourceUrl: "https://www.lonokeso.org/styled-5/ReportsCivil.html"
      },
      {
        title: "Lonoke District Court",
        body: "The district court in the City of Lonoke is at 107 W. 2nd Street, Lonoke, Arkansas 72086, phone 501-676-3585. Its office is open Monday through Friday, 8:00am to 4:30pm. The city's court page links to the state court payment site, pay.arcourts.gov, for paying fines online.",
        sourceLabel: "City of Lonoke: Lonoke District Court",
        sourceUrl: "https://cityoflonokear.gov/lonoke-district-court"
      }
    ],
    faq: [
      {
        question: "Can I visit someone in person at the Lonoke County Jail?",
        answer:
          "No. All visits are by video through the jail's kiosk system, set up through Smart Jail."
      },
      {
        question: "How do I put money on a Lonoke County inmate's account?",
        answer:
          "Deposit through City Tele Coin online, or use the kiosk in the jail lobby, which takes cash and credit cards."
      },
      {
        question: "Where is the Lonoke County Jail?",
        answer:
          "At 440 Dee Dee Lane, Lonoke, AR 72086. The jail's number is 501-676-6494, and the Sheriff's Office answers 501-676-3001 24 hours a day."
      },
      {
        question: "Can I send an email or photo to a Lonoke County inmate?",
        answer: "Yes, through Smart Jail, the same service used to set up video visits."
      }
    ]
  },
  "arkansas/independence-county": {
    facilityName: "Independence County Jail",
    address: "569 W Main St., Batesville, AR 72501",
    phone: "870-612-6880",
    operatedBy: "Independence County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Independence County Jail is at 569 W Main St. in Batesville and is run by the Sheriff's Office, which handles law enforcement for the county and the City of Southside. The jail's number is 870-612-6880; Jail Administrator Jennifer Sanders can be reached at jailadmin@independencesheriff.org.",
    contactSourceLabel: "Official visitation and jail page",
    contactSourceUrl: "https://www.independencesheriff.org/visitationRulesAndSchedule",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's Office does not post visiting hours online. Call the jail at 870-612-6880 to ask about visiting before you go.",
        sourceLabel: "Official visitation and jail page",
        sourceUrl: "https://www.independencesheriff.org/visitationRulesAndSchedule"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's Office points to JailATM (deposits.jailatm.com) for deposits to an inmate's account.",
        sourceLabel: "Official Sheriff's Office website",
        sourceUrl: "https://www.independencesheriff.org/"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's Office does not post mail or phone rules for inmates. The jail does not accept property for an inmate unless jail administration has approved it. Property is released to approved people on Monday, Thursday, and Friday from 8 a.m. to 3 p.m., once the inmate has filled out a release form; bring a photo ID. Property left more than 30 days after release is destroyed.",
        sourceLabel: "Official visitation and jail page",
        sourceUrl: "https://www.independencesheriff.org/visitationRulesAndSchedule"
      },
      {
        title: "Bail and court records",
        body: "The roster does not list bond amounts, and the Sheriff's Office does not post how bonds are paid. Call the jail at 870-612-6880 to ask.",
        sourceLabel: "Official visitation and jail page",
        sourceUrl: "https://www.independencesheriff.org/visitationRulesAndSchedule"
      },
      {
        title: "District Court schedule",
        body: "Independence County District Court is at 549 W. Main, Batesville, AR 72501, phone 870-793-8817, with office hours Monday through Friday, 8:00 a.m. to 4:30 p.m. Court is held every Wednesday except holidays and begins at 9:00 a.m. Criminal and traffic trials normally begin at 1:00 p.m., and DWI Court meets every Wednesday from noon to 1:00 p.m. Small claims and civil trials are heard on the last Wednesday of the month.",
        sourceLabel: "Independence County: District Court",
        sourceUrl: "https://www.independencecounty.com/district-court"
      },
      {
        title: "Paying circuit court fines",
        body: "Circuit court fines and fees owed to the Independence County Circuit Clerk can be paid online at payment.cisarkansas.com/IndependenceCircuit at any hour. To find the account you need at least two of these: last name, date of birth, case number. The site takes debit and credit cards (Visa, Mastercard, Discover, Amex) and emails a receipt, and payments post in real time. The Clerk's page says you are responsible for paying by your court-ordered deadline.",
        sourceLabel: "Independence County: Circuit Clerk",
        sourceUrl: "https://www.independencecounty.com/circuit-clerk"
      }
    ],
    faq: [
      {
        question: "Where is the Independence County Jail?",
        answer: "At 569 W Main St., Batesville, AR 72501. The jail's number is 870-612-6880."
      },
      {
        question: "How do I pick up an inmate's property?",
        answer:
          "The inmate must fill out a property release form naming you. Property is released Monday, Thursday, and Friday from 8 a.m. to 3 p.m., and you need a photo ID."
      },
      {
        question: "Can I drop off items for an Independence County inmate?",
        answer:
          "Not without approval. The jail accepts property for an inmate only when jail administration has approved it ahead of time, so call the jail at 870-612-6880 and ask before you bring anything."
      }
    ]
  },
  "arkansas/newton-county": {
    facilityName: "Newton County Jail",
    address: "Jasper, AR 72641",
    phone: "870-446-5124",
    operatedBy: "Newton County Sheriff's Office",
    reviewedAt: "November 11, 2026",
    overview:
      "The Newton County Sheriff's Office runs the county jail in Jasper; the new jail replaced a lockup of more than 100 years that closed in 2009. A jail administrator handles inmate procedures, legal proceedings, and transports. The Sheriff's Office is at 300 North Spring St., Jasper, and answers at 870-446-5124; administrative hours are 8 a.m. to 2 p.m. on weekdays.",
    contactSourceLabel: "Official Jail page",
    contactSourceUrl: "https://www.newtoncountysheriff.org/jail",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's site does not post visiting hours or rules. Call the Sheriff's Office at 870-446-5124 before you plan a visit.",
        sourceLabel: "Official Jail page",
        sourceUrl: "https://www.newtoncountysheriff.org/jail"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's site does not explain how to put money on an inmate's account. Call 870-446-5124 to ask.",
        sourceLabel: "Official Sheriff's site",
        sourceUrl: "https://www.newtoncountysheriff.org/"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's site does not post mail rules or explain inmate phone calls. The office's mailing address is P.O. Box 312, Jasper, AR 72641; call 870-446-5124 before sending anything to an inmate.",
        sourceLabel: "Official Sheriff's site",
        sourceUrl: "https://www.newtoncountysheriff.org/"
      },
      {
        title: "Bail and court records",
        body: "The Sheriff's site does not explain how to post bond. Call 870-446-5124 to ask about a bond and how to post it.",
        sourceLabel: "Official Sheriff's site",
        sourceUrl: "https://www.newtoncountysheriff.org/"
      }
    ],
    faq: [
      {
        question: "What is the phone number for the Newton County Sheriff's Office?",
        answer:
          "Call 870-446-5124. Because its site does not cover visiting, inmate money, mail, or bond, that number is where all of those questions go. Administrative hours are 8 a.m. to 2 p.m. on weekdays."
      },
      {
        question: "Where is the Newton County Sheriff's Office?",
        answer:
          "The office is at 300 North Spring St. in Jasper, AR 72641. Its mailing address is different: P.O. Box 312, Jasper, AR 72641. Call 870-446-5124 before you send anything to an inmate, since no mail rules are posted."
      },
      {
        question: "When is the Sheriff's administrative office open?",
        answer:
          "Administrative hours are Monday through Friday, 8 a.m. to 2 p.m. The office can be reached at 870-446-5124."
      },
      {
        question: "How do I visit someone at the Newton County Jail?",
        answer: "The Sheriff's site does not post visiting rules; call 870-446-5124."
      }
    ]
  },
  "arkansas/searcy-county": {
    facilityName: "Searcy County Jail",
    address: "Marshall, AR 72650",
    phone: "870-448-2340",
    operatedBy: "Searcy County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Searcy County Sheriff's Office runs the county jail in Marshall. The Sheriff's Office is at 301 Factory Road and answers at 870-448-2340 around the clock; administrative hours are 8 a.m. to 4 p.m. on weekdays. The Sheriff's own Jail Roster page points the public to the RPS inmate app.",
    contactSourceLabel: "Official Jail Roster page",
    contactSourceUrl: "https://www.searcycountysheriff.org/jail-roster",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's site does not post visiting hours or rules. Call the Sheriff's Office at 870-448-2340 before you plan a visit.",
        sourceLabel: "Official Sheriff's site",
        sourceUrl: "https://www.searcycountysheriff.org/"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's site does not explain how to put money on an inmate's account. Call 870-448-2340 to ask.",
        sourceLabel: "Official Sheriff's site",
        sourceUrl: "https://www.searcycountysheriff.org/"
      },
      {
        title: "Phone and mail",
        body: "The Sheriff's site does not post mail rules or explain inmate phone calls. The office's mailing address is PO Box 812, Marshall, AR 72650; call 870-448-2340 before sending anything to an inmate.",
        sourceLabel: "Official Sheriff's site",
        sourceUrl: "https://www.searcycountysheriff.org/"
      },
      {
        title: "Bail and court records",
        body: "For court information on people held on felony charges, the Sheriff points to the Arkansas courts' public case search; for misdemeanor charges, call the District Court office at 870-448-5411, 8 a.m. to 4 p.m. on weekdays.",
        sourceLabel: "Official Jail Roster page",
        sourceUrl: "https://www.searcycountysheriff.org/jail-roster"
      },
      {
        title: "Public defender",
        body: "Searcy County is in the 20th Judicial District with Faulkner and Van Buren counties. The district's Public Defender office is at 1270 Bruce St, Conway, AR 72034, telephone 501-450-4975, and public defenders are assigned to each county in the district. The office represents people a court has found financially indigent who face charges that could lead to loss of liberty. Representation is free for those who qualify, apart from a user fee of no more than $400.00 assessed at the start of a case.",
        sourceLabel: "Faulkner County: Public Defender (20th Judicial District)",
        sourceUrl: "https://www.faulknercountyar.gov/government/departments-2/public-defender"
      }
    ],
    faq: [
      {
        question: "What is the phone number for the Searcy County Sheriff's Office?",
        answer:
          "Reach the Sheriff's Office at 870-448-2340 at any hour; administrative staff work 8 a.m. to 4 p.m. on weekdays. For court information on a misdemeanor charge, the number is the District Court office, 870-448-5411."
      },
      {
        question: "Where is the Searcy County Sheriff's Office?",
        answer:
          "Its street address is 301 Factory Road, Marshall, AR 72650. Mail for the office goes to PO Box 812, Marshall, AR 72650. The site posts no inmate mail rules, so call 870-448-2340 before sending anything to someone in the jail."
      },
      {
        question: "How do I check court dates for a misdemeanor charge?",
        answer: "Call the District Court office at 870-448-5411, 8 a.m. to 4 p.m. on weekdays."
      },
      {
        question: "How do I visit someone at the Searcy County Jail?",
        answer: "The Sheriff's site does not post visiting rules; call 870-448-2340."
      }
    ]
  },
  "arkansas/pulaski-county": {
    facilityName: "Pulaski County Regional Detention Facility",
    address: "3201 West Roosevelt Road, Little Rock, AR 72204",
    phone: "501-340-7001",
    operatedBy: "Pulaski County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Pulaski County Sheriff's Office runs the Regional Detention Facility in Little Rock, the largest county detention facility in Arkansas. Opened in 1994, it holds more than 1,200 people a day for twelve law enforcement agencies and thirty-three courts. The non-emergency line is 501-340-7001.",
    contactSourceLabel: "Official Detention page",
    contactSourceUrl: "https://pcso.org/detention/",
    sections: [
      {
        title: "Visitation",
        body: "The Sheriff's visitation page still says in-person visits are suspended, but it also says the facility offers both in-person and video visits, so call 501-340-7001, option 1, to confirm. Video visits are set up through a Jail ATM account. When in-person visits run, they are scheduled 24 hours ahead, from 9 a.m. to 7 p.m., one 30-minute visit a week with up to three visitors, on days set by last name and housing unit. Adults need photo ID, and anyone under 18 must be with an adult. Call 501-340-7001, option 1, for visitation. Inmates whose last names begin with A-M have visits on Monday or Saturday and N-Z on Tuesday or Sunday; inmates housed in A, B, and W Units have Wednesday or Thursday. Visits start on the hour, except the one at 4:30 p.m. A visitor who is 10 minutes or more late loses the visit and has to reschedule for the following week. Inmates on disciplinary status get no personal visits until it ends. When visitation closes for a county holiday, bad weather, or a facility code, that day's visits move to the following week. A special visit may be approved for someone who has traveled 100 miles or more; expect to show proof of distance such as a driver's license with your address. Belongings, including keys, cell phones, and money, stay in the lockers in the visitors' lobby, and visitors pass through a metal detector.",
        sourceLabel: "Official visitation page",
        sourceUrl: "https://pcso.org/detention/visitation/"
      },
      {
        title: "Money and commissary",
        body: "Money orders are taken in person Monday through Friday from 8 a.m. to 3:30 p.m. with a slip listing the inmate's name, book-in number, S.O. number, unit, and date; no cash. Visitors can also use the lobby kiosk with cash or a card. Phone funds go to an inmate's PIN Debit account through CSG, and commissary funds can be deposited online through Access.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://pcso.org/detention/commissary/"
      },
      {
        title: "Phone and mail",
        body: "Inmates make calls from a PIN Debit account that family and friends can fund online. Letters go to Pulaski County Regional Detention Facility, the inmate's ID and name, 500 Amity Road, Ste. 5B, PMB53, Conway, AR 72032. The commissary page says magazines, newspapers, and books from publishers are no longer accepted. Family members may send softbound Bibles, or have a publisher send them, in packages marked as Bible.",
        sourceLabel: "Official commissary page",
        sourceUrl: "https://pcso.org/detention/commissary/"
      },
      {
        title: "Bail and court records",
        body: "Cash bonds for the Detention Facility are processed by the Sheriff's Judicial Division in the basement of the Pulaski County Courthouse, 401 West Markham, during courthouse hours (501-340-8450).",
        sourceLabel: "Official Judicial Division page",
        sourceUrl: "https://pcso.org/enforcement/judicial-division/"
      },
      {
        title: "Mail that gets returned",
        body: "The visitation page lists what inmates cannot receive, and a letter containing any of it goes back to the sender: checks or cash, pictures or photocopies of pictures, stickers and re-address labels, fragrance on or in the envelope, and mail-in envelopes, stamps, or writing paper, which inmates buy from commissary. Construction paper, glue, tape, glitter, ribbon, metal, magic marker, and crayons are on the list too. Inmates cannot send letters to other inmates in the facility, and visitation staff do not accept property for inmates. This page still says newspapers and magazines may come by subscription from the publisher, while the commissary page says they are no longer accepted.",
        sourceLabel: "Pulaski County Sheriff's Office: Visitation",
        sourceUrl: "https://pcso.org/detention/visitation/"
      },
      {
        title: "Paying circuit court fines",
        body: "The Circuit and County Clerk's Accounting Department, Room 122, 401 West Markham Street, Little Rock, AR 72201, takes court fine and fee payments by credit card, money order, cash, or check; its phone is 501-340-8549. Money orders and checks are made payable to the Circuit Clerk and should carry your full name, case number, driver's license number, and phone number. Payments can be mailed to the same room, and credit card payments can be made online from the Accounting page.",
        sourceLabel: "Pulaski County Circuit and County Clerk: Accounting",
        sourceUrl: "https://pulaskiclerkar.gov/departments/accounting/"
      },
      {
        title: "Public defender",
        body: "The Clerk's contact directory lists the Pulaski County Public Defender at 201 S. Broadway, Suite 211, Little Rock, AR 72203, office phone 501-340-6124.",
        sourceLabel: "Pulaski County Circuit and County Clerk: Contact Us",
        sourceUrl: "https://pulaskiclerkar.gov/about-us/contact-us/"
      },
      {
        title: "Little Rock Criminal Court",
        body: "The City of Little Rock's Criminal Court, one of the city's district courts, is at 600 West Markham Street, Little Rock, AR 72201, phone 501-371-4739. Its hours are Monday through Friday, 8:00 A.M. to 3:45 P.M., and the court doors open at 8:15 A.M.",
        sourceLabel: "City of Little Rock: Criminal Court",
        sourceUrl:
          "https://littlerock.gov/government/city-departments/district-courts/criminal-court/"
      }
    ],
    faq: [
      {
        question: "Is in-person visitation open at the Pulaski County jail?",
        answer:
          "The visitation page says both that in-person visits are suspended and that they are offered, so call 501-340-7001, option 1, to confirm. Video visits run through Jail ATM."
      },
      {
        question: "How do I put money on a Pulaski County inmate's account?",
        answer:
          "Money order in person on weekdays (8 a.m. to 3:30 p.m.), the lobby kiosk, or online deposits for phone and commissary accounts."
      },
      {
        question: "Where is the Pulaski County Regional Detention Facility?",
        answer:
          "The facility is at 3201 West Roosevelt Road, Little Rock, AR 72204. Two things happen elsewhere: cash bonds are processed in the basement of the Pulaski County Courthouse at 401 West Markham, and inmate letters are mailed to an address in Conway."
      },
      {
        question: "What is the non-emergency number?",
        answer:
          "For non-emergencies, call 501-340-7001; choose option 1 for visitation. Cash bond questions go to the Sheriff's Judicial Division at the courthouse, 501-340-8450."
      }
    ]
  },
  "arkansas/sebastian-county": {
    facilityName: "Sebastian County Adult Detention Center",
    address: "801 South A Street, Fort Smith, AR 72901",
    phone: "479-783-4988",
    operatedBy: "Sebastian County Sheriff's Office",
    reviewedAt: "November 13, 2026",
    overview:
      "The Sebastian County Sheriff's Office runs the Adult Detention Center at 801 South A Street in Fort Smith. The Sheriff's inmate inquiry lists everyone currently held there, and the detention center's own pages explain visits, mail, deposits, and the two bond types it uses.",
    contactSourceLabel: "Official Adult Detention Center page",
    contactSourceUrl:
      "https://www.sebastiancountyar.gov/Sheriff/Adult-Detention-Center/Inmate-Search",
    sections: [
      {
        title: "Visitation",
        body: "Visitors register and schedule visits through CorrectPay, or at a kiosk in the detention center lobby for those without a device. Visits can be booked only two days ahead, are recorded, and can be cancelled for unforeseen reasons. Each inmate is allowed two visits a week.",
        sourceLabel: "Official visitation page",
        sourceUrl:
          "https://www.sebastiancountyar.gov/Sheriff/Adult-Detention-Center/Inmate-Visitation"
      },
      {
        title: "Money and commissary",
        body: "Deposits go through the lobby kiosk, CSGpay.com, or 1-877-618-3516, using facility number 24065. Funds can go to an inmate's commissary account, an inmate PIN debit phone account, or a prepaid account for your own phone number. Inmates can also use the money for fines or to pay their way out of jail.",
        sourceLabel: "Official money page",
        sourceUrl:
          "https://www.sebastiancountyar.gov/Sheriff/Adult-Detention-Center/Sending-Inmate-Money"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to the inmate's first and last name and ID number (the Subject Number on the inmate inquiry), Sebastian County Detention Center, P.O. Box 247, Phoenix, MD 21131. It is scanned and delivered on kiosks or tablets, and the original is destroyed. Only legal and commercial mail goes to 801 South A Street. Electronic messages can be sent through CorrectPay.",
        sourceLabel: "Official mail page",
        sourceUrl:
          "https://www.sebastiancountyar.gov/Sheriff/Adult-Detention-Center/Sending-Inmate-Mail"
      },
      {
        title: "Bail and court records",
        body: "The detention center lists two bond types: legally sufficient bonds are posted through a bonding agency, and cash-only bonds are paid in cash to the Fort Smith Police Department or the detention center, depending on where the charges were filed. For a copy of the actual charge, contact the Sebastian County Circuit Clerk.",
        sourceLabel: "Official inmate search and bond page",
        sourceUrl: "https://www.sebastiancountyar.gov/Sheriff/Adult-Detention-Center/Inmate-Search"
      }
    ],
    faq: [
      {
        question: "How do I visit someone at the Sebastian County jail?",
        answer:
          "Register with CorrectPay and schedule the visit there, up to two days ahead, or use the kiosk in the detention center lobby. Each inmate gets two visits a week."
      },
      {
        question: "Where do I send mail to a Sebastian County inmate?",
        answer:
          "Write the inmate's name and Subject Number on the envelope and mail it to Sebastian County Detention Center, P.O. Box 247, Phoenix, MD 21131. Legal and commercial mail goes to 801 South A Street, Fort Smith."
      },
      {
        question: "How do I put money on a Sebastian County inmate's account?",
        answer: "Use the lobby kiosk, CSGpay.com, or 1-877-618-3516 with facility number 24065."
      },
      {
        question: "How is bond posted at the Sebastian County jail?",
        answer:
          "Legally sufficient bonds go through a bonding agency; cash-only bonds are paid in cash to the Fort Smith Police Department or the detention center, depending on where the charges were filed."
      }
    ]
  },
  "arkansas/dallas-county": {
    facilityName: "Dallas County Jail",
    address: "106 South Charlotte, Fordyce, AR 71742",
    phone: "870-352-2002",
    operatedBy: "Dallas County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Dallas County Jail in Fordyce opened in October 1999 and can hold 125 inmates. It holds men only; the county does not house women. The Sheriff's Office answers 870-352-2002, Monday through Friday from 8 a.m. to 4:30 p.m.",
    contactSourceLabel: "Official Jail page",
    contactSourceUrl: "https://www.dallascosoar.gov/jail",
    sections: [
      {
        title: "Visitation",
        body: "Video visits can be made from home through NCIC Inmate Communications (account.ncic.com) for $0.30 a minute, using the same account as phone calls and messages. The Sheriff's Office says in-person visiting hours vary, so call 870-352-2002 to ask before you go.",
        sourceLabel: "Official Inmate Phone and Visitation page",
        sourceUrl: "https://www.dallascosoar.gov/general-5"
      },
      {
        title: "Money and commissary",
        body: "Money can be put on an inmate's books at the kiosk in the jail lobby, which may not always be available, or by mailing a money order or cashier's check to the inmate in care of the Dallas County Jail at 106 South Charlotte, Fordyce, AR 71742.",
        sourceLabel: "Official frequently asked questions",
        sourceUrl: "https://www.dallascosoar.gov/faq-s"
      },
      {
        title: "Phone and mail",
        body: "Personal mail goes to the inmate's name, SO#, Dallas County Jail, PO Box 591, Longview, Texas 75606, where it is scanned for the inmate. Envelopes need the inmate's name and booking number and a return address; letters must fit 8.5 by 11 inches, run no more than 5 pages written on the front only, and hold at most one photo. Money orders and legal and medical mail go to the inmate's name, 106 South Charlotte, Fordyce, AR 71742. Inmate calls, messages, and photos go through a prepaid NCIC account (1-800-943-2189); inmates cannot receive incoming calls except voicemail. A letter over 5 pages, or with writing on the back of a page, is returned to the sender. If an envelope holds more than one photo, the whole letter is returned and nothing reaches the inmate. Books, magazines, newspapers, and bulk mail sent to the Longview box are also returned; the jail page says to send those to the facility under its mail rules.",
        sourceLabel: "Official Jail page",
        sourceUrl: "https://www.dallascosoar.gov/jail"
      },
      {
        title: "Bail and court records",
        body: "A person can be released on their own recognizance, through a private bonding company, or by posting a property bond or a cash bond, depending on the charge. Call the jail at 870-352-2002 to find out the bond required for a particular person.",
        sourceLabel: "Official frequently asked questions",
        sourceUrl: "https://www.dallascosoar.gov/faq-s"
      },
      {
        title: "Message and call charges",
        body: "Through NCIC, a message to an inmate costs $0.25 and a picture message $0.35, with no limit on how many can be sent. Calls are billed by the minute with no connection fee, and three-way calls are prohibited. The NCIC account site is also available in Spanish at cuenta.ncic.com.",
        sourceLabel: "Dallas County Sheriff's Office: Inmate Phone and Visitation",
        sourceUrl: "https://www.dallascosoar.gov/general-5"
      }
    ],
    faq: [
      {
        question: "Where do I send mail to a Dallas County, Arkansas inmate?",
        answer:
          "Personal mail: the inmate's name, SO#, Dallas County Jail, PO Box 591, Longview, Texas 75606. Money orders and legal or medical mail: the inmate's name, 106 South Charlotte, Fordyce, AR 71742."
      },
      {
        question: "How do I put money on a Dallas County inmate's account?",
        answer:
          "Use the kiosk in the jail lobby, or mail a money order or cashier's check to the inmate in care of the Dallas County Jail."
      },
      {
        question: "Can I video visit someone at the Dallas County Jail?",
        answer: "Yes, from home through NCIC Inmate Communications, at $0.30 a minute."
      },
      {
        question: "Does the Dallas County Jail hold women?",
        answer:
          "No. The jail in Fordyce holds men only, and the county does not house women. If you are trying to find out where someone is being held, call the Sheriff's Office at 870-352-2002, Monday through Friday from 8 a.m. to 4:30 p.m."
      }
    ]
  },
  "arkansas/hempstead-county": {
    facilityName: "Hempstead County Detention Center",
    address: "312 South Washington, Hope, AR 71801",
    phone: "870-777-6727",
    operatedBy: "Hempstead County Sheriff's Office",
    reviewedAt: "January 2, 2027",
    overview:
      "The Hempstead County Detention Center in Hope is a 100-bed jail run by the Sheriff's Office and staffed by 21 full-time jailers. It holds people awaiting trial, people arrested on warrants, people serving county sentences, and state inmates waiting for a bed with the Arkansas Department of Corrections, with separate housing for men by security level and for women. The Sheriff's Office is at 312 South Washington, and its phone line, 870-777-6727, is answered 24 hours.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.hempsteadcountysheriff.org/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "Visits are by video. Each housing pod has a video kiosk, and family members can visit from home seven days a week from 8 a.m. to 8 p.m. through the jail's CTC video visitation service at hempsteadar.citytelecoin.com. The Sheriff's Office announcement of the system said video visits will allow family members under 18 to visit, which the jail's in-person policy did not. The page is written as a plan and does not confirm the rule for minors now in effect.",
        sourceLabel: "Official video visitation page",
        sourceUrl: "https://www.hempsteadcountysheriff.org/visitation"
      },
      {
        title: "Money and commissary",
        body: "The Sheriff's Office does not post how to put money on an inmate's account. Call the Sheriff's Office at 870-777-6727 and ask the jail before sending or dropping off money.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.hempsteadcountysheriff.org/detention-center"
      },
      {
        title: "Phone and mail",
        body: "CTC Communications of Bossier City, Louisiana runs both the jail's inmate phone system and its video visits. The Sheriff's Office does not post mail rules for inmates, so call 870-777-6727 before sending a letter or package.",
        sourceLabel: "Official video visitation page",
        sourceUrl: "https://www.hempsteadcountysheriff.org/visitation"
      },
      {
        title: "Bail and court records",
        body: "The roster shows the bond listed for each booking, but the Sheriff's Office does not post how bonds are paid. Call 870-777-6727 to confirm the amount and how to post it.",
        sourceLabel: "Official inmate roster",
        sourceUrl: "https://www.hempsteadcountysheriff.org/roster-choose"
      },
      {
        title: "District Court",
        body: "Hempstead County District Court is at 200 E 3rd, Hope, AR 71801, phone (870) 777-2525. It has county-wide jurisdiction over misdemeanor and traffic cases and hears civil matters of less than $25,000.",
        sourceLabel: "Hempstead County: District Court",
        sourceUrl: "https://hempsteadcountyar.com/district-court/"
      },
      {
        title: "Paying circuit court fines",
        body: "Circuit court fines and fees can be mailed to Hempstead Circuit Clerk's Office, PO Box 1420, Hope, AR 71802, or hand-delivered to the Circuit Clerk's Office. They can also be paid online at myfinepayment.com with a credit or debit card. The clerk's hours are Monday through Friday, 8 a.m. to 4 p.m.",
        sourceLabel: "Hempstead County: Circuit Clerk",
        sourceUrl: "https://hempsteadcountyar.com/circuit-clerk/"
      }
    ],
    faq: [
      {
        question: "How do I visit an inmate at the Hempstead County jail?",
        answer:
          "Visits are by video, seven days a week from 8 a.m. to 8 p.m., through CTC at hempsteadar.citytelecoin.com. You can visit from home."
      },
      {
        question: "Can someone under 18 visit an inmate in Hempstead County?",
        answer:
          "The Sheriff's Office announcement of video visitation said the system will allow family members under 18 to visit, which the in-person policy did not. The page is written as a plan and does not confirm the rule now in effect."
      },
      {
        question: "Who runs inmate phone calls at the Hempstead County jail?",
        answer: "CTC Communications, the same company that runs the jail's video visits."
      },
      {
        question: "How do I find out an inmate's bond in Hempstead County?",
        answer:
          "The bond for each booking is shown on the roster. Call the Sheriff's Office at 870-777-6727 to confirm it and ask how to post it."
      }
    ]
  },
  "arkansas/stone-county": {
    facilityName: "Stone County Detention Center",
    address: "1009 Sheriffs Drive, Mountain View, AR 72560",
    phone: "870-269-3825",
    operatedBy: "Stone County Sheriff's Office",
    reviewedAt: "October 16, 2026",
    overview:
      "The Stone County Detention Center is part of the Sheriff's Office complex at 1009 Sheriffs Drive in Mountain View. Built in 1994 and since expanded, it holds up to 40 people in four housing units, one of them for women, both awaiting trial and waiting to be moved to the Arkansas Department of Corrections. Ten full-time detention officers staff the jail.",
    contactSourceLabel: "Official detention center page",
    contactSourceUrl: "https://www.stonecountysheriff.com/detention-center",
    sections: [
      {
        title: "Visitation",
        body: "All visits are by video through the CTC video visitation system. The inmate starts the visit by sending a request from the jail kiosk to the person they want to see, so the jail cannot set one up for you.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.stonecountysheriff.com/detention-center"
      },
      {
        title: "Money and commissary",
        body: "Since February 4, 2025, the jail no longer takes cash for commissary. Money goes on an inmate's account through City Tele-Coin (citytelecoin.com, 318-746-1114, open 7 a.m. to 7 p.m.), and questions about deposits go to City Tele-Coin directly. The jail does not accept clothing, hygiene items, or anything else brought in; those are bought through commissary. Phone cards can also be bought.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.stonecountysheriff.com/detention-center"
      },
      {
        title: "Phone and mail",
        body: "Inmates call out with phone cards bought through commissary, and video visits run through CTC. The Sheriff's Office does not post mail rules for inmates, so call 870-269-3825 before sending anything. The office is open Monday through Friday, 8 a.m. to 4:30 p.m., and the non-emergency line is answered 24 hours.",
        sourceLabel: "Official detention center page",
        sourceUrl: "https://www.stonecountysheriff.com/detention-center"
      },
      {
        title: "Bail and court records",
        body: "Most arrest warrants carry a bond set by the judge. The Sheriff's Office accepts cash, money orders, or a surety bond posted by a licensed bonding company. Some warrants only require a court appearance with no bond. To ask about a warrant, call the Sheriff's Office or the District or Circuit Clerk's office.",
        sourceLabel: "Official Sheriff's Office FAQ",
        sourceUrl: "https://www.stonecountysheriff.com/frequently-asked-questions"
      }
    ],
    faq: [
      {
        question: "Can I visit an inmate at Stone County Jail in person?",
        answer:
          "No. All visits are by CTC video, and the inmate has to send you the visit request from the jail kiosk."
      },
      {
        question: "How do I put money on an inmate's account in Stone County?",
        answer:
          "Use City Tele-Coin at citytelecoin.com or 318-746-1114. The jail stopped taking cash for commissary on February 4, 2025."
      },
      {
        question: "Can I drop off clothes or hygiene items at the Stone County jail?",
        answer:
          "No. The jail does not accept items brought in for inmates; clothing and hygiene items have to be bought through commissary."
      },
      {
        question: "What kind of bond does the Stone County Sheriff accept?",
        answer:
          "Cash, money orders, or a surety bond from a licensed bonding company. Call 870-269-3825 for the bond on a specific warrant."
      }
    ]
  }
};

export function findCountyGuide(state: string, county: string): CountyGuideProfile | undefined {
  return profiles[`${state}/${county}`];
}

export const countyGuideKeys = Object.freeze(Object.keys(profiles));
