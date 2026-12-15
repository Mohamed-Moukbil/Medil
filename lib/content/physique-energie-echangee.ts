import rawContent from "./physique-energie-echangee.json";
import {
  displayFormula,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitres « Énergie échangée par un système au cours d’une transformation »
 * (MPSI 3.2, pages 1–8) et « Premier principe. Bilans d’énergie »
 * (MPSI 3.3, pages 9–15).
 *
 * Le JSON éditorial (`physique-energie-echangee.json`) découpe le cours en
 * 15 pages de 2 sections (`heading`, `content_latex`, `equations`,
 * `remarque_concours`), chacune avec une illustration SVG et une animation
 * Manim. La page découpée en deux chapitres officiels distincts donne deux
 * exports ; les animations Manim sont remplacées par des animations
 * SVG/SMIL générées.
 */

type RawSection = {
  heading?: string;
  content_latex?: string;
  equations?: string[];
  remarque_concours?: string;
};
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
  subtitle?: string;
  objectives?: string[];
  sections?: RawSection[];
  illustration?: RawMedia;
  animation?: RawMedia;
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.content_latex) },
  ];
  if (section.equations?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: norm(section.equations.map(displayFormula).join("\n\n")),
    });
  }
  if (section.remarque_concours) {
    blocks.push({
      type: "remark",
      title: "Remarque de concours",
      content: norm(section.remarque_concours),
    });
  }
  return blocks;
}

function buildSections(pages: RawPage[]): MathsRichChapterContent["sections"] {
  return pages.map((page, pageIndex) => {
    const subsections = (page.sections ?? []).map((section, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(section.heading ?? ""),
      blocks: sectionBlocks(section),
    }));

    const tail: MathsRichBlock[] = [];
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
        ),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.title,
      intro: objectivesIntro(page.objectives, page.subtitle),
      subsections,
    };
  });
}

export const PHYSIQUE_ENERGIE_ECHANGEE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: buildSections(source.pages.slice(0, 8)),
};

export const PHYSIQUE_PREMIER_PRINCIPE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: buildSections(source.pages.slice(8)),
};
