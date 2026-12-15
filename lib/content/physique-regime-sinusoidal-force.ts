import rawContent from "./physique-regime-sinusoidal-force.json";
import {
  displayFormula,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import {
  animationBlock,
  exerciseBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP2I « Régime sinusoïdal forcé ».
 *
 * Le JSON éditorial (`physique-regime-sinusoidal-force.json`, source
 * `cours_regime_sinusoidal_force_mp2i.json`) découpe le cours en 15 pages
 * de sections (`titre`, `contenu_latex`, `equations_cles?`,
 * `remarque_concours?`, `demonstration_ou_methode?` sur la page
 * d’exercices), avec 9 illustrations SVG et 7 animations SMIL réelles.
 * Chaque page devient une partie et chaque section une sous-partie ;
 * l’objectif pédagogique et la synthèse de page forment l’introduction.
 */

type RawSection = {
  numero?: string;
  titre: string;
  contenu_latex?: string;
  equations_cles?: string[];
  remarque_concours?: string;
  demonstration_ou_methode?: string;
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  legende?: string;
  caption?: string;
  description?: string;
  description_physique?: string;
  svg?: string;
};
type RawPage = {
  page_number: number;
  titre_page: string;
  objectif_pedagogique?: string;
  synthese_page?: string;
  sections?: RawSection[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  const isProblem = section.contenu_latex?.trim().startsWith("**Énoncé");

  if (isProblem && section.demonstration_ou_methode) {
    blocks.push(
      exerciseBlock(
        section.titre,
        section.contenu_latex,
        section.demonstration_ou_methode,
        "Exercice corrigé",
      ),
    );
  } else {
    blocks.push({ type: "text", content: norm(section.contenu_latex) });
    if (section.demonstration_ou_methode) {
      blocks.push({
        type: "proof",
        target: stripNumbering(section.titre),
        content: norm(section.demonstration_ou_methode),
      });
    }
  }

  if (section.equations_cles?.length) {
    blocks.push({
      type: "method",
      title: "Formules clés",
      content: norm(
        section.equations_cles.map(displayFormula).join("\n\n"),
      ),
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

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.sections ?? []).map((section, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(section.titre),
      blocks: sectionBlocks(section),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? [])
        .filter((media) => media.svg)
        .map((media) =>
          illustrationBlock(
            media.titre ?? media.title,
            media.legende ?? media.caption,
            media.svg,
          ),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(
          media.titre ?? media.title,
          media.legende ?? media.description_physique ?? media.description,
          media.svg,
        ),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre_page,
      intro: objectivesIntro(
        page.objectif_pedagogique ? [page.objectif_pedagogique] : undefined,
        page.synthese_page,
      ),
      subsections,
    };
  },
);

export const PHYSIQUE_REGIME_SINUSOIDAL_FORCE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
