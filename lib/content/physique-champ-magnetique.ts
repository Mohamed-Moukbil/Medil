import rawContent from "./physique-champ-magnetique-mpsi.json";
import { stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitres « Champ magnétique » (MPSI 1.7.1, pages 1–9) et
 * « Actions d’un champ magnétique » (MPSI 1.7.2, pages 10–15).
 *
 * Le JSON éditorial (`physique-champ-magnetique-mpsi.json`) découpe le
 * cours en 15 pages de blocs `contenu` typés (`paragraphe`, `definition`,
 * `propriete`, `formule`, `theoreme`, `methode`, `exemple`, `application`,
 * `remarque`, `tableau_synthese` en `texte`/`titre`), chacune avec une
 * illustration SVG et une animation (SMIL réel, sauf 4 `canvas_config`
 * remplacées par des SVG/SMIL générés). La page découpée en deux
 * sous-chapitres officiels donne deux exports.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  description?: string;
  legende?: string;
  caption?: string;
  code_svg?: string;
  svg?: string;
  code_animation?: string;
};
type RawPage = {
  page: number;
  chapitre?: string;
  titre: string;
  contenu?: RawBlock[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function subsectionTitle(block: RawBlock, pageTitle: string): string {
  const titre = block.titre ?? block.title ?? block.heading;
  if (typeof titre === "string" && titre.trim()) return stripNumbering(titre);
  return stripNumbering(pageTitle);
}

function buildSections(pages: RawPage[]): MathsRichChapterContent["sections"] {
  return pages.map((page, pageIndex) => {
    const subsections = (page.contenu ?? []).map((block, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: subsectionTitle(block, page.titre),
      blocks: typedBlocks(block),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? []).map((media) =>
        illustrationBlock(
          media.titre ?? media.title,
          media.legende ?? media.caption ?? media.description,
          media.code_svg ?? media.svg,
        ),
      ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(
          media.titre ?? media.title,
          media.description,
          media.code_animation ?? media.svg,
        ),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: norm(page.chapitre),
      subsections,
    };
  });
}

export const PHYSIQUE_CHAMP_MAGNETIQUE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: buildSections(source.pages.slice(0, 9)),
};

export const PHYSIQUE_ACTIONS_CHAMP_MAGNETIQUE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections: buildSections(source.pages.slice(9)),
  };
