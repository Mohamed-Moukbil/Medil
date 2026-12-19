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
import { INFO_MP2I_VALIDATION_TESTS_CONTENT } from "./info-mp2i-validation-tests";
import { INFO_MP2I_STRUCTURES_HIERARCHIQUES_CONTENT } from "./info-mp2i-structures-hierarchiques";
import { INFO_MP2I_STRUCTURES_RELATIONNELLES_CONTENT } from "./info-mp2i-structures-relationnelles";
import { INFO_MP2I_EXPLORATION_EXHAUSTIVE_CONTENT } from "./info-mp2i-exploration-exhaustive";
import { INFO_MP2I_DECOMPOSITION_SOUS_PROBLEMES_CONTENT } from "./info-mp2i-decomposition-sous-problemes";
import { INFO_MP2I_ALGORITHMIQUE_TEXTES_CONTENT } from "./info-mp2i-algorithmique-textes";
import { INFO_MP2I_ALGORITHMIQUE_GRAPHES_CONTENT } from "./info-mp2i-algorithmique-graphes";
import { INFO_MP2I_SYNTAXE_LOGIQUE_CONTENT } from "./info-mp2i-syntaxe-logique";
import { INFO_MP2I_SEMANTIQUE_VERITE_CONTENT } from "./info-mp2i-semantique-verite";
import { INFO_MP2I_BASES_DE_DONNEES_CONTENT } from "./info-mp2i-bases-de-donnees";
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
  { id: "validation-test", content: INFO_MP2I_VALIDATION_TESTS_CONTENT, sections: 6, subsections: 17, illustrations: 4, animations: 5, codes: 30 },
  { id: "structures-hierarchiques", content: INFO_MP2I_STRUCTURES_HIERARCHIQUES_CONTENT, sections: 7, subsections: 15, illustrations: 1, animations: 8, codes: 35 },
  { id: "structures-relationnelles", content: INFO_MP2I_STRUCTURES_RELATIONNELLES_CONTENT, sections: 10, subsections: 10, illustrations: 0, animations: 8, codes: 26 },
  { id: "exploration-exhaustive", content: INFO_MP2I_EXPLORATION_EXHAUSTIVE_CONTENT, sections: 7, subsections: 7, illustrations: 6, animations: 10, codes: 36 },
  { id: "decomposition-sous-problemes", content: INFO_MP2I_DECOMPOSITION_SOUS_PROBLEMES_CONTENT, sections: 8, subsections: 13, illustrations: 6, animations: 6, codes: 35 },
  { id: "algorithmique-textes", content: INFO_MP2I_ALGORITHMIQUE_TEXTES_CONTENT, sections: 8, subsections: 8, illustrations: 1, animations: 9, codes: 27 },
  { id: "algorithmique-graphes", content: INFO_MP2I_ALGORITHMIQUE_GRAPHES_CONTENT, sections: 11, subsections: 11, illustrations: 9, animations: 6, codes: 30 },
  { id: "syntaxe-formules-logiques", content: INFO_MP2I_SYNTAXE_LOGIQUE_CONTENT, sections: 8, subsections: 8, illustrations: 3, animations: 4, codes: 7 },
  { id: "semantique-verite", content: INFO_MP2I_SEMANTIQUE_VERITE_CONTENT, sections: 8, subsections: 8, illustrations: 5, animations: 3, codes: 17 },
  { id: "bases-de-donnees", content: INFO_MP2I_BASES_DE_DONNEES_CONTENT, sections: 11, subsections: 11, illustrations: 4, animations: 4, codes: 41 },
] as const;

describe("chapitres riches d’informatique MP2I (premier et second semestres)", () => {
  it("remplacent les sections compactes des 17 chapitres, chargés à la demande", async () => {
    for (const { id, content, sections } of RICH_MP2I_CHAPTERS) {
      const chapter = INFORMATIQUE_MP2I_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadInformatiqueMp2iRichChapter(id)).resolves.toBe(content);
    }

    // Le programme MP2I est désormais entièrement au format riche.
    for (const chapter of INFORMATIQUE_MP2I_CHAPTERS) {
      expect(chapter.sections).toEqual([]);
    }
    await expect(
      loadInformatiqueMp2iRichChapter("chapitre-inexistant"),
    ).resolves.toBeNull();
  });

  it("conservent les parties, sous-parties, médias et blocs de code des 17 JSON", () => {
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

  it("gardent tableaux, définitions, théorèmes et exercices des cours MP2I", () => {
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

    const validation = blocksOf(INFO_MP2I_VALIDATION_TESTS_CONTENT);
    expect(validation.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(validation.filter((block) => block.type === "exercise")).toHaveLength(4);
    expect(validation.filter((block) => block.type === "warning")).toHaveLength(5);

    const hierarchiques = blocksOf(INFO_MP2I_STRUCTURES_HIERARCHIQUES_CONTENT);
    expect(hierarchiques.filter((block) => block.type === "definition")).toHaveLength(4);
    expect(hierarchiques.filter((block) => block.type === "theorem")).toHaveLength(4);
    expect(hierarchiques.filter((block) => block.type === "proof")).toHaveLength(3);
    expect(hierarchiques.filter((block) => block.type === "exercise")).toHaveLength(6);
    expect(hierarchiques.filter((block) => block.type === "truth_table")).toHaveLength(1);

    const relationnelles = blocksOf(INFO_MP2I_STRUCTURES_RELATIONNELLES_CONTENT);
    expect(relationnelles.filter((block) => block.type === "definition")).toHaveLength(7);
    expect(relationnelles.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(relationnelles.filter((block) => block.type === "warning")).toHaveLength(6);
    expect(relationnelles.filter((block) => block.type === "remark")).toHaveLength(6);

    const exploration = blocksOf(INFO_MP2I_EXPLORATION_EXHAUSTIVE_CONTENT);
    expect(exploration.filter((block) => block.type === "definition")).toHaveLength(8);
    expect(exploration.filter((block) => block.type === "truth_table")).toHaveLength(4);
    expect(exploration.filter((block) => block.type === "warning")).toHaveLength(5);

    const decomposition = blocksOf(INFO_MP2I_DECOMPOSITION_SOUS_PROBLEMES_CONTENT);
    expect(decomposition.filter((block) => block.type === "proof")).toHaveLength(1);
    expect(decomposition.filter((block) => block.type === "truth_table")).toHaveLength(5);
    expect(decomposition.filter((block) => block.type === "exercise")).toHaveLength(14);
    expect(decomposition.filter((block) => block.type === "warning")).toHaveLength(2);

    const textes = blocksOf(INFO_MP2I_ALGORITHMIQUE_TEXTES_CONTENT);
    expect(textes.filter((block) => block.type === "definition")).toHaveLength(3);
    expect(textes.filter((block) => block.type === "theorem")).toHaveLength(1);
    expect(textes.filter((block) => block.type === "truth_table")).toHaveLength(2);
    expect(textes.filter((block) => block.type === "exercise")).toHaveLength(3);

    const graphes = blocksOf(INFO_MP2I_ALGORITHMIQUE_GRAPHES_CONTENT);
    expect(graphes.filter((block) => block.type === "definition")).toHaveLength(35);
    expect(graphes.filter((block) => block.type === "truth_table")).toHaveLength(8);
    expect(graphes.filter((block) => block.type === "warning")).toHaveLength(1);

    const syntaxe = blocksOf(INFO_MP2I_SYNTAXE_LOGIQUE_CONTENT);
    expect(syntaxe.filter((block) => block.type === "theorem")).toHaveLength(5);
    expect(syntaxe.filter((block) => block.type === "proof")).toHaveLength(3);
    expect(syntaxe.filter((block) => block.type === "definition")).toHaveLength(4);
    expect(syntaxe.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(syntaxe.filter((block) => block.type === "exercise")).toHaveLength(3);

    const semantique = blocksOf(INFO_MP2I_SEMANTIQUE_VERITE_CONTENT);
    expect(semantique.filter((block) => block.type === "definition")).toHaveLength(4);
    expect(semantique.filter((block) => block.type === "theorem")).toHaveLength(4);
    expect(semantique.filter((block) => block.type === "proof")).toHaveLength(1);
    expect(semantique.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(semantique.filter((block) => block.type === "exercise")).toHaveLength(5);
    expect(semantique.filter((block) => block.type === "method")).toHaveLength(2);

    const bdd = blocksOf(INFO_MP2I_BASES_DE_DONNEES_CONTENT);
    expect(bdd.filter((block) => block.type === "truth_table")).toHaveLength(30);
    expect(bdd.filter((block) => block.type === "exercise")).toHaveLength(5);
    expect(bdd.filter((block) => block.type === "warning")).toHaveLength(1);
  });

  it("ne laisse aucune syntaxe brute dans les textes des chapitres riches", () => {
    for (const { content } of RICH_MP2I_CHAPTERS) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});
