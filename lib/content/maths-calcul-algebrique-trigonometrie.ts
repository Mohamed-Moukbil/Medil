import rawContent from "./maths-calcul-algebrique-trigonometrie.json";
import type {
  MathsRichBlock,
  MathsRichBlockType,
  MathsRichChapterContent,
  MathsRichSubsection,
} from "./maths-rich-types";

/**
 * Chapitre « Compléments de calcul algébrique et de trigonométrie ».
 *
 * Le JSON éditorial utilise un vocabulaire différent du format riche interne
 * (`parties`, `sections`, `blocs`, `contenu_latex`…). Ce module le normalise
 * une fois pour toutes vers `MathsRichChapterContent`, afin que le rendu,
 * la table des matières et les compteurs restent communs aux deux chapitres.
 */

type RawBlock = {
  type: string;
  numero?: string | number;
  titre?: string;
  contenu_latex?: string;
  id?: string;
  legende?: string;
  page_reference?: string;
  svg?: string;
};

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawBlock[];
};

type RawExercise = {
  numero: string;
  theme: string;
  enonce_latex: string;
  analyse_methodologique?: string;
  correction_latex?: string;
};

type RawPart = {
  numero: string;
  titre: string;
  pages?: string;
  introduction_pedagogique?: string;
  sections?: RawSubsection[];
  exercices?: RawExercise[];
};

type RawChapter = {
  metadonnees: {
    conventions_notation?: {
      corps_de_base?: string;
      intervalles_entiers?: string;
    };
  };
  parties: RawPart[];
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  theoreme: "theorem",
  corollaire: "corollary",
  demonstration: "proof",
  methode: "method",
  remarque_vigilance: "warning",
  exemple: "example",
  illustration: "illustration",
};

function normalizeBlock(block: RawBlock): MathsRichBlock {
  if (block.type === "illustration") {
    return {
      type: "illustration",
      title: block.titre,
      caption: block.legende,
      page: block.page_reference,
      svg: block.svg,
    };
  }

  return {
    type: BLOCK_TYPES[block.type] ?? "text",
    number: block.numero,
    title: block.titre,
    content: block.contenu_latex,
  };
}

function normalizeExercise(exercise: RawExercise): MathsRichBlock {
  return {
    type: "exercise",
    label: exercise.numero,
    title: exercise.theme,
    statement: exercise.enonce_latex,
    analysis: exercise.analyse_methodologique,
    solution: exercise.correction_latex,
  };
}

function normalizeSubsections(part: RawPart): MathsRichSubsection[] {
  if (part.sections?.length) {
    return part.sections.map((section) => ({
      id: section.numero,
      title: section.titre,
      blocks: section.blocs.map(normalizeBlock),
    }));
  }

  if (part.exercices?.length) {
    return [
      {
        id: `${part.numero}.1`,
        title: "Énoncés et corrections",
        blocks: part.exercices.map(normalizeExercise),
      },
    ];
  }

  return [];
}

const source = rawContent as unknown as RawChapter;
const conventions = source.metadonnees.conventions_notation ?? {};

export const MATHS_CALCUL_ALGEBRIQUE_CONTENT: MathsRichChapterContent = {
  introduction: [conventions.corps_de_base, conventions.intervalles_entiers]
    .filter(Boolean)
    .join("\n\n"),
  sections: source.parties.map((part) => ({
    id: part.numero,
    title: part.titre,
    intro: part.introduction_pedagogique,
    subsections: normalizeSubsections(part),
  })),
};
