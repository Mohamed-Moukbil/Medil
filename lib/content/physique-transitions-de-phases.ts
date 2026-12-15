import rawContent from "./physique-transitions-de-phases.json";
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
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP2I « Transitions de phases ».
 *
 * Le JSON éditorial (`physique-transitions-de-phases.json`, source
 * `cours_transitions_de_phase_mp2i.json`) découpe le cours en 15 pages de
 * blocs typés (`cours`, `definition`, `theoreme`, `methode`, `remarque`,
 * `exemple`, `exercice_resolu` en `titre`/`texte`/`equations_latex`), avec
 * une illustration SVG et une animation SMIL réelle par page, plus
 * 2 exercices d’entraînement MP2I en annexe. Chaque page devient une
 * partie et chaque bloc une sous-partie ; les points clés de la page sont
 * rattachés à sa dernière sous-partie, et les exercices d’entraînement
 * forment la partie annexe finale.
 */

type RawBlock = Record<string, unknown> & {
  type?: string;
  titre?: string;
  texte?: string;
  equations_latex?: string[];
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  legende?: string;
  caption?: string;
  description?: string;
  svg?: string;
  svg_anime?: string;
};
type RawPage = {
  numero_page: number;
  chapitre?: string;
  titre: string;
  sous_titre?: string;
  objectifs_pedagogiques?: string[];
  contenu?: RawBlock[];
  points_cles_retenir?: string[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawExercise = {
  id?: string;
  titre?: string;
  enonce?: string;
  indication_correction?: string;
};
type RawChapter = {
  pages: RawPage[];
  exercices_entrainement_mp2i?: RawExercise[];
};

const source = rawContent as unknown as RawChapter;

function sectionBlocks(block: RawBlock): MathsRichBlock[] {
  const blocks: MathsRichBlock[] =
    block.type === "exercice_resolu"
      ? [
          exerciseBlock(
            block.titre,
            block.texte,
            undefined,
            "Exercice résolu",
          ),
        ]
      : typedBlocks(block);

  if (block.equations_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: norm(
        block.equations_latex.map(displayFormula).join("\n\n"),
      ),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.contenu ?? []).map((block, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(block.titre ?? ""),
      blocks: sectionBlocks(block),
    }));

    const tail: MathsRichBlock[] = [];
    if (page.points_cles_retenir?.length) {
      tail.push({
        type: "remark",
        title: "Points clés à retenir",
        content: norm(
          page.points_cles_retenir.map((point) => `- ${point}`).join("\n"),
        ),
      });
    }
    tail.push(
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
          media.description,
          media.svg_anime ?? media.svg,
        ),
      ),
    );
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: objectivesIntro(page.objectifs_pedagogiques, page.sous_titre),
      subsections,
    };
  },
);

if (source.exercices_entrainement_mp2i?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Exercices d’entraînement MP2I",
    subsections: source.exercices_entrainement_mp2i.map((exercice, index) => ({
      id: `${partIndex}.${index + 1}`,
      title: stripNumbering(exercice.titre ?? `Exercice ${index + 1}`),
      blocks: [
        exerciseBlock(
          exercice.titre,
          exercice.enonce,
          exercice.indication_correction,
          "Exercice corrigé",
        ),
      ],
    })),
  });
}

export const PHYSIQUE_TRANSITIONS_DE_PHASES_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
