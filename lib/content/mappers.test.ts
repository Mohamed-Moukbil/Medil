import { describe, expect, it } from "vitest";
import { normalizePaperSource } from "./mappers";

describe("normalizePaperSource", () => {
  it("reads the importer metadata stored in papers.content", () => {
    const source = normalizePaperSource({
      source: {
        school: "Mines-Ponts",
        provider: "Concours Commun Mines-Ponts (CCMP)",
        pageUrl: "https://concoursminesponts.fr/annales/",
        license: "CC BY-NC-ND 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr",
        attribution: "Sujet propriété du GIP CCMP.",
        importedAt: "2026-12-06T00:00:00.000Z",
      },
    });

    expect(source).toMatchObject({
      school: "Mines-Ponts",
      provider: "Concours Commun Mines-Ponts (CCMP)",
      license: "CC BY-NC-ND 4.0",
    });
  });

  it("accepts a JSON string and ignores malformed metadata", () => {
    expect(normalizePaperSource(JSON.stringify({ source: { school: "CCINP" } }))).toMatchObject({
      school: "CCINP",
      provider: null,
    });
    expect(normalizePaperSource("not json")).toBeNull();
    expect(normalizePaperSource({ source: "nope" })).toBeNull();
    expect(normalizePaperSource(null)).toBeNull();
  });
});
