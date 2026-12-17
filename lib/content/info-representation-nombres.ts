import rawContent from "./info-representation-nombres.json";
import { displayFormula, objectivesIntro } from "./physique-rich-helpers";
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
 * Chapitre « Représentation des nombres. » (informatique tronc commun 2.2).
 *
 * Le JSON éditorial (`info-representation-nombres.json`) découpe le cours
 * en 6 chapitres (`resume_executif`, `notions_cles`, une section avec
 * formules LaTeX, exemples, points d’attention et blocs de code,
 * illustrations SVG avec schéma ASCII, animations SMIL, exercices
 * corrigés) ; le TP de synthèse, le QCM d’auto-évaluation et la fiche de
 * révision rapide forment les parties annexes. Chaque chapitre devient
 * une partie à une sous-partie ; les formules sont rendues en display
 * LaTeX et le code Python est conservé verbatim.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  description?: string;
  complexite?: Record<string, unknown> | string;
  code?: string;
  sortie_attendue?: string;
};
type RawSection = {
  titre?: string;
  contenu_cours?: string;
  formules_latex?: string[];
  exemples_commentes?: string[];
  points_attention?: string[];
  blocs_code?: RawCode[];
};
type RawIllustration = {
  titre?: string;
  legende?: string;
  svg?: string;
  representation_ascii?: string;
};
type RawAnimation = {
  titre?: string;
  description?: string;
  svg_anime?: string;
};
type RawChapitre = {
  titre: string;
  resume_executif?: string;
  notions_cles?: string[];
  sections?: RawSection[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  exercices_corriges?: { titre?: string; enonce?: string; indice?: string; correction?: string }[];
};
type RawTp = {
  titre?: string;
  enonce?: string;
  blocs_code?: RawCode[];
};
type RawQcm = {
  question?: string;
  choix?: string[];
  reponse_index?: number;
  explication?: string;
};
type RawChapter = {
  chapitres: RawChapitre[];
  tp_synthese?: RawTp[];
  qcm_auto_evaluation?: RawQcm[];
  fiche_revision_rapide?: {
    tableaux_valeurs?: Record<string, unknown>;
    formules_indispensables?: string[];
    pieges_classiques_colle_ds?: string[];
    fonctions_python_a_connaitre?: string[];
  };
};

const source = rawContent as unknown as RawChapter;

function codeEntries(codes: RawCode[] | undefined): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const code of codes ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    if (code.complexite) {
      blocks.push({
        type: "remark",
        title: "Complexité",
        content: normInfo(
          typeof code.complexite === "string"
            ? code.complexite
            : labelledDictText(code.complexite),
        ),
      });
    }
    if (code.sortie_attendue) {
      blocks.push({
        type: "remark",
        title: "Sortie attendue",
        content: normInfo(code.sortie_attendue),
      });
    }
  }
  return blocks;
}

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (chapitre.notions_cles?.length) {
    blocks.push({
      type: "method",
      title: "Notions clés",
      content: normInfo(bullets(chapitre.notions_cles)),
    });
  }

  for (const section of chapitre.sections ?? []) {
    blocks.push({ type: "text", content: normInfo(section.contenu_cours) });
    if (section.formules_latex?.length) {
      blocks.push({
        type: "method",
        title: "Formules",
        content: normInfo(section.formules_latex.map(displayFormula).join("\n\n")),
      });
    }
    for (const exemple of section.exemples_commentes ?? []) {
      blocks.push({ type: "example", content: normInfo(exemple) });
    }
    if (section.points_attention?.length) {
      blocks.push({
        type: "warning",
        title: "Points d’attention",
        content: normInfo(bullets(section.points_attention)),
      });
    }
    blocks.push(...codeEntries(section.blocs_code));
  }

  for (const exercice of chapitre.exercices_corriges ?? []) {
    blocks.push(
      exerciseBlock(exercice.titre, exercice.enonce, exercice.correction, "Exercice corrigé"),
    );
    if (exercice.indice) {
      blocks.push({
        type: "remark",
        title: "Indice",
        content: normInfo(exercice.indice),
      });
    }
  }

  for (const media of chapitre.illustrations ?? []) {
    if (media.svg) {
      blocks.push(illustrationBlock(media.titre, media.legende, media.svg));
    }
    const ascii = codeBlock("Schéma ASCII", media.representation_ascii, null);
    if (ascii) blocks.push(ascii);
  }

  for (const media of chapitre.animations ?? []) {
    blocks.push(
      animationBlock(media.titre, normInfo(media.description), media.svg_anime),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre),
    intro: normInfo(chapitre.resume_executif),
    subsections: [
      {
        id: `${chapitreIndex + 1}.1`,
        title: stripTitleNumber(chapitre.titre),
        blocks: chapitreBlocks(chapitre),
      },
    ],
  }),
);

if (source.tp_synthese?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "TP de synthèse",
    subsections: source.tp_synthese.map((tp, index) => {
      const blocks: MathsRichBlock[] = [];
      if (tp.enonce) blocks.push({ type: "text", content: normInfo(tp.enonce) });
      blocks.push(...codeEntries(tp.blocs_code));
      return {
        id: `${partIndex}.${index + 1}`,
        title: stripTitleNumber(tp.titre ?? `TP ${index + 1}`),
        blocks,
      };
    }),
  });
}

if (source.qcm_auto_evaluation?.length) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [];
  for (const [index, question] of source.qcm_auto_evaluation.entries()) {
    blocks.push({
      type: "text",
      content: normInfo(
        `**Question ${index + 1}.** ${question.question ?? ""}\n\n${bullets(question.choix ?? [])}`,
      ),
    });
    const reponse =
      question.reponse_index !== undefined
        ? question.choix?.[question.reponse_index]
        : undefined;
    if (reponse || question.explication) {
      blocks.push({
        type: "remark",
        title: "Réponse",
        content: normInfo(
          [reponse ? `**${reponse}**` : "", question.explication ?? ""]
            .filter(Boolean)
            .join("\n\n"),
        ),
      });
    }
  }
  sections.push({
    id: String(partIndex),
    title: "QCM d’auto-évaluation",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "QCM d’auto-évaluation",
        blocks,
      },
    ],
  });
}

const fiche = source.fiche_revision_rapide;
if (fiche) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [];
  for (const [nom, tableau] of Object.entries(fiche.tableaux_valeurs ?? {})) {
    const titreTableau = nom
      .replace(/_/g, " ")
      .replace(/^./, (c) => c.toUpperCase());
    if (Array.isArray(tableau) && tableau.length && typeof tableau[0] === "object") {
      const rows = tableau as Record<string, unknown>[];
      const keys = Object.keys(rows[0]);
      blocks.push({
        type: "truth_table",
        title: titreTableau,
        headers: keys.map((key) =>
          key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        ),
        rows: rows.map((row) =>
          keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
        ),
      });
    } else if (tableau && typeof tableau === "object") {
      const entries = Object.entries(tableau as Record<string, unknown>);
      blocks.push({
        type: "truth_table",
        title: titreTableau,
        headers: ["Clé", "Valeur"],
        rows: entries.map(([cle, valeur]) => [
          normInfo(String(cle)) ?? "",
          normInfo(String(valeur)) ?? "",
        ]),
      });
    }
  }
  if (fiche.formules_indispensables?.length) {
    blocks.push({
      type: "method",
      title: "Formules indispensables",
      content: normInfo(bullets(fiche.formules_indispensables)),
    });
  }
  if (fiche.pieges_classiques_colle_ds?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges classiques (colle / DS)",
      content: normInfo(bullets(fiche.pieges_classiques_colle_ds)),
    });
  }
  if (fiche.fonctions_python_a_connaitre?.length) {
    blocks.push({
      type: "method",
      title: "Fonctions Python à connaître",
      content: normInfo(bullets(fiche.fonctions_python_a_connaitre)),
    });
  }
  if (blocks.length) {
    sections.push({
      id: String(partIndex),
      title: "Fiche de révision rapide",
      intro: objectivesIntro(undefined, "Tableaux de valeurs, formules indispensables, pièges classiques et fonctions Python à connaître."),
      subsections: [
        {
          id: `${partIndex}.1`,
          title: "Fiche de révision rapide",
          blocks,
        },
      ],
    });
  }
}

export const INFO_REPRESENTATION_NOMBRES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
