import rawContent from "./physique-structure-proprietes-macroscopiques.json";
import {
  displayFormula,
  objectivesIntro,
} from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre parent MPSI « Relations entre la structure des entités chimiques
 * et les propriétés physiques macroscopiques » (4.2).
 *
 * Le JSON éditorial (`physique-structure-proprietes-macroscopiques.json`,
 * source `cours_mpsi_structure_entites_proprietes_macroscopiques.json`)
 * découpe le cours de synthèse en 15 pages de 2 blocs `contenu_cours`
 * (`sous_titre`, `paragraphes`, `formules_latex`), chacune avec un tableau
 * de données, un encadré « à retenir », un exemple d’application, une
 * illustration SVG et une animation SMIL (une seule statique, remplacée
 * par un SMIL généré). Chaque page devient une partie et chaque bloc de
 * cours une sous-partie ; les chapitres détaillés 4.2.1 et 4.2.2 gardent
 * leurs pages propres (le parent ne duplique pas leurs JSON).
 */

type RawCoursBlock = {
  sous_titre?: string;
  paragraphes?: string[];
  formules_latex?: string[];
};
type RawTable = {
  titre?: string;
  colonnes?: string[];
  lignes?: string[][];
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  legende?: string;
  caption?: string;
  description_physique?: string;
  description?: string;
  svg_code?: string;
  svg_anime_code?: string;
  svg?: string;
};
type RawPage = {
  page_numero: number;
  chapitre_partie?: string;
  titre_page: string;
  objectifs_page?: string[];
  contenu_cours?: RawCoursBlock[];
  tableau_donnees?: RawTable;
  a_retenir_mpsi?: string;
  exemple_application?: {
    titre?: string;
    enonce?: string;
    solution_detaillee?: string;
  };
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

/** Retire « 1. » / « 1.1. » en tête de titre. */
function stripTitleNumber(title: string): string {
  return title.replace(/^\d+(?:\.\d+)*\.?\s+/, "").trim() || title;
}

function coursBlocks(bloc: RawCoursBlock): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    {
      type: "text",
      content: norm((bloc.paragraphes ?? []).join("\n\n")),
    },
  ];
  if (bloc.formules_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: norm(bloc.formules_latex.map(displayFormula).join("\n\n")),
    });
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.contenu_cours ?? []).map((bloc, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripTitleNumber(bloc.sous_titre ?? ""),
      blocks: coursBlocks(bloc),
    }));

    const tail: MathsRichBlock[] = [];

    if (
      page.tableau_donnees?.colonnes?.length &&
      page.tableau_donnees?.lignes?.length
    ) {
      tail.push({
        type: "truth_table",
        title: norm(page.tableau_donnees.titre),
        headers: page.tableau_donnees.colonnes.map(
          (header) => norm(header) ?? "",
        ),
        rows: page.tableau_donnees.lignes.map((row) =>
          row.map((cell) => norm(cell) ?? ""),
        ),
      });
    }

    if (page.a_retenir_mpsi) {
      tail.push({
        type: "remark",
        title: "À retenir",
        content: norm(page.a_retenir_mpsi),
      });
    }

    if (page.exemple_application?.enonce) {
      tail.push({
        type: "example",
        title: norm(page.exemple_application.titre),
        statement: norm(page.exemple_application.enonce),
        solution: norm(page.exemple_application.solution_detaillee),
      });
    }

    tail.push(
      ...(page.illustrations ?? [])
        .filter((media) => media.svg_code ?? media.svg)
        .map((media) =>
          illustrationBlock(
            media.titre ?? media.title,
            media.legende ?? media.caption,
            media.svg_code ?? media.svg,
          ),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(
          media.titre ?? media.title,
          media.description_physique ?? media.description,
          media.svg_anime_code ?? media.svg,
        ),
      ),
    );

    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: stripTitleNumber(page.titre_page),
      intro: objectivesIntro(page.objectifs_page, page.chapitre_partie),
      subsections,
    };
  },
);

export const PHYSIQUE_STRUCTURE_PROPRIETES_MACROSCOPIQUES_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
