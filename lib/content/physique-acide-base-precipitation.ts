import rawContent from "./physique-acide-base-precipitation.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Réactions acide-base et de précipitation » (MPSI 4.4.1).
 *
 * Le JSON éditorial (`physique-acide-base-precipitation.json`) découpe le
 * cours en 15 pages de blocs typés (`theory`, `definition`, `formula`,
 * `example`, `method`, `theorem`, `summary_table`, `solved_problem` en
 * `heading`/`body_latex`), chacune avec une illustration SVG et une
 * animation SMIL réelle (`animated_svg`). Chaque page devient une partie
 * et chaque bloc une sous-partie.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  svg?: string;
  animated_svg?: string;
};
type RawPage = {
  page_number: number;
  title: string;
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
      title: stripNumbering(
        String(block.heading ?? block.titre ?? block.title ?? ""),
      ),
      blocks: typedBlocks(block),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? [])
        .filter((media) => media.svg)
        .map((media) =>
          illustrationBlock(media.title, media.caption, media.svg),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(media.title, media.description, media.animated_svg),
      ),
    ];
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

export const PHYSIQUE_ACIDE_BASE_PRECIPITATION_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
