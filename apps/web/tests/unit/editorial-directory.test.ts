import { describe, expect, it } from "vitest";
import { countyCoverageCatalog } from "@/lib/coverage-catalog";

describe("editorial directory content", () => {
  it("requires a valid publication date for every county brief", () => {
    for (const county of countyCoverageCatalog) {
      expect(county.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(`${county.publishedAt}T00:00:00Z`))).toBe(false);
    }
  });
});
