import { describe, expect, it } from "vitest";
import {
  HENRI_IV_EXERCISE_SHEETS,
  getHenriIvSheetChapters,
  getHenriIvSheetsBySemester,
  getHenriIvSheetsForChapter,
} from "./henri-iv-exercises";
import { MATHS_LIBRARY_CHAPTERS } from "./maths-commun-library";

describe("fiches d’exercices Henri-IV", () => {
  it("rattache chaque fiche à des chapitres Medil existants", () => {
    const chapterIds = new Set(MATHS_LIBRARY_CHAPTERS.map((chapter) => chapter.id));

    expect(HENRI_IV_EXERCISE_SHEETS.length).toBeGreaterThan(0);
    for (const sheet of HENRI_IV_EXERCISE_SHEETS) {
      expect(sheet.chapterIds.length).toBeGreaterThan(0);
      expect(sheet.chapterIds.every((id) => chapterIds.has(id))).toBe(true);
      expect(getHenriIvSheetChapters(sheet).length).toBeGreaterThan(0);
    }
  });

  it("dérive les PDF d’exercices et d’indications depuis le cours", () => {
    for (const sheet of HENRI_IV_EXERCISE_SHEETS) {
      expect(sheet.exerciseUrl).toContain("/Exercices%20-%20");
      expect(sheet.exerciseUrl.endsWith(".pdf")).toBe(true);
      expect(sheet.indicationsUrl).toContain("/Exercices%20indications%20-%20");
      expect(sheet.indicationsUrl.endsWith(".pdf")).toBe(true);
    }
  });

  it("retrouve les fiches d’un chapitre donné", () => {
    const sheets = getHenriIvSheetsForChapter("calcul-differentiel-integral");

    expect(sheets.length).toBeGreaterThan(0);
    expect(sheets.every((sheet) => sheet.chapterIds.includes("calcul-differentiel-integral"))).toBe(
      true,
    );
    expect(getHenriIvSheetsForChapter("chapitre-inexistant")).toEqual([]);
  });

  it("répartit les fiches sur les deux semestres", () => {
    const groups = getHenriIvSheetsBySemester();

    expect(groups.map((group) => group.semester)).toEqual([1, 2]);
    expect(groups.every((group) => group.sheets.length > 0)).toBe(true);
    expect(groups.reduce((total, group) => total + group.sheets.length, 0)).toBe(
      HENRI_IV_EXERCISE_SHEETS.length,
    );
  });
});
