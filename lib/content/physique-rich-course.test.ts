import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { PHYSIQUE_FORMATION_DES_IMAGES_CONTENT } from "./physique-formation-des-images";
import { loadPhysiqueRichChapter } from "./physique-rich-chapters";
import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import { PHYSIQUE_CHIMIE_PCSI_CHAPTERS } from "./physique-chimie-pcsi";
import { PHYSIQUE_CHIMIE_MP2I_CHAPTERS } from "./physique-chimie-mp2i";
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

function allBlocks(): MathsRichBlock[] {
  return PHYSIQUE_FORMATION_DES_IMAGES_CONTENT.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.blocks),
  );
}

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

describe("chapitre riche « Formation des images » (physique)", () => {
  it("remplace les sections compactes dans les trois filières", async () => {
    for (const chapters of [
      PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
      PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
    ]) {
      const chapter = chapters.find((entry) => entry.id === "formation-des-images");
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(15);
    }

    await expect(loadPhysiqueRichChapter("formation-des-images")).resolves.toBe(
      PHYSIQUE_FORMATION_DES_IMAGES_CONTENT,
    );
    await expect(loadPhysiqueRichChapter("signaux-electriques-arqs")).resolves.toBeNull();
  });

  it("conserve les 15 parties et les 40 sous-sections du JSON", () => {
    const sections = PHYSIQUE_FORMATION_DES_IMAGES_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);

    expect(sections).toHaveLength(15);
    expect(sections.map((section) => section.id)).toEqual(
      Array.from({ length: 15 }, (_, index) => String(index + 1)),
    );
    expect(subsections).toHaveLength(40);
    expect(subsections[0].id).toBe("1.1");
    expect(subsections[0].title).toBe(
      "Modèle du rayon lumineux et approximation de l'optique géométrique",
    );
    expect(sections[14].subsections[1].id).toBe("15.2");
    for (const section of sections) {
      expect(section.intro).toContain("**Objectifs de cette partie**");
    }
  });

  it("ne contient que des blocs connus et garde formules, preuve, remarques et exemples", () => {
    const blocks = allBlocks();

    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "method")).toHaveLength(39);
    expect(blocks.filter((block) => block.title === "Formules").every((block) =>
      block.content?.startsWith("$$"),
    )).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(1);
    expect(blocks.filter((block) => block.type === "remark")).toHaveLength(5);

    const examples = blocks.filter((block) => block.type === "example");
    expect(examples).toHaveLength(4);
    expect(examples.every((block) => Boolean(block.statement && block.solution))).toBe(true);
  });

  it("conserve les illustrations SVG, les animations SMIL et les GIF", () => {
    const blocks = allBlocks();
    const illustrations = blocks.filter((block) => block.type === "illustration");
    const animations = blocks.filter((block) => block.type === "animation");
    const smilAnimations = animations.filter((block) => Boolean(block.svg));
    const gifAnimations = animations.filter((block) => Boolean(block.gif));

    expect(illustrations).toHaveLength(15);
    expect(illustrations.every((block) => Boolean(block.svg && block.caption))).toBe(true);

    expect(smilAnimations).toHaveLength(3);
    expect(smilAnimations.every((block) => block.svg?.includes("<animate"))).toBe(true);
    expect(smilAnimations.every((block) => (block.items?.length ?? 0) > 0)).toBe(true);

    expect(gifAnimations).toHaveLength(4);
    expect(
      gifAnimations.every((block) =>
        /^\/cours\/physique\/formation-des-images\/gif_0\d_[a-z_]+\.gif$/.test(block.gif ?? ""),
      ),
    ).toBe(true);
    expect(gifAnimations.every((block) => Boolean(block.caption))).toBe(true);
    expect(gifAnimations.map((block) => [block.width, block.height])).toEqual([
      [480, 260],
      [500, 260],
      [480, 240],
      [500, 240],
    ]);
  });

  it("ne laisse aucune syntaxe brute dans les textes éditoriaux", () => {
    const texts = collectText({
      sections: PHYSIQUE_FORMATION_DES_IMAGES_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
    }
  });
});
