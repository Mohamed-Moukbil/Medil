import rawContent from "./physique-circuit-mobile-magnetique.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Circuit mobile dans un champ magnétique stationnaire »
 * (MPSI 1.7.5).
 *
 * Le JSON éditorial (`physique-circuit-mobile-magnetique.json`) découpe le
 * cours en 15 pages de blocs typés (`introduction`, `definition`,
 * `theorem`, `summary_table`, `proof`, `method`, `example`, `warning`,
 * `exercise_with_solution` en `body`/`title`), chacune avec une
 * illustration SVG et une animation SMIL réelles (`svg_animated_code`).
 * Chaque page devient une partie et chaque bloc une sous-partie.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  svg_code?: string;
  svg_animated_code?: string;
};
type RawPage = {
  page_number: number;
  title: string;
  subtitle?: string;
  learning_objectives?: string[];
  content_blocks?: RawBlock[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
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

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? [])
        .filter((media) => media.svg_code)
        .map((media) =>
          illustrationBlock(media.title, media.caption, media.svg_code),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(media.title, media.description, media.svg_animated_code),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.title,
      intro: objectivesIntro(page.learning_objectives, page.subtitle),
      subsections,
    };
  },
);

export const PHYSIQUE_CIRCUIT_MOBILE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
