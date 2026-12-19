import rawContent from "./info-mp2i-decomposition-sous-problemes.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Décomposition d’un problème en sous-problèmes. » (informatique
 * MP2I 4.3).
 *
 * Le JSON éditorial (`info-mp2i-decomposition-sous-problemes.json`) découpe
 * le cours en 7 chapitres de sections contenant des blocs typés (théorie,
 * démonstration, code C11/OCaml, illustrations SVG, animations par étapes,
 * diagrammes ASCII, tableaux, pièges, exercices) ; la synthèse méthodologique,
 * l’aide-mémoire et le quiz forment la partie annexe. Chaque chapitre devient
 * une partie, chaque section une sous-partie ; le code est conservé verbatim
 * dans des blocs `code`.
 */

type RawBloc = {
  type?: string;
  titre?: string;
  contenu?: string;
  points_cles?: string[];
  description?: string;
  anime?: boolean;
  svg?: string;
  langage?: string;
  objectif?: string;
  code?: string;
  explication?: string;
  sortie_attendue?: string;
  complexite?: Record<string, unknown>;
  invariants_et_variant?: string[];
  colonnes?: string[];
  lignes?: string[][];
  frames?: unknown[];
  erreur_frequente?: string;
  pourquoi_faux?: string;
  correction?: string;
  enonce?: string;
  etapes?: string[];
  conclusion?: string;
  indices?: string[];
  correction_texte?: string;
  codes_correction?: { langage?: string; titre?: string; code?: string }[];
  complexite_exercice?: unknown;
};
type RawSection = { titre?: string; blocs?: RawBloc[] };
type RawChapitre = {
  titre?: string;
  resume?: string;
  objectifs?: string[];
  sections?: RawSection[];
};
type RawChapter = {
  metadata?: { titre?: string; sous_titre?: string };
  chapitres?: RawChapitre[];
  synthese_et_methode?: { checklist_copie_concours?: string[] };
  annexe_aide_memoire?: {
    recurrences_classiques?: Record<string, unknown>[];
    comparatif_tris_dc?: { colonnes?: string[]; lignes?: string[][] };
  };
  quiz_auto_evaluation?: { question?: string; reponse?: string }[];
};

const source = rawContent as unknown as RawChapter;

function metaText(parts: string[]): MathsRichBlock[] {
  return parts.length
    ? [{ type: "text", content: normInfo(parts.join("\n\n")) }]
    : [];
}

function typedBlocks(bloc: RawBloc): MathsRichBlock[] {
  switch (bloc.type) {
    case "theorie": {
      const parts: string[] = [];
      if (bloc.titre) parts.push(`**${bloc.titre}**`);
      if (bloc.contenu) parts.push(bloc.contenu);
      if (bloc.points_cles?.length)
        parts.push(bloc.points_cles.map((item) => `- ${item}`).join("\n"));
      return metaText(parts.map((part) => part));
    }
    case "demonstration": {
      const parts: string[] = [];
      if (bloc.enonce) parts.push(bloc.enonce);
      if (bloc.etapes?.length)
        parts.push(bloc.etapes.map((item, index) => `${index + 1}. ${item}`).join("\n\n"));
      if (bloc.conclusion) parts.push(bloc.conclusion);
      return [
        {
          type: "proof",
          target: bloc.titre ?? "Démonstration",
          content: normInfo(parts.join("\n\n")),
        },
      ];
    }
    case "code": {
      const out: MathsRichBlock[] = [];
      if (bloc.objectif) out.push({ type: "text", content: normInfo(bloc.objectif) });
      const code = codeBlock(bloc.titre, bloc.code, bloc.langage);
      if (code) out.push(code);
      const meta: string[] = [];
      if (bloc.complexite)
        for (const [key, value] of Object.entries(bloc.complexite))
          meta.push(`**${key.replace(/_/g, " ")}.** ${String(value)}`);
      if (bloc.invariants_et_variant?.length)
        meta.push(
          `**Invariants et variant.**\n\n${bloc.invariants_et_variant.map((item) => `- ${item}`).join("\n")}`,
        );
      if (bloc.explication) meta.push(bloc.explication);
      if (bloc.sortie_attendue)
        meta.push(`**Sortie attendue.** ${bloc.sortie_attendue}`);
      out.push(...metaText(meta));
      return out;
    }
    case "illustration_svg": {
      if (!bloc.svg) return [];
      return [
        bloc.svg.includes("<animate") || bloc.anime
          ? animationBlock(
              bloc.titre,
              bloc.description,
              bloc.svg.includes("<animate") ? bloc.svg : undefined,
            )
          : illustrationBlock(bloc.titre, bloc.description, bloc.svg),
      ];
    }
    case "diagramme_ascii": {
      const out: MathsRichBlock[] = [];
      const ascii = codeBlock(bloc.titre ?? "Diagramme", bloc.contenu, null);
      if (ascii) out.push(ascii);
      return out;
    }
    case "animation_etapes":
      return [
        animationBlock(
          bloc.titre,
          normInfo(frameCaption(bloc.frames) ?? bloc.description),
        ),
      ];
    case "tableau": {
      if (!bloc.colonnes?.length || !bloc.lignes?.length) return [];
      return [
        {
          type: "truth_table",
          title: bloc.titre,
          headers: bloc.colonnes.map((colonne) => normInfo(colonne) ?? ""),
          rows: bloc.lignes.map((row) =>
            row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
          ),
        },
      ];
    }
    case "piege_concours": {
      const parts = [
        bloc.erreur_frequente ? `**Erreur fréquente.** ${bloc.erreur_frequente}` : "",
        bloc.pourquoi_faux ? `**Pourquoi c’est faux.** ${bloc.pourquoi_faux}` : "",
        bloc.correction ? `**Correction.** ${bloc.correction}` : "",
      ].filter(Boolean);
      return [
        { type: "warning", title: bloc.titre, content: normInfo(parts.join("\n\n")) },
      ];
    }
    case "exercice": {
      const out: MathsRichBlock[] = [];
      const statement = [
        bloc.enonce,
        bloc.indices?.length
          ? `**Indices.**\n\n${bloc.indices.map((item) => `- ${item}`).join("\n")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n");
      out.push(
        exerciseBlock(undefined, statement || undefined, bloc.correction_texte, "Exercice"),
      );
      for (const correction of bloc.codes_correction ?? []) {
        const code = codeBlock(correction.titre, correction.code, correction.langage);
        if (code) out.push(code);
      }
      return out;
    }
    default: {
      const body = bloc.contenu ?? bloc.enonce ?? bloc.explication;
      return body ? [{ type: "text", content: normInfo(body) }] : [];
    }
  }
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre ?? `Chapitre ${chapitreIndex + 1}`),
    intro: normInfo(
      [
        chapitre.resume,
        chapitre.objectifs?.length
          ? `**Objectifs.**\n\n${chapitre.objectifs.map((item) => `- ${item}`).join("\n")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
    subsections: (chapitre.sections ?? []).map((section, sectionIndex) => ({
      id: `${chapitreIndex + 1}.${sectionIndex + 1}`,
      title: stripTitleNumber(section.titre ?? ""),
      blocks: (section.blocs ?? []).flatMap(typedBlocks),
    })),
  }),
);

const annexBlocks: MathsRichBlock[] = [];
if (source.synthese_et_methode?.checklist_copie_concours?.length)
  annexBlocks.push({
    type: "text",
    content: normInfo(
      `**Checklist copie de concours**\n\n${source.synthese_et_methode.checklist_copie_concours.map((item) => `- ${item}`).join("\n")}`,
    ),
  });
const recurrences = source.annexe_aide_memoire?.recurrences_classiques;
if (recurrences?.length) {
  const keys = Object.keys(recurrences[0]);
  annexBlocks.push({
    type: "truth_table",
    title: "Récurrences classiques",
    headers: keys.map((key) =>
      key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
    ),
    rows: recurrences.map((row) =>
      keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
    ),
  });
}
const trisDc = source.annexe_aide_memoire?.comparatif_tris_dc;
if (trisDc?.colonnes?.length && trisDc.lignes?.length)
  annexBlocks.push({
    type: "truth_table",
    title: "Comparatif des tris diviser-pour-régner",
    headers: trisDc.colonnes.map((colonne) => normInfo(colonne) ?? ""),
    rows: trisDc.lignes.map((row) =>
      row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
    ),
  });
for (const quiz of source.quiz_auto_evaluation ?? []) {
  annexBlocks.push(
    exerciseBlock(undefined, quiz.question, quiz.reponse, "Quiz"),
  );
}
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : synthèse, aide-mémoire et quiz",
    subsections: [
      { id: `${partIndex}.1`, title: "Méthode, récurrences et quiz", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_DECOMPOSITION_SOUS_PROBLEMES_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.titre, source.metadata?.sous_titre]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
