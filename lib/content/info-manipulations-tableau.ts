import rawContent from "./info-manipulations-tableau.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  exerciseBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Manipulations élémentaires d’un tableau unidimensionnel. »
 * (informatique tronc commun 1.2).
 *
 * Le JSON éditorial (`info-manipulations-tableau.json`) découpe le cours
 * en 7 chapitres (`notions_cles`, `explication`, `blocs_de_code` avec
 * complexités, `pieges_a_eviter`, illustration/animation ponctuelles) ;
 * la synthèse des complexités et les exercices types colle forment les
 * parties annexes. Chaque chapitre devient une partie à une sous-partie ;
 * le code Python est conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  description?: string;
  code?: string;
  complexite_temporelle?: string;
  complexite_spatiale?: string;
};
type RawChapitre = {
  titre: string;
  notions_cles?: string[];
  explication?: string;
  illustration_svg?: string;
  animation_execution?: {
    algorithme?: string;
    tableau_initial?: string;
    etapes?: unknown[];
  };
  blocs_de_code?: RawCode[];
  pieges_a_eviter?: string[];
};
type RawRow = Record<string, unknown>;
type RawExercice = {
  titre?: string;
  enonce?: string;
  solution_code?: string;
};
type RawChapter = {
  cours: {
    objectifs_pedagogiques?: string[];
    chapitres: RawChapitre[];
    synthese_complexites?: RawRow[];
    exercices_types_colle?: RawExercice[];
  };
};

const source = rawContent as unknown as RawChapter;

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(chapitre.explication) },
  ];

  if (chapitre.notions_cles?.length) {
    blocks.push({
      type: "method",
      title: "Notions clés",
      content: normInfo(bullets(chapitre.notions_cles)),
    });
  }

  for (const code of chapitre.blocs_de_code ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code);
    if (block) blocks.push(block);
    const complexites: Record<string, unknown> = {};
    if (code.complexite_temporelle) {
      complexites.complexite_temporelle = code.complexite_temporelle;
    }
    if (code.complexite_spatiale) {
      complexites.complexite_spatiale = code.complexite_spatiale;
    }
    if (Object.keys(complexites).length) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(labelledDictText(complexites)),
      });
    }
  }

  if (chapitre.pieges_a_eviter?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges à éviter",
      content: normInfo(bullets(chapitre.pieges_a_eviter)),
    });
  }

  if (chapitre.illustration_svg) {
    blocks.push(
      illustrationBlock(undefined, undefined, chapitre.illustration_svg),
    );
  }

  const animation = chapitre.animation_execution;
  if (animation?.algorithme) {
    const caption = [
      animation.algorithme,
      animation.tableau_initial
        ? `Tableau initial : ${animation.tableau_initial}`
        : "",
      animation.etapes?.length
        ? `${animation.etapes.length} étapes tracées`
        : "",
    ]
      .filter(Boolean)
      .join(" · ");
    blocks.push(
      animationBlock(animation.algorithme, normInfo(caption)),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.cours.chapitres.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre),
    subsections: [
      {
        id: `${chapitreIndex + 1}.1`,
        title: stripTitleNumber(chapitre.titre),
        blocks: chapitreBlocks(chapitre),
      },
    ],
  }),
);

if (source.cours.synthese_complexites?.length) {
  const rows = source.cours.synthese_complexites;
  const keys = Object.keys(rows[0]);
  const headerLabels: Record<string, string> = {
    operation: "Opération",
    meilleur_cas: "Meilleur cas",
    pire_cas: "Pire cas",
    espace_auxiliaire: "Espace auxiliaire",
  };
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Synthèse des complexités",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Synthèse des complexités",
        blocks: [
          {
            type: "truth_table",
            title: "Complexités des opérations sur list",
            headers: keys.map(
              (key) =>
                headerLabels[key] ??
                key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
            ),
            rows: rows.map((row) =>
              keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
            ),
          },
        ],
      },
    ],
  });
}

if (source.cours.exercices_types_colle?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Exercices types colle",
    subsections: source.cours.exercices_types_colle.map((exercice, index) => {
      const blocks: MathsRichBlock[] = [
        exerciseBlock(exercice.titre, exercice.enonce, undefined, "Exercice"),
      ];
      const solution = codeBlock("Solution", exercice.solution_code);
      if (solution) blocks.push(solution);
      return {
        id: `${partIndex}.${index + 1}`,
        title: stripTitleNumber(exercice.titre ?? `Exercice ${index + 1}`),
        blocks,
      };
    }),
  });
}

export const INFO_MANIPULATIONS_TABLEAU_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
