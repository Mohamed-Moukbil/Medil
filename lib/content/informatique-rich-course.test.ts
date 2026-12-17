import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { INFO_RECHERCHE_DICTIONNAIRE_CONTENT } from "./info-recherche-dictionnaire";
import { INFO_MANIPULATIONS_TABLEAU_CONTENT } from "./info-manipulations-tableau";
import { INFO_BOUCLES_IMBRIQUEES_CONTENT } from "./info-boucles-imbriquees";
import { INFO_MODULES_BIBLIOTHEQUES_CONTENT } from "./info-modules-bibliotheques";
import { INFO_ALGORITHMES_DICHOTOMIQUES_CONTENT } from "./info-algorithmes-dichotomiques";
import { INFO_FONCTIONS_RECURSIVES_CONTENT } from "./info-fonctions-recursives";
import { INFO_ALGORITHMES_GLOUTONS_CONTENT } from "./info-algorithmes-gloutons";
import { INFO_MATRICES_IMAGES_CONTENT } from "./info-matrices-images";
import { INFO_TRIS_CONTENT } from "./info-tris";
import { INFO_METHODES_ANALYSE_CONTENT } from "./info-methodes-analyse";
import { INFO_REPRESENTATION_NOMBRES_CONTENT } from "./info-representation-nombres";
import { INFO_GRAPHES_PLUS_COURTS_CHEMINS_CONTENT } from "./info-graphes-plus-courts-chemins";
import { INFO_BASES_DE_DONNEES_CONTENT } from "./info-bases-de-donnees";
import { INFO_DICTIONNAIRES_PROGRAMMATION_DYNAMIQUE_CONTENT } from "./info-dictionnaires-programmation-dynamique";
import { INFO_IA_JEUX_CONTENT } from "./info-ia-jeux";
import { loadInformatiqueRichChapter } from "./informatique-rich-chapters";
import { INFORMATIQUE_MPSI_PCSI_CHAPTERS } from "./informatique-mpsi-pcsi";
import type { MathsRichBlock } from "./maths-rich-types";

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

function blocksOf(content: typeof INFO_RECHERCHE_DICTIONNAIRE_CONTENT): MathsRichBlock[] {
  return content.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.blocks),
  );
}

function subsectionsOf(content: typeof INFO_RECHERCHE_DICTIONNAIRE_CONTENT) {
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

const RICH_INFO_CHAPTERS = [
  { id: "recherche-sequentielle-dictionnaire", content: INFO_RECHERCHE_DICTIONNAIRE_CONTENT, sections: 3, subsections: 8, illustrations: 0, animations: 2, codes: 12 },
  { id: "manipulations-tableau", content: INFO_MANIPULATIONS_TABLEAU_CONTENT, sections: 9, subsections: 10, illustrations: 4, animations: 4, codes: 15 },
  { id: "boucles-imbriquees", content: INFO_BOUCLES_IMBRIQUEES_CONTENT, sections: 5, subsections: 9, illustrations: 3, animations: 3, codes: 10 },
  { id: "modules-bibliotheques", content: INFO_MODULES_BIBLIOTHEQUES_CONTENT, sections: 5, subsections: 5, illustrations: 0, animations: 3, codes: 10 },
  { id: "algorithmes-dichotomiques", content: INFO_ALGORITHMES_DICHOTOMIQUES_CONTENT, sections: 4, subsections: 4, illustrations: 3, animations: 3, codes: 3 },
  { id: "fonctions-recursives", content: INFO_FONCTIONS_RECURSIVES_CONTENT, sections: 6, subsections: 6, illustrations: 3, animations: 2, codes: 16 },
  { id: "algorithmes-gloutons", content: INFO_ALGORITHMES_GLOUTONS_CONTENT, sections: 7, subsections: 14, illustrations: 2, animations: 2, codes: 8 },
  { id: "matrices-pixels-images", content: INFO_MATRICES_IMAGES_CONTENT, sections: 6, subsections: 6, illustrations: 1, animations: 2, codes: 11 },
  { id: "tris", content: INFO_TRIS_CONTENT, sections: 8, subsections: 8, illustrations: 0, animations: 0, codes: 10 },
] as const;

describe("chapitres riches d’informatique tronc commun MPSI/PCSI (premier semestre)", () => {
  it("remplacent les sections compactes des sections 1.1 à 1.9, chargés à la demande", async () => {
    for (const { id, content, sections } of RICH_INFO_CHAPTERS) {
      const chapter = INFORMATIQUE_MPSI_PCSI_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadInformatiqueRichChapter(id)).resolves.toBe(content);
    }

  });

  it("conservent les parties, sous-parties, médias et blocs de code des 9 JSON", () => {
    for (const { content, sections, subsections, illustrations, animations, codes } of RICH_INFO_CHAPTERS) {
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

  it("gardent tableaux, exercices et annexes des cours d’informatique", () => {
    expect(
      blocksOf(INFO_MANIPULATIONS_TABLEAU_CONTENT).filter(
        (block) => block.type === "truth_table",
      ),
    ).toHaveLength(1);
    expect(
      blocksOf(INFO_MANIPULATIONS_TABLEAU_CONTENT).filter(
        (block) => block.type === "exercise",
      ),
    ).toHaveLength(2);

    expect(
      blocksOf(INFO_ALGORITHMES_DICHOTOMIQUES_CONTENT).filter(
        (block) => block.type === "proof",
      ),
    ).toHaveLength(3);

    expect(
      blocksOf(INFO_FONCTIONS_RECURSIVES_CONTENT).filter(
        (block) => block.type === "truth_table",
      ),
    ).toHaveLength(1);

    expect(
      blocksOf(INFO_ALGORITHMES_GLOUTONS_CONTENT).length,
    ).toBeGreaterThan(0);
    expect(
      blocksOf(INFO_ALGORITHMES_GLOUTONS_CONTENT).filter((block) => block.type === "exercise"),
    ).toHaveLength(4);

    expect(
      blocksOf(INFO_MATRICES_IMAGES_CONTENT).filter(
        (block) => block.type === "definition",
      ),
    ).toHaveLength(15);

    expect(
      blocksOf(INFO_TRIS_CONTENT).filter(
        (block) => block.type === "truth_table",
      ),
    ).toHaveLength(1);
    expect(
      blocksOf(INFO_BOUCLES_IMBRIQUEES_CONTENT).filter(
        (block) => block.type === "truth_table",
      ).length,
    ).toBeGreaterThanOrEqual(2);
  });

  it("ne laisse aucune syntaxe brute dans les textes des neuf chapitres riches", () => {
    for (const { content } of RICH_INFO_CHAPTERS) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});

const RICH_INFO_CHAPTERS_2 = [
  { id: "methodes-programmation-analyse", content: INFO_METHODES_ANALYSE_CONTENT, sections: 8, subsections: 8, illustrations: 0, animations: 3, codes: 21 },
  { id: "representation-des-nombres", content: INFO_REPRESENTATION_NOMBRES_CONTENT, sections: 9, subsections: 9, illustrations: 8, animations: 4, codes: 27 },
  { id: "bases-des-graphes", content: INFO_GRAPHES_PLUS_COURTS_CHEMINS_CONTENT, sections: 6, subsections: 6, illustrations: 3, animations: 6, codes: 23 },
  { id: "bases-de-donnees", content: INFO_BASES_DE_DONNEES_CONTENT, sections: 10, subsections: 17, illustrations: 0, animations: 0, codes: 26 },
  { id: "dictionnaires-programmation-dynamique", content: INFO_DICTIONNAIRES_PROGRAMMATION_DYNAMIQUE_CONTENT, sections: 7, subsections: 19, illustrations: 2, animations: 6, codes: 27 },
  { id: "algorithmique-ia-jeux", content: INFO_IA_JEUX_CONTENT, sections: 8, subsections: 8, illustrations: 6, animations: 13, codes: 28 },
] as const;

describe("chapitres riches d’informatique tronc commun MPSI/PCSI (second semestre)", () => {
  it("remplacent les sections compactes des sections 2.1 à 3.3, chargés à la demande", async () => {
    for (const { id, content, sections } of RICH_INFO_CHAPTERS_2) {
      const chapter = INFORMATIQUE_MPSI_PCSI_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadInformatiqueRichChapter(id)).resolves.toBe(content);
    }

    // Le tronc commun MPSI/PCSI est désormais entièrement au format riche.
    for (const chapter of INFORMATIQUE_MPSI_PCSI_CHAPTERS) {
      expect(chapter.sections).toEqual([]);
    }
  });

  it("conservent parties, sous-parties, médias et blocs de code des 6 JSON", () => {
    for (const { content, sections, subsections, illustrations, animations, codes } of RICH_INFO_CHAPTERS_2) {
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

  it("gardent définitions, tableaux et exercices des six chapitres du second semestre", () => {
    const methodes = blocksOf(INFO_METHODES_ANALYSE_CONTENT);
    expect(methodes.filter((block) => block.type === "definition")).toHaveLength(18);
    expect(methodes.filter((block) => block.type === "truth_table")).toHaveLength(2);

    expect(
      blocksOf(INFO_REPRESENTATION_NOMBRES_CONTENT).filter(
        (block) => block.type === "truth_table",
      ),
    ).toHaveLength(2);
    expect(
      blocksOf(INFO_REPRESENTATION_NOMBRES_CONTENT).filter(
        (block) => block.type === "exercise",
      ),
    ).toHaveLength(6);

    expect(
      blocksOf(INFO_GRAPHES_PLUS_COURTS_CHEMINS_CONTENT).filter(
        (block) => block.type === "truth_table",
      ),
    ).toHaveLength(2);

    const bdd = blocksOf(INFO_BASES_DE_DONNEES_CONTENT);
    expect(bdd.filter((block) => block.type === "truth_table")).toHaveLength(2);
    expect(bdd.filter((block) => block.type === "exercise")).toHaveLength(3);

    const dict = blocksOf(INFO_DICTIONNAIRES_PROGRAMMATION_DYNAMIQUE_CONTENT);
    expect(dict.filter((block) => block.type === "truth_table")).toHaveLength(4);
    expect(dict.filter((block) => block.type === "exercise")).toHaveLength(4);

    const ia = blocksOf(INFO_IA_JEUX_CONTENT);
    expect(ia.filter((block) => block.type === "definition")).toHaveLength(18);
    expect(ia.filter((block) => block.type === "truth_table")).toHaveLength(1);
    expect(ia.filter((block) => block.type === "exercise")).toHaveLength(6);
  });

  it("ne laisse aucune syntaxe brute dans les textes des six chapitres du second semestre", () => {
    for (const { content } of RICH_INFO_CHAPTERS_2) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});
