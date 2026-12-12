import rawContent from "./maths-calcul-matriciel-systemes-lineaires.json";
import {
  normalizeEditorialBlocks,
  normalizeIllustrationBlock,
  normalizeRichText,
  type RawEditorialBlock,
  type RawEditorialIllustration,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Calcul matriciel et systèmes linéaires ».
 *
 * Le JSON éditorial (`maths-calcul-matriciel-systemes-lineaires.json`,
 * sections → sous-sections → blocs `type`/`titre`/`contenu_latex`,
 * illustrations par sous-section) est normalisé vers
 * `MathsRichChapterContent` par `maths-editorial-normalize.ts`, comme pour
 * les chapitres précédents. La synthèse comparative corps K / anneau Z du
 * JSON devient la dernière partie : tableau en `truth_table` et conseils
 * de rédaction en bloc `method`.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
  illustrations?: RawEditorialIllustration[];
};

type RawSection = {
  numero: string;
  titre: string;
  introduction_pedagogique?: string;
  sous_sections: RawSubsection[];
};

type RawChapter = {
  metadata: {
    sous_titre?: string;
  };
  sections: RawSection[];
  synthese_et_formulaire?: {
    titre?: string;
    tableau_comparatif?: {
      notion: string;
      sur_corps_K: string;
      sur_anneau_Z: string;
    }[];
    conseils_redaction_concours?: string[];
  };
};

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.sections.map(
  (section) => ({
    id: section.numero,
    title: normalizeRichText(section.titre) ?? section.titre,
    intro: normalizeRichText(section.introduction_pedagogique),
    subsections: section.sous_sections.map((subsection) => ({
      id: subsection.numero,
      title: normalizeRichText(subsection.titre) ?? subsection.titre,
      blocks: [
        ...normalizeEditorialBlocks(subsection.blocs),
        ...(subsection.illustrations ?? []).map(normalizeIllustrationBlock),
      ],
    })),
  }),
);

const synthese = source.synthese_et_formulaire;
if (synthese && (synthese.tableau_comparatif?.length || synthese.conseils_redaction_concours?.length)) {
  const sectionId = String(sections.length + 1);
  sections.push({
    id: sectionId,
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${sectionId}.1`,
        title:
          normalizeRichText(synthese.titre) ??
          "Formulaire récapitulatif — Calcul matriciel",
        blocks: [
          ...(synthese.tableau_comparatif?.length
            ? [
                {
                  type: "truth_table" as const,
                  title: "Corps K et anneau Z : tableau comparatif",
                  headers: ["Notion", "Sur un corps K", "Sur l'anneau Z"],
                  rows: synthese.tableau_comparatif.map((row) => [
                    normalizeRichText(row.notion) ?? row.notion,
                    normalizeRichText(row.sur_corps_K) ?? row.sur_corps_K,
                    normalizeRichText(row.sur_anneau_Z) ?? row.sur_anneau_Z,
                  ]),
                },
              ]
            : []),
          ...(synthese.conseils_redaction_concours?.length
            ? [
                {
                  type: "method" as const,
                  title: "Conseils de rédaction — concours",
                  content: normalizeRichText(
                    synthese.conseils_redaction_concours
                      .map((conseil) => `- ${conseil}`)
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

export const MATHS_CALCUL_MATRICIEL_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.metadata.sous_titre) ?? "",
  sections,
};
