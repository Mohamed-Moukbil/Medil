import rawContent from "./maths-fonctions-deux-variables.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Fonctions de deux variables ».
 *
 * Le JSON éditorial (`maths-fonctions-deux-variables.json`, chapitres →
 * sections → blocs `type`/`titre`/`contenu_latex`, illustrations en blocs
 * dédiés) est normalisé vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 * Le formulaire récapitulatif du JSON devient la dernière partie.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  introduction?: string;
  sections: RawSubsection[];
};

type RawChapter = {
  chapitres: RawChapterPart[];
  formulaire_recapitulatif?: Record<string, string>;
};

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapter) => ({
    id: chapter.numero,
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.introduction),
    subsections: chapter.sections.map((section) => ({
      id: section.numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  }),
);

const formulaire = source.formulaire_recapitulatif;
const formulaireEntries = formulaire ? Object.entries(formulaire) : [];
if (formulaireEntries.length) {
  const sectionId = String(sections.length + 1);
  sections.push({
    id: sectionId,
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${sectionId}.1`,
        title: "Formulaire récapitulatif — Fonctions de deux variables",
        blocks: [
          {
            type: "method" as const,
            title: "Formulaire récapitulatif",
            content: normalizeRichText(
              formulaireEntries
                .map(([key, latex]) => `- **${key.replaceAll("_", " ")}** : $$${latex}$$`)
                .join("\n"),
            ),
          },
        ],
      },
    ],
  });
}

export const MATHS_FONCTIONS_DEUX_VARIABLES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
