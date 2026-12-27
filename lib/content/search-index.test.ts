import { describe, expect, it } from "vitest";
import { BOOK_COUNT } from "./book-library";
import { CONCOURS_PAGES } from "./concours-pages";
import { ECOLE_PAGES } from "./ecoles";
import { RESOURCE_COUNT } from "./resource-library";
import {
  STATIC_SEARCH_COUNTS,
  STATIC_SEARCH_ENTRIES,
  searchStaticContent,
} from "./search-index";
import { TROESCH_PROBLEM_COUNT } from "./troesch-problems";

describe("static search index", () => {
  it("indexes every static collection without duplicates", () => {
    expect(STATIC_SEARCH_COUNTS.book).toBe(BOOK_COUNT);
    expect(STATIC_SEARCH_COUNTS.resource).toBe(RESOURCE_COUNT);
    expect(STATIC_SEARCH_COUNTS.problem).toBe(TROESCH_PROBLEM_COUNT);
    expect(STATIC_SEARCH_COUNTS.concours).toBe(CONCOURS_PAGES.length);
    expect(STATIC_SEARCH_COUNTS.ecole).toBe(ECOLE_PAGES.length);
    expect(STATIC_SEARCH_COUNTS.course).toBe(0);
    expect(STATIC_SEARCH_COUNTS.chapter).toBeGreaterThan(100);

    const keys = STATIC_SEARCH_ENTRIES.map((entry) => `${entry.type}:${entry.id}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("ignores queries shorter than two characters", () => {
    expect(searchStaticContent("a")).toEqual([]);
    expect(searchStaticContent("  ")).toEqual([]);
  });

  it("finds books by title, author and topic", () => {
    const byTitle = searchStaticContent("350 exercices");
    expect(byTitle.some((result) => result.type === "book")).toBe(true);

    const byAuthor = searchStaticContent("Gourdon");
    expect(byAuthor.some((result) => result.type === "book")).toBe(true);

    const byTopic = searchStaticContent("Dunod");
    expect(byTopic.some((result) => result.type === "book")).toBe(true);
  });

  it("finds resources by title and tag", () => {
    const results = searchStaticContent("bibmath");
    const resourceIds = results
      .filter((result) => result.type === "resource")
      .map((result) => result.id);
    expect(resourceIds).toContain("bibmath-cours");
    expect(resourceIds).toContain("bibmath-exercices");

    const byTitle = searchStaticContent("Bibliothèque de mathématiques");
    expect(byTitle[0]?.id).toBe("bibmath-cours");

    const byTag = searchStaticContent("TI-Nspire");
    expect(byTag.some((result) => result.type === "resource")).toBe(true);
  });

  it("finds the verified CPGE Paradise resources by domain and topic", () => {
    const byDomain = searchStaticContent("cpge-paradise");
    const resourceIds = byDomain
      .filter((result) => result.type === "resource")
      .map((result) => result.id);
    expect(resourceIds).toContain("cpge-paradise-mp4-maths");
    expect(resourceIds).toContain("cpge-paradise-tipe");

    const byTopic = searchStaticContent("TIPE");
    expect(
      byTopic.some(
        (result) => result.type === "resource" && result.id === "cpge-paradise-tipe-exemples",
      ),
    ).toBe(true);
  });

  it("finds Troesch problems by title, theme and PDF title", () => {
    const byTitle = searchStaticContent("algèbres de Boole");
    expect(
      byTitle.some((result) => result.type === "problem" && result.id === "prob001"),
    ).toBe(true);

    const byAttribution = searchStaticContent("Troesch");
    expect(byAttribution.some((result) => result.type === "problem")).toBe(true);

    const byDuration = searchStaticContent("1h30");
    expect(byDuration.some((result) => result.type === "problem")).toBe(true);
  });

  it("finds concours guides and écoles pages with distinct types", () => {
    const results = searchStaticContent("X/ENS");
    expect(results.some((result) => result.type === "concours" && result.id === "x-ens")).toBe(
      true,
    );
    expect(
      results.some((result) => result.type === "ecole" && result.id === "polytechnique"),
    ).toBe(true);
  });

  it("finds local course chapters and school course resources", () => {
    const chapterResults = searchStaticContent("nombres complexes");
    const chapter = chapterResults.find((result) => result.type === "chapter");
    expect(chapter?.id).toMatch(/^maths-(mpsi-mp2i|pcsi)\/nombres-complexes$/);

    const troesch = searchStaticContent("Troesch");
    expect(
      troesch.some(
        (result) => result.type === "resource" && result.id === "louis-le-grand-cours",
      ),
    ).toBe(true);

    const bertaul = searchStaticContent("Bertault");
    expect(
      bertaul.some(
        (result) => result.type === "resource" && result.id === "henri-iv-cours",
      ),
    ).toBe(true);
  });

  it("supports multi-word queries across metadata fields", () => {
    const results = searchStaticContent("maths PCSI");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((result) => result.type === "chapter")).toBe(true);

    const mpResults = searchStaticContent("topologie espaces vectoriels normés");
    expect(
      mpResults.some(
        (result) => result.type === "chapter" && result.id === "maths-mp/topologie-evn",
      ),
    ).toBe(true);
  });

  it("sorts by score then title and respects the limit", () => {
    const all = searchStaticContent("maths");
    expect(all.length).toBeGreaterThan(2);
    for (let index = 1; index < all.length; index += 1) {
      expect(all[index - 1].score).toBeGreaterThanOrEqual(all[index].score);
    }

    expect(searchStaticContent("maths", 3)).toHaveLength(3);
  });
});
