import { describe, expect, it } from "vitest";
import {
  COURSE_PUBLISHED_SOURCES,
  COURSE_SOURCES,
  COURSE_TOTAL_CHAPTERS,
  COURSE_TOTAL_DOCUMENTS,
  EMPTY_COURSE_FILTERS,
  countActiveCourseFilters,
  countFilteredChapters,
  countSourceContent,
  courseFacetCounts,
  courseFilterHref,
  courseSourceHref,
  getCourseCatalogs,
  getCourseFilterItems,
  getCourseSource,
  parseCourseFilters,
} from "./course-library";

describe("course library", () => {
  it("exposes three published sources with their logos", () => {
    expect(COURSE_SOURCES.map((source) => source.id)).toEqual([
      "medil",
      "louis-le-grand",
      "henri-iv",
    ]);
    expect(COURSE_PUBLISHED_SOURCES.map((source) => source.id)).toEqual([
      "medil",
      "louis-le-grand",
      "henri-iv",
    ]);
    expect(getCourseSource("medil")?.status).toBe("published");
    expect(getCourseSource("louis-le-grand")?.logo).toBe("/logos/louis-le-grand.png");
    expect(getCourseSource("henri-iv")?.logo).toBe("/logos/henri-iv.png");
    expect(getCourseSource("medil")?.levelLabel).toBe("Sup → Spé");
  });

  it("counts the Troesch parts, the Bertault chapters and the Medil programmes", () => {
    const medil = getCourseSource("medil")!;
    const llg = getCourseSource("louis-le-grand")!;
    const h4 = getCourseSource("henri-iv")!;

    expect(countSourceContent(medil)).toEqual({ chapters: 7, documents: 30 });
    expect(countSourceContent(llg)).toEqual({ chapters: 5, documents: 5 });
    expect(countSourceContent(h4)).toEqual({ chapters: 30, documents: 30 });
    expect(COURSE_TOTAL_CHAPTERS).toBe(42);
    expect(COURSE_TOTAL_DOCUMENTS).toBe(65);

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

  it("keeps only course documents for the teachers and programmes for Medil", () => {
    const h4 = getCourseSource("henri-iv")!;
    for (const chapter of h4.collections[0].chapters) {
      expect(chapter.documents.map((document) => document.kind)).toEqual(["course"]);
    }

    const medil = getCourseSource("medil")!;
    for (const chapter of medil.collections.flatMap((collection) => collection.chapters)) {
      expect(chapter.documents.length).toBeGreaterThanOrEqual(3);
      for (const document of chapter.documents) {
        expect(document.kind).toBe("programme");
      }
    }
  });

  it("covers every sup-to-spé filière with official programmes", () => {
    const medil = getCourseSource("medil")!;
    const chapters = medil.collections.flatMap((collection) => collection.chapters);

    expect(medil.collections.map((collection) => collection.title)).toEqual([
      "Programmes officiels · Sup",
      "Programmes officiels · Spé",
    ]);
    expect(chapters.map((chapter) => chapter.title)).toEqual([
      "MPSI",
      "MP2I",
      "PCSI",
      "MP",
      "MPI",
      "PC",
      "PSI",
    ]);

    for (const chapter of chapters) {
      expect(chapter.levels).toEqual([chapter.title]);
      expect(chapter.documents.some((document) => document.label === "Maths")).toBe(true);
    }
  });

  it("keeps valid URLs and document kinds only", () => {
    for (const source of COURSE_SOURCES) {
      for (const chapter of source.collections.flatMap((collection) => collection.chapters)) {
        expect(chapter.id, chapter.title).toMatch(/^[a-z0-9-]+$/);

        for (const document of chapter.documents) {
          expect(["course", "programme"]).toContain(document.kind);
          expect(() => new URL(document.url)).not.toThrow();
          expect(document.url).not.toContain(" ");
        }
      }
    }
  });

  it("attributes the teacher sources and the official programmes", () => {
    expect(getCourseSource("louis-le-grand")?.attribution).toMatchObject({
      name: "Alain Troesch",
      url: "http://alain.troesch.free.fr/2023/",
    });
    expect(getCourseSource("henri-iv")?.attribution).toMatchObject({
      name: "Christophe Bertault",
    });
    expect(getCourseSource("henri-iv")?.attribution?.url).toContain("christophebertault.fr");
    expect(getCourseSource("medil")?.attribution?.name).toContain("ministère");
  });

  it("parses multi-value URL filters, including the legacy provider alias", () => {
    expect(parseCourseFilters({})).toEqual(EMPTY_COURSE_FILTERS);
    expect(
      parseCourseFilters({
        source: "henri-iv,medil",
        subject: "Physique,Maths,Informatique",
        level: "MP,MPSI",
      }),
    ).toEqual({
      sources: ["medil", "henri-iv"],
      subjects: ["Maths", "Physique", "Informatique"],
      levels: ["MPSI", "MP"],
    });
    expect(parseCourseFilters({ provider: "louis-le-grand" }).sources).toEqual(["louis-le-grand"]);
    expect(
      parseCourseFilters({ source: "henri-iv,inconnu", subject: "Chimie", level: "BCPST" }),
    ).toEqual({
      sources: ["henri-iv"],
      subjects: [],
      levels: [],
    });
    expect(parseCourseFilters({ level: "MP*,PSI*,MP" }).levels).toEqual(["MP", "PSI"]);
    expect(parseCourseFilters({ level: ["MPI*", "PC"] }).levels).toEqual(["MPI", "PC"]);
    expect(parseCourseFilters({ subject: ["Informatique", "Physique", "Maths"] }).subjects).toEqual([
      "Maths",
      "Physique",
      "Informatique",
    ]);
  });

  it("serialises filters in a stable order", () => {
    expect(courseFilterHref(EMPTY_COURSE_FILTERS)).toBe("/cours");
    expect(
      courseFilterHref({
        sources: ["henri-iv", "medil"],
        subjects: ["Informatique", "Physique", "Maths"],
        levels: ["MP", "MPSI"],
      }),
    ).toBe(
      "/cours?source=medil%2Chenri-iv&subject=Maths%2CPhysique%2CInformatique&level=MPSI%2CMP",
    );
  });

  it("filters catalogues at chapter level", () => {
    expect(getCourseCatalogs(EMPTY_COURSE_FILTERS).map((entry) => entry.source.id)).toEqual([
      "medil",
      "louis-le-grand",
      "henri-iv",
    ]);
    expect(countFilteredChapters(EMPTY_COURSE_FILTERS)).toBe(42);

    const mpsi = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] });
    expect(mpsi.map((entry) => entry.source.id)).toEqual(["medil", "henri-iv"]);
    expect(mpsi[0].collections.map((collection) => collection.id)).toEqual(["programmes-sup"]);
    expect(mpsi[0].collections[0].chapters.map((chapter) => chapter.title)).toEqual(["MPSI"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] })).toBe(31);

    const mp = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MP"] });
    expect(mp.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(mp[0].collections.map((collection) => collection.id)).toEqual(["programmes-spe"]);

    const physique = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, subjects: ["Physique"] });
    expect(physique.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, subjects: ["Physique"] })).toBe(7);

    const informatique = getCourseCatalogs({
      ...EMPTY_COURSE_FILTERS,
      subjects: ["Informatique"],
    });
    expect(informatique.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, subjects: ["Informatique"] })).toBe(7);

    expect(
      getCourseCatalogs({
        ...EMPTY_COURSE_FILTERS,
        sources: ["henri-iv"],
        subjects: ["Physique"],
      }),
    ).toEqual([]);
  });

  it("computes facet counts without applying the counted facet", () => {
    const facets = courseFacetCounts(EMPTY_COURSE_FILTERS);
    expect(facets.bySource).toEqual([
      { source: "medil", count: 7 },
      { source: "louis-le-grand", count: 5 },
      { source: "henri-iv", count: 30 },
    ]);
    expect(facets.bySubject).toEqual([
      { subject: "Maths", count: 42 },
      { subject: "Physique", count: 7 },
      { subject: "Informatique", count: 7 },
    ]);
    expect(facets.byLevel).toEqual([
      { level: "MPSI", count: 31 },
      { level: "MP2I", count: 6 },
      { level: "PCSI", count: 1 },
      { level: "MP", count: 1 },
      { level: "MPI", count: 1 },
      { level: "PC", count: 1 },
      { level: "PSI", count: 1 },
    ]);
    expect(facets.totals).toEqual({ sources: 42, subjects: 42, levels: 42 });

    const filtered = courseFacetCounts({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] });
    expect(filtered.bySource).toEqual([
      { source: "medil", count: 1 },
      { source: "louis-le-grand", count: 0 },
      { source: "henri-iv", count: 30 },
    ]);
    expect(filtered.bySubject).toEqual([
      { subject: "Maths", count: 31 },
      { subject: "Physique", count: 1 },
      { subject: "Informatique", count: 1 },
    ]);
    expect(filtered.byLevel).toEqual(facets.byLevel);
    expect(filtered.totals).toEqual({ sources: 31, subjects: 31, levels: 42 });
  });

  it("exposes one compact filter item per chapter", () => {
    const items = getCourseFilterItems();
    expect(items).toHaveLength(42);
    expect(items.filter((item) => item.source === "medil")).toHaveLength(7);
    expect(items.filter((item) => item.source === "henri-iv")).toHaveLength(30);
  });

  it("selects a source and keeps only compatible facets", () => {
    const filters = {
      ...EMPTY_COURSE_FILTERS,
      subjects: ["Physique" as const],
      levels: ["MPSI" as const],
    };
    expect(courseSourceHref(filters, "louis-le-grand")).toBe("/cours?source=louis-le-grand");
    expect(courseSourceHref(filters, "medil")).toBe(
      "/cours?source=medil&subject=Physique&level=MPSI",
    );
    expect(courseSourceHref({ ...filters, sources: ["henri-iv"] }, "henri-iv")).toBe(
      "/cours?subject=Physique&level=MPSI",
    );
    expect(
      courseSourceHref(
        { ...EMPTY_COURSE_FILTERS, sources: ["medil", "henri-iv"] },
        "henri-iv",
      ),
    ).toBe("/cours?source=medil");
  });

  it("counts every active filter value", () => {
    expect(
      countActiveCourseFilters({
        sources: ["medil", "henri-iv"],
        subjects: ["Maths"],
        levels: ["MPSI", "MP"],
      }),
    ).toBe(5);
  });
});
