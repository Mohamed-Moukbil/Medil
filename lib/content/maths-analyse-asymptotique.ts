import rawContent from "./maths-analyse-asymptotique.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Analyse asymptotique ».
 *
 * Le JSON éditorial (`maths-analyse-asymptotique.json`, chapitres
 * `chapitre_1`…`chapitre_5` → sections → blocs `type`/`titre`/
 * `contenu_latex`, illustrations en blocs dédiés) est normalisé vers
 * `MathsRichChapterContent` par `maths-editorial-normalize.ts`, comme
 * pour les chapitres précédents. Le préambule du JSON devient
 * l'introduction du cours et l'annexe d'exercices corrigés la dernière
 * partie.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  sections: RawSubsection[];
};

type RawChapter = {
  metadata: {
    sous_titre?: string;
  };
  preambule?: {
    contenu_latex?: string;
  };
  annexe_exercices_corriges?: {
    titre?: string;
    exercices?: {
      numero: string | number;
      titre?: string;
      enonce_latex?: string;
      solution_latex?: string;
    }[];
  };
} & Record<`chapitre_${number}`, RawChapterPart>;

const source = rawContent as unknown as RawChapter;

const chapterParts = [1, 2, 3, 4, 5]
  .map((index) => source[`chapitre_${index}` as `chapitre_${number}`])
  .filter((chapter): chapter is RawChapterPart => Boolean(chapter));

const sections: MathsRichChapterContent["sections"] = chapterParts.map(
  (chapter) => ({
    id: chapter.numero,
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    subsections: chapter.sections.map((section) => ({
      id: section.numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  }),
);

const annexe = source.annexe_exercices_corriges;
if (annexe?.exercices?.length) {
  sections.push({
    id: String(sections.length + 1),
    title: normalizeRichText(annexe.titre) ?? "Exercices corrigés",
    subsections: annexe.exercices.map((exercice) => ({
      id: String(exercice.numero),
      title: normalizeRichText(exercice.titre) ?? exercice.titre ?? "",
      blocks: [
        {
          type: "exercise" as const,
          label: "Exercice corrigé",
          number: exercice.numero,
          title: normalizeRichText(exercice.titre),
          statement: normalizeRichText(exercice.enonce_latex),
          solution: normalizeRichText(exercice.solution_latex),
        },
      ],
    })),
  });
}

export const MATHS_ANALYSE_ASYMPTOTIQUE_CONTENT: MathsRichChapterContent = {
  introduction:
    normalizeRichText(source.preambule?.contenu_latex) ??
    normalizeRichText(source.metadata.sous_titre) ??
    "",
  sections,
};
