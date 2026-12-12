import rawContent from "./maths-espaces-vectoriels-applications-lineaires.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Espaces vectoriels et applications linéaires ».
 *
 * Le JSON éditorial (`maths-espaces-vectoriels-applications-lineaires.json`,
 * chapitres → sections → blocs `type`/`titre`/`contenu_latex` avec champ
 * `demonstration` séparé, commentaires Bertault et illustrations en blocs
 * dédiés) est normalisé vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 * La synthèse méthodologique du JSON (réflexes, pièges, formulaire)
 * devient la dernière partie.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  introduction_pedagogique?: string;
  sections: RawSubsection[];
};

type RawChapter = {
  metadata: {
    sous_titre?: string;
  };
  chapitres: RawChapterPart[];
  synthese_methodologique_llg?: {
    titre?: string;
    reflexes_face_a_un_exercice?: {
      numero: number;
      situation: string;
      reflexe_latex: string;
    }[];
    pieges_classiques_a_eviter?: string[];
    formulaire_recapitulatif_latex?: {
      nom: string;
      formule: string;
    }[];
  };
};

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapter) => ({
    id: chapter.numero,
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.introduction_pedagogique),
    subsections: chapter.sections.map((section) => ({
      id: section.numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  }),
);

const synthese = source.synthese_methodologique_llg;
if (
  synthese &&
  (synthese.reflexes_face_a_un_exercice?.length ||
    synthese.pieges_classiques_a_eviter?.length ||
    synthese.formulaire_recapitulatif_latex?.length)
) {
  const sectionId = String(sections.length + 1);
  sections.push({
    id: sectionId,
    title: normalizeRichText(synthese.titre) ?? "Synthèse méthodologique",
    subsections: [
      {
        id: `${sectionId}.1`,
        title:
          normalizeRichText(synthese.titre) ??
          "Synthèse méthodologique — Espaces vectoriels",
        blocks: [
          ...(synthese.reflexes_face_a_un_exercice?.length
            ? [
                {
                  type: "method" as const,
                  title: "Réflexes face à un exercice",
                  content: normalizeRichText(
                    synthese.reflexes_face_a_un_exercice
                      .map(
                        (reflexe) =>
                          `- **${reflexe.situation}** : ${reflexe.reflexe_latex}`,
                      )
                      .join("\n"),
                  ),
                },
              ]
            : []),
          ...(synthese.pieges_classiques_a_eviter?.length
            ? [
                {
                  type: "warning" as const,
                  title: "Pièges classiques à éviter",
                  content: normalizeRichText(
                    synthese.pieges_classiques_a_eviter
                      .map((piege) => `- ${piege}`)
                      .join("\n"),
                  ),
                },
              ]
            : []),
          ...(synthese.formulaire_recapitulatif_latex?.length
            ? [
                {
                  type: "method" as const,
                  title: "Formulaire récapitulatif",
                  content: normalizeRichText(
                    synthese.formulaire_recapitulatif_latex
                      .map((item) => `- **${item.nom}** : ${item.formule}`)
                      .join("\n"),
                  ),
                },
              ]
            : []),
        ],
      },
    ],
  });
}

export const MATHS_ESPACES_VECTORIELS_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.metadata.sous_titre) ?? "",
  sections,
};
