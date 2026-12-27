import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { MATHS_MP_CHAPTERS } from "./maths-mp";
import { loadMathsRichChapter } from "./maths-rich-chapters";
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

const FORBIDDEN_SYNTAX: [RegExp, string][] = [
  [/\\begin\{itemize\}|\\end\{itemize\}/, "itemize"],
  [/\\begin\{enumerate\}|\\end\{enumerate\}/, "enumerate"],
  [/\\textbf\{/, "textbf"],
  [/\\emph\{|\\textit\{/, "emph/textit"],
  [/\\begin\{align\}/, "align"],
];

describe("cours de maths MP — chapitres riches", () => {
  it("charge les vingt chapitres avec le nombre de sections annoncé", async () => {
    expect(MATHS_MP_CHAPTERS).toHaveLength(20);

    for (const chapter of MATHS_MP_CHAPTERS) {
      expect(chapter.sections, chapter.id).toEqual([]);
      expect(chapter.richContent, chapter.id).toBeUndefined();

      const content = await loadMathsRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.introduction.length, chapter.id).toBeGreaterThan(120);
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
      expect(chapter.objectives.length, chapter.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("respecte les volumes et les types de blocs attendus", async () => {
    for (const chapter of MATHS_MP_CHAPTERS) {
      const content = (await loadMathsRichChapter(chapter.id))!;
      const sectionIds = new Set<string>();
      let subsections = 0;
      const blocks: MathsRichBlock[] = [];

      for (const section of content.sections) {
        expect(sectionIds.has(section.id), `${chapter.id}:${section.id}`).toBe(false);
        sectionIds.add(section.id);
        expect(section.subsections.length, `${chapter.id}:${section.id}`).toBeGreaterThanOrEqual(2);

        const subsectionIds = new Set<string>();
        for (const subsection of section.subsections) {
          expect(subsectionIds.has(subsection.id), `${chapter.id}:${subsection.id}`).toBe(false);
          subsectionIds.add(subsection.id);
          subsections += 1;
          expect(subsection.blocks.length, `${chapter.id}:${subsection.id}`).toBeGreaterThan(0);
          blocks.push(...subsection.blocks);
        }
      }

      expect(content.sections.length, chapter.id).toBeGreaterThanOrEqual(5);
      expect(subsections, chapter.id).toBeGreaterThanOrEqual(12);
      expect(blocks.length, chapter.id).toBeGreaterThanOrEqual(50);

      for (const block of blocks) {
        expect(KNOWN_BLOCK_TYPES, `${chapter.id}:${block.type}`).toContain(block.type);
        if (block.type === "proof") expect(block.content, chapter.id).toBeTruthy();
        if (block.type === "exercise") {
          expect(block.statement, chapter.id).toBeTruthy();
          expect(block.solution, chapter.id).toBeTruthy();
        }
        if (block.type === "illustration") {
          expect(block.svg, chapter.id).toMatch(/<svg[\s>]/);
          expect(block.caption, chapter.id).toBeTruthy();
          expect(block.description, chapter.id).toBeTruthy();
        }
      }

      const count = (type: MathsRichBlock["type"]) =>
        blocks.filter((block) => block.type === type).length;
      expect(count("proof"), chapter.id).toBeGreaterThanOrEqual(10);
      expect(count("exercise"), chapter.id).toBeGreaterThanOrEqual(2);
      expect(count("illustration"), chapter.id).toBeGreaterThanOrEqual(4);
      expect(count("definition"), chapter.id).toBeGreaterThanOrEqual(2);
      expect(count("theorem"), chapter.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("ne laisse aucune syntaxe interdite ni fuite de rendu", async () => {
    for (const chapter of MATHS_MP_CHAPTERS) {
      const content = (await loadMathsRichChapter(chapter.id))!;
      const texts = collectText({
        introduction: content.introduction,
        sections: content.sections,
      });

      for (const text of texts) {
        for (const [pattern, label] of FORBIDDEN_SYNTAX) {
          expect(pattern.test(text), `${chapter.id}: ${label}`).toBe(false);
        }
      }

      // Vérifie le rendu complet sur un échantillon représentatif par chapitre.
      const sample = [content.introduction, ...texts.filter((text) => text.length > 160).slice(0, 12)];
      for (const text of sample) {
        const output = renderCourseText(text);
        expect(output, chapter.id).not.toContain("$");
        expect(output, chapter.id).not.toContain("**");
        expect(output, chapter.id).not.toContain("katex-error");
      }
    }
  }, 60_000);
});
