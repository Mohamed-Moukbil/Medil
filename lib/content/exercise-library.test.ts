import { describe, expect, it } from "vitest";
import {
  getExerciseFilterItems,
  getFilteredHenriIvSheets,
  isMedilOnly,
} from "./exercise-library";
import {
  EMPTY_EXERCISE_FILTERS,
  exerciseFilterHref,
  parseExerciseFilters,
} from "./exercise-filter-state";
import { HENRI_IV_EXERCISE_SHEETS } from "./henri-iv-exercises";

describe("bibliothèque d’exercices", () => {
  it("expose une entrée filtrable par fiche Henri-IV", () => {
    const items = getExerciseFilterItems();

    expect(items).toHaveLength(HENRI_IV_EXERCISE_SHEETS.length);
    expect(
      items.every(
        (item) =>
          item.source === "henri-iv" &&
          item.subjects.includes("Maths") &&
          item.levels.includes("MPSI") &&
          item.levels.includes("MP2I") &&
          item.chapters.length > 0,
      ),
    ).toBe(true);
  });

  it("filtre les fiches par source, matière et filière", () => {
    expect(getFilteredHenriIvSheets({ ...EMPTY_EXERCISE_FILTERS }).length).toBe(
      HENRI_IV_EXERCISE_SHEETS.length,
    );
    expect(
      getFilteredHenriIvSheets({
        sources: ["henri-iv"],
        subjects: ["Maths"],
        levels: ["MPSI"],
        chapters: [],
      }),
    ).toHaveLength(HENRI_IV_EXERCISE_SHEETS.length);
    expect(
      getFilteredHenriIvSheets({
        sources: ["medil"],
        subjects: [],
        levels: [],
        chapters: [],
      }),
    ).toEqual([]);
    expect(
      getFilteredHenriIvSheets({
        sources: [],
        subjects: ["Physique"],
        levels: [],
        chapters: [],
      }),
    ).toEqual([]);
    expect(
      getFilteredHenriIvSheets({
        sources: [],
        subjects: [],
        levels: ["MP"],
        chapters: [],
      }),
    ).toEqual([]);
  });

  it("descend au chapitre sélectionné", () => {
    const sheets = getFilteredHenriIvSheets({
      sources: ["henri-iv"],
      subjects: ["Maths"],
      levels: ["MPSI"],
      chapters: ["calcul-differentiel-integral"],
    });

    expect(sheets.length).toBeGreaterThan(0);
    expect(
      sheets.every((sheet) => sheet.chapterIds.includes("calcul-differentiel-integral")),
    ).toBe(true);
    expect(
      getFilteredHenriIvSheets({
        sources: [],
        subjects: [],
        levels: [],
        chapters: ["chapitre-inexistant"],
      }),
    ).toEqual([]);
  });

  it("reconnaît une sélection limitée à Medil", () => {
    expect(
      isMedilOnly({ sources: ["medil"], subjects: [], levels: [], chapters: [] }),
    ).toBe(true);
    expect(
      isMedilOnly({
        sources: ["medil", "henri-iv"],
        subjects: [],
        levels: [],
        chapters: [],
      }),
    ).toBe(false);
    expect(isMedilOnly(EMPTY_EXERCISE_FILTERS)).toBe(false);
  });

  it("relit les filtres depuis l’URL, chapitre compris", () => {
    const filters = parseExerciseFilters({
      source: "henri-iv",
      subject: "Maths",
      level: "MPSI,MP2I",
      chapter: "integration",
    });

    expect(filters).toEqual({
      sources: ["henri-iv"],
      subjects: ["Maths"],
      levels: ["MPSI", "MP2I"],
      chapters: ["integration"],
    });
    expect(exerciseFilterHref(filters)).toBe(
      "/exercices?source=henri-iv&subject=Maths&level=MPSI%2CMP2I&chapter=integration",
    );
    expect(exerciseFilterHref(EMPTY_EXERCISE_FILTERS)).toBe("/exercices");
  });

  it("replie les classes étoile sur leur filière", () => {
    expect(parseExerciseFilters({ level: "MP*,PSI*" }).levels).toEqual(["MP", "PSI"]);
  });
});
