import rawContent from "./info-mp2i-gestion-memoire.json";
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
 * Chapitre « Gestion de la mémoire d’un programme. » (informatique MP2I 5.1).
 *
 * Le JSON éditorial (`info-mp2i-gestion-memoire.json`) découpe le cours en
 * 8 chapitres de sections (contenu, tableau éventuel, illustrations SVG
 * animées ou statiques, blocs de code C annotés) ; la comparaison C/OCaml,
 * les exercices corrigés, la checklist anti-bugs, la cheatsheet de commandes
 * et le QCM de révision forment la partie annexe. Chaque chapitre devient
 * une partie, chaque section une sous-partie ; le code est conservé
 * verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  description?: string;
  code?: string;
  commande_compilation?: string;
  sortie_attendue?: string;
  points_cles?: string[];
};
type RawIllustration = {
  titre?: string;
  caption?: string;
  type?: string;
  animated?: boolean;
  svg?: string;
  ascii_fallback?: string;
};
type RawTable = { titre?: string; colonnes?: string[]; lignes?: string[][] };
type RawSection = {
  titre?: string;
  contenu_cours?: string;
  tableau?: RawTable;
  illustrations?: RawIllustration[];
  blocs_de_code?: RawCode[];
};
type RawChapitre = {
  titre?: string;
  resume?: string;
  sections?: RawSection[];
};
type RawExercice = {
  titre?: string;
  enonce?: string;
  code_enonce?: RawCode;
  code_correction?: RawCode;
  explication?: string;
  sortie_attendue?: string;
};
type RawChapter = {
  metadata?: { titre?: string; sous_titre?: string };
  chapitres?: RawChapitre[];
  comparaison_c_ocaml?: RawTable;
  exercices_corriges?: RawExercice[];
  checklist_anti_bugs?: string[];
  cheatsheet_commandes?: { outil?: string; commande?: string }[];
  qcm_revision?: {
    question?: string;
    choix?: string[];
    reponse_index?: number;
    explication?: string;
  }[];
};

const source = rawContent as unknown as RawChapter;

function tableBlocks(table: RawTable | undefined): MathsRichBlock[] {
  if (!table?.colonnes?.length || !table.lignes?.length) return [];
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
    if (ill.svg) {
      out.push(
        ill.svg.includes("<animate")
          ? animationBlock(ill.titre, ill.caption, ill.svg)
          : illustrationBlock(ill.titre, ill.caption, ill.svg),
      );
    } else if (ill.ascii_fallback) {
      const block = codeBlock(ill.titre ?? "Schéma", ill.ascii_fallback, null);
      if (block) out.push(block);
    }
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
    if (code.commande_compilation)
      meta.push(`**Compilation.** ${code.commande_compilation}`);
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
  if (section.contenu_cours)
    blocks.push({ type: "text", content: normInfo(section.contenu_cours) });
  blocks.push(...tableBlocks(section.tableau));
  blocks.push(...mediaBlocks(section.illustrations));
  blocks.push(...codeBlocks(section.blocs_de_code));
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
const comparaisonBlocks = tableBlocks(source.comparaison_c_ocaml);
if (comparaisonBlocks.length)
  annexSubsections.push({
    id: "0.1",
    title: "Comparaison C vs OCaml",
    blocks: comparaisonBlocks,
  });

const exoBlocks: MathsRichBlock[] = [];
for (const exo of source.exercices_corriges ?? []) {
  // Traces de pointeurs en prose (`**pp`, `*p = ...`) : astérisques
  // typographiques pour ne déclencher ni gras ni italique Markdown.
  const explication = exo.explication
    ?.replace(/\*\*/g, "∗∗")
    .replace(/\*/g, "∗");
  exoBlocks.push(
    exerciseBlock(exo.titre, exo.enonce, explication, "Exercice corrigé"),
  );
  const enonce = codeBlock(
    exo.code_enonce?.titre ?? "Code de l’énoncé",
    exo.code_enonce?.code,
    exo.code_enonce?.langage ?? "c",
  );
  if (enonce) exoBlocks.push(enonce);
  const correction = codeBlock(
    exo.code_correction?.titre ?? "Correction",
    exo.code_correction?.code,
    exo.code_correction?.langage ?? "c",
  );
  if (correction) exoBlocks.push(correction);
  const meta: string[] = [];
  if (exo.code_correction?.commande_compilation)
    meta.push(`**Compilation.** ${exo.code_correction.commande_compilation}`);
  if (exo.code_correction?.sortie_attendue)
    meta.push(`**Sortie attendue.** ${exo.code_correction.sortie_attendue}`);
  if (exo.sortie_attendue && exo.sortie_attendue !== exo.code_correction?.sortie_attendue)
    meta.push(`**Sortie attendue.** ${exo.sortie_attendue}`);
  if (exo.code_correction?.points_cles?.length)
    meta.push(
      `**Points clés.**\n\n${exo.code_correction.points_cles.map((item) => `- ${item}`).join("\n")}`,
    );
  if (meta.length) exoBlocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
}
if (exoBlocks.length)
  annexSubsections.push({
    id: "0.2",
    title: "Exercices corrigés",
    blocks: exoBlocks,
  });

const checklistBlocks: MathsRichBlock[] = [];
if (source.checklist_anti_bugs?.length)
  checklistBlocks.push({
    type: "text",
    content: normInfo(
      `**Checklist anti-bugs**\n\n${source.checklist_anti_bugs.map((item) => `- ${item}`).join("\n")}`,
    ),
  });
if (source.cheatsheet_commandes?.length)
  checklistBlocks.push({
    type: "truth_table",
    title: "Cheatsheet des commandes",
    headers: ["Outil", "Commande"],
    rows: source.cheatsheet_commandes.map((row) => [
      normInfo(row.outil ?? "") ?? "",
      normInfo(row.commande ?? "") ?? "",
    ]),
  });
if (checklistBlocks.length)
  annexSubsections.push({
    id: "0.3",
    title: "Checklist anti-bugs et commandes",
    blocks: checklistBlocks,
  });

const qcmBlocks: MathsRichBlock[] = (source.qcm_revision ?? []).map((qcm) => {
  const correct = qcm.choix?.[qcm.reponse_index ?? -1];
  return exerciseBlock(
    undefined,
    [qcm.question, ...(qcm.choix ?? []).map((choix) => `- ${choix}`)].join("\n\n"),
    correct
      ? `**Bonne réponse :** ${correct}\n\n${qcm.explication ?? ""}`
      : qcm.explication,
    "QCM",
  );
});
if (qcmBlocks.length)
  annexSubsections.push({ id: "0.4", title: "QCM de révision", blocks: qcmBlocks });

if (annexSubsections.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : comparaison, exercices, checklist et QCM",
    subsections: annexSubsections.map((subsection, index) => ({
      ...subsection,
      id: `${partIndex}.${index + 1}`,
    })),
  });
}

export const INFO_MP2I_GESTION_MEMOIRE_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.titre, source.metadata?.sous_titre]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
