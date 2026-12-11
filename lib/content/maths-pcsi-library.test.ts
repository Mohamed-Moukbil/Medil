import { describe, expect, it } from "vitest";
import { MATHS_PCSI_CHAPTERS } from "./maths-pcsi";
import { MATHS_PCSI_LIBRARY_CHAPTERS } from "./maths-pcsi-library";

describe("sommaire compact maths PCSI", () => {
  it("reste aligné sur MATHS_PCSI_CHAPTERS", () => {
    expect(
      MATHS_PCSI_LIBRARY_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        semester: chapter.semester,
        title: chapter.title,
        subtitle: chapter.subtitle,
      })),
    ).toEqual(
      MATHS_PCSI_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        semester: chapter.semester,
        title: chapter.title,
        subtitle: chapter.subtitle,
      })),
    );
  });
});
