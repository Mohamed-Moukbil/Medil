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
  getLibraryCourse,
  getLibraryCourses,
  isLibraryCourseId,
  libraryCourseId,
  libraryCoursePathFromId,
  normalizeLibraryCoursePath,
  parseCourseFilters,
} from "./course-library";
import { MATHS_COMMUN_CHAPTERS } from "./maths-commun-mpsi-mp2i";
import { MATHS_MP_CHAPTERS } from "./maths-mp";
import { MATHS_PSI_CHAPTERS } from "./maths-psi";
import { MATHS_PCSI_CHAPTERS } from "./maths-pcsi";
import { PHYSIQUE_MP_CHAPTERS } from "./physique-mp";
import { PHYSIQUE_PSI_CHAPTERS } from "./physique-psi";
import { INFORMATIQUE_MP_CHAPTERS } from "./informatique-mp";
import { INFORMATIQUE_PSI_CHAPTERS } from "./informatique-psi";
import { MATHS_MPI_CHAPTERS } from "./maths-mpi";
import { PHYSIQUE_MPI_CHAPTERS } from "./physique-mpi";
import { INFORMATIQUE_MPI_CHAPTERS } from "./informatique-mpi";
import { MATHS_PC_CHAPTERS } from "./maths-pc";
import { PHYSIQUE_PC_CHAPTERS } from "./physique-pc";
import { INFORMATIQUE_PC_CHAPTERS } from "./informatique-pc";
import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import { PHYSIQUE_CHIMIE_PCSI_CHAPTERS } from "./physique-chimie-pcsi";
import { PHYSIQUE_CHIMIE_MP2I_CHAPTERS } from "./physique-chimie-mp2i";
import { INFORMATIQUE_MPSI_PCSI_CHAPTERS } from "./informatique-mpsi-pcsi";
import { INFORMATIQUE_MP2I_CHAPTERS } from "./informatique-mp2i";

describe("course library", () => {
  it("exposes Medil as the single published source", () => {
    expect(COURSE_SOURCES.map((source) => source.id)).toEqual(["medil"]);
    expect(COURSE_PUBLISHED_SOURCES.map((source) => source.id)).toEqual(["medil"]);
    expect(getCourseSource("medil")?.status).toBe("published");
    expect(getCourseSource("medil")?.logo).toBe("/brand/medil-bimi.svg");
    expect(getCourseSource("medil")?.levelLabel).toBe("Sup → Spé");
  });

  it("gives the Medil maths course its own dedicated page", () => {
    expect(getCourseSourceCoursePath("medil")).toBe("/cours/maths-mpsi-mp2i");
  });

  it("counts the Medil programmes and course chapters", () => {
    const medil = getCourseSource("medil")!;

    expect(countSourceContent(medil)).toEqual({ chapters: 413, documents: 436 });
    expect(COURSE_TOTAL_CHAPTERS).toBe(413);
    expect(COURSE_TOTAL_DOCUMENTS).toBe(436);
  });

  it("keeps only course documents for the Medil maths chapters and programmes for Medil", () => {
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

  it("keeps the Medil maths MP library aligned with the programme", () => {
    const maths = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "maths-mp",
    )!;

    expect(maths.title).toBe("Maths · programme MP");
    expect(maths.href).toBe("/cours/maths-mp");
    expect(maths.chapters).toHaveLength(MATHS_MP_CHAPTERS.length);
    expect(maths.chapters.map((chapter) => chapter.title)).toEqual(
      MATHS_MP_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(maths.chapters.map((chapter) => chapter.number)).toEqual(
      MATHS_MP_CHAPTERS.map((chapter) => chapter.number),
    );
    expect(maths.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      MATHS_MP_CHAPTERS.map((chapter) => `/cours/maths-mp/${chapter.id}`),
    );
    for (const chapter of maths.chapters) {
      expect(chapter.levels).toEqual(["MP"]);
      expect(chapter.subjects).toEqual(["Maths"]);
    }
  });

  it("keeps the Medil maths PSI library aligned with the programme", () => {
    const maths = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "maths-psi",
    )!;

    expect(maths.title).toBe("Maths · programme PSI");
    expect(maths.href).toBe("/cours/maths-psi");
    expect(maths.chapters).toHaveLength(MATHS_PSI_CHAPTERS.length);
    expect(maths.chapters.map((chapter) => chapter.title)).toEqual(
      MATHS_PSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(maths.chapters.map((chapter) => chapter.number)).toEqual(
      MATHS_PSI_CHAPTERS.map((chapter) => chapter.number),
    );
    expect(maths.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      MATHS_PSI_CHAPTERS.map((chapter) => `/cours/maths-psi/${chapter.id}`),
    );
    for (const chapter of maths.chapters) {
      expect(chapter.levels).toEqual(["PSI"]);
      expect(chapter.subjects).toEqual(["Maths"]);
    }
  });

  it("keeps the Medil physique MP and PSI libraries aligned with the programmes", () => {
    const physiqueMp = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "physique-mp",
    )!;
    expect(physiqueMp.title).toBe("Physique · programme MP");
    expect(physiqueMp.href).toBe("/cours/physique-mp");
    expect(physiqueMp.chapters).toHaveLength(PHYSIQUE_MP_CHAPTERS.length);
    expect(physiqueMp.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_MP_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physiqueMp.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_MP_CHAPTERS.map((chapter) => `/cours/physique-mp/${chapter.id}`),
    );
    for (const chapter of physiqueMp.chapters) {
      expect(chapter.levels).toEqual(["MP"]);
      expect(chapter.subjects).toEqual(["Physique"]);
    }

    const physiquePsi = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "physique-psi",
    )!;
    expect(physiquePsi.title).toBe("Physique · programme PSI");
    expect(physiquePsi.href).toBe("/cours/physique-psi");
    expect(physiquePsi.chapters).toHaveLength(PHYSIQUE_PSI_CHAPTERS.length);
    expect(physiquePsi.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_PSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physiquePsi.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_PSI_CHAPTERS.map((chapter) => `/cours/physique-psi/${chapter.id}`),
    );
    for (const chapter of physiquePsi.chapters) {
      expect(chapter.levels).toEqual(["PSI"]);
      expect(chapter.subjects).toEqual(["Physique"]);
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

  it("keeps the Medil informatique MP and PSI libraries aligned with the programmes", () => {
    const infoMp = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "informatique-mp",
    )!;
    expect(infoMp.title).toBe("Informatique · programme MP");
    expect(infoMp.href).toBe("/cours/informatique-mp");
    expect(infoMp.chapters).toHaveLength(INFORMATIQUE_MP_CHAPTERS.length);
    expect(infoMp.chapters.map((chapter) => chapter.title)).toEqual(
      INFORMATIQUE_MP_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(infoMp.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      INFORMATIQUE_MP_CHAPTERS.map((chapter) => `/cours/informatique-mp/${chapter.id}`),
    );
    for (const chapter of infoMp.chapters) {
      expect(chapter.levels).toEqual(["MP"]);
      expect(chapter.subjects).toEqual(["Informatique"]);
    }

    const infoPsi = getCourseSource("medil")!.collections.find(
      (collection) => collection.id === "informatique-psi",
    )!;
    expect(infoPsi.title).toBe("Informatique · programme PSI");
    expect(infoPsi.href).toBe("/cours/informatique-psi");
    expect(infoPsi.chapters).toHaveLength(INFORMATIQUE_PSI_CHAPTERS.length);
    expect(infoPsi.chapters.map((chapter) => chapter.title)).toEqual(
      INFORMATIQUE_PSI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(infoPsi.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      INFORMATIQUE_PSI_CHAPTERS.map((chapter) => `/cours/informatique-psi/${chapter.id}`),
    );
    for (const chapter of infoPsi.chapters) {
      expect(chapter.levels).toEqual(["PSI"]);
      expect(chapter.subjects).toEqual(["Informatique"]);
    }
  });

  it("keeps the Medil MPI libraries aligned with the programmes", () => {
    const medil = getCourseSource("medil")!;

    const maths = medil.collections.find((collection) => collection.id === "maths-mpi")!;
    expect(maths.title).toBe("Maths · programme MPI");
    expect(maths.href).toBe("/cours/maths-mpi");
    expect(maths.chapters).toHaveLength(MATHS_MPI_CHAPTERS.length);
    expect(maths.chapters.map((chapter) => chapter.title)).toEqual(
      MATHS_MPI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(maths.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      MATHS_MPI_CHAPTERS.map((chapter) => `/cours/maths-mpi/${chapter.id}`),
    );
    for (const chapter of maths.chapters) {
      expect(chapter.levels).toEqual(["MPI"]);
      expect(chapter.subjects).toEqual(["Maths"]);
    }

    const physique = medil.collections.find((collection) => collection.id === "physique-mpi")!;
    expect(physique.title).toBe("Physique · programme MPI");
    expect(physique.href).toBe("/cours/physique-mpi");
    expect(physique.chapters).toHaveLength(PHYSIQUE_MPI_CHAPTERS.length);
    expect(physique.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_MPI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_MPI_CHAPTERS.map((chapter) => `/cours/physique-mpi/${chapter.id}`),
    );
    for (const chapter of physique.chapters) {
      expect(chapter.levels).toEqual(["MPI"]);
      expect(chapter.subjects).toEqual(["Physique"]);
    }

    const info = medil.collections.find((collection) => collection.id === "informatique-mpi")!;
    expect(info.title).toBe("Informatique · programme MPI");
    expect(info.href).toBe("/cours/informatique-mpi");
    expect(info.chapters).toHaveLength(INFORMATIQUE_MPI_CHAPTERS.length);
    expect(info.chapters.map((chapter) => chapter.title)).toEqual(
      INFORMATIQUE_MPI_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(info.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      INFORMATIQUE_MPI_CHAPTERS.map((chapter) => `/cours/informatique-mpi/${chapter.id}`),
    );
    for (const chapter of info.chapters) {
      expect(chapter.levels).toEqual(["MPI"]);
      expect(chapter.subjects).toEqual(["Informatique"]);
    }
  });

  it("keeps the Medil PC libraries aligned with the programmes", () => {
    const medil = getCourseSource("medil")!;

    const maths = medil.collections.find((collection) => collection.id === "maths-pc")!;
    expect(maths.title).toBe("Maths · programme PC");
    expect(maths.href).toBe("/cours/maths-pc");
    expect(maths.chapters).toHaveLength(MATHS_PC_CHAPTERS.length);
    expect(maths.chapters.map((chapter) => chapter.title)).toEqual(
      MATHS_PC_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(maths.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      MATHS_PC_CHAPTERS.map((chapter) => `/cours/maths-pc/${chapter.id}`),
    );
    for (const chapter of maths.chapters) {
      expect(chapter.levels).toEqual(["PC"]);
      expect(chapter.subjects).toEqual(["Maths"]);
    }

    const physique = medil.collections.find((collection) => collection.id === "physique-pc")!;
    expect(physique.title).toBe("Physique · programme PC");
    expect(physique.href).toBe("/cours/physique-pc");
    expect(physique.chapters).toHaveLength(PHYSIQUE_PC_CHAPTERS.length);
    expect(physique.chapters.map((chapter) => chapter.title)).toEqual(
      PHYSIQUE_PC_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(physique.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      PHYSIQUE_PC_CHAPTERS.map((chapter) => `/cours/physique-pc/${chapter.id}`),
    );
    for (const chapter of physique.chapters) {
      expect(chapter.levels).toEqual(["PC"]);
      expect(chapter.subjects).toEqual(["Physique"]);
    }

    const info = medil.collections.find((collection) => collection.id === "informatique-pc")!;
    expect(info.title).toBe("Informatique · programme PC");
    expect(info.href).toBe("/cours/informatique-pc");
    expect(info.chapters).toHaveLength(INFORMATIQUE_PC_CHAPTERS.length);
    expect(info.chapters.map((chapter) => chapter.title)).toEqual(
      INFORMATIQUE_PC_CHAPTERS.map((chapter) => chapter.title),
    );
    expect(info.chapters.map((chapter) => chapter.documents[0]?.url)).toEqual(
      INFORMATIQUE_PC_CHAPTERS.map((chapter) => `/cours/informatique-pc/${chapter.id}`),
    );
    for (const chapter of info.chapters) {
      expect(chapter.levels).toEqual(["PC"]);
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
      "Maths · programme MP",
      "Maths · programme PSI",
      "Maths · programme MPI",
      "Maths · programme PC",
      "Physique-chimie · programme MPSI",
      "Physique-chimie · programme PCSI",
      "Physique-chimie · programme MP2I",
      "Physique · programme MP",
      "Physique · programme PSI",
      "Physique · programme MPI",
      "Physique · programme PC",
      "Informatique · tronc commun MPSI / PCSI",
      "Informatique · programme MP2I",
      "Informatique · programme MP",
      "Informatique · programme PSI",
      "Informatique · programme MPI",
      "Informatique · programme PC",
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

  it("attributes the official programmes to Medil", () => {
    expect(getCourseSource("medil")?.attribution).toMatchObject({
      name: "ministère de l’Enseignement supérieur et de la Recherche",
      url: "https://www.education.gouv.fr/pid285/bulletin_officiel.html?pid_bo=40147",
    });
    expect(getCourseSource("medil")?.sourceUrl).toBe("https://prepas.org/ups.php?rubrique=53");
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
      sources: ["medil"],
      subjects: ["Maths", "Physique", "Informatique"],
      levels: ["MPSI", "MP"],
      q: "",
    });
    expect(parseCourseFilters({ provider: "medil" }).sources).toEqual(["medil"]);
    expect(parseCourseFilters({ provider: "louis-le-grand" }).sources).toEqual([]);
    expect(
      parseCourseFilters({ source: "henri-iv,inconnu", subject: "Chimie", level: "BCPST" }),
    ).toEqual({
      sources: [],
      subjects: [],
      levels: [],
      q: "",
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
        sources: ["medil"],
        subjects: ["Informatique", "Physique", "Maths"],
        levels: ["MP", "MPSI"],
        q: "",
      }),
    ).toBe(
      "/cours?source=medil&subject=Maths%2CPhysique%2CInformatique&level=MPSI%2CMP",
    );
  });

  it("filters catalogues at chapter level", () => {
    expect(getCourseCatalogs(EMPTY_COURSE_FILTERS).map((entry) => entry.source.id)).toEqual([
      "medil",
    ]);
    expect(countFilteredChapters(EMPTY_COURSE_FILTERS)).toBe(413);

    const searched = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, q: "intégrale" });
    expect(searched.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, q: "intégrale" })).toBeGreaterThan(0);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, q: "intégrale" })).toBeLessThan(413);
    expect(getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, q: "terme-introuvable-xyz" })).toEqual([]);

    const mpsi = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] });
    expect(mpsi.map((entry) => entry.source.id)).toEqual(["medil"]);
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
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] })).toBe(71);

    const mp = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MP"] });
    expect(mp.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(mp[0].collections.map((collection) => collection.id)).toEqual([
      "programmes-spe",
      "maths-mp",
      "physique-mp",
      "informatique-mp",
    ]);
    expect(mp[0].collections[0].chapters.map((chapter) => chapter.title)).toEqual(["MP"]);
    expect(mp[0].collections[1].chapters).toHaveLength(20);
    expect(mp[0].collections[2].chapters).toHaveLength(18);
    expect(mp[0].collections[3].chapters).toHaveLength(19);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MP"] })).toBe(58);

    const psi = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["PSI"] });
    expect(psi.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(psi[0].collections.map((collection) => collection.id)).toEqual([
      "programmes-spe",
      "maths-psi",
      "physique-psi",
      "informatique-psi",
    ]);
    expect(psi[0].collections[0].chapters.map((chapter) => chapter.title)).toEqual(["PSI"]);
    expect(psi[0].collections[1].chapters).toHaveLength(19);
    expect(psi[0].collections[2].chapters).toHaveLength(21);
    expect(psi[0].collections[3].chapters).toHaveLength(18);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["PSI"] })).toBe(59);

    const mpi = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MPI"] });
    expect(mpi.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(mpi[0].collections.map((collection) => collection.id)).toEqual([
      "programmes-spe",
      "maths-mpi",
      "physique-mpi",
      "informatique-mpi",
    ]);
    expect(mpi[0].collections[0].chapters.map((chapter) => chapter.title)).toEqual(["MPI"]);
    expect(mpi[0].collections[1].chapters).toHaveLength(20);
    expect(mpi[0].collections[2].chapters).toHaveLength(18);
    expect(mpi[0].collections[3].chapters).toHaveLength(20);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MPI"] })).toBe(59);

    const pc = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["PC"] });
    expect(pc.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(pc[0].collections.map((collection) => collection.id)).toEqual([
      "programmes-spe",
      "maths-pc",
      "physique-pc",
      "informatique-pc",
    ]);
    expect(pc[0].collections[0].chapters.map((chapter) => chapter.title)).toEqual(["PC"]);
    expect(pc[0].collections[1].chapters).toHaveLength(19);
    expect(pc[0].collections[2].chapters).toHaveLength(21);
    expect(pc[0].collections[3].chapters).toHaveLength(18);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["PC"] })).toBe(59);

    const mp2i = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, levels: ["MP2I"] });
    expect(mp2i.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, levels: ["MP2I"] })).toBe(69);

    const physique = getCourseCatalogs({ ...EMPTY_COURSE_FILTERS, subjects: ["Physique"] });
    expect(physique.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, subjects: ["Physique"] })).toBe(191);

    const informatique = getCourseCatalogs({
      ...EMPTY_COURSE_FILTERS,
      subjects: ["Informatique"],
    });
    expect(informatique.map((entry) => entry.source.id)).toEqual(["medil"]);
    expect(countFilteredChapters({ ...EMPTY_COURSE_FILTERS, subjects: ["Informatique"] })).toBe(114);

    expect(
      getCourseCatalogs({
        ...EMPTY_COURSE_FILTERS,
        sources: ["medil"],
        subjects: ["Physique"],
      }).map((entry) => entry.source.id),
    ).toEqual(["medil"]);
  });

  it("computes facet counts without applying the counted facet", () => {
    const facets = courseFacetCounts(EMPTY_COURSE_FILTERS);
    expect(facets.bySource).toEqual([{ source: "medil", count: 413 }]);
    expect(facets.bySubject).toEqual([
      { subject: "Maths", count: 122 },
      { subject: "Physique", count: 191 },
      { subject: "Informatique", count: 114 },
    ]);
    expect(facets.byLevel).toEqual([
      { level: "MPSI", count: 71 },
      { level: "MP2I", count: 69 },
      { level: "PCSI", count: 73 },
      { level: "MP", count: 58 },
      { level: "MPI", count: 59 },
      { level: "PC", count: 59 },
      { level: "PSI", count: 59 },
    ]);
    expect(facets.totals).toEqual({ sources: 413, subjects: 413, levels: 413 });

    const filtered = courseFacetCounts({ ...EMPTY_COURSE_FILTERS, levels: ["MPSI"] });
    expect(filtered.bySource).toEqual([{ source: "medil", count: 71 }]);
    expect(filtered.bySubject).toEqual([
      { subject: "Maths", count: 21 },
      { subject: "Physique", count: 36 },
      { subject: "Informatique", count: 16 },
    ]);
    expect(filtered.byLevel).toEqual(facets.byLevel);
    expect(filtered.totals).toEqual({ sources: 71, subjects: 71, levels: 413 });
  });

  it("exposes one compact filter item per chapter", () => {
    const items = getCourseFilterItems();
    expect(items).toHaveLength(413);
    expect(items.every((item) => item.source === "medil")).toBe(true);
  });

  it("selects a source and keeps only compatible facets", () => {
    const filters = {
      ...EMPTY_COURSE_FILTERS,
      subjects: ["Physique" as const],
      levels: ["MPSI" as const],
    };
    expect(courseSourceHref(filters, "medil")).toBe(
      "/cours?source=medil&subject=Physique&level=MPSI",
    );
    expect(courseSourceHref({ ...filters, sources: ["medil"] }, "medil")).toBe(
      "/cours?subject=Physique&level=MPSI",
    );
    expect(courseSourceHref({ ...filters, q: "intégrale" }, "medil")).toBe(
      "/cours?source=medil&subject=Physique&level=MPSI&q=int%C3%A9grale",
    );
  });

  it("counts every active filter value", () => {
    expect(
      countActiveCourseFilters({
        sources: ["medil"],
        subjects: ["Maths"],
        levels: ["MPSI", "MP"],
        q: "",
      }),
    ).toBe(4);
  });
});

describe("sauvegarde des cours statiques", () => {
  it("génère des identifiants préfixés qui ne collisionnent pas avec les cours en base", () => {
    expect(libraryCourseId("/cours/maths-mpsi-mp2i")).toBe(
      "library:/cours/maths-mpsi-mp2i",
    );
    expect(libraryCourseId("cours/maths-mpsi-mp2i/")).toBe(
      "library:/cours/maths-mpsi-mp2i",
    );
    expect(libraryCourseId("/cours/maths-mpsi-mp2i/?q=1#bas")).toBe(
      "library:/cours/maths-mpsi-mp2i",
    );
    expect(isLibraryCourseId("library:/cours/maths-mpsi-mp2i")).toBe(true);
    expect(isLibraryCourseId("course-123")).toBe(false);
    expect(libraryCoursePathFromId("library:/cours/maths-mpsi-mp2i")).toBe(
      "/cours/maths-mpsi-mp2i",
    );
    expect(libraryCoursePathFromId("library:")).toBeNull();
    expect(libraryCoursePathFromId("course-123")).toBeNull();
    expect(normalizeLibraryCoursePath("  /cours/test/  ")).toBe("/cours/test");
  });

  it("résout les parcours et chapitres statiques depuis leur identifiant ou leur chemin", () => {
    const courses = getLibraryCourses();
    const collections = courses.filter((course) => course.kind === "collection");
    const chapters = courses.filter((course) => course.kind === "chapter");

    expect(collections).toHaveLength(19);
    expect(chapters).toHaveLength(406);
    expect(new Set(courses.map((course) => course.id)).size).toBe(courses.length);

    const collection = getLibraryCourse("library:/cours/maths-mpsi-mp2i");
    expect(collection).toMatchObject({
      id: "library:/cours/maths-mpsi-mp2i",
      href: "/cours/maths-mpsi-mp2i",
      kind: "collection",
      chaptersCount: 20,
      logo: "/brand/medil-bimi.svg",
      subjects: ["Maths"],
      levels: ["MPSI", "MP2I"],
    });

    const chapter = getLibraryCourse("/cours/maths-mpsi-mp2i/raisonnement-vocabulaire-ensembliste");
    expect(chapter).toMatchObject({
      id: "library:/cours/maths-mpsi-mp2i/raisonnement-vocabulaire-ensembliste",
      href: "/cours/maths-mpsi-mp2i/raisonnement-vocabulaire-ensembliste",
      kind: "chapter",
      title: "Raisonnement et vocabulaire ensembliste",
      subjects: ["Maths"],
    });

    expect(getLibraryCourse(" library:/cours/maths-mpsi-mp2i/ ")).toEqual(collection);
    expect(getLibraryCourse("cours/maths-mpsi-mp2i")).toEqual(collection);
    expect(getLibraryCourse("/cours/inconnu")).toBeNull();
    expect(getLibraryCourse("library:")).toBeNull();
  });
});
