import { describe, expect, it } from "vitest";

import { countyCourtKeys, findCountyCourts } from "@/lib/county-courts";
import { countyGuideKeys } from "@/lib/county-guides";

describe("county court contacts", () => {
  it("belong to a county with a guide and cite an official https page", () => {
    for (const key of countyCourtKeys) {
      expect(countyGuideKeys, key).toContain(key);
      const [state, county] = key.split("/") as [string, string];
      const profile = findCountyCourts(state, county)!;
      expect(profile.courts.length, key).toBeGreaterThan(0);
      for (const court of profile.courts) {
        expect(court.sourceUrl, key).toMatch(/^https:\/\//);
        expect(court.phone, key).toMatch(/\d{3}.?\d{3}.?\d{4}/);
        expect(court.address.length, key).toBeGreaterThan(10);
      }
    }
  });
});
