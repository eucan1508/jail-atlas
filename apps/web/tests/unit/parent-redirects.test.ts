import { describe, expect, it } from "vitest";
import nextConfig, { coverageStateSlugs } from "../../next.config";
import { countyCoverageCatalog } from "@/lib/coverage-catalog";

describe("state and county parent addresses", () => {
  it("covers every state that has county pages", () => {
    const states = [...new Set(countyCoverageCatalog.map((entry) => entry.state))].sort();
    expect([...coverageStateSlugs].sort()).toEqual(states);
  });

  it("sends a county's own address to its custody page and a state's to its coverage page", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toHaveLength(2);
    expect(redirects[0]).toMatchObject({
      destination: "/:state/:county/custody/",
      permanent: true
    });
    expect(redirects[1]).toMatchObject({ destination: "/coverage/:state/", permanent: true });
    for (const redirect of redirects) {
      // Only known states match, so site pages such as /about/ are never caught.
      expect(redirect.source).toContain("wisconsin");
      expect(redirect.source).not.toContain("about");
    }
  });
});
