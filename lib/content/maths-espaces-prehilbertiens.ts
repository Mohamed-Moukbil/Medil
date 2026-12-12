import rawContent from "./maths-espaces-prehilbertiens.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Espaces préhilbertiens réels ».
 *
 * Le JSON éditorial (`maths-espaces-prehilbertiens.json`, chapitres →
 * sections → blocs `type`/`titre`/`contenu_latex`, illustrations en blocs
 * dédiés) est normalisé vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 * Les exercices corrigés et le formulaire de synthèse du JSON deviennent
 * les deux dernières parties.
 */

type RawSubsection = {
  id: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  introduction_intuitive?: string;
  sections: RawSubsection[];
};

type RawChapter = {
  chapitres: RawChapterPart[];
  exercices_corriges?: {
    numero: number;
    titre?: string;
    enonce_latex?: string;
    solution_latex?: string;
  }[];
  formulaire_synthese?: { nom: string; latex: string }[];
};

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapter) => ({
    id: chapter.numero,
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.introduction_intuitive),
    subsections: chapter.sections.map((section) => ({
      id: section.id,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  }),
);

if (source.exercices_corriges?.length) {
  const sectionId = String(sections.length + 1);
  sections.push({
    id: sectionId,
    title: "Exercices corrigés",
    subsections: source.exercices_corriges.map((exercice) => ({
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

if (source.formulaire_synthese?.length) {
  const sectionId = String(sections.length + 1);
  sections.push({
    id: sectionId,
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${sectionId}.1`,
        title: "Formulaire récapitulatif — Espaces préhilbertiens réels",
        blocks: [
          {
            type: "method" as const,
            title: "Formulaire récapitulatif",
            content: normalizeRichText(
              source.formulaire_synthese
                .map((item) => `- **${item.nom}** : $$${item.latex}$$`)
                .join("\n"),
            ),
          },
        ],
      },
    ],
  });
}

export const MATHS_ESPACES_PREHILBERTIENS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
