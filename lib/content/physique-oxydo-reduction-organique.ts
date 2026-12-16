import rawContent from "./physique-oxydo-reduction-organique.json";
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
 * Chapitre PCSI « Réactions d’oxydo-réduction en chimie organique ».
 *
 * Le JSON éditorial (`physique-oxydo-reduction-organique.json`, source
 * `cours_oxydoreduction_chimie_organique_pcsi_15_pages.json`) découpe le
 * cours en 15 pages de sections (`heading`, `content`, `latex_formulas`),
 * chacune avec une illustration SVG (chaîne seule, sans titre) et une
 * animation SMIL réelle. Le tableau de référence rapide des réactifs
 * (`quick_reference_reagents`) forme la partie annexe finale. Chaque page
 * devient une partie et chaque section une sous-partie.
 */

type RawSection = {
  heading?: string;
  content?: string;
  latex_formulas?: string[];
};
type RawAnimation = {
  title?: string;
  description?: string;
  animated_svg?: string;
};
type RawPage = {
  page_number: number;
  chapter?: string;
  title: string;
  learning_objectives?: string[];
  sections?: RawSection[];
  illustration_svg?: string;
  animation?: RawAnimation;
};
type RawQuickReference = {
  reagent?: string;
  substrate?: string;
  product?: string;
  selectivity?: string;
};
type RawChapter = {
  pages: RawPage[];
  quick_reference_reagents?: RawQuickReference[];
};

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.content) },
  ];
  if (section.latex_formulas?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: norm(
        section.latex_formulas.map(displayFormula).join("\n\n"),
      ),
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

    const tail: MathsRichBlock[] = [];
    if (page.illustration_svg) {
      tail.push(illustrationBlock(undefined, undefined, page.illustration_svg));
    }
    if (page.animation?.title) {
      tail.push(
        animationBlock(
          page.animation.title,
          page.animation.description,
          page.animation.animated_svg,
        ),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.title,
      intro: objectivesIntro(page.learning_objectives, page.chapter),
      subsections,
    };
  },
);

if (source.quick_reference_reagents?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Référence rapide des réactifs",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Réactifs, substrats, produits et sélectivités",
        blocks: [
          {
            type: "truth_table",
            title: "Tableau de référence rapide",
            headers: ["Réactif", "Substrat", "Produit", "Sélectivité"],
            rows: source.quick_reference_reagents.map((entry) => [
              norm(entry.reagent) ?? "",
              norm(entry.substrate) ?? "",
              norm(entry.product) ?? "",
              norm(entry.selectivity) ?? "",
            ]),
          },
        ],
      },
    ],
  });
}

export const PHYSIQUE_OXYDO_REDUCTION_ORGANIQUE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
