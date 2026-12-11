import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseFormula, renderCourseText } from "./course-rich-text";
import { MATHS_RAISONNEMENT_CONTENT } from "./maths-raisonnement-ensembles";
import { MATHS_SEMESTER_1 } from "./maths-commun-semestre-1";
import type { MathsRichBlock } from "./maths-rich-types";

const KNOWN_BLOCK_TYPES: MathsRichBlock["type"][] = [
  "definition",
  "examples",
  "truth_table",
  "warning",
  "writing_tip",
  "proposition",
  "proof",
  "remark",
  "method",
  "text",
  "example",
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
  it("remplace les sections compactes du chapitre 1", () => {
    const chapter = MATHS_SEMESTER_1.find(
      (entry) => entry.id === "raisonnement-vocabulaire-ensembliste",
    );

    expect(chapter?.sections).toEqual([]);
    expect(chapter?.richContent).toBe(MATHS_RAISONNEMENT_CONTENT);
    expect(chapter?.richContent?.sections).toHaveLength(5);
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
