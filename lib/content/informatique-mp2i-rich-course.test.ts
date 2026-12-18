import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { INFO_MP2I_ALGORITHMES_PROGRAMMES_CONTENT } from "./info-mp2i-algorithmes-programmes";
import { INFO_MP2I_DISCIPLINE_PROGRAMMATION_CONTENT } from "./info-mp2i-discipline-programmation";
import { INFO_MP2I_RECURSIVITE_INDUCTION_CONTENT } from "./info-mp2i-recursivite-induction";
import { INFO_MP2I_TYPES_ABSTRACTION_CONTENT } from "./info-mp2i-types-abstraction";
import { INFO_MP2I_STRUCTURES_SEQUENTIELLES_CONTENT } from "./info-mp2i-structures-sequentielles";
import { INFO_MP2I_GESTION_MEMOIRE_CONTENT } from "./info-mp2i-gestion-memoire";
import { INFO_MP2I_FICHIERS_IO_CONTENT } from "./info-mp2i-fichiers-io";
import { loadInformatiqueMp2iRichChapter } from "./informatique-mp2i-rich-chapters";
import { INFORMATIQUE_MP2I_CHAPTERS } from "./informatique-mp2i";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

const KNOWN_BLOCK_TYPES: MathsRichBlock["type"][] = [
  "definition",
  "examples",
  "truth_table",
  "warning",
  "writing_tip",
  "proposition",
  "corollary",
  "proof",
  "remark",
  "method",
  "text",
  "example",
  "exercise",
  "theorem",
  "illustration",
  "animation",
  "code",
  "counterexample",
];

function blocksOf(content: MathsRichChapterContent): MathsRichBlock[] {
  return content.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.blocks),
  );
}

function subsectionsOf(content: MathsRichChapterContent) {
  return content.sections.flatMap((section) => section.subsections);
}

function collectText(value: unknown, key = ""): string[] {
  if (typeof value === "string") {
    // Les blocs `code` sont rendus verbatim échappés, pas via le Markdown.
    return key === "svg" || key === "gif" || key === "code" ? [] : [value];
  }
  if (Array.isArray(value)) return value.flatMap((item) => collectText(item, key));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([entryKey, entryValue]) =>
      collectText(entryValue, entryKey),
    );
  }
  return [];
}

const RICH_MP2I_CHAPTERS = [
  { id: "algorithmes-programmes", content: INFO_MP2I_ALGORITHMES_PROGRAMMES_CONTENT, sections: 9, subsections: 9, illustrations: 0, animations: 17, codes: 37 },
  { id: "discipline-programmation", content: INFO_MP2I_DISCIPLINE_PROGRAMMATION_CONTENT, sections: 10, subsections: 11, illustrations: 4, animations: 7, codes: 54 },
  { id: "recursivite-induction", content: INFO_MP2I_RECURSIVITE_INDUCTION_CONTENT, sections: 8, subsections: 54, illustrations: 7, animations: 7, codes: 34 },
  { id: "types-abstraction", content: INFO_MP2I_TYPES_ABSTRACTION_CONTENT, sections: 7, subsections: 9, illustrations: 12, animations: 0, codes: 43 },
  { id: "structures-sequentielles", content: INFO_MP2I_STRUCTURES_SEQUENTIELLES_CONTENT, sections: 8, subsections: 10, illustrations: 7, animations: 6, codes: 25 },
  { id: "gestion-memoire", content: INFO_MP2I_GESTION_MEMOIRE_CONTENT, sections: 9, subsections: 19, illustrations: 2, animations: 7, codes: 28 },
  { id: "gestion-fichiers", content: INFO_MP2I_FICHIERS_IO_CONTENT, sections: 8, subsections: 10, illustrations: 6, animations: 2, codes: 33 },
] as const;

describe("chapitres riches d’informatique MP2I (premier semestre)", () => {
  it("remplacent les sections compactes des sections 1.1, 1.2, 2, 3.1, 3.2, 5.1 et 5.2, chargés à la demande", async () => {
    for (const { id, content, sections } of RICH_MP2I_CHAPTERS) {
      const chapter = INFORMATIQUE_MP2I_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadInformatiqueMp2iRichChapter(id)).resolves.toBe(content);
    }

    // Les chapitres sans JSON restent au format compact.
    const validation = INFORMATIQUE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "validation-test",
    );
    expect(validation?.sections.length).toBeGreaterThan(0);
    await expect(loadInformatiqueMp2iRichChapter("validation-test")).resolves.toBeNull();
    await expect(
      loadInformatiqueMp2iRichChapter("structures-hierarchiques"),
    ).resolves.toBeNull();
  });

  it("conservent les parties, sous-parties, médias et blocs de code des 7 JSON", () => {
    for (const entry of RICH_MP2I_CHAPTERS) {
      const { content, sections, subsections, illustrations, animations, codes } = entry;
      expect(content.sections).toHaveLength(sections);
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: sections }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
      for (const subsection of subsectionsOf(content)) {
        expect(subsection.blocks.length).toBeGreaterThan(0);
        expect(subsection.title.length).toBeGreaterThan(0);
      }

      const blocks = blocksOf(content);
      expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);

      const ills = blocks.filter((block) => block.type === "illustration");
      const anims = blocks.filter((block) => block.type === "animation");
      expect(ills).toHaveLength(illustrations);
      expect(anims).toHaveLength(animations);
      expect(ills.every((block) => Boolean(block.svg))).toBe(true);
      expect(
        anims.every(
          (block) =>
            Boolean(block.svg) &&
            block.svg?.startsWith("<svg") &&
            block.svg.includes("<animate"),
        ),
      ).toBe(true);

      const codeBlocks = blocks.filter((block) => block.type === "code");
      expect(codeBlocks).toHaveLength(codes);
      expect(codeBlocks.every((block) => Boolean(block.code?.trim()))).toBe(true);
    }
  });

  it("gardent tableaux, définitions, théorèmes et exercices des sept cours", () => {
    const algo = blocksOf(INFO_MP2I_ALGORITHMES_PROGRAMMES_CONTENT);
    expect(algo.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(algo.filter((block) => block.type === "method")).toHaveLength(8);
    expect(algo.filter((block) => block.type === "exercise")).toHaveLength(12);

    expect(
      blocksOf(INFO_MP2I_DISCIPLINE_PROGRAMMATION_CONTENT).filter(
        (block) => block.type === "exercise",
      ),
    ).toHaveLength(3);

    const memoire = blocksOf(INFO_MP2I_GESTION_MEMOIRE_CONTENT);
    expect(memoire.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(memoire.filter((block) => block.type === "exercise")).toHaveLength(10);

    const fichiers = blocksOf(INFO_MP2I_FICHIERS_IO_CONTENT);
    expect(fichiers.filter((block) => block.type === "truth_table")).toHaveLength(7);
    expect(fichiers.filter((block) => block.type === "definition")).toHaveLength(3);
    expect(fichiers.filter((block) => block.type === "exercise")).toHaveLength(13);
    expect(fichiers.filter((block) => block.type === "warning")).toHaveLength(7);

    const recursivite = blocksOf(INFO_MP2I_RECURSIVITE_INDUCTION_CONTENT);
    expect(recursivite.filter((block) => block.type === "definition")).toHaveLength(10);
    expect(recursivite.filter((block) => block.type === "theorem")).toHaveLength(8);
    expect(recursivite.filter((block) => block.type === "proof")).toHaveLength(8);
    expect(recursivite.filter((block) => block.type === "exercise")).toHaveLength(13);
    expect(recursivite.filter((block) => block.type === "truth_table")).toHaveLength(2);

    const structures = blocksOf(INFO_MP2I_STRUCTURES_SEQUENTIELLES_CONTENT);
    expect(structures.filter((block) => block.type === "definition")).toHaveLength(19);
    expect(structures.filter((block) => block.type === "truth_table")).toHaveLength(1);
    expect(structures.filter((block) => block.type === "exercise")).toHaveLength(6);
    expect(structures.filter((block) => block.type === "warning")).toHaveLength(7);

    const types = blocksOf(INFO_MP2I_TYPES_ABSTRACTION_CONTENT);
    expect(types.filter((block) => block.type === "truth_table")).toHaveLength(8);
    expect(types.filter((block) => block.type === "exercise")).toHaveLength(24);
    expect(types.filter((block) => block.type === "warning")).toHaveLength(6);
    expect(types.filter((block) => block.type === "definition")).toHaveLength(6);
    expect(types.filter((block) => block.type === "remark")).toHaveLength(2);
  });

  it("ne laisse aucune syntaxe brute dans les textes des sept chapitres riches", () => {
    for (const { content } of RICH_MP2I_CHAPTERS) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});
