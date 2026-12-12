import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseFormula, renderCourseText } from "./course-rich-text";
import { MATHS_CALCUL_ALGEBRIQUE_CONTENT } from "./maths-calcul-algebrique-trigonometrie";
import { MATHS_CALCUL_DIFF_INTEGRAL_CONTENT } from "./maths-calcul-differentiel-integral";
import { MATHS_NOMBRES_COMPLEXES_CONTENT } from "./maths-nombres-complexes";
import { MATHS_ARITHMETIQUE_Z_CONTENT } from "./maths-arithmetique-z";
import { MATHS_STRUCTURES_ALGEBRIQUES_CONTENT } from "./maths-structures-algebriques";
import { MATHS_CALCUL_MATRICIEL_CONTENT } from "./maths-calcul-matriciel";
import { MATHS_POLYNOMES_FRACTIONS_CONTENT } from "./maths-polynomes-fractions-rationnelles";
import { MATHS_ANALYSE_ASYMPTOTIQUE_CONTENT } from "./maths-analyse-asymptotique";
import { MATHS_ESPACES_VECTORIELS_CONTENT } from "./maths-espaces-vectoriels";
import { MATHS_MATRICES_CONTENT } from "./maths-matrices";
import { MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT } from "./maths-groupe-symetrique-determinants";
import { MATHS_INTEGRATION_CONTENT } from "./maths-integration";
import { MATHS_DENOMBREMENT_CONTENT } from "./maths-denombrement";
import { MATHS_PROBABILITES_CONTENT } from "./maths-probabilites";
import { MATHS_ESPACES_PREHILBERTIENS_CONTENT } from "./maths-espaces-prehilbertiens";
import { MATHS_PROCEDES_SOMMATOIRES_CONTENT } from "./maths-procedes-sommatoires";
import { MATHS_FONCTIONS_DEUX_VARIABLES_CONTENT } from "./maths-fonctions-deux-variables";
import { MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT } from "./maths-fonctions-variable-reelle";
import { MATHS_NOMBRES_REELS_SUITES_CONTENT } from "./maths-nombres-reels-suites";
import { MATHS_RAISONNEMENT_CONTENT } from "./maths-raisonnement-ensembles";
import { loadMathsRichChapter } from "./maths-rich-chapters";
import { MATHS_SEMESTER_1 } from "./maths-commun-semestre-1";
import { MATHS_SEMESTER_2 } from "./maths-commun-semestre-2";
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
  "counterexample",
];

function collectText(value: unknown, key = ""): string[] {
  if (typeof value === "string") {
    return key === "svg" ? [] : [value];
  }
  if (Array.isArray(value)) return value.flatMap((item) => collectText(item, key));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([entryKey, entryValue]) =>
      collectText(entryValue, entryKey),
    );
  }
  return [];
}

describe("chapitre riche « Raisonnement et vocabulaire ensembliste »", () => {
  it("remplace les sections compactes du chapitre 1", async () => {
    const chapter = MATHS_SEMESTER_1.find(
      (entry) => entry.id === "raisonnement-vocabulaire-ensembliste",
    );

    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(5);
    await expect(loadMathsRichChapter("raisonnement-vocabulaire-ensembliste")).resolves.toBe(MATHS_RAISONNEMENT_CONTENT);
    
  });

  it("ne contient que des blocs connus", () => {
    const types = MATHS_RAISONNEMENT_CONTENT.sections.flatMap((section) =>
      section.subsections.flatMap((subsection) =>
        subsection.blocks.map((block) => block.type),
      ),
    );

    expect(types).toHaveLength(76);
    expect(types.every((type) => KNOWN_BLOCK_TYPES.includes(type))).toBe(true);
  });

  it("rend le Markdown léger et le LaTeX sans fuite de syntaxe", () => {
    const output = renderCourseText(
      "Une **assertion** avec $x^2$ et :\n$$x=1$$\n- premier cas\n- second cas",
    );

    expect(output).toContain("<strong>assertion</strong>");
    expect(output).toContain('class="katex"');
    expect(output).toContain('<ul class="rich-list">');
    expect(output).toContain("<li>premier cas</li>");
    expect(output).not.toContain("$");
    expect(output).not.toContain("**");
  });

  it("rend une formule brute sans délimiteurs", () => {
    const output = renderCourseFormula("\\neg P");

    expect(output).toContain('class="katex"');
    expect(output).toContain("¬");
  });

  it("rend les listes numérotées des cours éditoriaux", () => {
    const output = renderCourseText(
      "1. **Premier point** : avec $x$.\n$$x=1$$\n2. **Second point** : fin.",
    );

    expect(output).toContain('<ol class="rich-list rich-list--ordered">');
    expect(output).toContain("<strong>Premier point</strong>");
    expect(output).toContain("<strong>Second point</strong>");
    expect(output.match(/<li>/g)).toHaveLength(2);
  });

  it("ne laisse aucune syntaxe brute dans les textes éditoriaux", () => {
    const texts = collectText({
      introduction: MATHS_RAISONNEMENT_CONTENT.introduction,
      sections: MATHS_RAISONNEMENT_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
    }
  });
});

describe("chapitre riche « Compléments de calcul algébrique et de trigonométrie »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "calcul-algebrique-trigonometrie",
  );

  it("remplace les sections compactes du chapitre 2", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(5);
    await expect(loadMathsRichChapter("calcul-algebrique-trigonometrie")).resolves.toBe(MATHS_CALCUL_ALGEBRIQUE_CONTENT);
    
    expect(MATHS_CALCUL_ALGEBRIQUE_CONTENT.introduction).toContain("\\mathbb{K}");
  });

  it("normalise les parties, sous-parties et exercices", () => {
    const sections = MATHS_CALCUL_ALGEBRIQUE_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);
    const blocks = subsections.flatMap((subsection) => subsection.blocks);

    expect(subsections).toHaveLength(12);
    expect(blocks).toHaveLength(54);
    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(sections[4].id).toBe("V");
    expect(sections[4].subsections[0].blocks).toHaveLength(5);
    expect(sections[4].subsections[0].blocks[0].type).toBe("exercise");
  });

  it("conserve les intitulés et les figures du JSON", () => {
    const sections = MATHS_CALCUL_ALGEBRIQUE_CONTENT.sections;
    const blocks = sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.blocks),
    );
    const illustrations = blocks.filter((block) => block.type === "illustration");

    expect(sections[1].title).toBe("Coefficients binomiaux et formule du binôme de Newton");
    expect(illustrations).toHaveLength(6);
    expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
    expect(illustrations.every((block) => Boolean(block.caption))).toBe(true);
  });

  it("ne laisse aucune syntaxe brute dans les textes éditoriaux", () => {
    const texts = collectText({
      introduction: MATHS_CALCUL_ALGEBRIQUE_CONTENT.introduction,
      sections: MATHS_CALCUL_ALGEBRIQUE_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
    }
  });
});

describe("chapitre riche « Nombres complexes »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "nombres-complexes",
  );

  it("remplace les sections compactes du chapitre 3", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(8);
    await expect(loadMathsRichChapter("nombres-complexes")).resolves.toBe(MATHS_NOMBRES_COMPLEXES_CONTENT);
    
    expect(MATHS_NOMBRES_COMPLEXES_CONTENT.introduction).toContain("exponentielle complexe");
  });

  it("normalise les chapitres, démonstrations et exercices", () => {
    const sections = MATHS_NOMBRES_COMPLEXES_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);
    const blocks = subsections.flatMap((subsection) => subsection.blocks);

    expect(subsections).toHaveLength(17);
    expect(blocks).toHaveLength(83);
    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(24);
    expect(sections[7].id).toBe("8");
    expect(sections[7].title).toBe("Formulaire récapitulatif");

    const exercises = blocks.filter((block) => block.type === "exercise");
    expect(exercises).toHaveLength(1);
    expect(exercises[0].number).toBe("7.6");
    expect(exercises[0].statement).toContain("(1 + i\\sqrt{3})");
    expect(exercises[0].solution).toBeTruthy();
  });

  it("conserve les intitulés et les figures du JSON", () => {
    const sections = MATHS_NOMBRES_COMPLEXES_CONTENT.sections;
    const blocks = sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.blocks),
    );
    const illustrations = blocks.filter((block) => block.type === "illustration");

    expect(sections[1].title).toBe(
      "Conjugaison, module et topologie élémentaire du plan",
    );
    expect(sections[0].subsections[0].blocks[0].title).toBe(
      "Lois d'addition et de multiplication sur $\\mathbb{R}^2$",
    );
    expect(illustrations).toHaveLength(7);
    expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
    expect(illustrations.every((block) => Boolean(block.caption))).toBe(true);
  });

  it("convertit le LaTeX prose sans fuite de syntaxe dans le rendu", () => {
    const texts = collectText({
      introduction: MATHS_NOMBRES_COMPLEXES_CONTENT.introduction,
      sections: MATHS_NOMBRES_COMPLEXES_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
      expect(output).not.toContain("\\begin{itemize}");
      expect(output).not.toContain("\\begin{enumerate}");
      expect(output).not.toContain("\\textbf");
      expect(output).not.toContain("katex-error");
    }
  });
});

describe("chapitre riche « Techniques fondamentales de calcul différentiel et intégral »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "calcul-differentiel-integral",
  );

  it("remplace les sections compactes du chapitre 4", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(6);
    await expect(loadMathsRichChapter("calcul-differentiel-integral")).resolves.toBe(MATHS_CALCUL_DIFF_INTEGRAL_CONTENT);
    
    expect(MATHS_CALCUL_DIFF_INTEGRAL_CONTENT.introduction).toContain("\\mathbb{K}");
  });

  it("normalise les chapitres, démonstrations et exemples", () => {
    const sections = MATHS_CALCUL_DIFF_INTEGRAL_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);
    const blocks = subsections.flatMap((subsection) => subsection.blocks);

    expect(subsections).toHaveLength(12);
    expect(blocks).toHaveLength(54);
    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(12);
    expect(blocks.filter((block) => block.type === "example")).toHaveLength(3);

    const tables = blocks.filter((block) => block.type === "truth_table");
    expect(tables).toHaveLength(1);
    expect(tables[0].headers).toHaveLength(3);
    expect(tables[0].rows).toHaveLength(13);
    expect(sections[5].id).toBe("6");
    expect(sections[5].title).toContain("Annexe");
  });

  it("conserve les intitulés et les figures du JSON", () => {
    const sections = MATHS_CALCUL_DIFF_INTEGRAL_CONTENT.sections;
    const blocks = sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.blocks),
    );
    const illustrations = blocks.filter((block) => block.type === "illustration");

    expect(sections[0].title).toBe(
      "Dérivation des fonctions à valeurs réelles ou complexes",
    );
    expect(sections[0].subsections[0].title).toBe(
      "Dérivabilité en un point et sur un intervalle (cas réel et complexe)",
    );
    expect(sections[0].subsections[0].blocks[0].title).toBe(
      "Nombre dérivé et fonction dérivée",
    );
    expect(illustrations).toHaveLength(8);
    expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
    expect(illustrations.every((block) => Boolean(block.caption))).toBe(true);
  });

  it("convertit le LaTeX prose sans fuite de syntaxe dans le rendu", () => {
    const texts = collectText({
      introduction: MATHS_CALCUL_DIFF_INTEGRAL_CONTENT.introduction,
      sections: MATHS_CALCUL_DIFF_INTEGRAL_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
      expect(output).not.toContain("\\begin{itemize}");
      expect(output).not.toContain("\\begin{enumerate}");
      expect(output).not.toContain("\\textbf");
      expect(output).not.toContain("katex-error");
    }
  });
});

describe("chapitre riche « Nombres réels et suites numériques »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "nombres-reels-suites",
  );

  it("remplace les sections compactes du chapitre 5", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(6);
    await expect(loadMathsRichChapter("nombres-reels-suites")).resolves.toBe(MATHS_NOMBRES_REELS_SUITES_CONTENT);
    
    expect(MATHS_NOMBRES_REELS_SUITES_CONTENT.sections[5].title).toBe("Formulaire récapitulatif");
  });

  it("regroupe les pages par chapitre et normalise les blocs", () => {
    const sections = MATHS_NOMBRES_REELS_SUITES_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);
    const blocks = subsections.flatMap((subsection) => subsection.blocks);

    expect(sections.map((section) => section.id)).toEqual(["I", "II", "III", "IV", "V", "6"]);
    expect(subsections).toHaveLength(19);
    expect(blocks).toHaveLength(106);
    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(24);
    expect(blocks.filter((block) => block.type === "exercise")).toHaveLength(5);
  });

  it("conserve les intitulés et les figures du JSON", () => {
    const sections = MATHS_NOMBRES_REELS_SUITES_CONTENT.sections;
    const blocks = sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.blocks),
    );
    const illustrations = blocks.filter((block) => block.type === "illustration");

    expect(sections[0].title).toBe("L'ensemble ℝ des nombres réels");
    expect(sections[0].subsections[0].id).toBe("I.1");
    expect(sections[0].subsections[0].title).toBe(
      "Insuffisance de ℚ et caractérisation axiomatique de ℝ",
    );
    expect(sections[0].subsections[0].blocks[0].type).toBe("text");
    expect(illustrations).toHaveLength(7);
    expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
    expect(illustrations.every((block) => Boolean(block.caption))).toBe(true);
  });

  it("convertit le LaTeX prose sans fuite de syntaxe dans le rendu", () => {
    const texts = collectText({
      introduction: MATHS_NOMBRES_REELS_SUITES_CONTENT.introduction,
      sections: MATHS_NOMBRES_REELS_SUITES_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
      expect(output).not.toContain("\\begin{itemize}");
      expect(output).not.toContain("\\begin{enumerate}");
      expect(output).not.toContain("\\textbf");
      expect(output).not.toContain("katex-error");
    }
  });
});

describe("chapitre riche « Fonctions d’une variable réelle »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "fonctions-limites-continuite-derivabilite-convexite",
  );

  it("remplace les sections compactes du chapitre 6", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(4);
    await expect(
      loadMathsRichChapter("fonctions-limites-continuite-derivabilite-convexite"),
    ).resolves.toBe(MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT);

    const pcsiContent = await loadMathsRichChapter(
      "fonctions-limites-continuite-derivabilite",
    );
    expect(pcsiContent?.sections).toHaveLength(3);
  });

  it("normalise les chapitres, démonstrations et pièges", () => {
    const sections = MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);
    const blocks = subsections.flatMap((subsection) => subsection.blocks);

    expect(sections.map((section) => section.id)).toEqual(["I", "II", "III", "IV"]);
    expect(subsections).toHaveLength(20);
    expect(blocks).toHaveLength(96);
    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(23);
    expect(blocks.filter((block) => block.type === "warning")).toHaveLength(4);
  });

  it("conserve les intitulés et les figures du JSON", () => {
    const sections = MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT.sections;
    const blocks = sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.blocks),
    );
    const illustrations = blocks.filter((block) => block.type === "illustration");

    expect(sections[0].title).toBe("Généralités sur les fonctions réelles et Limites");
    expect(sections[0].subsections[0].id).toBe("I.1");
    expect(sections[0].subsections[0].blocks[0].number).toBe("I.1.1");
    expect(illustrations).toHaveLength(10);
    expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
    expect(illustrations.every((block) => Boolean(block.caption))).toBe(true);
  });

  it("convertit le LaTeX prose sans fuite de syntaxe dans le rendu", () => {
    const texts = collectText({
      introduction: MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT.introduction,
      sections: MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
      expect(output).not.toContain("\\begin{itemize}");
      expect(output).not.toContain("\\begin{enumerate}");
      expect(output).not.toContain("\\textbf");
      expect(output).not.toContain("katex-error");
    }
  });
});

describe("chapitre riche « Arithmétique dans l’ensemble des entiers relatifs »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "arithmetique-entiers-relatifs",
  );

  it("remplace les sections compactes du chapitre 7", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(5);
    expect(MATHS_ARITHMETIQUE_Z_CONTENT.introduction).toContain("division euclidienne");
    await expect(loadMathsRichChapter("arithmetique-entiers-relatifs")).resolves.toBe(
      MATHS_ARITHMETIQUE_Z_CONTENT,
    );
  });

  it("normalise les chapitres, démonstrations et exercices", () => {
    const sections = MATHS_ARITHMETIQUE_Z_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);
    const blocks = subsections.flatMap((subsection) => subsection.blocks);

    expect(sections.map((section) => section.id)).toEqual(["I", "II", "III", "IV", "5"]);
    expect(sections[4].title).toBe("Formulaire récapitulatif");
    expect(subsections).toHaveLength(15);
    expect(blocks).toHaveLength(62);
    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(19);
    expect(blocks.filter((block) => block.type === "exercise")).toHaveLength(1);
  });

  it("conserve les intitulés et les figures du JSON", () => {
    const sections = MATHS_ARITHMETIQUE_Z_CONTENT.sections;
    const blocks = sections.flatMap((section) =>
      section.subsections.flatMap((subsection) => subsection.blocks),
    );
    const illustrations = blocks.filter((block) => block.type === "illustration");

    expect(sections[0].subsections[0].id).toBe("I.1");
    expect(sections[0].subsections[0].title).toBe("Relation de divisibilité dans $\\mathbb{Z}$");
    expect(illustrations).toHaveLength(6);
    expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
    expect(illustrations.every((block) => Boolean(block.caption))).toBe(true);
  });

  it("convertit le LaTeX prose sans fuite de syntaxe dans le rendu", () => {
    const texts = collectText({
      introduction: MATHS_ARITHMETIQUE_Z_CONTENT.introduction,
      sections: MATHS_ARITHMETIQUE_Z_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
      expect(output).not.toContain("\\begin{itemize}");
      expect(output).not.toContain("\\begin{enumerate}");
      expect(output).not.toContain("\\textbf");
      expect(output).not.toContain("katex-error");
    }
  });
});

/* -------------------------------------------------------------------------- */
/* Chapitres 8 à 12 (JSON éditoriaux normalisés par maths-editorial-normalize) */
/* -------------------------------------------------------------------------- */

type RichExpectation = {
  sectionIds: string[];
  subsections: number;
  blocks: number;
  illustrations: number;
  proofs?: number;
  exercises?: number;
};

function expectRichChapter(
  content: typeof MATHS_STRUCTURES_ALGEBRIQUES_CONTENT,
  expected: RichExpectation,
) {
  const sections = content.sections;
  const subsections = sections.flatMap((section) => section.subsections);
  const blocks = subsections.flatMap((subsection) => subsection.blocks);
  const illustrations = blocks.filter((block) => block.type === "illustration");

  expect(sections.map((section) => section.id)).toEqual(expected.sectionIds);
  expect(subsections).toHaveLength(expected.subsections);
  expect(blocks).toHaveLength(expected.blocks);
  expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
  expect(illustrations).toHaveLength(expected.illustrations);
  expect(illustrations.every((block) => Boolean(block.svg))).toBe(true);
  if (expected.proofs !== undefined) {
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(expected.proofs);
  }
  if (expected.exercises !== undefined) {
    expect(blocks.filter((block) => block.type === "exercise")).toHaveLength(
      expected.exercises,
    );
  }

  const texts = collectText({ introduction: content.introduction, sections });
  for (const text of texts) {
    const output = renderCourseText(text);
    expect(output).not.toContain("$");
    expect(output).not.toContain("**");
    expect(output).not.toContain("\\begin{itemize}");
    expect(output).not.toContain("\\begin{enumerate}");
    expect(output).not.toContain("\\textbf");
    expect(output).not.toContain("katex-error");
  }
}

describe("chapitre riche « Structures algébriques usuelles »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "structures-algebriques-usuelles",
  );

  it("remplace les sections compactes du chapitre 8", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(8);
    await expect(
      loadMathsRichChapter("structures-algebriques-usuelles"),
    ).resolves.toBe(MATHS_STRUCTURES_ALGEBRIQUES_CONTENT);
  });

  it("normalise les chapitres, démonstrations et illustrations du JSON", () => {
    expectRichChapter(MATHS_STRUCTURES_ALGEBRIQUES_CONTENT, {
      sectionIds: ["1", "2", "3", "4", "5", "6", "7", "8"],
      subsections: 27,
      blocks: 114,
      illustrations: 10,
      proofs: 22,
      exercises: 4,
    });
  });
});

describe("chapitre riche « Calcul matriciel et systèmes linéaires »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "calcul-matriciel-systemes-lineaires",
  );

  it("remplace les sections compactes du chapitre 9", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(6);
    await expect(
      loadMathsRichChapter("calcul-matriciel-systemes-lineaires"),
    ).resolves.toBe(MATHS_CALCUL_MATRICIEL_CONTENT);
  });

  it("normalise les chapitres, illustrations et la synthèse K/Z", () => {
    expectRichChapter(MATHS_CALCUL_MATRICIEL_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "6"],
      subsections: 15,
      blocks: 62,
      illustrations: 6,
      proofs: 9,
      exercises: 4,
    });
    const synthese = MATHS_CALCUL_MATRICIEL_CONTENT.sections[5];
    expect(synthese.title).toBe("Formulaire récapitulatif");
    expect(
      synthese.subsections[0].blocks.some((block) => block.type === "truth_table"),
    ).toBe(true);
  });
});

describe("chapitre riche « Polynômes et fractions rationnelles »", () => {
  const chapter = MATHS_SEMESTER_1.find(
    (entry) => entry.id === "polynomes-fractions-rationnelles",
  );

  it("remplace les sections compactes du chapitre 10", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(7);
    await expect(
      loadMathsRichChapter("polynomes-fractions-rationnelles"),
    ).resolves.toBe(MATHS_POLYNOMES_FRACTIONS_CONTENT);
    // Alias PCSI (« Polynômes ») : même contenu riche.
    await expect(loadMathsRichChapter("polynomes")).resolves.toBe(
      MATHS_POLYNOMES_FRACTIONS_CONTENT,
    );
  });

  it("normalise les chapitres et les illustrations de chapitre", () => {
    expectRichChapter(MATHS_POLYNOMES_FRACTIONS_CONTENT, {
      sectionIds: ["1", "2", "3", "4", "5", "6", "7"],
      subsections: 23,
      blocks: 73,
      illustrations: 7,
      proofs: 12,
      exercises: 1,
    });
  });
});

describe("chapitre riche « Analyse asymptotique »", () => {
  const chapter = MATHS_SEMESTER_2.find((entry) => entry.id === "analyse-asymptotique");

  it("remplace les sections compactes du chapitre 11", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(6);
    expect(MATHS_ANALYSE_ASYMPTOTIQUE_CONTENT.introduction).toContain("analyse");
    await expect(loadMathsRichChapter("analyse-asymptotique")).resolves.toBe(
      MATHS_ANALYSE_ASYMPTOTIQUE_CONTENT,
    );
  });

  it("normalise les chapitres, illustrations et l'annexe d'exercices", () => {
    expectRichChapter(MATHS_ANALYSE_ASYMPTOTIQUE_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "6"],
      subsections: 20,
      blocks: 75,
      illustrations: 10,
      proofs: 17,
      exercises: 2,
    });
  });
});

describe("chapitre riche « Espaces vectoriels et applications linéaires »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "espaces-vectoriels-applications-lineaires",
  );

  it("remplace les sections compactes du chapitre 12", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(6);
    await expect(
      loadMathsRichChapter("espaces-vectoriels-applications-lineaires"),
    ).resolves.toBe(MATHS_ESPACES_VECTORIELS_CONTENT);
  });

  it("normalise les chapitres, démonstrations séparées et la synthèse", () => {
    expectRichChapter(MATHS_ESPACES_VECTORIELS_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "6"],
      subsections: 13,
      blocks: 100,
      illustrations: 9,
      proofs: 27,
    });
    const synthese = MATHS_ESPACES_VECTORIELS_CONTENT.sections[5];
    expect(synthese.subsections[0].blocks.map((block) => block.type)).toEqual([
      "method",
      "warning",
      "method",
    ]);
  });
});

/* -------------------------------------------------------------------------- */
/* Chapitres 13 à 17 (second semestre, programme MPSI)                        */
/* -------------------------------------------------------------------------- */

describe("chapitre riche « Matrices »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "matrices-applications-lineaires",
  );

  it("remplace les sections compactes du chapitre 13", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(7);
    await expect(loadMathsRichChapter("matrices-applications-lineaires")).resolves.toBe(
      MATHS_MATRICES_CONTENT,
    );
  });

  it("normalise les chapitres, démonstrations et illustrations du JSON", () => {
    expectRichChapter(MATHS_MATRICES_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "VI", "VII"],
      subsections: 16,
      blocks: 80,
      illustrations: 8,
      proofs: 22,
      exercises: 3,
    });
  });
});

describe("chapitre riche « Groupe symétrique et déterminants »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "groupe-symetrique-determinants",
  );

  it("remplace les sections compactes du chapitre 14", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(4);
    await expect(
      loadMathsRichChapter("groupe-symetrique-determinants"),
    ).resolves.toBe(MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT);
  });

  it("regroupe les pages en quatre chapitres sans perdre de section", () => {
    expectRichChapter(MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT, {
      sectionIds: ["I", "II", "III", "IV"],
      subsections: 15,
      blocks: 77,
      illustrations: 6,
      proofs: 21,
    });
    expect(MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT.sections[0].title).toBe(
      "Le groupe symétrique $\\mathfrak{S}_n$",
    );
  });
});

describe("chapitre riche « Intégration »", () => {
  const chapter = MATHS_SEMESTER_2.find((entry) => entry.id === "integration");

  it("remplace les sections compactes du chapitre 15", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(7);
    await expect(loadMathsRichChapter("integration")).resolves.toBe(
      MATHS_INTEGRATION_CONTENT,
    );
  });

  it("regroupe les treize pages et leurs illustrations", () => {
    expectRichChapter(MATHS_INTEGRATION_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "VI", "VII"],
      subsections: 13,
      blocks: 81,
      illustrations: 11,
      proofs: 23,
      exercises: 2,
    });
  });
});

describe("chapitre riche « Dénombrement »", () => {
  const chapter = MATHS_SEMESTER_2.find((entry) => entry.id === "denombrement");

  it("remplace les sections compactes du chapitre 16", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(7);
    expect(MATHS_DENOMBREMENT_CONTENT.introduction).toContain("dénombrement");
    await expect(loadMathsRichChapter("denombrement")).resolves.toBe(
      MATHS_DENOMBREMENT_CONTENT,
    );
  });

  it("aplatit les paniers de blocs et ajoute exercices et fiche de synthèse", () => {
    expectRichChapter(MATHS_DENOMBREMENT_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "6", "7"],
      subsections: 19,
      blocks: 87,
      illustrations: 6,
      proofs: 29,
      exercises: 4,
    });
  });
});

describe("chapitre riche « Probabilités »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "probabilites-univers-fini",
  );

  it("remplace les sections compactes du chapitre 17", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(8);
    await expect(loadMathsRichChapter("probabilites-univers-fini")).resolves.toBe(
      MATHS_PROBABILITES_CONTENT,
    );
  });

  it("parse le LaTeX brut en blocs typés sans fuite de syntaxe", () => {
    expectRichChapter(MATHS_PROBABILITES_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"],
      subsections: 17,
      blocks: 87,
      illustrations: 0,
      proofs: 21,
      exercises: 2,
    });
    const firstSubsection = MATHS_PROBABILITES_CONTENT.sections[0].subsections[0];
    expect(
      firstSubsection.blocks.find((block) => block.type === "definition")?.title,
    ).toBe("Univers et événements");
  });
});

describe("chapitre riche « Espaces préhilbertiens réels »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "espaces-prehilbertiens-reels",
  );

  it("remplace les sections compactes du chapitre 18", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(8);
    await expect(loadMathsRichChapter("espaces-prehilbertiens-reels")).resolves.toBe(
      MATHS_ESPACES_PREHILBERTIENS_CONTENT,
    );
  });

  it("normalise les chapitres, exercices et formulaire du JSON", () => {
    expectRichChapter(MATHS_ESPACES_PREHILBERTIENS_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "VI", "7", "8"],
      subsections: 25,
      blocks: 69,
      illustrations: 6,
      proofs: 12,
      exercises: 4,
    });
  });
});

describe("chapitre riche « Procédés sommatoires discrets »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "procedes-sommatoires-discrets",
  );

  it("remplace les sections compactes du chapitre 19", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(8);
    await expect(loadMathsRichChapter("procedes-sommatoires-discrets")).resolves.toBe(
      MATHS_PROCEDES_SOMMATOIRES_CONTENT,
    );
  });

  it("regroupe les dix-neuf pages et leurs illustrations", () => {
    expectRichChapter(MATHS_PROCEDES_SOMMATOIRES_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"],
      subsections: 19,
      blocks: 91,
      illustrations: 9,
      exercises: 3,
    });
    expect(MATHS_PROCEDES_SOMMATOIRES_CONTENT.sections[0].title).toBe(
      "Généralités sur les sommes et produits finis",
    );
  });
});

describe("chapitre riche « Fonctions de deux variables »", () => {
  const chapter = MATHS_SEMESTER_2.find(
    (entry) => entry.id === "fonctions-deux-variables",
  );

  it("remplace les sections compactes du chapitre 20", async () => {
    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBeUndefined();
    expect(chapter?.richSectionCount).toBe(7);
    await expect(loadMathsRichChapter("fonctions-deux-variables")).resolves.toBe(
      MATHS_FONCTIONS_DEUX_VARIABLES_CONTENT,
    );
  });

  it("normalise les chapitres, démonstrations et le formulaire", () => {
    expectRichChapter(MATHS_FONCTIONS_DEUX_VARIABLES_CONTENT, {
      sectionIds: ["I", "II", "III", "IV", "V", "VI", "7"],
      subsections: 22,
      blocks: 98,
      illustrations: 9,
      proofs: 20,
      exercises: 4,
    });
  });
});

describe("variante PCSI « Matrices et déterminants »", () => {
  it("fusionne les parties matrices I–II et déterminants II–III", async () => {
    const content = await loadMathsRichChapter("matrices-determinants");
    expect(content?.sections.map((section) => section.id)).toEqual(["1", "2", "3", "4"]);
    expect(content?.sections.map((section) => section.title)).toEqual([
      "Matrice d'un vecteur, d'une famille de vecteurs et d'une application linéaire",
      "Traduction matricielle des opérations sur les applications linéaires",
      "Applications multilinéaires alternées",
      "Déterminant dans une base",
    ]);
  });
});
