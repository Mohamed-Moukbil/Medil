import rawContent from "./physique-oxydoreduction.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Réactions d’oxydo-réduction » (MPSI 4.4.2).
 *
 * Le JSON éditorial (`physique-oxydoreduction.json`) découpe le cours en
 * 15 pages de 36 sections (`heading`, `content_latex`), avec
 * 5 illustrations SVG (pages 1, 3, 5, 8, 11) et 4 animations Manim sans
 * SVG (pages 2, 4, 9, 12) remplacées par des animations SVG/SMIL générées.
 * Chaque page devient une partie et chaque section une sous-partie.
 */

type RawSection = { heading?: string; content_latex?: string };
type RawIllustration = {
  id?: string;
  caption?: string;
  title?: string;
  svg_code?: string;
  svg?: string;
};
type RawAnimation = {
  id?: string;
  title?: string;
  description?: string;
};
type RawPage = {
  page_number: number;
  title: string;
  learning_objectives?: string[];
  sections?: RawSection[];
  illustration?: RawIllustration | null;
  animation?: RawAnimation | null;
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.sections ?? []).map((section, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(section.heading ?? ""),
      blocks: [
        { type: "text", content: norm(section.content_latex) },
      ] as MathsRichBlock[],
    }));

    const tail: MathsRichBlock[] = [];
    const illustration = page.illustration;
    if (illustration && (illustration.svg_code || illustration.svg)) {
      tail.push(
        illustrationBlock(
          illustration.title,
          illustration.caption,
          illustration.svg_code ?? illustration.svg,
        ),
      );
    }
    if (page.animation?.title) {
      tail.push(
        animationBlock(page.animation.title, page.animation.description),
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

export const PHYSIQUE_OXYDOREDUCTION_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
