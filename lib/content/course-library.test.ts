import { describe, expect, it } from "vitest";
import {
  COURSE_PUBLISHED_SOURCES,
  COURSE_SOURCES,
  COURSE_TOTAL_CHAPTERS,
  COURSE_TOTAL_DOCUMENTS,
  EMPTY_COURSE_FILTERS,
  countFilteredChapters,
  countSourceContent,
  courseFacetCounts,
  courseFacetHref,
  courseFilterHref,
  courseSourceHref,
  getCourseCatalogs,
  getCourseSource,
  parseCourseFilters,
} from "./course-library";

describe("course library", () => {
  it("exposes three sources, with two published catalogues", () => {
    expect(COURSE_SOURCES.map((source) => source.id)).toEqual([
      "medil",
      "louis-le-grand",
      "henri-iv",
    ]);
    expect(COURSE_PUBLISHED_SOURCES.map((source) => source.id)).toEqual([
      "louis-le-grand",
      "henri-iv",
    ]);
    expect(getCourseSource("medil")?.status).toBe("soon");
  });

  it("imports the five Troesch parts and the 30 Bertault chapters", () => {
    const llg = getCourseSource("louis-le-grand")!;
    const h4 = getCourseSource("henri-iv")!;

    expect(countSourceContent(llg)).toEqual({ chapters: 5, documents: 5 });
    expect(countSourceContent(h4)).toEqual({ chapters: 30, documents: 88 });
    expect(COURSE_TOTAL_CHAPTERS).toBe(35);
    expect(COURSE_TOTAL_DOCUMENTS).toBe(93);

    expect(llg.collections[0].chapters.map((chapter) => chapter.title)).toEqual([
      "Fondements",
      "Analyse",
      "Algèbre",
      "Algèbre 2",
      "Probabilités",
    ]);
    expect(h4.collections[0].chapters[0].title).toBe("Raisonner, rédiger");
    expect(h4.collections[0].chapters.at(-1)?.title).toBe("Fonctions de deux variables");
  });

  it("keeps valid course, exercise and hint links only", () => {
    for (const source of COURSE_SOURCES) {
      for (const chapter of source.collections.flatMap((collection) => collection.chapters)) {
        expect(chapter.id, chapter.title).toMatch(/^[a-z0-9-]+$/);
        expect(chapter.documents.some((document) => document.kind === "course")).toBe(true);

        for (const document of chapter.documents) {
          expect(["course", "exercises", "hints"]).toContain(document.kind);
          expect(() => new URL(document.url)).not.toThrow();
          expect(document.url).not.toContain(" ");
        }
      }
    }
  });

  it("imports Bertault's three documents for each numbered chapter", () => {
    const h4 = getCourseSource("henri-iv")!;
    const [transversal, ...numbered] = h4.collections[0].chapters;

    expect(transversal.documents.map((document) => document.kind)).toEqual(["course"]);
    for (const chapter of numbered) {
      expect(chapter.documents.map((document) => document.kind)).toEqual([
        "course",
        "exercises",
        "hints",
      ]);
    }
  });

  it("parses URL filters, including the legacy provider alias", () => {
    expect(parseCourseFilters({})).toEqual(EMPTY_COURSE_FILTERS);
    expect(parseCourseFilters({ source: "henri-iv", subject: "Maths", level: "MPSI" })).toEqual({
      source: "henri-iv",
      subject: "Maths",
      level: "MPSI",
    });
    expect(parseCourseFilters({ provider: "louis-le-grand" }).source).toBe("louis-le-grand");
    expect(parseCourseFilters({ source: "inconnu", subject: "Informatique", level: "MP" })).toEqual(
      EMPTY_COURSE_FILTERS,
    );
    expect(parseCourseFilters({ subject: ["Physique", "Maths"] }).subject).toBe("Physique");
  });

  it("serialises filters in a stable order", () => {
    expect(courseFilterHref(EMPTY_COURSE_FILTERS)).toBe("/cours");
    expect(
      courseFilterHref({ source: "henri-iv", subject: "Maths", level: "MPSI" }),
    ).toBe("/cours?source=henri-iv&subject=Maths&level=MPSI");
  });

  it("filters catalogues by subject, level and source", () => {
    expect(getCourseCatalogs(EMPTY_COURSE_FILTERS).map((source) => source.id)).toEqual([
      "louis-le-grand",
      "henri-iv",
    ]);
    expect(getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, level: "MPSI" }).map((source) => source.id)).toEqual([
      "henri-iv",
    ]);
    expect(getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, level: "MP2I" }).map((source) => source.id)).toEqual([
      "louis-le-grand",
    ]);
    expect(getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, subject: "Physique" })).toEqual([]);
    expect(getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, source: "medil" })).toEqual([]);
    expect(countFilteredChapters(EMPTY_COURSE_FILTERS)).toBe(35);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, level: "MPSI" })).toBe(30);
  });

  it("computes facet counts without applying the counted facet", () => {
    const { bySubject, byLevel } = courseFacetCounts(EMPTY_COURSE_FILTERS);
    expect(bySubject).toEqual([
      { subject: "Maths", count: 35 },
      { subject: "Physique", count: 0 },
    ]);
    expect(byLevel).toEqual([
      { level: "MPSI", count: 30 },
      { level: "MP2I", count: 5 },
      { level: "PCSI", count: 0 },
    ]);
  });

  it("drops an incompatible source when changing subject or level", () => {
    const selected = {
      ...EMPTY_COURSE_FILTERS,
      source: "henri-iv" as const,
      subject: "Maths" as const,
      level: "MPSI" as const,
    };
    expect(courseFacetHref(selected, { subject: "Physique" })).toBe(
      "/cours?subject=Physique&level=MPSI",
    );
    expect(courseFacetHref(selected, { level: "MP2I" })).toBe(
      "/cours?subject=Maths&level=MP2I",
    );
  });

  it("selects a source and keeps only compatible facets", () => {
    const filters = { ...EMPTY_COURSE_FILTERS, subject: "Physique" as const, level: "MPSI" as const };
    expect(courseSourceHref(filters, "louis-le-grand")).toBe("/cours?source=louis-le-grand");
    expect(courseSourceHref(filters, "medil")).toBe(
      "/cours?source=medil&subject=Physique&level=MPSI",
    );
    expect(courseSourceHref({ ...filters, source: "henri-iv" }, "henri-iv")).toBe(
      "/cours?subject=Physique&level=MPSI",
    );
  });
});
