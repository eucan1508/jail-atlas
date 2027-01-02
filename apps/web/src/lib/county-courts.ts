/**
 * The court that hears criminal cases for people held in each covered county jail, with its
 * clerk's contact details as the state judiciary or county publishes them. Every address and phone
 * number is copied from the official page named in `sourceLabel`/`sourceUrl`; a county without a
 * verified entry shows no court section.
 */
export type CountyCourt = Readonly<{
  name: string;
  office: string;
  address: string;
  phone: string;
  hours: string | null;
  sourceLabel: string;
  sourceUrl: string;
}>;

export type CountyCourtProfile = Readonly<{
  courts: readonly CountyCourt[];
  note: string | null;
  reviewedAt: string;
}>;

const courts: Readonly<Record<string, CountyCourtProfile>> = {
  "alabama/cherokee-county": {
    courts: [
      {
        name: "Cherokee County Circuit Clerk",
        office: "Circuit Clerk",
        address: "373 East Main Street, Suite 102, Centre, AL 35960",
        phone: "256-927-3637",
        hours: "8:00am – 4:00pm Monday - Friday (excluding 12:00pm - 1:00pm)",
        sourceLabel: "Cherokee County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://cherokee.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/chilton-county": {
    courts: [
      {
        name: "Chilton County Circuit Clerk",
        office: "Circuit Clerk",
        address: "500 2nd Ave. N., Clanton, AL 35045",
        phone: "205-755-1551",
        hours: "8:00 am – 4:30 pm",
        sourceLabel: "Chilton County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://chilton.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/colbert-county": {
    courts: [
      {
        name: "Colbert County Circuit Clerk",
        office: "Circuit Clerk",
        address: "201 North Main Street, Tuscumbia, AL 35674",
        phone: "256-386-8511",
        hours: "8:00 am – 4:30 pm, Monday - Friday",
        sourceLabel: "Colbert County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://colbert.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/dekalb-county": {
    courts: [
      {
        name: "DeKalb County Circuit Clerk",
        office: "Circuit Clerk",
        address: "300 Grand Avenue South, Suite 200, Fort Payne, AL 35967",
        phone: "256-845-8525",
        hours: "8:00 am – 4:00 pm, M-F",
        sourceLabel: "DeKalb County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://dekalb.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/elmore-county": {
    courts: [
      {
        name: "Elmore County Circuit Clerk",
        office: "Circuit Clerk",
        address: "8935 U.S. Highway 231 N., Wetumpka, AL 36092",
        phone: "334-514-3116",
        hours: "8:00 am – 4:30 pm (M-F)",
        sourceLabel: "Elmore County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://elmore.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/franklin-county": {
    courts: [
      {
        name: "Franklin County Circuit Clerk",
        office: "Circuit Clerk",
        address: "410 N. Jackson Ave., Russellville, AL 35653",
        phone: "256-332-8861",
        hours: "8:00 am – 4:30 pm, M-F",
        sourceLabel: "Franklin County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://franklin.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/jackson-county": {
    courts: [
      {
        name: "Jackson County Circuit Clerk",
        office: "Circuit Clerk",
        address: "102 East Laurel Street, Scottsboro, AL 35768",
        phone: "256-574-9320",
        hours: "8:00 am – 4:30 pm, M-F",
        sourceLabel: "Jackson County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://jackson.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/marion-county": {
    courts: [
      {
        name: "Marion County Circuit Clerk",
        office: "Circuit Clerk",
        address: "132 Military Street South, Hamilton, AL 35570 (mailing: PO Box 1595)",
        phone: "205-921-7451",
        hours: "8:00am – 4:30pm, M-F (closed 12:00pm - 1:00pm)",
        sourceLabel: "Marion County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://marion.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/marshall-county": {
    courts: [
      {
        name: "Marshall County Circuit Clerk (Guntersville)",
        office: "Circuit Clerk",
        address: "424 Blount Avenue, Suite 201, Guntersville, AL 35976",
        phone: "256-571-7785",
        hours: "8:00 am – 4:30 pm, Monday - Friday",
        sourceLabel: "Marshall County Circuit Clerk (Guntersville) on alacourt.gov",
        sourceUrl: "https://marshall.alacourt.gov/"
      },
      {
        name: "Marshall County Circuit Clerk (Albertville)",
        office: "Circuit Clerk",
        address: "133 South Emmett Street, Albertville, AL 35950",
        phone: "256-878-4521",
        hours: "8:00 am – 4:30 pm, Monday - Friday",
        sourceLabel: "Marshall County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://marshall.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/mobile-county": {
    courts: [
      {
        name: "Mobile County Circuit Clerk",
        office: "Circuit Clerk",
        address: "205 Government Street, Suite 913, Mobile, AL 36644-2913",
        phone: "251-574-8806",
        hours: "8:00 am – 5:00 pm, M - F",
        sourceLabel: "Mobile County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://mobile.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/pickens-county": {
    courts: [
      {
        name: "Pickens County Circuit Clerk",
        office: "Circuit Clerk",
        address: "20 Phoenix Ave., P.O. Box 418, Carrollton, AL 35447",
        phone: "205-367-2050",
        hours: "8:00 am – 4:30 pm, M-F (closed for lunch 12:00pm-1:00pm)",
        sourceLabel: "Pickens County Circuit Clerk on alacourt.gov",
        sourceUrl: "https://pickens.alacourt.gov/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "alabama/st-clair-county": {
    courts: [
      {
        name: "St. Clair County Circuit Clerk (Ashville)",
        office: "Circuit Clerk",
        address: "100 6th Avenue North, Ste. 400, Ashville, AL 35953",
        phone: "205-594-2184",
        hours: "8:00 am – 5:00 pm, M-F",
        sourceLabel: "St. Clair County Circuit Clerk (Ashville) on alacourt.gov",
        sourceUrl: "https://stclair.alacourt.gov/"
      }
    ],
    note: "The Circuit Clerk also has a Pell City office, 205-338-2511.",
    reviewedAt: "November 29, 2026"
  },
  "arkansas/baxter-county": {
    courts: [
      {
        name: "Baxter County Circuit Court",
        office: "Circuit Clerk",
        address: "#1 East Seventh, Suite 103, Mountain Home, AR 72653",
        phone: "870-425-3475",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/carroll-county": {
    courts: [
      {
        name: "Carroll County Circuit Court",
        office: "Circuit Clerk",
        address: "210 W. Church Ave., Berryville, AR 72616",
        phone: "870-423-2422",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: "The Eureka Springs office is at 44 S. Main St., Eureka Springs, AR 72632, 479-253-8646.",
    reviewedAt: "November 29, 2026"
  },
  "arkansas/cleburne-county": {
    courts: [
      {
        name: "Cleburne County Circuit Court",
        office: "Circuit Clerk",
        address: "301 W. Main St, Heber Springs, AR 72543",
        phone: "501-362-8149",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/cross-county": {
    courts: [
      {
        name: "Cross County Circuit Court",
        office: "Circuit Clerk",
        address: "705 East Union, Wynne, AR 72396",
        phone: "870-238-5720",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/dallas-county": {
    courts: [
      {
        name: "Dallas County Circuit Court",
        office: "County Clerk/Circuit Clerk",
        address: "Third and Oak St., Fordyce, AR 71742",
        phone: "870-352-2307",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/faulkner-county": {
    courts: [
      {
        name: "Faulkner County Circuit Court",
        office: "Circuit Clerk",
        address: "724 Locust Ave., Conway, AR 72034",
        phone: "501-450-4911",
        hours: "8:00AM – 4:30PM Monday – Friday. Except Holidays",
        sourceLabel: "Faulkner County GOV - Circuit Clerk",
        sourceUrl: "https://www.faulknercountyar.gov/government/departments/circuit-clerk/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/greene-county": {
    courts: [
      {
        name: "Greene County Circuit Court",
        office: "Circuit Clerk",
        address: "320 West Court Street, Paragould, AR 72450",
        phone: "870-239-6330",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/hempstead-county": {
    courts: [
      {
        name: "Hempstead County Circuit Court",
        office: "Circuit Clerk",
        address: "200 E 3rd Street, Hope, AR 71801",
        phone: "870-777-2384",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/hot-spring-county": {
    courts: [
      {
        name: "Hot Spring County Circuit Court",
        office: "Circuit Clerk",
        address: "210 Locust Street, Malvern, AR 72104",
        phone: "501-332-2281",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/independence-county": {
    courts: [
      {
        name: "Independence County Circuit Court",
        office: "Circuit Clerk",
        address: "192 E. Main Street, Batesville, AR 72501",
        phone: "870-793-8833",
        hours: null,
        sourceLabel: "Independence County - Circuit Clerk",
        sourceUrl: "https://www.independencecounty.com/circuit-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/izard-county": {
    courts: [
      {
        name: "Izard County Circuit Court",
        office: "County Clerk/Circuit Clerk",
        address: "80 East Main Street, Melbourne, AR 72556",
        phone: "870-368-4316",
        hours: "Monday - Friday 8:30 am - 4:30 pm",
        sourceLabel: "Izard County AR Government - Circuit/County Clerk",
        sourceUrl: "https://www.izardcountyar.org/circuit-county-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/logan-county": {
    courts: [
      {
        name: "Logan County Circuit Court",
        office: "Circuit Clerk",
        address: "25 W. Walnut, Paris, AR 72855",
        phone: "479-963-2164",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: "The Circuit Clerk also has an office at the Booneville courthouse, 366 North Broadway Avenue, Booneville, AR 72927, 479-675-2894.",
    reviewedAt: "November 29, 2026"
  },
  "arkansas/lonoke-county": {
    courts: [
      {
        name: "Lonoke County Circuit Court",
        office: "Circuit Clerk",
        address: "P.O. Box 870, Lonoke, AR 72086",
        phone: "501-676-2316",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/mississippi-county": {
    courts: [
      {
        name: "Mississippi County Circuit Court",
        office: "Circuit Clerk",
        address: "206 North 2nd Street, P.O. Box 1498, Blytheville, AR 72315",
        phone: "870-762-2332",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: "The Osceola District office is at P.O. Box 466, Osceola, AR 72370, 870-563-6471.",
    reviewedAt: "November 29, 2026"
  },
  "arkansas/newton-county": {
    courts: [
      {
        name: "Newton County Circuit Court",
        office: "County Clerk/Circuit Clerk",
        address: "P.O. Box 410, Jasper, AR 72641",
        phone: "870-446-5125",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/poinsett-county": {
    courts: [
      {
        name: "Poinsett County Circuit Court",
        office: "Circuit Clerk",
        address: "401 Market Street, Harrisburg, AR 72432",
        phone: "870-578-4420",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/pulaski-county": {
    courts: [
      {
        name: "Pulaski County Circuit Court",
        office: "Circuit Clerk",
        address: "401 West Markham, Suite 100, Little Rock, AR 72201",
        phone: "501-340-8500",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/randolph-county": {
    courts: [
      {
        name: "Randolph County Circuit Court",
        office: "Circuit Clerk",
        address: "107 West Broadway, Pocahontas, AR 72455",
        phone: "870-892-5522",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/searcy-county": {
    courts: [
      {
        name: "Searcy County Circuit Court",
        office: "County Clerk/Circuit Clerk",
        address: "P.O. Box 998, Marshall, AR 72650",
        phone: "870-448-3807",
        hours: null,
        sourceLabel: "Searcy County - County Clerk/Circuit Clerk",
        sourceUrl: "https://searcyco.org/circuit-clerk-circuit-clerk/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/sebastian-county": {
    courts: [
      {
        name: "Sebastian County Circuit Court",
        office: "Circuit Clerk",
        address: "901 South B Street, Rm 205, Fort Smith, AR 72901",
        phone: "479-782-1046",
        hours: "Mon - Fri: 8:00am-5:00pm",
        sourceLabel: "Sebastian County, Arkansas - Circuit Clerk",
        sourceUrl: "https://sebastiancountyar.gov/Departments/Circuit-Clerk/Circuit-Clerk-Home"
      }
    ],
    note: "The Greenwood Courthouse office is at 301 E. Center, Room 103, Greenwood, AR 72936, 479-996-4175.",
    reviewedAt: "November 29, 2026"
  },
  "arkansas/sharp-county": {
    courts: [
      {
        name: "Sharp County Circuit Court",
        office: "County Clerk/Circuit Clerk",
        address: "P.O. Box 307, Ash Flat, AR 72513",
        phone: "870-994-7361",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/st-francis-county": {
    courts: [
      {
        name: "St. Francis County Circuit Court",
        office: "Circuit Clerk",
        address: "313 South Izard, Forrest City, AR 72335",
        phone: "870-261-1715",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "arkansas/stone-county": {
    courts: [
      {
        name: "Stone County Circuit Court",
        office: "Circuit Clerk",
        address: "107 West Main, Suite D, Mountain View, AR 72560",
        phone: "870-269-3271",
        hours: null,
        sourceLabel: "Arkansas Judiciary - Circuit Clerks directory",
        sourceUrl: "https://arcourts.gov/directories/circuit-clerks"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "florida/flagler-county": {
    courts: [
      {
        name: "Flagler County Circuit Court (Seventh Judicial Circuit)",
        office: "Clerk of the Circuit Court & Comptroller",
        address: "Kim C. Hammond Justice Center, 1769 E Moody Blvd, Bldg 1, Bunnell, FL 32110",
        phone: "386-313-4400",
        hours: null,
        sourceLabel: "Seventh Judicial Circuit Court of Florida - Clerks of the Court",
        sourceUrl: "https://circuit7.org/clerks-of-the-court"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "florida/walton-county": {
    courts: [
      {
        name: "Walton County Circuit Court (First Judicial Circuit)",
        office: "Clerk of the Circuit Court and Comptroller",
        address:
          "571 U.S. Highway 90 East, DeFuniak Springs, FL 32433 (mail: P.O. Box 1260, DeFuniak Springs, FL 32435)",
        phone: "850-892-8115",
        hours: "Monday to Friday, 8:00am to 4:30pm Central Time, except scheduled holidays",
        sourceLabel: "Walton County Clerk of Courts & Comptroller website",
        sourceUrl: "https://waltonclerkfl.gov/contactus"
      }
    ],
    note: "The South Walton Courthouse Annex is at 31 Coastal Centre Boulevard, Santa Rosa Beach, FL 32459, 850-267-3066.",
    reviewedAt: "November 29, 2026"
  },
  "georgia/athens-clarke-county": {
    courts: [
      {
        name: "Superior Court of Clarke County",
        office: "Clerk of Superior & State Courts",
        address: "325 E. Washington St., Suite 450, Athens, GA 30601",
        phone: "706-613-3190",
        hours: "Monday - Friday, 8:30 AM - 5:00 PM",
        sourceLabel:
          "Athens-Clarke County Unified Government - Clerk of Superior & State Courts (official site)",
        sourceUrl: "https://www.accgov.com/clerkofcourt"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "georgia/cherokee-county": {
    courts: [
      {
        name: "Cherokee County Superior Court",
        office: "Clerk of Superior Court",
        address: "90 North Street, Suite G-170, Canton, GA 30114",
        phone: "678-493-6511",
        hours: "8:00am - 5:00pm, Monday - Friday",
        sourceLabel:
          "GSCCCA (Georgia Superior Court Clerks' Cooperative Authority) clerk directory - Cherokee",
        sourceUrl: "https://www.gsccca.org/clerks/clerk-results?cid=28"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "georgia/douglas-county": {
    courts: [
      {
        name: "Douglas County Superior Court",
        office: "Clerk of Superior Court",
        address: "Douglas County Courthouse, 8700 Hospital Drive, Douglasville, GA 30134",
        phone: "770-920-7252",
        hours: "Monday through Friday, 8 am to 5 pm",
        sourceLabel: "Douglas County, GA staff directory - Clerk of Superior Court website",
        sourceUrl: "https://douglascountyga.gov/Directory.aspx?did=16"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "georgia/houston-county": {
    courts: [
      {
        name: "Houston County Superior Court",
        office: "Superior Court Clerk",
        address: "201 N. Perry Parkway, Perry, Georgia 31069",
        phone: "478-218-4730",
        hours: "8:30AM - 5:00PM",
        sourceLabel: "Houston County, GA - Superior Court Clerk website",
        sourceUrl: "https://www.houstoncountyga.gov/government/superior-court-clerk.cms"
      }
    ],
    note: "The phone above is the criminal division; the clerk's main line is 478-218-4720.",
    reviewedAt: "November 29, 2026"
  },
  "iowa/black-hawk-county": {
    courts: [
      {
        name: "Black Hawk County District Court",
        office: "Clerk of Court",
        address: "316 E. 5th Street, Waterloo, IA 50703",
        phone: "319-833-3331",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Black Hawk County (Judicial District 1)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-1/district/1/county/black-hawk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/cedar-county": {
    courts: [
      {
        name: "Cedar County District Court",
        office: "Clerk of Court",
        address: "400 Cedar Street, P.O. Box 111, Tipton, IA 52772",
        phone: "563-886-2101",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Cedar County (Judicial District 7)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-7/district/7/county/cedar"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/cerro-gordo-county": {
    courts: [
      {
        name: "Cerro Gordo County District Court",
        office: "Clerk of Court",
        address: "220 North Washington, Mason City, IA 50401",
        phone: "641-424-6431",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Cerro Gordo County (Judicial District 2)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-2/district/2/county/cerro-gordo"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/clinton-county": {
    courts: [
      {
        name: "Clinton County District Court",
        office: "Clerk of Court",
        address: "612 North 2nd Street, P.O. Box 2957, Clinton, IA 52732",
        phone: "563-243-6213",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Clinton County (Judicial District 7)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-7/district/7/county/clinton"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/dallas-county": {
    courts: [
      {
        name: "Dallas County District Court",
        office: "Clerk of Court",
        address: "801 Court Street, Adel, IA 50003",
        phone: "515-993-7018",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Dallas County (Judicial District 5)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-5/district/5/county/dallas"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/ida-county": {
    courts: [
      {
        name: "Ida County District Court",
        office: "Clerk of Court",
        address: "401 Moorehead Street, Ida Grove, IA 51445",
        phone: "712-364-2628",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Ida County (Judicial District 3)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-3/district/3/county/ida"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/johnson-county": {
    courts: [
      {
        name: "Johnson County District Court",
        office: "Clerk of Court",
        address: "417 South Clinton Street, Iowa City, IA 52240",
        phone: "319-356-6060",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Johnson County (Judicial District 6)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-6/district/6/county/johnson"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/marshall-county": {
    courts: [
      {
        name: "Marshall County District Court",
        office: "Clerk of Court",
        address: "17 East Main Street, Marshalltown, IA 50158",
        phone: "641-754-1603",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Marshall County (Judicial District 2)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-2/district/2/county/marshall"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/polk-county": {
    courts: [
      {
        name: "Polk County District Court",
        office: "Clerk of Court",
        address: "500 Mulberry Street, Room 212, Des Moines, IA 50309",
        phone: "515-561-5718",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Polk County (Judicial District 5)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-5/district/5/county/polk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/wapello-county": {
    courts: [
      {
        name: "Wapello County District Court",
        office: "Clerk of Court",
        address: "101 West 4th Street, Ottumwa, IA 52501",
        phone: "641-683-0060",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Wapello County (Judicial District 8)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-8/district/8/county/wapello"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "iowa/woodbury-county": {
    courts: [
      {
        name: "Woodbury County District Court",
        office: "Clerk of Court",
        address: "620 Douglas Street, Room 101, Sioux City, IA 51101",
        phone: "712-279-6611",
        hours: null,
        sourceLabel: "Iowa Judicial Branch: Woodbury County (Judicial District 3)",
        sourceUrl:
          "https://www.iowacourts.gov/iowa-courts/district-court/judicial-district-3/district/3/county/woodbury"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/atchison-county": {
    courts: [
      {
        name: "Atchison County District Court (1st Judicial District)",
        office: "Clerk of the District Court",
        address: "423 N. 5th Street, Atchison, KS 66002 (P.O. Box 408)",
        phone: "913-804-6060",
        hours: null,
        sourceLabel: "Atchison County District Court, county website",
        sourceUrl: "https://www.atchisoncountyks.org/7/District-Court"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/bourbon-county": {
    courts: [
      {
        name: "Bourbon County District Court (6th Judicial District)",
        office: "Clerk of the District Court",
        address: "210 S. National Ave., Fort Scott, Kansas 66701",
        phone: "620-223-0780",
        hours: null,
        sourceLabel: "Bourbon County, District Court Search page, county website",
        sourceUrl: "https://www.bourboncountyks.org/district-court-search/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/brown-county": {
    courts: [
      {
        name: "Brown County District Court (22nd Judicial District)",
        office: "Clerk of the District Court",
        address: "Brown County Courthouse, 601 Oregon Street, Hiawatha, KS 66434",
        phone: "785-742-7481",
        hours: null,
        sourceLabel:
          "22nd Judicial District of Kansas (official district site, linked from brcoks.org)",
        sourceUrl: "https://districtcourts22jdks.com/court-clerks/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/coffey-county": {
    courts: [
      {
        name: "Coffey County District Court (4th Judicial District)",
        office: "Clerk of the District Court",
        address: "110 S. 6th, Suite 102, Burlington, KS 66839",
        phone: "620-364-8628",
        hours: "Monday through Friday 8 am to 12 & 1 pm to 4 pm",
        sourceLabel:
          "Fourth Judicial District contact information (official, linked from coffeycountyks.org)",
        sourceUrl: "https://www.franklincoks.org/539"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/jefferson-county": {
    courts: [
      {
        name: "Jefferson County District Court (2nd Judicial District)",
        office: "Clerk of the District Court",
        address: "300 Jefferson St., Oskaloosa, KS 66066 (P.O. Box 327)",
        phone: "785-863-2461",
        hours: "Monday-Friday 8:00 a.m. - 4:00 p.m., excluding legal holidays",
        sourceLabel: "Jefferson County District Court, county website",
        sourceUrl: "https://www.jfcountyks.com/784/District-Court"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/labette-county": {
    courts: [
      {
        name: "Labette County District Court (11th Judicial District), Parsons Judicial Center",
        office: "Clerk of the District Court",
        address: "Labette County Judicial Center, 201 S. Central Avenue, Parsons, KS 67357",
        phone: "620-421-4120",
        hours: "Monday through Friday 8:00 a.m. to 4:00 p.m. (open through lunch)",
        sourceLabel:
          "Labette County Sheriff's Office, Labette County Judicial Center page (official county agency site)",
        sourceUrl: "https://www.labettecountykssheriff.org/labette-county-judicial-center"
      }
    ],
    note: "The Oswego courthouse, 417 Merchant Street, 3rd Floor, Oswego, KS 67356, handles traffic cases and limited criminal matters, with court about once a month.",
    reviewedAt: "November 29, 2026"
  },
  "kansas/leavenworth-county": {
    courts: [
      {
        name: "Leavenworth County District Court (1st Judicial District)",
        office: "Clerk of the District Court",
        address: "601 S. 3rd Street, Suite 3051, Leavenworth, KS 66048",
        phone: "913-684-0700",
        hours: null,
        sourceLabel: "Leavenworth County District Court, county website",
        sourceUrl: "https://www.leavenworthcounty.gov/departments/district_court/index.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/nemaha-county": {
    courts: [
      {
        name: "Nemaha County District Court (22nd Judicial District)",
        office: "Clerk of the District Court",
        address: "Nemaha County Courthouse, 607 Nemaha Street, Seneca, KS 66538",
        phone: "785-336-2170, option 5",
        hours: null,
        sourceLabel: "22nd Judicial District of Kansas (district site)",
        sourceUrl: "https://districtcourts22jdks.com/court-clerks/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "kansas/woodson-county": {
    courts: [
      {
        name: "Woodson County District Court (31st Judicial District)",
        office: "Clerk of the District Court",
        address: "105 W. Rutledge, Yates Center, KS 66783",
        phone: "620-625-8610",
        hours: "Monday - Friday 8:00 AM - 12:00 PM, 1:00 PM - 4:30 PM",
        sourceLabel: "31st Judicial District Court, Woodson County page (district site)",
        sourceUrl: "https://31jd.org/index.php/woodson-county"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/anoka-county": {
    courts: [
      {
        name: "Anoka County District Court",
        office: "Court Administration",
        address: "2100 3rd Avenue, Anoka, MN 55303",
        phone: "763-760-6700",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Anoka County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/anoka.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/benton-county": {
    courts: [
      {
        name: "Benton County District Court",
        office: "Court Administration",
        address: "615 Highway 23 E, Foley, MN 56329",
        phone: "320-968-5205",
        hours: null,
        sourceLabel: "Benton County: Court Administration",
        sourceUrl: "https://www.bentoncountymn.gov/189/Court-Administration"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/clay-county": {
    courts: [
      {
        name: "Clay County District Court",
        office: "Court Administration",
        address: "Clay County Courthouse, 807 11th St. N., 2nd Floor, Moorhead, MN 56560",
        phone: "218-227-7040",
        hours: null,
        sourceLabel: "Clay County Staff Directory: Court Administration",
        sourceUrl: "https://claycountymn.gov/Directory.aspx?did=40"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/cottonwood-county": {
    courts: [
      {
        name: "Cottonwood County District Court",
        office: "Court Administration",
        address: "Cottonwood County Courthouse (second floor), 900 3rd Avenue, Windom, MN",
        phone: "507-831-7003",
        hours: "8:00 a.m.–4:30 p.m. Monday–Friday",
        sourceLabel: "Cottonwood County: Court Administration",
        sourceUrl:
          "https://www.cottonwoodcountymn.gov/departments/courts___legal/court_administration/index.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/crow-wing-county": {
    courts: [
      {
        name: "Crow Wing County District Court",
        office: "Court Administration",
        address: "213 Laurel Street, Suite 11, Brainerd, MN 56401",
        phone: "218-824-1310",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Crow Wing County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/crowwing.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/dakota-county": {
    courts: [
      {
        name: "Dakota County District Court (Judicial Center, Hastings)",
        office: "Court Administration",
        address: "1560 Highway 55, Hastings, MN 55033",
        phone: "651-377-7180",
        hours: "8 a.m.–4:30 p.m. Monday–Friday",
        sourceLabel: "Dakota County: County Departments (Court Administration)",
        sourceUrl: "https://www.co.dakota.mn.us/Departments/Pages/default.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/douglas-county": {
    courts: [
      {
        name: "Douglas County District Court",
        office: "Court Administration",
        address: "305 8th Avenue West, Alexandria, MN 56308",
        phone: "320-304-6050",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Douglas County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/douglas.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/kanabec-county": {
    courts: [
      {
        name: "Kanabec County District Court",
        office: "Court Administration",
        address: "317 Maple Avenue East, Mora, MN 55051",
        phone: "320-679-6400",
        hours: null,
        sourceLabel: "Kanabec County: Protective Orders (Victim Witness Program)",
        sourceUrl:
          "https://www.kanabeccounty.org/departments/victim_witness_program/protective_orders.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/kandiyohi-county": {
    courts: [
      {
        name: "Kandiyohi County District Court",
        office: "Court Administration",
        address: "505 Becker Ave. SW, Willmar, MN 56201",
        phone: "320-231-6206",
        hours: null,
        sourceLabel: "Kandiyohi County: Community Corrections Payments",
        sourceUrl: "https://www.kcmn.us/departments/community_corrections/payments.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/meeker-county": {
    courts: [
      {
        name: "Meeker County District Court",
        office: "Court Administration",
        address: "325 North Sibley Avenue, Litchfield, MN 55355",
        phone: "320-535-6015",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Meeker County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/meeker.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/mower-county": {
    courts: [
      {
        name: "Mower County District Court",
        office: "Court Administration",
        address: "201 2nd Avenue Northeast, Austin, MN 55912",
        phone: "507-509-7013",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Mower County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/mower.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/nobles-county": {
    courts: [
      {
        name: "Nobles County District Court",
        office: "Court Administration (5th Judicial District)",
        address: "Prairie Justice Center, 1530 Airport Rd, Worthington, MN",
        phone: "507-295-5170",
        hours: null,
        sourceLabel: "Nobles County: Contact",
        sourceUrl: "https://www.co.nobles.mn.us/contact/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/otter-tail-county": {
    courts: [
      {
        name: "Otter Tail County District Court",
        office: "Court Administration",
        address: "121 West Junius Avenue, Floor A2, Fergus Falls, MN 56537",
        phone: "218-560-7045",
        hours: null,
        sourceLabel: "Otter Tail County: Court Administration",
        sourceUrl: "https://ottertailcounty.gov/department/court-administration/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/redwood-county": {
    courts: [
      {
        name: "Redwood County District Court",
        office: "Court Administrator",
        address:
          "Redwood County Government Center, 250 S Jefferson, P.O. Box 130, Redwood Falls, MN 56283",
        phone: "507-616-4800",
        hours: null,
        sourceLabel: "Redwood County: Court Administrator",
        sourceUrl: "https://redwoodcounty-mn.gov/departments/court-administrator/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/renville-county": {
    courts: [
      {
        name: "Renville County District Court",
        office: "Court Administration",
        address: "500 East DePue Ave., Olivia, MN 56277",
        phone: "320-523-3680",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Renville County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/renville.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/roseau-county": {
    courts: [
      {
        name: "Roseau County District Court",
        office: "Court Administrator",
        address: "Roseau County Courthouse, 606 5th Ave SW, Room 20, Roseau, MN 56751",
        phone: "218-463-2541",
        hours: "8:00 a.m.–4:30 p.m. Monday–Friday",
        sourceLabel: "Roseau County: Court Administrator",
        sourceUrl: "https://www.roseaucountymn.gov/offices/court_administrator/index.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/sherburne-county": {
    courts: [
      {
        name: "Sherburne County District Court",
        office: "Court Administration",
        address: "13880 Business Center Dr NW, Suite 100, Elk River, MN 55330",
        phone: "763-284-7140",
        hours: "8 a.m.–4:30 p.m. Monday–Friday",
        sourceLabel: "Sherburne County Staff Directory: Court Administration",
        sourceUrl: "https://www.co.sherburne.mn.us/directory.aspx?did=10"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/st-louis-county": {
    courts: [
      {
        name: "St. Louis County District Court (Duluth)",
        office: "Court Administration",
        address: "100 North 5th Avenue West, Duluth, MN 55802",
        phone: "218-221-7560",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): St. Louis County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/stlouis.jsp"
      }
    ],
    note: "The court also sits in Hibbing (1810 East 12th Avenue, 218-274-6007) and Virginia (300 South 5th Avenue, 218-305-7021).",
    reviewedAt: "November 29, 2026"
  },
  "minnesota/washington-county": {
    courts: [
      {
        name: "Washington County District Court",
        office: "Court Administration",
        address: "14949 62nd Street North, Stillwater, MN 55082",
        phone: "651-413-8030",
        hours: null,
        sourceLabel: "Washington County: Court Administration",
        sourceUrl: "https://www.washingtoncountymn.gov/423/Court-Administration"
      }
    ],
    note: "The Criminal/Traffic Violations Bureau answers at 651-413-8133.",
    reviewedAt: "November 29, 2026"
  },
  "minnesota/watonwan-county": {
    courts: [
      {
        name: "Watonwan County District Court",
        office: "Court Administration Office",
        address: "Watonwan County Courthouse, 710 2nd Avenue S, St. James, MN 56081",
        phone: "507-621-6005",
        hours: null,
        sourceLabel: "Watonwan County: Court Administration",
        sourceUrl: "https://www.watonwancountymn.gov/138/Court-Administration"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/wilkin-county": {
    courts: [
      {
        name: "Wilkin County District Court",
        office: "Court Administration",
        address: "300 South 5th Street, Breckenridge, MN 56520",
        phone: "218-517-6020",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Wilkin County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/wilkin.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/winona-county": {
    courts: [
      {
        name: "Winona County District Court",
        office: "Court Administration",
        address: "171 W. Third St, Winona, MN 55987",
        phone: "507-615-5183",
        hours: null,
        sourceLabel: "Winona County: FAQs",
        sourceUrl: "https://www.winonacounty.gov/FAQ.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "minnesota/wright-county": {
    courts: [
      {
        name: "Wright County District Court",
        office: "Court Administration",
        address: "3700 Braddock Ave NE, Buffalo, MN 55313",
        phone: "763-760-6300",
        hours: null,
        sourceLabel:
          "Minnesota State Law Library (Minnesota Judicial Branch): Wright County Legal Referrals",
        sourceUrl: "https://mn.gov/law-library/research-links/legal-referrals/wright.jsp"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/andrew-county": {
    courts: [
      {
        name: "Andrew County Circuit Clerk",
        office: "Circuit Clerk",
        address: "411 Court St., P.O. Box 318, Savannah, MO 64485",
        phone: "816-324-3624",
        hours: null,
        sourceLabel: "Missouri Courts, Find a Court: Andrew County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Andrew"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/benton-county": {
    courts: [
      {
        name: "Benton County Circuit Clerk",
        office: "Circuit Clerk",
        address: "316 Van Buren Road, P.O. Box 37, Warsaw, MO 65355",
        phone: "660-438-7712",
        hours: null,
        sourceLabel: "Missouri Courts, Find a Court: Benton County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Benton"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/caldwell-county": {
    courts: [
      {
        name: "Caldwell County Circuit Clerk",
        office: "Circuit Clerk",
        address: "49 East Main Street, P.O. Box 68, Kingston, MO 64650",
        phone: "816-586-2581",
        hours: "8 a.m. to 4:30 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Caldwell County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Caldwell"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/callaway-county": {
    courts: [
      {
        name: "Callaway County Circuit Clerk",
        office: "Circuit Clerk",
        address: "5 E. 2nd Street, Fulton, MO 65251",
        phone: "573-642-0780",
        hours: "8 a.m. to 5 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Callaway County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Callaway"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/camden-county": {
    courts: [
      {
        name: "Camden County Circuit Clerk",
        office: "Circuit Clerk",
        address: "1 Court Circle, Suite 8, Camdenton, MO 65020",
        phone: "573-346-4440",
        hours: "8 a.m. to 4:30 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Camden County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Camden"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/cape-girardeau-county": {
    courts: [
      {
        name: "Cape Girardeau County Circuit Clerk (Jackson)",
        office: "Circuit Clerk",
        address: "203 North High Street, Jackson, MO 63755",
        phone: "573-243-1755",
        hours: "8 a.m. to 4:30 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Cape Girardeau County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Cape%20Girardeau"
      }
    ],
    note: "The court lists separate criminal lines: circuit 573-243-1755 and associate 573-243-8446.",
    reviewedAt: "November 29, 2026"
  },
  "missouri/crawford-county": {
    courts: [
      {
        name: "Crawford County Circuit Clerk (Criminal - Annex)",
        office: "Circuit Clerk",
        address: "111 Third Street, PO Box 1550, Steelville, MO 65565",
        phone: "573-775-2149",
        hours:
          "8 a.m. to 4:30 p.m. Monday through Friday, excluding state holidays (closed noon - 1 p.m. for lunch)",
        sourceLabel: "Missouri Courts, Find a Court: Crawford County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Crawford"
      }
    ],
    note: "Criminal cases are handled at the Annex. Civil, domestic, juvenile, and probate cases are at the main courthouse, 302 W. Main Street, Steelville, 573-775-2866.",
    reviewedAt: "November 29, 2026"
  },
  "missouri/lawrence-county": {
    courts: [
      {
        name: "Lawrence County Circuit Clerk",
        office: "Circuit Clerk",
        address: "240 North Main, Suite 110, Mount Vernon, MO 65712",
        phone: "417-466-2471",
        hours: "7:30 a.m. to 4 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Lawrence County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Lawrence"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/lewis-county": {
    courts: [
      {
        name: "Lewis County Circuit Clerk",
        office: "Circuit Clerk",
        address: "100 East Lafayette, P.O. Box 8, Monticello, MO 63457",
        phone: "573-767-5352",
        hours:
          "7:30 a.m. to 4 p.m. Monday through Friday, excluding state holidays (closed 12:30 to 1 p.m. for lunch)",
        sourceLabel: "Missouri Courts, Find a Court: Lewis County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Lewis"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/morgan-county": {
    courts: [
      {
        name: "Morgan County Circuit Clerk",
        office: "Circuit Clerk",
        address: "211 East Newton Street, Suite 4, Versailles, MO 65084",
        phone: "573-378-4413",
        hours: "8 a.m. to 4:30 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Morgan County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Morgan"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/polk-county": {
    courts: [
      {
        name: "Polk County Circuit Clerk",
        office: "Circuit Clerk",
        address: "102 E. Broadway Street, Room 14, Bolivar, MO 65613",
        phone: "417-326-4912",
        hours: "8 a.m. to 4:45 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Polk County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Polk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/saline-county": {
    courts: [
      {
        name: "Saline County Circuit Clerk",
        office: "Circuit Clerk",
        address: "19 E. Arrow Street, P.O. Box 670, Marshall, MO 65340",
        phone: "660-886-2300",
        hours: "8 a.m. to 4:30 p.m. Monday through Friday, excluding state holidays",
        sourceLabel: "Missouri Courts, Find a Court: Saline County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Saline"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "missouri/stone-county": {
    courts: [
      {
        name: "Stone County Circuit Clerk",
        office: "Circuit Clerk",
        address: "110-F S. Maple Street, P.O. Box 18, Galena, MO 65656",
        phone: "417-357-6115",
        hours:
          "7:30 a.m. to 4 p.m. Monday through Friday, excluding state holidays (closed noon to 12:30 p.m. for lunch)",
        sourceLabel: "Missouri Courts, Find a Court: Stone County",
        sourceUrl:
          "https://www.courts.mo.gov/mcw/findacourt/getCountyCourtData.htm?searchCourtDropDownFooter=Stone"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/canadian-county": {
    courts: [
      {
        name: "Canadian County District Court",
        office: "Court Clerk",
        address: "301 N Choctaw, El Reno, OK 73036 (mailing: P.O. Box 730)",
        phone: "405-295-6100",
        hours: "Monday through Friday 8 am to 4:30 pm",
        sourceLabel: "Canadian County Court Clerk, county website",
        sourceUrl: "https://canadiancounty.org/157/Court-Clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/carter-county": {
    courts: [
      {
        name: "Carter County District Court",
        office: "Court Clerk",
        address: 'Carter County Courthouse, #20 "B" St SW, Ardmore, OK 73401',
        phone: "580-223-5253",
        hours: "8:30am - 4:30pm M-F",
        sourceLabel: "Carter County Court Clerk, county website",
        sourceUrl: "https://cartercountyok.us/departments/court_clerk/index.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/custer-county": {
    courts: [
      {
        name: "Custer County District Court",
        office: "Court Clerk",
        address:
          'Custer County courthouse, 675 West "B" Street, Arapaho, OK 73620 (office mailing: PO Box D, Arapaho, OK 73620)',
        phone: "580-323-3233",
        hours: "8:00 - 4:00, open noon",
        sourceLabel: "Custer County Court Clerk, county website",
        sourceUrl: "https://custer.okcounties.org/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/greer-county": {
    courts: [
      {
        name: "Greer County District Court",
        office: "Court Clerk",
        address:
          "Greer County courthouse, 106 E. Jefferson, Mangum, OK 73554 (office mailing: P.O. Box 216, Mangum, OK 73554)",
        phone: "580-782-3665",
        hours: "8:00a.m - 4:00p.m",
        sourceLabel: "Greer County Court Clerk, county website",
        sourceUrl: "https://greer.okcounties.org/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/jackson-county": {
    courts: [
      {
        name: "Jackson County District Court",
        office: "Court Clerk",
        address: "P.O. Box 616, Altus, OK 73522 (mailing; no street address on the page)",
        phone: "580-482-0448",
        hours: "M-F 8:00AM - 4:00PM",
        sourceLabel: "Jackson County Court Clerk, county website",
        sourceUrl: "https://jacksoncountyok.com/government/court_clerk/index.php"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/lincoln-county": {
    courts: [
      {
        name: "Lincoln County District Court",
        office: "Court Clerk",
        address: "811 Manvel Ave, Suite 9, Chandler, OK 74834 (mailing: PO Box 307)",
        phone: "405-258-1309",
        hours: "8:00a-4:30p Mon-Fri",
        sourceLabel: "Lincoln County Court Clerk, county website",
        sourceUrl: "https://www.lincolncountyok.gov/courtclerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/love-county": {
    courts: [
      {
        name: "Love County District Court",
        office: "Court Clerk",
        address: "405 West Main, Suite 201, Marietta, OK 73448",
        phone: "580-276-2235",
        hours: "8:00 - 4:30",
        sourceLabel: "Love County Court Clerk, county website",
        sourceUrl: "https://love.okcounties.org/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/major-county": {
    courts: [
      {
        name: "Major County District Court",
        office: "Court Clerk",
        address: "500 E. Broadway, Suite 5, Fairview, OK 73737",
        phone: "580-227-4690",
        hours: "8:30 – 4:30 unless otherwise posted",
        sourceLabel: "Major County Court Clerk, county website",
        sourceUrl: "https://majorcountyok.org/court-clerk/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/mayes-county": {
    courts: [
      {
        name: "Mayes County District Court",
        office: "Court Clerk",
        address: "One Court Place, Suite 200, Pryor, OK 74361",
        phone: "918-825-2185",
        hours: "9:00 - 5:00, open at noon",
        sourceLabel: "Mayes County Court Clerk, county website",
        sourceUrl: "https://mayes.okcounties.org/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/muskogee-county": {
    courts: [
      {
        name: "Muskogee County District Court",
        office: "Court Clerk",
        address:
          "200 State St., 2nd Fl., Muskogee, OK 74401 (mailing: P.O. Box 1350, Muskogee, OK 74402)",
        phone: "918-682-7873",
        hours: "8:00 - 4:30, open at noon",
        sourceLabel: "Muskogee County Court Clerk, county website",
        sourceUrl: "https://muskogee.okcounties.org/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/noble-county": {
    courts: [
      {
        name: "Noble County District Court",
        office: "Court Clerk",
        address: "Noble County Courthouse, 300 Courthouse Drive, Perry, OK 73077",
        phone: "580-336-5187",
        hours: null,
        sourceLabel: "Noble County website (county officers list)",
        sourceUrl: "https://noblecountyok.com/"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/ottawa-county": {
    courts: [
      {
        name: "Ottawa County District Court",
        office: "Court Clerk",
        address: "102 East Central, Ste 203, Miami, OK 74354",
        phone: "918-542-2801",
        hours: "9:00 - 5:00, closed noon",
        sourceLabel: "Ottawa County Court Clerk, county website",
        sourceUrl: "https://ottawaok.gov/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/pawnee-county": {
    courts: [
      {
        name: "Pawnee County District Court",
        office: "Court Clerk",
        address: "500 Harrison, Rm 300, Pawnee, OK 74058",
        phone: "918-762-2547",
        hours: "Monday – Friday 8 AM – 4:30 PM",
        sourceLabel: "Pawnee County Court Clerk, county website",
        sourceUrl: "https://pawneecountyok.org/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/seminole-county": {
    courts: [
      {
        name: "Seminole County District Court",
        office: "Court Clerk",
        address: "PO Box 130, Wewoka, OK 74884 (mailing; no street address given on the page)",
        phone: "405-257-6236",
        hours: "8:00am to 4:00pm",
        sourceLabel: "Seminole County Court Clerk, county website",
        sourceUrl: "https://seminolecountyok.com/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/sequoyah-county": {
    courts: [
      {
        name: "Sequoyah County District Court",
        office: "Court Clerk",
        address: "120 E. Chickasaw Ave, Suite 205, Sallisaw, OK 74955",
        phone: "918-775-4411",
        hours: "8:00 am - 4:00 pm, open noon",
        sourceLabel:
          "Sequoyah County Court Clerk (official county site, linked from seqcounty.com)",
        sourceUrl: "https://sequoyah.okcounties.org/offices/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/wagoner-county": {
    courts: [
      {
        name: "Wagoner County District Court",
        office: "Court Clerk",
        address:
          "307 E Cherokee, 1st floor, Wagoner County Court, Wagoner, OK 74467 (mailing: P.O. Box 249, Wagoner, OK 74467)",
        phone: "918-485-4508",
        hours: "Monday through Friday, 8 am to 4:30 pm (open through lunch)",
        sourceLabel: "Wagoner County Court Clerk, county directory",
        sourceUrl: "https://wagonercounty.ok.gov/Directory.aspx?did=19"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "oklahoma/washington-county": {
    courts: [
      {
        name: "Washington County District Court",
        office: "Court Clerk",
        address: "Judicial Center, 420 S. Johnstone Ave., Bartlesville, OK 74003",
        phone: "918-337-2870",
        hours: null,
        sourceLabel: "Washington County Court Clerk, county website",
        sourceUrl: "https://washingtoncountyok.gov/court-clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/angelina-county": {
    courts: [
      {
        name: "Angelina County District Clerk",
        office: "District Clerk (felonies)",
        address: "P O Box 908, Lufkin, TX 75902-0908",
        phone: "936-634-4312",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Angelina County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 908, Lufkin, TX 75902-0908",
        phone: "936-634-8339",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/burleson-county": {
    courts: [
      {
        name: "Burleson County District Clerk",
        office: "District Clerk (felonies)",
        address: "205 E Fox St, Ste 2001, Caldwell, TX 77836",
        phone: "979-567-2336",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Burleson County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "100 W Buck St, Ste 203, Caldwell, TX 77836-1762",
        phone: "979-567-2329",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/galveston-county": {
    courts: [
      {
        name: "Galveston County District Clerk",
        office: "District Clerk (felonies)",
        address: "600 59th St, Ste 4001, Galveston, TX 77551-2388",
        phone: "409-766-2424",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Galveston County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 17253, Galveston, TX 77552-7253",
        phone: "409-766-2200",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/hutchinson-county": {
    courts: [
      {
        name: "Hutchinson County District Clerk",
        office: "District Clerk (felonies)",
        address: "P O Box 580, Stinnett, TX 79083-0580",
        phone: "806-878-4017",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Hutchinson County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 1186, Stinnett, TX 79083-1186",
        phone: "806-878-4002",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/jefferson-county": {
    courts: [
      {
        name: "Jefferson County District Clerk",
        office: "District Clerk (felonies)",
        address: "1085 Pearl St, Ste 203, Beaumont, TX 77701-3553",
        phone: "409-835-8580",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Jefferson County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 1151, Beaumont, TX 77704-1151",
        phone: "409-835-8475",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/kendall-county": {
    courts: [
      {
        name: "Kendall County District Clerk",
        office: "District Clerk (felonies)",
        address: "201 E San Antonio St, Ste 201, Boerne, TX 78006-2032",
        phone: "830-249-9343",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Kendall County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "201 E San Antonio St, Ste 127, Boerne, TX 78006-2049",
        phone: "830-249-9343, ext. 231",
        hours: "Monday through Friday, 8:00 a.m. to 4:30 p.m.; closed noon to 1:00 p.m.",
        sourceLabel: "Kendall County Clerk",
        sourceUrl: "https://www.kendallcountytx.gov/175/County-Clerk"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/kleberg-county": {
    courts: [
      {
        name: "Kleberg County District Clerk",
        office: "District Clerk (felonies)",
        address: "P O Box 312, Kingsville, TX 78364-0312",
        phone: "361-595-8561",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Kleberg County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 1327, Kingsville, TX 78364-1327",
        phone: "361-595-8548",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/milam-county": {
    courts: [
      {
        name: "Milam County District Clerk",
        office: "District Clerk (felonies)",
        address: "102 S Fannin, Ste 5, Cameron, TX 76520-4200",
        phone: "254-697-7052",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Milam County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "806 N Crockett St, Ste A, Cameron, TX 76520-3939",
        phone: "254-697-7049",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/potter-county": {
    courts: [
      {
        name: "Potter County District Clerk",
        office: "District Clerk (felonies)",
        address: "350 SE 6th, Ste 1B, Amarillo, TX 79101",
        phone: "806-379-2300",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Potter County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 9638, Amarillo, TX 79105-9638",
        phone: "806-379-2275",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/robertson-county": {
    courts: [
      {
        name: "Robertson County District Clerk",
        office: "District Clerk (felonies)",
        address: "P O Box 250, Franklin, TX 77856-0250",
        phone: "979-828-3636",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Robertson County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "103 E Morgan St, Franklin, TX 77856",
        phone: "979-828-4130",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/tom-green-county": {
    courts: [
      {
        name: "Tom Green County District Clerk",
        office: "District Clerk (felonies)",
        address: "112 W Beauregard, San Angelo, TX 76903-5850",
        phone: "325-659-6579",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Tom Green County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "124 W Beauregard, San Angelo, TX 76903-5835",
        phone: "325-659-6553",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/upshur-county": {
    courts: [
      {
        name: "Upshur County District Clerk",
        office: "District Clerk (felonies)",
        address: "405 N Titus, Gilmer, TX 75644",
        phone: "903-843-5031",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Upshur County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "P O Box 730, Gilmer, TX 75644-0730",
        phone: "903-843-4015",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  },
  "texas/washington-county": {
    courts: [
      {
        name: "Washington County District Clerk",
        office: "District Clerk (felonies)",
        address: "100 E Main, Ste 304, Brenham, TX 77833-3753",
        phone: "979-277-6200",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      },
      {
        name: "Washington County Clerk",
        office: "County Clerk (misdemeanors)",
        address: "100 E Main, Ste 102, Brenham, TX 77833",
        phone: "979-277-6200",
        hours: null,
        sourceLabel: "Texas Judicial Directory, Office of Court Administration",
        sourceUrl: "https://card.txcourts.gov/DirectorySearch.aspx"
      }
    ],
    note: null,
    reviewedAt: "November 29, 2026"
  }
};

export function findCountyCourts(state: string, county: string): CountyCourtProfile | undefined {
  return courts[`${state}/${county}`];
}

export const countyCourtKeys = Object.freeze(Object.keys(courts));
