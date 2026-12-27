import { describe, expect, it } from "vitest";
import { MATHS_MP_CHAPTERS } from "./maths-mp";
import { MATHS_MP_LIBRARY_CHAPTERS } from "./maths-mp-library";

describe("sommaire compact maths MP", () => {
  it("reste aligné sur MATHS_MP_CHAPTERS", () => {
    expect(
      MATHS_MP_LIBRARY_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        semester: chapter.semester,
        title: chapter.title,
        subtitle: chapter.subtitle,
      })),
    ).toEqual(
      MATHS_MP_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        semester: chapter.semester,
        title: chapter.title,
        subtitle: chapter.subtitle,
      })),
    );
  });

  it("compte vingt chapitres répartis en deux semestres", () => {
    expect(MATHS_MP_LIBRARY_CHAPTERS).toHaveLength(20);
    expect(MATHS_MP_LIBRARY_CHAPTERS.filter((chapter) => chapter.semester === 1)).toHaveLength(10);
    expect(MATHS_MP_LIBRARY_CHAPTERS.filter((chapter) => chapter.semester === 2)).toHaveLength(10);
    expect(MATHS_MP_LIBRARY_CHAPTERS.map((chapter) => chapter.number)).toEqual(
      Array.from({ length: 20 }, (_, index) => index + 1),
    );
  });
});
