import rawContent from "./info-mp2i-fichiers-io.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Gestion des fichiers et entrées-sorties. » (informatique MP2I 5.2).
 *
 * Le JSON éditorial (`info-mp2i-fichiers-io.json`) découpe le cours en
 * 7 chapitres d’une section chacun (explications, définitions clés,
 * tableaux, illustrations SVG, blocs de code C/OCaml, pièges) ; les
 * exercices corrigés, l’aide-mémoire et le quiz d’auto-évaluation forment
 * la partie annexe. Chaque chapitre devient une partie à une sous-partie ;
 * le code est conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  description?: string;
  code?: string;
  compilation?: string;
  entree_exemple?: string;
  sortie_attendue?: string;
  points_cles?: string[];
};
type RawIllustration = { titre?: string; legende?: string; type?: string; svg?: string };
type RawTable = { titre?: string; colonnes?: string[]; lignes?: string[][] };
type RawDefinition = { terme?: string; definition?: string };
type RawSection = {
  titre?: string;
  explications?: string[];
  definitions_cles?: RawDefinition[];
  tableaux?: RawTable[];
  illustrations?: RawIllustration[];
  blocs_code?: RawCode[];
  pieges_classiques?: string[];
};
type RawChapitre = {
  titre?: string;
  resume?: string;
  sections?: RawSection[];
};
type RawExercice = {
  titre?: string;
  difficulte?: string;
  enonce?: string;
  indices?: string[];
  code_solution?: { langage?: string; code?: string };
  complexite?: { temps?: string; espace?: string };
  commentaires?: string[];
};
type RawChapter = {
  metadata?: { titre?: string; sous_titre?: string };
  chapitres?: RawChapitre[];
  exercices_corriges?: RawExercice[];
  aide_memoire?: {
    tableau_modes_fopen?: { mode?: string; effet?: string }[];
    fonctions_c_stdio?: { signature?: string; retour_erreur?: string }[];
    fonctions_ocaml_io?: { fonction?: string; note?: string }[];
    checklist_secu_et_memoire?: string[];
  };
  quiz_auto_evaluation?: {
    question?: string;
    code_contexte?: string;
    choix?: string[];
    reponse_index?: number;
    explication?: string;
  }[];
};

const source = rawContent as unknown as RawChapter;

function tableBlocks(table: RawTable): MathsRichBlock[] {
  if (!table.colonnes?.length || !table.lignes?.length) return [];
  return [
    {
      type: "truth_table",
      title: table.titre,
      headers: table.colonnes.map((colonne) => normInfo(colonne) ?? ""),
      rows: table.lignes.map((row) =>
        row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
      ),
    },
  ];
}

function mediaBlocks(illustrations: RawIllustration[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const ill of illustrations ?? []) {
    if (!ill.svg) continue;
    out.push(
      ill.svg.includes("<animate")
        ? animationBlock(ill.titre, ill.legende, ill.svg)
        : illustrationBlock(ill.titre, ill.legende, ill.svg),
    );
  }
  return out;
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    if (code.description) out.push({ type: "text", content: normInfo(code.description) });
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) out.push(block);
    const meta: string[] = [];
    if (code.compilation) meta.push(`**Compilation.** ${code.compilation}`);
    if (code.entree_exemple) meta.push(`**Entrée d’exemple.** ${code.entree_exemple}`);
    if (code.sortie_attendue) meta.push(`**Sortie attendue.** ${code.sortie_attendue}`);
    if (code.points_cles?.length)
      meta.push(
        `**Points clés.**\n\n${code.points_cles.map((item) => `- ${item}`).join("\n")}`,
      );
    if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return out;
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const explication of section.explications ?? []) {
    blocks.push({ type: "text", content: normInfo(explication) });
  }
  for (const definition of section.definitions_cles ?? []) {
    blocks.push({
      type: "definition",
      title: definition.terme,
      content: normInfo(definition.definition),
    });
  }
  for (const table of section.tableaux ?? []) blocks.push(...tableBlocks(table));
  blocks.push(...mediaBlocks(section.illustrations));
  blocks.push(...codeBlocks(section.blocs_code));
  if (section.pieges_classiques?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges classiques",
      items: section.pieges_classiques.map((item) => normInfo(item) ?? item),
    });
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre ?? `Chapitre ${chapitreIndex + 1}`),
    intro: normInfo(chapitre.resume),
    subsections: (chapitre.sections ?? []).map((section, sectionIndex) => ({
      id: `${chapitreIndex + 1}.${sectionIndex + 1}`,
      title: stripTitleNumber(section.titre ?? ""),
      blocks: sectionBlocks(section),
    })),
  }),
);

const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] = [];

const aideMemoireBlocks: MathsRichBlock[] = [];
if (source.aide_memoire?.tableau_modes_fopen?.length)
  aideMemoireBlocks.push({
    type: "truth_table",
    title: "Modes d’ouverture fopen",
    headers: ["Mode", "Effet"],
    rows: source.aide_memoire.tableau_modes_fopen.map((row) => [
      normInfo(row.mode ?? "") ?? "",
      normInfo(row.effet ?? "") ?? "",
    ]),
  });
if (source.aide_memoire?.fonctions_c_stdio?.length)
  aideMemoireBlocks.push({
    type: "truth_table",
    title: "Fonctions C de stdio.h",
    headers: ["Signature", "Retour en cas d’erreur"],
    rows: source.aide_memoire.fonctions_c_stdio.map((row) => [
      normInfo(row.signature ?? "") ?? "",
      normInfo(row.retour_erreur ?? "") ?? "",
    ]),
  });
if (source.aide_memoire?.fonctions_ocaml_io?.length)
  aideMemoireBlocks.push({
    type: "truth_table",
    title: "Fonctions OCaml d’entrée-sortie",
    headers: ["Fonction", "Note"],
    rows: source.aide_memoire.fonctions_ocaml_io.map((row) => [
      normInfo(row.fonction ?? "") ?? "",
      normInfo(row.note ?? "") ?? "",
    ]),
  });
if (source.aide_memoire?.checklist_secu_et_memoire?.length)
  aideMemoireBlocks.push({
    type: "text",
    content: normInfo(
      `**Checklist sécurité et mémoire**\n\n${source.aide_memoire.checklist_secu_et_memoire.map((item) => `- ${item}`).join("\n")}`,
    ),
  });
if (aideMemoireBlocks.length)
  annexSubsections.push({ id: "0.1", title: "Aide-mémoire", blocks: aideMemoireBlocks });

const exoBlocks: MathsRichBlock[] = [];
for (const exo of source.exercices_corriges ?? []) {
  const statement = [
    exo.enonce,
    exo.indices?.length
      ? `**Indices.**\n\n${exo.indices.map((item) => `- ${item}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  exoBlocks.push(
    exerciseBlock(exo.titre, statement || undefined, undefined, "Exercice corrigé"),
  );
  const solution = codeBlock(
    "Solution",
    exo.code_solution?.code,
    exo.code_solution?.langage ?? "c",
  );
  if (solution) exoBlocks.push(solution);
  const meta: string[] = [];
  if (exo.complexite?.temps) meta.push(`**Complexité temporelle.** ${exo.complexite.temps}`);
  if (exo.complexite?.espace) meta.push(`**Complexité spatiale.** ${exo.complexite.espace}`);
  if (exo.commentaires?.length)
    meta.push(
      `**Commentaires.**\n\n${exo.commentaires.map((item) => `- ${item}`).join("\n")}`,
    );
  if (meta.length) exoBlocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
}
if (exoBlocks.length)
  annexSubsections.push({ id: "0.2", title: "Exercices corrigés", blocks: exoBlocks });

const quizBlocks: MathsRichBlock[] = [];
for (const quiz of source.quiz_auto_evaluation ?? []) {
  const contexte = codeBlock("Extrait de code", quiz.code_contexte, "c");
  if (contexte) quizBlocks.push(contexte);
  const correct = quiz.choix?.[quiz.reponse_index ?? -1];
  quizBlocks.push(
    exerciseBlock(
      undefined,
      [quiz.question, ...(quiz.choix ?? []).map((choix) => `- ${choix}`)].join("\n\n"),
      correct
        ? `**Bonne réponse :** ${correct}\n\n${quiz.explication ?? ""}`
        : quiz.explication,
      "Quiz",
    ),
  );
}
if (quizBlocks.length)
  annexSubsections.push({ id: "0.3", title: "Quiz d’auto-évaluation", blocks: quizBlocks });

if (annexSubsections.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : aide-mémoire, exercices et quiz",
    subsections: annexSubsections.map((subsection, index) => ({
      ...subsection,
      id: `${partIndex}.${index + 1}`,
    })),
  });
}

export const INFO_MP2I_FICHIERS_IO_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.titre, source.metadata?.sous_titre]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
