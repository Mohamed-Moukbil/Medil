import rawContent from "./physique-deuxieme-principe.json";
import { stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Deuxième principe. Bilans d’entropie » (MPSI 3.4).
 *
 * Le JSON éditorial (`physique-deuxieme-principe.json`) découpe le cours en
 * 15 pages de blocs typés (`cours`, `definition`, `theoreme`,
 * `demonstration`, `attention_piege`, `methode`, `remarque`, `tableau`,
 * `exemple_resolu`, `exercice_corrige`, en `titre`/`contenu` ou
 * `enonce`/`solution`). Chaque bloc de texte devient une sous-partie ;
 * les blocs `illustration_svg` (6) et `animation` (3, SMIL réel) sont
 * rattachés à la sous-partie précédente de la page.
 */

type RawBlock = Record<string, unknown>;
type RawPage = {
  page_number: number;
  section_title: string;
  subtitle?: string;
  blocks?: RawBlock[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function stringField(block: RawBlock, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = block[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return undefined;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections: MathsRichChapterContent["sections"][number]["subsections"] =
      [];
    const orphanMedia: MathsRichBlock[] = [];

    for (const block of page.blocks ?? []) {
      const type = typeof block.type === "string" ? block.type : "";
      if (type === "illustration_svg") {
        const media = illustrationBlock(
          stringField(block, ["titre", "title"]),
          stringField(block, ["legende", "caption"]),
          stringField(block, ["svg", "svg_code"]),
        );
        if (subsections.length > 0) {
          subsections[subsections.length - 1].blocks.push(media);
        } else {
          orphanMedia.push(media);
        }
        continue;
      }
      if (type === "animation") {
        const media = animationBlock(
          stringField(block, ["titre", "title"]) ?? "Animation",
          stringField(block, ["description_pedagogique", "description"]),
          stringField(block, ["svg_anime", "svg_animation", "animated_svg"]),
        );
        const steps = block.etapes_cles;
        if (Array.isArray(steps)) {
          media.items = steps.filter(
            (item): item is string => typeof item === "string",
          ).map((item) => norm(item) ?? item);
        }
        if (subsections.length > 0) {
          subsections[subsections.length - 1].blocks.push(media);
        } else {
          orphanMedia.push(media);
        }
        continue;
      }

      subsections.push({
        id: `${pageIndex + 1}.${subsections.length + 1}`,
        title: stripNumbering(
          stringField(block, ["titre", "title", "heading"]) ?? page.section_title,
        ),
        blocks: typedBlocks(block),
      });
    }

    if (orphanMedia.length > 0 && subsections.length > 0) {
      subsections[0].blocks.unshift(...orphanMedia);
    }

    return {
      id: String(pageIndex + 1),
      title: page.section_title,
      intro: norm(page.subtitle),
      subsections,
    };
  },
);

export const PHYSIQUE_DEUXIEME_PRINCIPE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
