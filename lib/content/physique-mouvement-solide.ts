import rawContent from "./physique-mouvement-solide.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Mouvement d’un solide » (MPSI 2.7).
 *
 * Le JSON éditorial (`physique-mouvement-solide.json`) découpe le cours en
 * 15 pages de blocs typés (`definition`, `theorem`, `proof`, `formula`,
 * `method`, `example`, `remark` en `body`/`title`), chacune avec une
 * illustration SVG et une animation Manim sans SVG. Chaque page devient une
 * partie et chaque bloc une sous-partie ; les animations Manim sont
 * remplacées par de vraies animations SVG/SMIL générées
 * (`physique-mpsi-rich-helpers`).
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  svg?: string;
};
type RawPage = {
  page_number: number;
  title: string;
  learning_objectives?: string[];
  content_blocks?: RawBlock[];
  illustration?: RawMedia;
  animation?: RawMedia;
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.content_blocks ?? []).map((block, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(String(block.title ?? block.titre ?? "")),
      blocks: typedBlocks(block),
    }));

    const tail = [];
    if (page.illustration?.svg) {
      tail.push(
        illustrationBlock(
          page.illustration.title,
          page.illustration.caption,
          page.illustration.svg,
        ),
      );
    }
    if (page.animation?.title) {
      tail.push(
        animationBlock(
          page.animation.title,
          page.animation.description ?? page.animation.caption,
          page.animation.svg,
        ),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.title,
      intro: objectivesIntro(page.learning_objectives),
      subsections,
    };
  },
);

export const PHYSIQUE_MOUVEMENT_SOLIDE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
