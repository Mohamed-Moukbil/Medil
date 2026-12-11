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
  getCourseSourceCoursePath,
  parseCourseFilters,
} from "./course-library";
import { MATHS_COMMUN_CHAPTERS } from "./maths-commun-mpsi-mp2i";
import { MATHS_PCSI_CHAPTERS } from "./maths-pcsi";
import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import { PHYSIQUE_CHIMIE_PCSI_CHAPTERS } from "./physique-chimie-pcsi";
import { PHYSIQUE_CHIMIE_MP2I_CHAPTERS } from "./physique-chimie-mp2i";
import { INFORMATIQUE_MPSI_PCSI_CHAPTERS } from "./informatique-mpsi-pcsi";
import { INFORMATIQUE_MP2I_CHAPTERS } from "./informatique-mp2i";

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

  it("gives every course its own dedicated page", () => {
    expect(getCourseSourceCoursePath("medil")).toBe("/cours/maths-mpsi-mp2i");
    expect(getCourseSourceCoursePath("louis-le-grand")).toBe("/cours/louis-le-grand");
    expect(getCourseSourceCoursePath("henri-iv")).toBe("/cours/henri-iv");
  });

  it("counts the Troesch parts, the Bertault chapters and the Medil programmes", () => {
    const medil = getCourseSource("medil")!;
    const llg = getCourseSource("louis-le-grand")!;
    const h4 = getCourseSource("henri-iv")!;

    expect(countSourceContent(medil)).toEqual({ chapters: 182, documents: 205 });
    expect(countSourceContent(llg)).toEqual({ chapters: 5, documents: 5 });
    expect(countSourceContent(h4)).toEqual({ chapters: 30, documents: 30 });
    expect(COURSE_TOTAL_CHAPTERS).toBe(217);
    expect(COURSE_TOTAL_DOCUMENTS).toBe(240);

    expect(llg.collections[0].chapters.map((chapter) => chapter.title)).toEqual([
      "Fondements",
      "Analyse",
      "Algèbre",
      "Algèbre 2",
      "Probabilités",
    ]);
    expect(h4.collections[0].chapters[0].title).toBe("Raisonner, rédiger");
    expect(h4.collections[0].chapters.at(-1)?.title).toBe("Fonctions de deux variables");
    expect(h4.levels).toEqual(["MPSI", "MP2I"]);
    for (const chapter of h4.collections[0].chapters) {
      expect(chapter.levels).toBeUndefined();
    }
  });

  it("keeps only course documents for the teachers and programmes for Medil", () => {
    const h4 = getCourseSource("henri-iv")!;
    for (const chapter of h4.collections[0].chapters) {
      expect(chapter.documents.map((document) => document.kind)).toEqual(["course"]);
    }

    const medil = getCourseSource("medil")!;
    const programmes = medil.collections.filter((collection) =>
      collection.id.startsWith("programmes"),
    );
    for (const chapter of programmes.flatMap((collection) => collection.chapters)) {
      expect(chapter.documents.length).toBeGreaterThanOrEqual(3);
      for (const document of chapter.documents) {
        expect(document.kind).toBe("programme");
      }
    }

    const maths = medil.collections.find((collection) => collection.id === "maths-mpsi-mp2i")!;
    expect(maths.chapters).toHaveLength(20);

    for (const chapter of maths.chapters) {
      expect(chapter.levels).toEqual(["MPSI", "MP2I"]);
      expect(chapter.subjects).toEqual(["Maths"]);
      expect(chapter.documents).toHaveLength(1);
      expect(chapter.documents[0]).toMatchObject({
        kind: "course",
        label: "Cours Medil",
        url: `/cours/maths-mpsi-mp2i/${chapter.id.replace(/^maths-/, "")}`,
      });
    }
  });

  it("keeps the Medil maths library aligned with the detailed course", () => {
    const maths = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "maths-mpsi-mp2i",
    )!;

    expect(maths.chapters.map((chapter) => chapter.id)).toEqual(
      MATHS_COMMUN_CHAPTERS.map((chapter) => `maths-${chapter.id}`),
    );
    expect(maths.chapters.map((chapter) => chapter.title)).toEqual(
      MATHS_COMMUN_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(maths.chapters.map((chapter) => chapter.number)).toEqual(
      MATHS_COMMUN_CHAPTERS.map((chapter) => chapter.number),
    );
  });

  it("keeps the Medil maths PCSI library aligned with the programme", () => {
    const maths = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "maths-pcsi",
    )!;

    expect(maths.chapters).toHaveLength(MATHS_PCSI_CHAPTERS.length);
    expect(maths.chapters.map((chapter) => chapter.title)).toEqual(
      MATHS_PCSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(maths.chapters.map((chapter) => chapter.number)).toEqual(
      MATHS_PCSI_CHAPTERS.map((chapter) => chapter.number),
    );
    expect(maths.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      MATHS_PCSI_CHAPTERS.map((chapter) => `/cours/maths-pcsi/${chapter.id}`),
    );
    for (const chapter of maths.chapters) {
      expect(chapter.levels).toEqual(["PCSI"]);
      expect(chapter.subjects).toEqual(["Maths"]);
    }
  });

  it("keeps the Medil physique-chimie library aligned with the programme", () => {
    const physique = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "physique-chimie-mpsi",
    )!;

    expect(physique.chapters).toHaveLength(PHYSIQUE_CHIMIE_MPSI_CHAPTERS.length);
    expect(physique.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_CHIMIE_MPSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_CHIMIE_MPSI_CHAPTERS.map(
        (chapter) => `/cours/physique-chimie-mpsi/${chapter.id}`,
      ),
    );
  });

  it("keeps the Medil physique-chimie PCSI library aligned with the programme", () => {
    const physique = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "physique-chimie-pcsi",
    )!;

    expect(physique.chapters).toHaveLength(PHYSIQUE_CHIMIE_PCSI_CHAPTERS.length);
    expect(physique.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_CHIMIE_PCSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_CHIMIE_PCSI_CHAPTERS.map(
        (chapter) => `/cours/physique-chimie-pcsi/${chapter.id}`,
      ),
    );
    for (const chapter of physique.chapters) {
      expect(chapter.levels).toEqual(["PCSI"]);
      expect(chapter.subjects).toEqual(["Physique"]);
    }
  });

  it("keeps the Medil physique-chimie MP2I library aligned with the programme", () => {
    const physique = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "physique-chimie-mp2i",
    )!;

    expect(physique.chapters).toHaveLength(PHYSIQUE_CHIMIE_MP2I_CHAPTERS.length);
    expect(physique.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.map(
        (chapter) => `/cours/physique-chimie-mp2i/${chapter.id}`,
      ),
    );
    for (const chapter of physique.chapters) {
      expect(chapter.levels).toEqual(["MP2I"]);
      expect(chapter.subjects).toEqual(["Physique"]);
    }
  });

  it("keeps the Medil informatique library aligned with the programme", () => {
    const informatique = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "informatique-mpsi-pcsi",
    )!;

    expect(informatique.chapters).toHaveLength(INFORMATIQUE_MPSI_PCSI_CHAPTERS.length);
    expect(informatique.chapters.map((chapter) => chapter.title)).toEqual(
      INFORMATIQUE_MPSI_PCSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(informatique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      INFORMATIQUE_MPSI_PCSI_CHAPTERS.map(
        (chapter) => `/cours/informatique-mpsi-pcsi/${chapter.id}`,
      ),
    );
    for (const chapter of informatique.chapters) {
      expect(chapter.levels).toEqual(["MPSI", "PCSI"]);
      expect(chapter.subjects).toEqual(["Informatique"]);
    }
  });

  it("keeps the Medil informatique MP2I library aligned with the programme", () => {
    const informatique = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "informatique-mp2i",
    )!;

    expect(informatique.chapters).toHaveLength(INFORMATIQUE_MP2I_CHAPTERS.length);
    expect(informatique.chapters.map((chapter) => chapter.title)).toEqual(
      INFORMATIQUE_MP2I_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(informatique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      INFORMATIQUE_MP2I_CHAPTERS.map(
        (chapter) => `/cours/informatique-mp2i/${chapter.id}`,
      ),
    );
    for (const chapter of informatique.chapters) {
      expect(chapter.levels).toEqual(["MP2I"]);
      expect(chapter.subjects).toEqual(["Informatique"]);
    }
  });

  it("covers every sup-to-spé filière with official programmes", () => {
    const medil = getCourseSource("medil")!;
    const programmes = medil.collections.filter((collection) =>
      collection.id.startsWith("programmes"),
    );
    const chapters = programmes.flatMap((collection) => collection.chapters);

    expect(medil.collections.map((collection) => collection.title)).toEqual([
      "Programmes officiels · Sup",
      "Programmes officiels · Spé",
      "Maths · programme commun MPSI / MP2I",
      "Maths · programme PCSI",
      "Physique-chimie · programme MPSI",
      "Physique-chimie · programme PCSI",
      "Physique-chimie · programme MP2I",
      "Informatique · tronc commun MPSI / PCSI",
      "Informatique · programme MP2I",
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
          expect(["course", "programme", "exercices"]).toContain(document.kind);
          if (document.url.startsWith("/")) {
            expect(document.url).toMatch(/^\/[a-z0-9/?#=-]+$/i);
          } else {
            expect(() => new URL(document.url)).not.toThrow();
          }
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
    expect(countFilteredChapters(EMPTY_COURSE_FILTERS)).toBe(217);

    const mpsi = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] });
    expect(mpsi.map((entry) => entry.source.id)).toEqual(["medil", "henri-iv"]);
    expect(mpsi[0].collections.map((collection) => collection.id)).toEqual([
      "programmes-sup",
      "maths-mpsi-mp2i",
      "physique-chimie-mpsi",
      "informatique-mpsi-pcsi",
    ]);
    expect(mpsi[0].collections[0].chapters.map((chapter) => chapter.title)).toEqual(["MPSI"]);
    expect(mpsi[0].collections[1].chapters).toHaveLength(20);
    expect(mpsi[0].collections[2].chapters).toHaveLength(35);
    expect(mpsi[0].collections[3].chapters).toHaveLength(15);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] })).toBe(101);

    const mp = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MP"] });
    expect(mp.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(mp[0].collections.map((collection) => collection.id)).toEqual(["programmes-spe"]);

    const mp2i = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MP2I"] });
    expect(mp2i.map((entry) => entry.source.id)).toEqual(["medil", "louis-le-grand", "henri-iv"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MP2I"] })).toBe(104);

    const physique = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, subjects: ["Physique"] });
    expect(physique.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, subjects: ["Physique"] })).toBe(113);

    const informatique = getCourseCatalogs({
      ...EMPTY_COURSE_FILTERS,
      subjects: ["Informatique"],
    });
    expect(informatique.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, subjects: ["Informatique"] })).toBe(39);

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
      { source: "medil", count: 182 },
      { source: "louis-le-grand", count: 5 },
      { source: "henri-iv", count: 30 },
    ]);
    expect(facets.bySubject).toEqual([
      { subject: "Maths", count: 79 },
      { subject: "Physique", count: 113 },
      { subject: "Informatique", count: 39 },
    ]);
    expect(facets.byLevel).toEqual([
      { level: "MPSI", count: 101 },
      { level: "MP2I", count: 104 },
      { level: "PCSI", count: 73 },
      { level: "MP", count: 1 },
      { level: "MPI", count: 1 },
      { level: "PC", count: 1 },
      { level: "PSI", count: 1 },
    ]);
    expect(facets.totals).toEqual({ sources: 217, subjects: 217, levels: 217 });

    const filtered = courseFacetCounts({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] });
    expect(filtered.bySource).toEqual([
      { source: "medil", count: 71 },
      { source: "louis-le-grand", count: 0 },
      { source: "henri-iv", count: 30 },
    ]);
    expect(filtered.bySubject).toEqual([
      { subject: "Maths", count: 51 },
      { subject: "Physique", count: 36 },
      { subject: "Informatique", count: 16 },
    ]);
    expect(filtered.byLevel).toEqual(facets.byLevel);
    expect(filtered.totals).toEqual({ sources: 101, subjects: 101, levels: 217 });
  });

  it("exposes one compact filter item per chapter", () => {
    const items = getCourseFilterItems();
    expect(items).toHaveLength(217);
    expect(items.filter((item) => item.source === "medil")).toHaveLength(182);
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
