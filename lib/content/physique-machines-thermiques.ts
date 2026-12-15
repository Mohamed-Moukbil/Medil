import rawContent from "./physique-machines-thermiques-mpsi.json";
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
 * Chapitre « Machines thermiques » (MPSI 3.5).
 *
 * Le JSON éditorial (`physique-machines-thermiques-mpsi.json`) découpe le
 * cours en 15 pages de sections (`heading`, `content`, `key_formulas?`,
 * `demonstrations?`), chacune avec une illustration SVG. Les animations
 * sont soit des SMIL réels (4), soit de simples spécifications
 * interactives (11) remplacées ici par des animations SVG/SMIL générées.
 */

type RawKeyFormula = { label?: string; latex?: string };
type RawDemonstration = { title?: string; steps?: string[] };
type RawSection = {
  heading?: string;
  content?: string;
  key_formulas?: RawKeyFormula[];
  demonstrations?: RawDemonstration[];
};
type RawMedia = {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  svg?: string;
  svg_animated?: string;
};
type RawPage = {
  page_number: number;
  title: string;
  subtitle?: string;
  sections?: RawSection[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.content) },
  ];

  if (section.key_formulas?.length) {
    blocks.push({
      type: "method",
      title: "Formules clés",
      content: norm(
        section.key_formulas
          .map((entry) =>
            [
              entry.label ? `**${entry.label}**` : "",
              entry.latex ? displayFormula(entry.latex) : "",
            ]
              .filter(Boolean)
              .join("\n\n"),
          )
          .join("\n\n"),
      ),
    });
  }

  for (const demonstration of section.demonstrations ?? []) {
    blocks.push({
      type: "proof",
      target: demonstration.title || "Démonstration",
      content: norm((demonstration.steps ?? []).join("\n\n")),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.sections ?? []).map((section, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(section.heading ?? ""),
      blocks: sectionBlocks(section),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? [])
        .filter((media) => media.svg)
        .map((media) =>
          illustrationBlock(media.title, media.caption, media.svg),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(media.title, media.description, media.svg_animated),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.title,
      intro: objectivesIntro(undefined, page.subtitle),
      subsections,
    };
  },
);

export const PHYSIQUE_MACHINES_THERMIQUES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
