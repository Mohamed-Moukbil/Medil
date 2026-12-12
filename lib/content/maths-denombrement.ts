import rawContent from "./maths-denombrement.json";
import {
  normalizeEditorialBlock,
  normalizeIllustrationBlock,
  normalizeRichText,
  type RawEditorialBlock,
  type RawEditorialIllustration,
} from "./maths-editorial-normalize";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Dénombrement ».
 *
 * Le JSON éditorial range les blocs des sous-parties dans des paniers
 * (`definitions`, `theoremes_et_propositions`, `exemples`,
 * `remarques_et_pieges`) plutôt que dans une liste `blocs` unique, avec
 * des types en toutes lettres (« Théorème (… ) », champs `enonce` /
 * `demonstration`). Cet adaptateur aplatit les paniers dans l'ordre du
 * JSON (les illustrations de section sont rattachées à leur première
 * sous-partie), puis normalise chaque bloc via
 * `maths-editorial-normalize.ts`. Les exercices corrigés et la fiche de
 * synthèse du JSON deviennent les deux dernières parties.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  [bucket: string]: unknown;
};

type RawSection = {
  numero: string;
  titre: string;
  introduction_pedagogique?: string;
  illustrations?: RawEditorialIllustration[];
  sous_sections: RawSubsection[];
};

type RawChapter = {
  avant_propos_methodologique?: { texte?: string };
  sections: RawSection[];
  exercices_corriges?: {
    numero: number;
    titre?: string;
    enonce?: string;
    indication?: string;
    correction_redigee?: string;
  }[];
  fiche_synthese_concours?: {
    reflexes_de_redaction?: string[];
    pieges_frequents?: string[];
  };
};

function bucketBlocks(key: string, value: unknown): MathsRichBlock[] {
  if (!Array.isArray(value)) return [];

  if (key === "definitions") {
    return value.flatMap((item) => {
      const entry = item as { nom?: string; titre?: string; enonce?: string };
      return normalizeEditorialBlock({
        type: "definition",
        titre: entry.nom ?? entry.titre,
        contenu_latex: entry.enonce,
      } satisfies RawEditorialBlock);
    });
  }

  if (key === "exemples") {
    return value.flatMap((item) =>
      normalizeEditorialBlock(item as RawEditorialBlock),
    );
  }

  if (key === "remarques_et_pieges") {
    return value.map((item) => ({
      type: "remark" as const,
      content: normalizeRichText(String(item)),
    }));
  }

  // theoremes_et_propositions et paniers génériques : objets typés ou chaînes.
  return value.flatMap((item) =>
    typeof item === "string"
      ? [{ type: "text" as const, content: normalizeRichText(item) }]
      : normalizeEditorialBlock(item as RawEditorialBlock),
  );
}

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.sections.map(
  (section) => ({
    id: section.numero,
    title: normalizeRichText(section.titre) ?? section.titre,
    intro: normalizeRichText(section.introduction_pedagogique),
    subsections: section.sous_sections.map((subsection, index) => ({
      id: subsection.numero,
      title: normalizeRichText(subsection.titre) ?? subsection.titre,
      blocks: [
        ...Object.entries(subsection)
          .filter(([key]) => key !== "numero" && key !== "titre")
          .flatMap(([key, value]) => bucketBlocks(key, value)),
        ...(index === 0 ? (section.illustrations ?? []).map(normalizeIllustrationBlock) : []),
      ],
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
          statement: normalizeRichText(exercice.enonce),
          analysis: normalizeRichText(exercice.indication),
          solution: normalizeRichText(exercice.correction_redigee),
        },
      ],
    })),
  });
}

const fiche = source.fiche_synthese_concours;
if (fiche && (fiche.reflexes_de_redaction?.length || fiche.pieges_frequents?.length)) {
  const sectionId = String(sections.length + 1);
  sections.push({
    id: sectionId,
    title: "Fiche de synthèse — concours",
    subsections: [
      {
        id: `${sectionId}.1`,
        title: "Fiche de synthèse — concours",
        blocks: [
          ...(fiche.reflexes_de_redaction?.length
            ? [
                {
                  type: "method" as const,
                  title: "Réflexes de rédaction",
                  content: normalizeRichText(
                    fiche.reflexes_de_redaction.join("\n"),
                  ),
                },
              ]
            : []),
          ...(fiche.pieges_frequents?.length
            ? [
                {
                  type: "warning" as const,
                  title: "Pièges fréquents",
                  content: normalizeRichText(
                    fiche.pieges_frequents.map((piege) => `- ${piege}`).join("\n"),
                  ),
                },
              ]
            : []),
        ],
      },
    ],
  });
}

export const MATHS_DENOMBREMENT_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.avant_propos_methodologique?.texte) ?? "",
  sections,
};
