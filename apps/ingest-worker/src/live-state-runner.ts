import {
  executeLiveSource,
  type LiveJobDependencies,
  type LiveJobExecution
} from "./live-job-runner.ts";
import { runCountySequence, type CountyIngestResult } from "./county-sequence.ts";
import type { WorkerConfig } from "./config.ts";

export type LiveState =
  | "IA"
  | "MN"
  | "TX"
  | "AR"
  | "OK"
  | "MO"
  | "KS"
  | "AL"
  | "FL"
  | "GA"
  | "SC"
  | "OH"
  | "IL"
  | "NC"
  | "TN"
  | "KY"
  | "IN"
  | "LA"
  | "WI";

export type LiveStateSource = Readonly<{
  countySlug: string;
  adapterKey: string;
  sourceHost: string;
  /** Other hosts the adapter reads from, such as a roster site's settings file. */
  extraSourceHosts?: readonly string[];
}>;

const LIVE_STATE_SOURCES: Readonly<Record<LiveState, readonly LiveStateSource[]>> = {
  IA: [
    {
      countySlug: "dallas",
      adapterKey: "dallas-newworld-inmate-inquiry",
      sourceHost: "inmates.dallascountyiowa.gov"
    },
    {
      countySlug: "cedar",
      adapterKey: "cedar-county-iowa-current-roster",
      sourceHost: "cedarcounty.iowa.gov"
    },
    {
      countySlug: "black-hawk",
      adapterKey: "black-hawk-county-iowa-current-roster",
      sourceHost: "www.bhcso.org"
    },
    {
      countySlug: "cerro-gordo",
      adapterKey: "cerro-gordo-county-iowa-current-roster",
      sourceHost: "sofiles.cerrogordo.gov"
    },
    {
      countySlug: "johnson",
      adapterKey: "johnson-county-iowa-current-roster",
      sourceHost: "ww1.johnsoncountyiowa.gov"
    },
    {
      countySlug: "woodbury",
      adapterKey: "woodbury-county-iowa-current-roster",
      sourceHost: "injail.wcicc.com"
    },
    {
      countySlug: "marshall",
      adapterKey: "marshall-county-iowa-current-roster",
      sourceHost: "marshall-so-ia.zuercherportal.com"
    },
    {
      countySlug: "wapello",
      adapterKey: "wapello-county-iowa-current-roster",
      sourceHost: "wapello-so-ia.zuercherportal.com"
    },
    {
      countySlug: "ida",
      adapterKey: "ida-county-ia-current-roster",
      sourceHost: "www.idacountysheriff.us"
    }
  ],
  MN: [
    {
      countySlug: "ramsey",
      adapterKey: "ramsey-county-mn-current-roster",
      sourceHost: "opendata.ramseycountymn.gov"
    },
    {
      countySlug: "stearns",
      adapterKey: "stearns-county-mn-current-roster",
      sourceHost: "jailroster.stearnscountymn.gov"
    },
    {
      countySlug: "anoka",
      adapterKey: "anoka-county-mn-current-roster",
      sourceHost: "incustodysearch.co.anoka.mn.us"
    },
    // Mower is paused: on 2026-12-03 its PDF roster was removed for a ProPhoenix inmate search
    // whose in-custody list includes people with past "Released Date" values, so current custody
    // cannot be read from it reliably.
    {
      countySlug: "wright",
      adapterKey: "wright-county-mn-current-roster",
      sourceHost: "www.wrightcountymn.gov"
    },
    {
      countySlug: "carlton",
      adapterKey: "carlton-county-mn-current-roster",
      sourceHost: "jailroster.co.carlton.mn.us"
    },
    {
      countySlug: "douglas",
      adapterKey: "douglas-county-mn-current-roster",
      sourceHost: "www.douglascountymn.gov"
    },
    {
      countySlug: "st-louis",
      adapterKey: "st-louis-county-mn-current-roster",
      sourceHost: "www.stlouiscountymn.gov"
    },
    {
      countySlug: "steele",
      adapterKey: "steele-county-mn-current-roster",
      sourceHost: "www.steelecountymn.gov"
    },
    {
      countySlug: "crow-wing",
      adapterKey: "crow-wing-county-mn-current-roster",
      sourceHost: "www3.crowwing.us"
    },
    {
      countySlug: "renville",
      adapterKey: "renville-county-mn-current-roster",
      sourceHost: "custody.renvillecountymn.gov"
    },
    {
      countySlug: "otter-tail",
      adapterKey: "otter-tail-county-mn-current-roster",
      sourceHost: "web1.co.ottertail.mn.us"
    },
    {
      countySlug: "sherburne",
      adapterKey: "sherburne-county-mn-current-roster",
      sourceHost: "inmatelocatorext.co.sherburne.mn.us"
    },
    {
      countySlug: "kandiyohi",
      adapterKey: "kandiyohi-county-mn-current-roster",
      sourceHost: "www2.kcmn.us"
    },
    {
      countySlug: "washington",
      adapterKey: "washington-county-mn-current-roster",
      sourceHost: "web1.washingtoncountymn.gov"
    },
    {
      countySlug: "dakota",
      adapterKey: "dakota-county-mn-current-roster",
      sourceHost: "dakotacountymn.gov"
    },
    {
      countySlug: "clay",
      adapterKey: "clay-county-mn-current-roster",
      sourceHost: "files.claycountymn.gov"
    },
    {
      countySlug: "winona",
      adapterKey: "winona-county-mn-current-roster",
      sourceHost: "www.winonaco.com"
    },
    {
      countySlug: "hennepin",
      adapterKey: "hennepin-county-mn-current-roster",
      sourceHost: "api.hennepincounty.gov",
      // The roster site's config.json carries the API key the site sends.
      extraSourceHosts: ["jailroster.hennepin.us"]
    },
    {
      countySlug: "nobles",
      adapterKey: "nobles-county-mn-current-roster",
      sourceHost: "ftp.co.nobles.mn.us"
    },
    {
      countySlug: "benton",
      adapterKey: "benton-county-mn-current-roster",
      sourceHost: "api.correctionsrecordssearch.com"
    },
    {
      countySlug: "freeborn",
      adapterKey: "freeborn-county-mn-current-roster",
      sourceHost: "www.freeborncountymn.gov"
    },
    {
      countySlug: "cottonwood",
      adapterKey: "cottonwood-county-mn-current-roster",
      sourceHost: "cms5.revize.com"
    },
    {
      countySlug: "redwood",
      adapterKey: "redwood-county-mn-current-roster",
      sourceHost: "redwoodcounty-mn.gov"
    },
    {
      countySlug: "clearwater",
      adapterKey: "clearwater-county-mn-current-roster",
      sourceHost: "map.co.clearwater.mn.us"
    },
    {
      countySlug: "roseau",
      adapterKey: "roseau-county-mn-current-roster",
      sourceHost: "s3.us-east-2.amazonaws.com"
    },
    {
      countySlug: "hubbard",
      adapterKey: "hubbard-county-mn-current-roster",
      sourceHost: "prophoenix.co.hubbard.mn.us"
    },
    {
      countySlug: "kanabec",
      adapterKey: "kanabec-county-mn-current-roster",
      sourceHost: "jail.kanabec.org"
    },
    {
      countySlug: "meeker",
      adapterKey: "meeker-county-mn-current-roster",
      sourceHost: "www.meekercountymn.gov"
    },
    {
      countySlug: "wilkin",
      adapterKey: "wilkin-county-mn-current-roster",
      sourceHost: "co.wilkin.mn.us"
    },
    {
      countySlug: "watonwan",
      adapterKey: "watonwan-county-mn-current-roster",
      sourceHost: "www.watonwancountymn.gov"
    }
  ],
  TX: [
    {
      countySlug: "milam",
      adapterKey: "milam-county-tx-current-roster",
      sourceHost: "www.milamcountysherifftx.org"
    },
    // Hutchinson is paused: its sheriff domain stopped resolving on 2026-09-30, and the county's
    // replacement page is a hand-typed list labelled "Recently Released Inmates".
    {
      countySlug: "kendall",
      adapterKey: "kendall-county-tx-current-roster",
      sourceHost: "www.kendallcountysheriff.com"
    },
    {
      countySlug: "kleberg",
      adapterKey: "kleberg-county-tx-current-roster",
      sourceHost: "www.klebergcoso.org"
    },
    {
      countySlug: "burleson",
      adapterKey: "burleson-county-tx-current-roster",
      sourceHost: "www.burlesoncountysherifftx.org"
    },
    {
      countySlug: "tom-green",
      adapterKey: "tom-green-county-tx-current-roster",
      sourceHost: "www.tomgreencountysheriff.org"
    },
    {
      countySlug: "angelina",
      adapterKey: "angelina-county-tx-current-roster",
      sourceHost: "www.angelinacounty.net"
    },
    {
      countySlug: "robertson",
      adapterKey: "robertson-county-tx-current-roster",
      sourceHost: "www.robertsoncountysherifftx.org"
    },
    {
      countySlug: "upshur",
      adapterKey: "upshur-county-tx-current-roster",
      sourceHost: "upshur-so-tx.zuercherportal.com"
    },
    {
      countySlug: "washington",
      adapterKey: "washington-county-tx-current-roster",
      sourceHost: "washington-911-tx.zuercherportal.com"
    },
    {
      countySlug: "jefferson",
      adapterKey: "jefferson-county-tx-current-roster",
      sourceHost: "jeffersoncountytx.gov"
    },
    {
      countySlug: "galveston",
      adapterKey: "galveston-county-tx-current-roster",
      sourceHost: "p2c.galvestoncountytx.gov"
    },
    {
      countySlug: "potter",
      adapterKey: "potter-county-tx-current-roster",
      sourceHost: "public.pottercountysheriff.org"
    }
  ],
  AR: [
    {
      countySlug: "jefferson",
      adapterKey: "jefferson-county-ar-current-roster",
      sourceHost: "www.jeffcoso.org"
    },
    {
      countySlug: "logan",
      adapterKey: "logan-county-ar-current-roster",
      sourceHost: "www.loganso.com"
    },
    {
      countySlug: "greene",
      adapterKey: "greene-county-ar-current-roster",
      sourceHost: "www.greenesoar.gov"
    },
    {
      countySlug: "cleburne",
      adapterKey: "cleburne-county-ar-current-roster",
      sourceHost: "www.cleburnearso.gov"
    },
    {
      countySlug: "sharp",
      adapterKey: "sharp-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "stone",
      adapterKey: "stone-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "faulkner",
      adapterKey: "faulkner-county-ar-current-roster",
      sourceHost: "www.fcso.ar.gov"
    },
    {
      countySlug: "hot-spring",
      adapterKey: "hot-spring-county-ar-current-roster",
      sourceHost: "www.hotspringcountysoar.gov"
    },
    {
      countySlug: "baxter",
      adapterKey: "baxter-county-ar-current-roster",
      sourceHost: "www.baxtercountysheriff.com"
    },
    {
      countySlug: "st-francis",
      adapterKey: "st-francis-county-ar-current-roster",
      sourceHost: "www.stfranciscountysheriff.org"
    },
    {
      countySlug: "mississippi",
      adapterKey: "mississippi-county-ar-current-roster",
      sourceHost: "www.mississippicountysheriffar.org"
    },
    {
      countySlug: "randolph",
      adapterKey: "randolph-county-ar-current-roster",
      sourceHost: "www.randolphcountysheriff.org"
    },
    {
      countySlug: "hempstead",
      adapterKey: "hempstead-county-ar-current-roster",
      sourceHost: "www.hempsteadcountysheriff.org"
    },
    {
      countySlug: "izard",
      adapterKey: "izard-county-ar-current-roster",
      sourceHost: "www.izardcountysheriff.org"
    },
    {
      countySlug: "cross",
      adapterKey: "cross-county-ar-current-roster",
      sourceHost: "www.crosscountysheriff.org"
    },
    {
      countySlug: "carroll",
      adapterKey: "carroll-county-ar-current-roster",
      sourceHost: "www.carrollcountysheriffar.gov"
    },
    {
      countySlug: "poinsett",
      adapterKey: "poinsett-county-ar-current-roster",
      sourceHost: "www.poinsettsheriffar.gov"
    },
    {
      countySlug: "lonoke",
      adapterKey: "lonoke-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "independence",
      adapterKey: "independence-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "dallas",
      adapterKey: "dallas-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "newton",
      adapterKey: "newton-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "searcy",
      adapterKey: "searcy-county-ar-current-roster",
      sourceHost: "www.myr2m.com"
    },
    {
      countySlug: "pulaski",
      adapterKey: "pulaski-county-ar-current-roster",
      sourceHost: "api.correctionsrecordssearch.com"
    },
    {
      countySlug: "sebastian",
      adapterKey: "sebastian-county-ar-current-roster",
      sourceHost: "inmate.sebastiancountyar.gov"
    }
  ],
  OK: [
    {
      countySlug: "wagoner",
      adapterKey: "wagoner-county-ok-current-roster",
      sourceHost: "www.wagonercountyso.org"
    },
    {
      countySlug: "lincoln",
      adapterKey: "lincoln-county-ok-current-roster",
      sourceHost: "lincolncountysheriffok.gov"
    },
    {
      countySlug: "pawnee",
      adapterKey: "pawnee-county-ok-current-roster",
      sourceHost: "www.pawneecountysook.gov"
    },
    {
      countySlug: "seminole",
      adapterKey: "seminole-county-ok-current-roster",
      sourceHost: "www.seminolecosheriff.com"
    },
    {
      countySlug: "carter",
      adapterKey: "carter-county-ok-current-roster",
      sourceHost: "www.cartercountysheriff.us"
    },
    {
      countySlug: "canadian",
      adapterKey: "canadian-county-ok-current-roster",
      sourceHost: "ccsheriff.net"
    },
    {
      countySlug: "sequoyah",
      adapterKey: "sequoyah-county-ok-current-roster",
      sourceHost: "scsok.org"
    },
    {
      countySlug: "muskogee",
      adapterKey: "muskogee-county-ok-current-roster",
      sourceHost: "www.muskogeeso.org"
    },
    {
      countySlug: "ottawa",
      adapterKey: "ottawa-county-ok-current-roster",
      sourceHost: "www.ottawacountysook.gov"
    },
    {
      countySlug: "love",
      adapterKey: "love-county-ok-current-roster",
      sourceHost: "www.lovecosheriff.com"
    },
    {
      countySlug: "greer",
      adapterKey: "greer-county-ok-current-roster",
      sourceHost: "www.greercountysheriff.org"
    },
    {
      countySlug: "major",
      adapterKey: "major-county-ok-current-roster",
      sourceHost: "www.majorcosheriff.com"
    },
    {
      countySlug: "jackson",
      adapterKey: "jackson-county-ok-current-roster",
      sourceHost: "www.jacksoncountyso.com"
    },
    {
      countySlug: "custer",
      adapterKey: "custer-county-ok-current-roster",
      sourceHost: "custercountysheriffok.gov"
    },
    {
      countySlug: "craig",
      adapterKey: "craig-county-ok-current-roster",
      sourceHost: "craigcountyso.com"
    },
    {
      countySlug: "noble",
      adapterKey: "noble-county-ok-current-roster",
      sourceHost: "www.noblecosook.gov"
    },
    {
      countySlug: "washington",
      adapterKey: "washington-county-ok-current-roster",
      sourceHost: "www.washingtoncosheriff.com"
    },
    {
      countySlug: "mayes",
      adapterKey: "mayes-county-ok-current-roster",
      sourceHost: "www.mayessheriff.org"
    }
  ],
  MO: [
    {
      countySlug: "crawford",
      adapterKey: "crawford-county-mo-current-roster",
      sourceHost: "www.crawfordcountyso.org"
    },
    {
      countySlug: "camden",
      adapterKey: "camden-county-mo-current-roster",
      sourceHost: "www.camdencountymosheriff.org"
    },
    {
      countySlug: "polk",
      adapterKey: "polk-county-mo-current-roster",
      sourceHost: "www.polkcountymosheriff.org"
    },
    {
      countySlug: "benton",
      adapterKey: "benton-county-mo-current-roster",
      sourceHost: "www.bentoncountysheriffmo.org"
    },
    {
      countySlug: "stone",
      adapterKey: "stone-county-mo-current-roster",
      sourceHost: "www.stonecountymosheriff.com"
    },
    {
      countySlug: "lawrence",
      adapterKey: "lawrence-county-mo-current-roster",
      sourceHost: "www.lawrencecosheriff.com"
    },
    {
      countySlug: "lewis",
      adapterKey: "lewis-county-mo-current-roster",
      sourceHost: "www.lewiscosheriff.org"
    },
    {
      countySlug: "morgan",
      adapterKey: "morgan-county-mo-current-roster",
      sourceHost: "www.morgancountymoso.org"
    },
    {
      countySlug: "andrew",
      adapterKey: "andrew-county-mo-current-roster",
      sourceHost: "www.andrewcountysheriff.org"
    },
    {
      countySlug: "callaway",
      adapterKey: "callaway-county-mo-current-roster",
      sourceHost: "www.callawaysheriff.org"
    },
    {
      countySlug: "saline",
      adapterKey: "saline-county-mo-current-roster",
      sourceHost: "www.salinecountysheriff.com"
    },
    {
      countySlug: "cape-girardeau",
      adapterKey: "cape-girardeau-county-mo-current-roster",
      sourceHost: "www.capecountysheriff.org"
    },
    {
      countySlug: "caldwell",
      adapterKey: "caldwell-county-mo-current-roster",
      sourceHost: "www.caldwellcosdmo.gov"
    }
  ],
  KS: [
    {
      countySlug: "bourbon",
      adapterKey: "bourbon-county-ks-current-roster",
      sourceHost: "www.bourboncountysheriffks.org"
    },
    {
      countySlug: "coffey",
      adapterKey: "coffey-county-ks-current-roster",
      sourceHost: "www.coffeycountysheriff.org"
    },
    {
      countySlug: "atchison",
      adapterKey: "atchison-county-ks-current-roster",
      sourceHost: "www.atcosheriffks.org"
    },
    {
      countySlug: "leavenworth",
      adapterKey: "leavenworth-county-ks-current-roster",
      sourceHost: "www.lvsheriff.org"
    },
    {
      countySlug: "jefferson",
      adapterKey: "jefferson-county-ks-current-roster",
      sourceHost: "www.jeffersoncountykssheriff.com"
    },
    {
      countySlug: "woodson",
      adapterKey: "woodson-county-ks-current-roster",
      sourceHost: "www.woodsonsheriff.com"
    },
    {
      countySlug: "cherokee",
      adapterKey: "cherokee-county-ks-current-roster",
      sourceHost: "www.cherokeecountykssheriff.com"
    },
    {
      countySlug: "labette",
      adapterKey: "labette-county-ks-current-roster",
      sourceHost: "www.labettecountykssheriff.org"
    },
    {
      countySlug: "jackson",
      adapterKey: "jackson-county-ks-current-roster",
      sourceHost: "www.jasoks.org"
    },
    {
      countySlug: "brown",
      adapterKey: "brown-county-ks-current-roster",
      sourceHost: "www.brownso.org"
    },
    {
      countySlug: "nemaha",
      adapterKey: "nemaha-county-ks-current-roster",
      sourceHost: "nemahasoks.gov"
    }
  ],
  AL: [
    {
      countySlug: "franklin",
      adapterKey: "franklin-county-al-current-roster",
      sourceHost: "www.franklinsheriff.org"
    },
    {
      countySlug: "chilton",
      adapterKey: "chilton-county-al-current-roster",
      sourceHost: "www.chiltoncountyso.org"
    },
    {
      countySlug: "st-clair",
      adapterKey: "st-clair-county-al-current-roster",
      sourceHost: "www.stclairsheriff.org"
    },
    {
      countySlug: "jackson",
      adapterKey: "jackson-county-al-current-roster",
      sourceHost: "www.jacksoncountysheriffal.org"
    },
    {
      countySlug: "marshall",
      adapterKey: "marshall-county-al-current-roster",
      sourceHost: "www.marshallso.org"
    },
    {
      countySlug: "marion",
      adapterKey: "marion-county-al-current-roster",
      sourceHost: "www.marionsoal.com"
    },
    {
      countySlug: "dekalb",
      adapterKey: "dekalb-county-al-current-roster",
      sourceHost: "www.dekalbcountysheriff.org"
    },
    {
      countySlug: "elmore",
      adapterKey: "elmore-county-al-current-roster",
      sourceHost: "www.elmoreso.com"
    },
    {
      countySlug: "cherokee",
      adapterKey: "cherokee-county-al-current-roster",
      sourceHost: "www.cherokeecountyalsheriff.com"
    },
    {
      countySlug: "mobile",
      adapterKey: "mobile-county-al-current-roster",
      sourceHost: "all.mobileso.com"
    },
    {
      countySlug: "colbert",
      adapterKey: "colbert-county-al-current-roster",
      sourceHost: "www.colbertsheriff.net"
    },
    {
      countySlug: "pickens",
      adapterKey: "pickens-county-al-current-roster",
      sourceHost: "www.pcsoal.org"
    }
  ],
  FL: [
    {
      countySlug: "walton",
      adapterKey: "walton-county-fl-current-roster",
      sourceHost: "nwscorrections.waltonso.org"
    },
    {
      countySlug: "flagler",
      adapterKey: "flagler-county-fl-current-roster",
      sourceHost: "nwwebcad.fcpsn.org"
    }
  ],
  GA: [
    {
      countySlug: "cherokee",
      adapterKey: "cherokee-county-ga-current-roster",
      sourceHost: "sheriff.cherokeecountyga.gov"
    },
    {
      countySlug: "douglas",
      adapterKey: "douglas-county-ga-current-roster",
      sourceHost: "douglas-so-ga.zuercherportal.com"
    },
    {
      countySlug: "athens-clarke",
      adapterKey: "athens-clarke-county-ga-current-roster",
      sourceHost: "enigma.accgov.com"
    },
    {
      countySlug: "houston",
      adapterKey: "houston-county-ga-current-roster",
      sourceHost: "houston-so-ga.zuercherportal.com"
    },
    {
      countySlug: "catoosa",
      adapterKey: "catoosa-county-ga-current-roster",
      sourceHost: "catoosa-so-ga.zuercherportal.com"
    },
    {
      countySlug: "toombs",
      adapterKey: "toombs-county-ga-current-roster",
      sourceHost: "toombs-so-ga.zuercherportal.com"
    }
  ],
  SC: [
    {
      countySlug: "anderson",
      adapterKey: "anderson-county-sc-current-roster",
      sourceHost: "anderson-so-sc.zuercherportal.com"
    },
    {
      countySlug: "pickens",
      adapterKey: "pickens-county-sc-current-roster",
      sourceHost: "pickens-so-sc.zuercherportal.com"
    },
    {
      countySlug: "oconee",
      adapterKey: "oconee-county-sc-current-roster",
      sourceHost: "oconee-so-sc.zuercherportal.com"
    },
    {
      countySlug: "laurens",
      adapterKey: "laurens-county-sc-current-roster",
      sourceHost: "laurens-911-sc.zuercherportal.com"
    },
    {
      countySlug: "union",
      adapterKey: "union-county-sc-current-roster",
      sourceHost: "union-so-sc.zuercherportal.com"
    },
    {
      countySlug: "colleton",
      adapterKey: "colleton-county-sc-current-roster",
      sourceHost: "colleton-so-sc.zuercherportal.com"
    }
  ],
  OH: [
    {
      countySlug: "clermont",
      adapterKey: "clermont-county-oh-current-roster",
      sourceHost: "clermontsheriff.org"
    },
    {
      countySlug: "licking",
      adapterKey: "licking-county-oh-current-roster",
      sourceHost: "apps.lickingcounty.gov"
    },
    {
      countySlug: "lake",
      adapterKey: "lake-county-oh-current-roster",
      sourceHost: "webapps.lakecountyohio.gov"
    },
    {
      countySlug: "tuscarawas",
      adapterKey: "tuscarawas-county-oh-current-roster",
      sourceHost: "cms3.revize.com"
    },
    {
      countySlug: "knox",
      adapterKey: "knox-county-oh-current-roster",
      sourceHost: "www.clerkofcourts.co.knox.oh.us"
    },
    {
      countySlug: "ashland",
      adapterKey: "ashland-county-oh-current-roster",
      sourceHost: "ashland-so-oh.zuercherportal.com"
    },
    {
      countySlug: "paulding",
      adapterKey: "paulding-county-oh-current-roster",
      sourceHost: "paulding-so-oh.zuercherportal.com"
    }
  ],
  IL: [
    {
      countySlug: "menard",
      adapterKey: "menard-county-il-current-roster",
      sourceHost: "menard-911-il.zuercherportal.com"
    }
  ],
  NC: [
    {
      countySlug: "catawba",
      adapterKey: "catawba-county-nc-current-roster",
      sourceHost: "injail.catawbacountync.gov"
    }
  ],
  TN: [
    {
      countySlug: "fayette",
      adapterKey: "fayette-county-tn-current-roster",
      sourceHost: "fayette-911-tn.zuercherportal.com"
    }
  ],
  KY: [
    {
      countySlug: "grayson",
      adapterKey: "grayson-county-ky-current-roster",
      sourceHost: "jms.combinedpublic.net"
    }
  ],
  IN: [
    {
      countySlug: "jefferson",
      adapterKey: "jefferson-county-in-current-roster",
      sourceHost: "jefferson-911-in.zuercherportal.com"
    },
    {
      countySlug: "wayne",
      adapterKey: "wayne-county-in-current-roster",
      sourceHost: "wayne-so-in.zuercherportal.com"
    }
  ],
  LA: [
    {
      countySlug: "st-charles",
      adapterKey: "st-charles-parish-la-current-roster",
      sourceHost: "stcharles-so-la.zuercherportal.com"
    },
    {
      countySlug: "st-john-the-baptist",
      adapterKey: "st-john-the-baptist-parish-la-current-roster",
      sourceHost: "stjohn-so-la.zuercherportal.com"
    },
    {
      countySlug: "iberville",
      adapterKey: "iberville-parish-la-current-roster",
      sourceHost: "iberville-911-la.zuercherportal.com"
    },
    {
      countySlug: "assumption",
      adapterKey: "assumption-parish-la-current-roster",
      sourceHost: "portal.la-assumption-so.centralsquarecloud.com"
    }
  ],
  WI: [
    {
      countySlug: "st-croix",
      adapterKey: "st-croix-county-wi-current-roster",
      sourceHost: "stcroix-so-wi.zuercherportal.com"
    }
  ]
};

/** Every county each state's live run refreshes, for checks that cover the whole list. */
export function liveStateSources(state: LiveState): readonly LiveStateSource[] {
  return LIVE_STATE_SOURCES[state];
}

// Source sites sometimes change mid-read or publish a half-updated record; a short pause usually
// clears it, so a failed county gets one more attempt before the run is reported.
const COUNTY_RETRY_DELAY_MS = 3 * 60 * 1_000;

export interface LiveStateRetryOptions {
  readonly retryDelayMs?: number;
  readonly sleep?: (ms: number) => Promise<void>;
}

export interface LiveStateExecution {
  readonly state: LiveState;
  readonly results: readonly CountyIngestResult<LiveJobExecution>[];
}

function countySucceeded(result: CountyIngestResult<LiveJobExecution>): boolean {
  return result.ok && result.value?.result.ok === true;
}

export function liveStateSucceeded(
  results: readonly CountyIngestResult<LiveJobExecution>[]
): boolean {
  return results.length > 0 && results.every(countySucceeded);
}

/**
 * Runs the approved adapter set for one state in declaration order. Each state remains explicit so
 * an unapproved county cannot be reached through a generic live-ingest path.
 */
/**
 * A county whose run threw before it could report (a database or setup error) would otherwise
 * fail silently. The error's class, its SQLSTATE code, and a known reason are logged; the message
 * is logged only for a database resource refusal (SQLSTATE class 5x), with URLs and hosts removed.
 */
function logRejectedCounties(
  results: readonly CountyIngestResult<unknown>[],
  dependencies: LiveJobDependencies
): void {
  for (const result of results) {
    if (result.ok) continue;
    type ErrorShape = { name?: unknown; code?: unknown; message?: unknown; cause?: unknown };
    const outer = result.error as ErrorShape | undefined;
    // Query errors wrap the database driver's error as their cause.
    const inner = (outer?.cause ?? undefined) as ErrorShape | undefined;
    const error = inner?.code !== undefined ? inner : outer;
    const message = [outer?.message, inner?.message]
      .filter((part): part is string => typeof part === "string")
      .join(" ");
    const reason = /compute time quota/i.test(message)
      ? "compute_quota"
      : /data transfer quota/i.test(message)
        ? "transfer_quota"
        : /size limit|could not extend file/i.test(message)
          ? "storage_limit"
          : /too many connections|connection limit/i.test(message)
            ? "connection_limit"
            : /ECONNREFUSED|ENOTFOUND|ETIMEDOUT|timeout/i.test(message)
              ? "connection_failed"
              : /password authentication|authentication failed/i.test(message)
                ? "authentication_failed"
                : /No approved official source|No enabled adapter|No facility/i.test(message)
                  ? "source_not_configured"
                  : "other";
    dependencies.logger.warn("ingest.live.county_rejected", {
      countySlug: result.countySlug,
      errorClass: typeof error?.name === "string" ? error.name : "unknown",
      sqlState: typeof error?.code === "string" ? error.code.slice(0, 10) : null,
      reason,
      // Database refusals (quota, limits) explain themselves; anything that looks like a
      // connection string or host is removed first.
      detail:
        reason === "other" && typeof error?.code === "string" && /^5/.test(error.code)
          ? (typeof error.message === "string" ? error.message : "")
              .replace(/\S+:\/\/\S+/g, "[url]")
              .replace(/\b[\w.-]+\.(?:neon\.tech|aws\.neon\.tech)\b/gi, "[host]")
              .slice(0, 300)
          : null
    });
  }
}

export async function executeLiveState(
  config: WorkerConfig,
  state: LiveState,
  dependencies: LiveJobDependencies,
  retry: LiveStateRetryOptions = {}
): Promise<LiveStateExecution> {
  const sources = LIVE_STATE_SOURCES[state];
  if (sources.length === 0) {
    throw new Error(`No live source adapters are configured for state: ${state}`);
  }

  const task = (source: LiveStateSource) => ({
    countySlug: source.countySlug,
    run: () =>
      executeLiveSource(
        {
          ...config,
          liveSourceAdapterKey: source.adapterKey,
          sourceHostAllowlist: [source.sourceHost, ...(source.extraSourceHosts ?? [])]
        },
        dependencies
      )
  });

  const firstPass = await runCountySequence(sources.map(task));
  logRejectedCounties(firstPass, dependencies);
  const failedSources = sources.filter((_, index) => {
    const result = firstPass[index];
    return result === undefined || !countySucceeded(result);
  });
  if (failedSources.length === 0) return { state, results: firstPass };

  const sleep =
    retry.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  await sleep(retry.retryDelayMs ?? COUNTY_RETRY_DELAY_MS);
  const retried = await runCountySequence(failedSources.map(task));
  logRejectedCounties(retried, dependencies);
  const retriedBySlug = new Map(retried.map((result) => [result.countySlug, result]));

  return {
    state,
    results: firstPass.map((result) => retriedBySlug.get(result.countySlug) ?? result)
  };
}
