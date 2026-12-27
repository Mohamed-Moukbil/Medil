import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { MATHS_MPI_CHAPTERS } from "./maths-mpi";
import { PHYSIQUE_MPI_CHAPTERS } from "./physique-mpi";
import { INFORMATIQUE_MPI_CHAPTERS } from "./informatique-mpi";
import { loadMathsRichChapter } from "./maths-rich-chapters";
import { loadPhysiqueRichChapter } from "./physique-rich-chapters";
import { loadInformatiqueMpiRichChapter } from "./informatique-mpi-rich-chapters";

describe("cours MPI — maths, physique et informatique", () => {
  it("charge les vingt chapitres de maths MPI", async () => {
    expect(MATHS_MPI_CHAPTERS).toHaveLength(20);
    for (const chapter of MATHS_MPI_CHAPTERS) {
      const content = await loadMathsRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
    }
  });

  it("charge les dix-huit chapitres de physique MPI", async () => {
    expect(PHYSIQUE_MPI_CHAPTERS).toHaveLength(18);
    for (const chapter of PHYSIQUE_MPI_CHAPTERS) {
      const content = await loadPhysiqueRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
    }
  });

  it("charge les vingt chapitres d’informatique MPI", async () => {
    expect(INFORMATIQUE_MPI_CHAPTERS).toHaveLength(20);
    for (const chapter of INFORMATIQUE_MPI_CHAPTERS) {
      const content = await loadInformatiqueMpiRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
    }
    await expect(loadInformatiqueMpiRichChapter("chapitre-inexistant")).resolves.toBeNull();
  });
});
