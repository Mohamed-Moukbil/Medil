import { describe, expect, it } from "vitest";
import { MATHS_PSI_CHAPTERS } from "./maths-psi";
import { MATHS_PSI_LIBRARY_CHAPTERS } from "./maths-psi-library";

describe("sommaire compact maths PSI", () => {
  it("reste aligné sur MATHS_PSI_CHAPTERS", () => {
    expect(
      MATHS_PSI_LIBRARY_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        semester: chapter.semester,
        title: chapter.title,
        subtitle: chapter.subtitle,
      })),
    ).toEqual(
      MATHS_PSI_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        semester: chapter.semester,
        title: chapter.title,
        subtitle: chapter.subtitle,
      })),
    );
  });

  it("compte dix-neuf chapitres répartis sur deux semestres", () => {
    expect(MATHS_PSI_LIBRARY_CHAPTERS).toHaveLength(19);
    expect(MATHS_PSI_LIBRARY_CHAPTERS.filter((chapter) => chapter.semester === 1)).toHaveLength(8);
    expect(MATHS_PSI_LIBRARY_CHAPTERS.filter((chapter) => chapter.semester === 2)).toHaveLength(11);
    expect(MATHS_PSI_LIBRARY_CHAPTERS.map((chapter) => chapter.number)).toEqual(
      Array.from({ length: 19 }, (_, index) => index + 1),
    );
  });
});
