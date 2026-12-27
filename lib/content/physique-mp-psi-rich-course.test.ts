import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { PHYSIQUE_MP_CHAPTERS } from "./physique-mp";
import { PHYSIQUE_PSI_CHAPTERS } from "./physique-psi";
import { loadPhysiqueRichChapter } from "./physique-rich-chapters";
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
  "counterexample",
];

const NEW_CHAPTER_IDS = new Set([
  "changement-de-referentiel",
  "electromagnetisme-maxwell",
  "ondes-electromagnetiques",
  "optique-ondulatoire",
  "mecanique-des-fluides",
  "transferts-thermiques",
  "thermodynamique-avancee",
  "physique-quantique-avancee",
]);

function collectText(value: unknown, key = ""): string[] {
  if (typeof value === "string") {
    return key === "svg" || key === "gif" ? [] : [value];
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

describe("cours de physique MP et PSI — chapitres riches", () => {
  it("charge tous les chapitres avec le nombre de sections annoncé", async () => {
    expect(PHYSIQUE_MP_CHAPTERS).toHaveLength(18);
    expect(PHYSIQUE_PSI_CHAPTERS).toHaveLength(21);

    for (const chapter of [...PHYSIQUE_MP_CHAPTERS, ...PHYSIQUE_PSI_CHAPTERS]) {
      expect(chapter.sections, chapter.id).toEqual([]);
      expect(chapter.richContent, chapter.id).toBeUndefined();

      const content = await loadPhysiqueRichChapter(chapter.id);
      expect(content, chapter.id).not.toBeNull();
      expect(content!.sections.length, chapter.id).toBe(chapter.richSectionCount);
      expect(chapter.objectives.length, chapter.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("donne aux nouveaux chapitres la même densité que les cours de maths MP", async () => {
    for (const id of NEW_CHAPTER_IDS) {
      const content = (await loadPhysiqueRichChapter(id))!;
      const sectionIds = new Set<string>();
      const subsectionIds = new Set<string>();
      const blocks: MathsRichBlock[] = [];

      for (const section of content.sections) {
        expect(sectionIds.has(section.id), `${id}:${section.id}`).toBe(false);
        sectionIds.add(section.id);
        expect(section.subsections.length, `${id}:${section.id}`).toBeGreaterThanOrEqual(2);

        for (const subsection of section.subsections) {
          expect(subsectionIds.has(subsection.id), `${id}:${subsection.id}`).toBe(false);
          subsectionIds.add(subsection.id);
          expect(subsection.blocks.length, `${id}:${subsection.id}`).toBeGreaterThan(0);
          blocks.push(...subsection.blocks);
        }
      }

      expect(content.sections.length, id).toBeGreaterThanOrEqual(5);
      expect(subsectionIds.size, id).toBeGreaterThanOrEqual(12);
      expect(blocks.length, id).toBeGreaterThanOrEqual(50);

      for (const block of blocks) {
        expect(KNOWN_BLOCK_TYPES, `${id}:${block.type}`).toContain(block.type);
        if (block.type === "proof") expect(block.content, id).toBeTruthy();
        if (block.type === "exercise") {
          expect(block.statement, id).toBeTruthy();
          expect(block.solution, id).toBeTruthy();
        }
        if (block.type === "illustration") {
          expect(block.svg, id).toMatch(/<svg[\s>]/);
          expect(block.caption, id).toBeTruthy();
          expect(block.description, id).toBeTruthy();
        }
      }

      const count = (type: MathsRichBlock["type"]) =>
        blocks.filter((block) => block.type === type).length;
      expect(count("proof"), id).toBeGreaterThanOrEqual(8);
      expect(count("exercise"), id).toBeGreaterThanOrEqual(2);
      expect(count("illustration"), id).toBeGreaterThanOrEqual(4);
      expect(count("definition"), id).toBeGreaterThanOrEqual(2);
      expect(count("theorem"), id).toBeGreaterThanOrEqual(2);
    }
  });

  it("ne laisse aucune syntaxe interdite ni fuite de rendu", async () => {
    for (const chapter of [...PHYSIQUE_MP_CHAPTERS, ...PHYSIQUE_PSI_CHAPTERS]) {
      const content = (await loadPhysiqueRichChapter(chapter.id))!;
      const texts = collectText({ sections: content.sections });

      if (NEW_CHAPTER_IDS.has(chapter.id)) {
        for (const text of texts) {
          for (const [pattern, label] of FORBIDDEN_SYNTAX) {
            expect(pattern.test(text), `${chapter.id}: ${label}`).toBe(false);
          }
        }
      }

      const sample = texts.filter((text) => text.length > 160).slice(0, 12);
      for (const text of sample) {
        const output = renderCourseText(text);
        expect(output, chapter.id).not.toContain("$");
        expect(output, chapter.id).not.toContain("**");
        expect(output, chapter.id).not.toContain("katex-error");
      }
    }
  }, 60_000);
});
