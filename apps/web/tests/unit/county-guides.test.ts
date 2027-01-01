import { describe, expect, it } from "vitest";
import { countyGuideKeys, findCountyGuide } from "../../src/lib/county-guides";

const liveCountyKeys = [
  "iowa/dallas-county",
  "iowa/cedar-county",
  "iowa/black-hawk-county",
  "iowa/cerro-gordo-county",
  "minnesota/mower-county",
  "minnesota/ramsey-county",
  "minnesota/stearns-county",
  "minnesota/anoka-county",
  "minnesota/wright-county",
  "minnesota/carlton-county",
  "minnesota/douglas-county",
  "minnesota/st-louis-county",
  "minnesota/steele-county",
  "minnesota/crow-wing-county",
  "minnesota/renville-county",
  "minnesota/otter-tail-county",
  "minnesota/sherburne-county",
  "minnesota/kandiyohi-county",
  "minnesota/washington-county",
  "minnesota/dakota-county",
  "minnesota/clay-county",
  "minnesota/winona-county",
  "minnesota/hennepin-county",
  "minnesota/nobles-county",
  "minnesota/benton-county",
  "minnesota/freeborn-county",
  "minnesota/cottonwood-county",
  "minnesota/redwood-county",
  "minnesota/watonwan-county",
  "minnesota/clearwater-county",
  "minnesota/roseau-county",
  "minnesota/hubbard-county",
  "minnesota/kanabec-county",
  "minnesota/meeker-county",
  "minnesota/wilkin-county",
  "iowa/johnson-county",
  "iowa/polk-county",
  "iowa/woodbury-county",
  "iowa/clinton-county",
  "iowa/marshall-county",
  "iowa/wapello-county",
  "iowa/ida-county",
  "texas/milam-county",
  "texas/hutchinson-county",
  "texas/kendall-county",
  "texas/kleberg-county",
  "texas/burleson-county",
  "texas/tom-green-county",
  "texas/angelina-county",
  "texas/robertson-county",
  "texas/upshur-county",
  "texas/washington-county",
  "texas/jefferson-county",
  "texas/galveston-county",
  "texas/potter-county",
  "arkansas/jefferson-county",
  "arkansas/logan-county",
  "arkansas/greene-county",
  "arkansas/cleburne-county",
  "arkansas/sharp-county",
  "arkansas/stone-county",
  "arkansas/faulkner-county",
  "arkansas/hot-spring-county",
  "arkansas/baxter-county",
  "arkansas/st-francis-county",
  "arkansas/mississippi-county",
  "arkansas/randolph-county",
  "arkansas/hempstead-county",
  "arkansas/izard-county",
  "arkansas/cross-county",
  "arkansas/carroll-county",
  "arkansas/poinsett-county",
  "arkansas/lonoke-county",
  "arkansas/independence-county",
  "arkansas/dallas-county",
  "arkansas/newton-county",
  "arkansas/searcy-county",
  "arkansas/pulaski-county",
  "arkansas/sebastian-county",
  "oklahoma/wagoner-county",
  "oklahoma/lincoln-county",
  "oklahoma/pawnee-county",
  "oklahoma/seminole-county",
  "oklahoma/carter-county",
  "oklahoma/canadian-county",
  "oklahoma/sequoyah-county",
  "oklahoma/muskogee-county",
  "oklahoma/ottawa-county",
  "oklahoma/love-county",
  "oklahoma/greer-county",
  "oklahoma/major-county",
  "oklahoma/jackson-county",
  "oklahoma/custer-county",
  "oklahoma/craig-county",
  "oklahoma/noble-county",
  "oklahoma/washington-county",
  "missouri/crawford-county",
  "missouri/camden-county",
  "missouri/polk-county",
  "missouri/benton-county",
  "missouri/stone-county",
  "missouri/lawrence-county",
  "missouri/lewis-county",
  "missouri/morgan-county",
  "missouri/andrew-county",
  "missouri/callaway-county",
  "missouri/saline-county",
  "missouri/cape-girardeau-county",
  "missouri/caldwell-county",
  "kansas/bourbon-county",
  "kansas/coffey-county",
  "kansas/atchison-county",
  "kansas/leavenworth-county",
  "kansas/jefferson-county",
  "kansas/woodson-county",
  "kansas/cherokee-county",
  "kansas/labette-county",
  "kansas/jackson-county",
  "kansas/brown-county",
  "kansas/nemaha-county",
  "alabama/franklin-county",
  "alabama/chilton-county",
  "alabama/st-clair-county",
  "alabama/jackson-county",
  "alabama/marshall-county",
  "alabama/marion-county",
  "alabama/dekalb-county",
  "alabama/mobile-county",
  "alabama/elmore-county",
  "alabama/cherokee-county",
  "alabama/colbert-county",
  "alabama/pickens-county",
  "florida/walton-county",
  "florida/flagler-county",
  "georgia/cherokee-county",
  "georgia/douglas-county",
  "georgia/athens-clarke-county",
  "georgia/houston-county",
  "georgia/catoosa-county",
  "georgia/toombs-county",
  "south-carolina/anderson-county",
  "south-carolina/pickens-county",
  "south-carolina/oconee-county",
  "south-carolina/laurens-county",
  "south-carolina/union-county",
  "south-carolina/colleton-county",
  "ohio/clermont-county",
  "ohio/licking-county",
  "ohio/lake-county",
  "ohio/tuscarawas-county",
  "ohio/knox-county",
  "ohio/ashland-county",
  "ohio/paulding-county",
  "illinois/menard-county",
  "north-carolina/catawba-county",
  "tennessee/fayette-county",
  "kentucky/grayson-county",
  "indiana/jefferson-county",
  "indiana/wayne-county",
  "louisiana/st-charles-parish",
  "louisiana/st-john-the-baptist-parish",
  "louisiana/iberville-parish",
  "louisiana/assumption-parish",
  "wisconsin/st-croix-county",
  "oklahoma/mayes-county"
] as const;

describe("verified county guides", () => {
  it("provides complete local guidance for every live county adapter", () => {
    expect(countyGuideKeys.toSorted()).toEqual([...liveCountyKeys].toSorted());

    for (const key of liveCountyKeys) {
      const [state, county] = key.split("/") as [string, string];
      const profile = findCountyGuide(state, county);
      expect(profile, key).toBeDefined();
      expect(profile?.address, key).not.toHaveLength(0);
      expect(profile?.phone, key).not.toHaveLength(0);
      expect(profile?.operatedBy, key).not.toHaveLength(0);
      expect(profile?.sections, key).toHaveLength(4);
      for (const section of profile?.sections ?? []) {
        expect(section.sourceUrl, `${key}/${section.title}`).toMatch(/^https:\/\//);
      }

      const faq = profile?.faq ?? [];
      expect(faq.length, `${key} county FAQ`).toBeGreaterThanOrEqual(2);
      expect(new Set(faq.map((item) => item.question)).size, `${key} FAQ questions`).toBe(
        faq.length
      );
      for (const item of faq) {
        expect(item.question, key).toMatch(/\?$/);
        expect(item.answer, key).not.toHaveLength(0);
      }
    }
  });

  it("keeps web addresses out of reader-facing guide text", () => {
    for (const key of countyGuideKeys) {
      const [state, county] = key.split("/") as [string, string];
      const profile = findCountyGuide(state, county);
      const text = [
        profile?.overview,
        ...(profile?.sections ?? []).map((section) => section.body),
        ...(profile?.faq ?? []).flatMap((item) => [item.question, item.answer])
      ].join("\n");
      expect(text, key).not.toMatch(/https?:\/\/|www\./i);
    }
  });
});
