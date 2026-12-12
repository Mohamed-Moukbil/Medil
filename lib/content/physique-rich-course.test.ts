import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { PHYSIQUE_FORMATION_DES_IMAGES_CONTENT } from "./physique-formation-des-images";
import { PHYSIQUE_SIGNAUX_ARQS_CONTENT } from "./physique-signaux-arqs";
import { PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT } from "./physique-circuits-premier-ordre";
import { PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT } from "./physique-description-mouvement";
import { PHYSIQUE_OSCILLATEURS_CONTENT } from "./physique-oscillateurs";
import { PHYSIQUE_FILTRAGE_CONTENT } from "./physique-filtrage";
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
    await expect(loadPhysiqueRichChapter("lois-de-newton")).resolves.toBeNull();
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

function blocksOf(content: typeof PHYSIQUE_SIGNAUX_ARQS_CONTENT): MathsRichBlock[] {
  return content.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.blocks),
  );
}

function subsectionsOf(content: typeof PHYSIQUE_SIGNAUX_ARQS_CONTENT) {
  return content.sections.flatMap((section) => section.subsections);
}

const RICH_PHYSIQUE_CHAPTERS = [
  {
    id: "signaux-electriques-arqs",
    content: PHYSIQUE_SIGNAUX_ARQS_CONTENT,
    subsections: 50,
  },
  {
    id: "circuit-lineaire-premier-ordre",
    content: PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT,
    subsections: 38,
  },
  {
    id: "oscillateurs-libres-forces",
    content: PHYSIQUE_OSCILLATEURS_CONTENT,
    subsections: 32,
  },
  {
    id: "filtrage-lineaire",
    content: PHYSIQUE_FILTRAGE_CONTENT,
    subsections: 57,
  },
  {
    id: "description-mouvement-point",
    content: PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT,
    subsections: 55,
  },
] as const;

describe("chapitres riches de physique (ARQS, circuits, oscillateurs, filtrage, cinématique)", () => {
  it("remplacent les sections compactes dans MPSI et PCSI, et leurs équivalents MP2I", async () => {
    for (const { id, content } of RICH_PHYSIQUE_CHAPTERS) {
      for (const chapters of [PHYSIQUE_CHIMIE_MPSI_CHAPTERS, PHYSIQUE_CHIMIE_PCSI_CHAPTERS]) {
        const chapter = chapters.find((entry) => entry.id === id);
        expect(chapter?.sections).toEqual([]);
        expect(chapter?.richSectionCount).toBe(15);
      }
      await expect(loadPhysiqueRichChapter(id)).resolves.toBe(content);
    }

    const mp2iSignaux = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "signaux-electriques-arqs",
    );
    expect(mp2iSignaux?.sections).toEqual([]);
    expect(mp2iSignaux?.richSectionCount).toBe(15);
    expect(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === "filtrage-lineaire")
        ?.richSectionCount,
    ).toBe(15);
    expect(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === "description-mouvement-point")
        ?.richSectionCount,
    ).toBe(15);
  });

  it("conservent les 15 parties et le nombre de sous-parties des JSON", () => {
    for (const { content, subsections } of RICH_PHYSIQUE_CHAPTERS) {
      expect(content.sections).toHaveLength(15);
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: 15 }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
    }
  });

  it("conservent les illustrations SVG binaires des JSON", () => {
    const svgOf = (content: typeof PHYSIQUE_SIGNAUX_ARQS_CONTENT) =>
      blocksOf(content).filter((block) => block.type === "illustration" && block.svg);

    expect(svgOf(PHYSIQUE_SIGNAUX_ARQS_CONTENT)).toHaveLength(2);
    expect(svgOf(PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT)).toHaveLength(7);
    expect(svgOf(PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT)).toHaveLength(8);
    expect(svgOf(PHYSIQUE_OSCILLATEURS_CONTENT)).toHaveLength(0);
    expect(svgOf(PHYSIQUE_FILTRAGE_CONTENT)).toHaveLength(0);
  });

  it("servent le GIF binaire du cours ARQS depuis public/", () => {
    const gifs = blocksOf(PHYSIQUE_SIGNAUX_ARQS_CONTENT).filter((block) => block.gif);

    expect(gifs).toHaveLength(1);
    expect(gifs[0]?.gif).toBe(
      "/cours/physique/signaux-electriques-arqs/gif_01_rlc_arqs.gif",
    );
    expect([gifs[0]?.width, gifs[0]?.height]).toEqual([640, 360]);
    expect(gifs[0]?.type).toBe("animation");
  });

  it("gardent formules clés, pièges classiques, tableaux et exercice du filtrage", () => {
    const circuits = blocksOf(PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT);
    expect(
      circuits.filter((block) => block.type === "method" && block.title === "Formules clés"),
    ).toHaveLength(15);
    expect(circuits.filter((block) => block.type === "truth_table")).toHaveLength(1);

    const cinématique = blocksOf(PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT);
    expect(
      cinématique.filter((block) => block.type === "warning" && block.title === "Pièges classiques"),
    ).toHaveLength(15);

    const filtrage = blocksOf(PHYSIQUE_FILTRAGE_CONTENT);
    expect(filtrage.filter((block) => block.type === "exercise")).toHaveLength(1);

    const oscillateurs = blocksOf(PHYSIQUE_OSCILLATEURS_CONTENT);
    expect(
      oscillateurs.some((block) => block.content?.includes("Analogie entre oscillateur")),
    ).toBe(true);
  });

  it("composent le chapitre MP2I « deux ordres » et préservent le régime sinusoïdal forcé compact", async () => {
    const content = await loadPhysiqueRichChapter("circuit-lineaire-deux-ordres");
    expect(content?.sections).toHaveLength(16);
    expect(content?.sections[15]?.id).toBe("16");
    expect(content?.sections[15]?.title).toContain("amorti");
    expect(content?.sections[15]?.subsections).toHaveLength(5);

    const mp2iDeuxOrdres = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "circuit-lineaire-deux-ordres",
    );
    expect(mp2iDeuxOrdres?.sections).toEqual([]);
    expect(mp2iDeuxOrdres?.richSectionCount).toBe(16);

    const regimeSinusoidal = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "regime-sinusoidal-force",
    );
    expect(regimeSinusoidal?.sections).toHaveLength(2);
    expect(
      regimeSinusoidal?.sections.every(
        (section) => section && section.paragraphs.length > 0,
      ),
    ).toBe(true);
  });

  it("ne laisse aucune syntaxe brute dans les textes des nouveaux chapitres", () => {
    for (const { content } of RICH_PHYSIQUE_CHAPTERS) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});
