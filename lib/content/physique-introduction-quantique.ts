import rawContent from "./physique-introduction-quantique.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Introduction à la physique quantique » (MPSI 1.8).
 *
 * Le JSON éditorial (`physique-introduction-quantique.json`) découpe le
 * cours en 15 pages de blocs typés (`paragraph`, `definition`, `theorem`,
 * `derivation`, `example`, `remark`, `table`, `exercise_with_solution` en
 * `text`/`title`), avec 14 illustrations SVG (page 14 sans illustration)
 * et 6 animations Manim sans SVG remplacées par des animations SVG/SMIL
 * générées. Chaque page devient une partie et chaque bloc une sous-partie.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  svg_code?: string;
};
type RawPage = {
  page_number: number;
  chapter_title?: string;
  section_title?: string;
  title?: string;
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
        String(block.title ?? block.titre ?? page.section_title ?? page.title ?? ""),
      ),
      blocks: typedBlocks(block),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? [])
        .filter((media) => media.svg_code)
        .map((media) =>
          illustrationBlock(media.title, media.caption, media.svg_code),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(media.title, media.description, media.svg_code),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.section_title ?? page.title ?? `Page ${page.page_number}`,
      intro: objectivesIntro(undefined, page.chapter_title),
      subsections,
    };
  },
);

export const PHYSIQUE_INTRODUCTION_QUANTIQUE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
