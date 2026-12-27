import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { MATHS_PC_CHAPTERS } from "./maths-pc";
import { PHYSIQUE_PC_CHAPTERS } from "./physique-pc";
import { INFORMATIQUE_PC_CHAPTERS } from "./informatique-pc";
import { loadMathsRichChapter } from "./maths-rich-chapters";
import { loadPhysiqueRichChapter } from "./physique-rich-chapters";
import { loadInformatiqueMpPsiRichChapter } from "./informatique-mp-psi-rich-chapters";

describe("cours PC — maths, physique et informatique", () => {
  it("charge les dix-neuf chapitres de maths PC", async () => {
    expect(MATHS_PC_CHAPTERS).toHaveLength(19);
    for (const chapter of MATHS_PC_CHAPTERS) {
      const content = await loadMathsRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
    }
  });

  it("charge les vingt-et-un chapitres de physique PC", async () => {
    expect(PHYSIQUE_PC_CHAPTERS).toHaveLength(21);
    for (const chapter of PHYSIQUE_PC_CHAPTERS) {
      const content = await loadPhysiqueRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
    }
  });

  it("charge les dix-huit chapitres d’informatique PC", async () => {
    expect(INFORMATIQUE_PC_CHAPTERS).toHaveLength(18);
    for (const chapter of INFORMATIQUE_PC_CHAPTERS) {
      const content = await loadInformatiqueMpPsiRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
    }
  });
});
