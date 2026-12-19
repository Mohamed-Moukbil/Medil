import rawContent from "./info-mp2i-validation-tests.json";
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
 * Chapitre « Validation, test. » (informatique MP2I 1.3).
 *
 * Le JSON éditorial (`info-mp2i-validation-tests.json`) découpe le cours en
 * 5 chapitres (introduction, sections numérotées, blocs de code C/OCaml,
 * illustrations, animations, points clés, pièges) ; les exercices corrigés,
 * l’étude de cas complète et les fiches mémo forment la partie annexe.
 * Chaque chapitre devient une partie, chaque section une sous-partie
 * (les blocs de code, médias et points clés clôturent la dernière section) ;
 * le code est conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  compilation_ou_execution?: string;
  code?: string;
  sortie_attendue?: string;
  points_cles?: string[];
};
type RawIllustration = { titre?: string; svg?: string; ascii?: string };
type RawAnimation = { titre?: string; svg_anime?: string; animation_keyframes?: unknown[] };
type RawSection = { titre?: string; contenu?: string };
type RawChapitre = {
  titre?: string;
  introduction?: string;
  sections?: RawSection[];
  blocs_de_code?: RawCode[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  points_cles?: string[];
  pieges_classiques?: string[];
};
type RawChapter = {
  metadata?: { titre?: string; sous_titre?: string };
  chapitres?: RawChapitre[];
  exercices_corriges?: {
    titre?: string;
    enonce?: string;
    langage?: string;
    code_solution?: string;
    sortie_attendue?: string;
    explication?: string;
  }[];
  etude_de_cas_complete?: {
    titre?: string;
    description?: string;
    langage?: string;
    compilation_ou_execution?: string;
    code?: string;
    sortie_attendue?: string;
  };
  fiches_memo?: {
    checklist_validation_concours_tp?: string[];
    options_gcc_recommandees?: { flag?: string; role?: string }[];
    commandes_gdb_essentielles?: { commande?: string; role?: string }[];
    valeurs_limites_par_type?: { type?: string; valeurs_a_tester?: string }[];
  };
};

const source = rawContent as unknown as RawChapter;

function mediaBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const ill of chapitre.illustrations ?? []) {
    if (ill.svg) {
      out.push(
        ill.svg.includes("<animate")
          ? animationBlock(ill.titre, undefined, ill.svg)
          : illustrationBlock(ill.titre, undefined, ill.svg),
      );
    } else if (ill.ascii) {
      const block = codeBlock(ill.titre ?? "Schéma", ill.ascii, null);
      if (block) out.push(block);
    }
  }
  for (const anim of chapitre.animations ?? []) {
    if (anim.svg_anime?.includes("<animate")) {
      out.push(animationBlock(anim.titre, undefined, anim.svg_anime));
    } else if (anim.svg_anime) {
      out.push(illustrationBlock(anim.titre, undefined, anim.svg_anime));
    } else {
      out.push(
        animationBlock(anim.titre, normInfo(frameCaption(anim.animation_keyframes))),
      );
    }
  }
  return out;
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) out.push(block);
    const meta: string[] = [];
    if (code.compilation_ou_execution)
      meta.push(`**Compilation / exécution.** ${code.compilation_ou_execution}`);
    if (code.sortie_attendue) meta.push(`**Sortie attendue.** ${code.sortie_attendue}`);
    if (code.points_cles?.length)
      meta.push(
        `**Points clés.**\n\n${code.points_cles.map((item) => `- ${item}`).join("\n")}`,
      );
    if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return out;
}

function chapitreSubsections(
  chapitre: RawChapitre,
  chapitreIndex: number,
): MathsRichChapterContent["sections"][number]["subsections"] {
  const subsections: MathsRichChapterContent["sections"][number]["subsections"] = [];
  const sections = chapitre.sections ?? [];
  sections.forEach((section, sectionIndex) => {
    const blocks: MathsRichBlock[] = section.contenu
      ? [{ type: "text", content: normInfo(section.contenu) }]
      : [];
    if (sectionIndex === sections.length - 1) {
      blocks.push(...codeBlocks(chapitre.blocs_de_code));
      blocks.push(...mediaBlocks(chapitre));
      if (chapitre.points_cles?.length)
        blocks.push({
          type: "text",
          content: normInfo(
            `**Points clés**\n\n${chapitre.points_cles.map((item) => `- ${item}`).join("\n")}`,
          ),
        });
      if (chapitre.pieges_classiques?.length)
        blocks.push({
          type: "warning",
          title: "Pièges classiques",
          items: chapitre.pieges_classiques.map((item) => normInfo(item) ?? item),
        });
    }
    subsections.push({
      id: `${chapitreIndex + 1}.${sectionIndex + 1}`,
      title: stripTitleNumber(section.titre ?? ""),
      blocks,
    });
  });
  return subsections;
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre ?? `Chapitre ${chapitreIndex + 1}`),
    intro: normInfo(chapitre.introduction),
    subsections: chapitreSubsections(chapitre, chapitreIndex),
  }),
);

const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] = [];

const exoBlocks: MathsRichBlock[] = [];
for (const exo of source.exercices_corriges ?? []) {
  exoBlocks.push(exerciseBlock(exo.titre, exo.enonce, undefined, "Exercice corrigé"));
  const solution = codeBlock("Solution", exo.code_solution, exo.langage);
  if (solution) exoBlocks.push(solution);
  const meta: string[] = [];
  if (exo.sortie_attendue) meta.push(`**Sortie attendue.** ${exo.sortie_attendue}`);
  if (exo.explication) meta.push(exo.explication);
  if (meta.length) exoBlocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
}
if (exoBlocks.length)
  annexSubsections.push({ id: "0.1", title: "Exercices corrigés", blocks: exoBlocks });

const etude = source.etude_de_cas_complete;
if (etude) {
  const blocks: MathsRichBlock[] = [];
  if (etude.description) blocks.push({ type: "text", content: normInfo(etude.description) });
  const code = codeBlock(etude.titre, etude.code, etude.langage);
  if (code) blocks.push(code);
  const meta: string[] = [];
  if (etude.compilation_ou_execution)
    meta.push(`**Compilation / exécution.** ${etude.compilation_ou_execution}`);
  if (etude.sortie_attendue) meta.push(`**Sortie attendue.** ${etude.sortie_attendue}`);
  if (meta.length) blocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  if (blocks.length)
    annexSubsections.push({ id: "0.2", title: "Étude de cas complète", blocks });
}

const fiches = source.fiches_memo;
const ficheBlocks: MathsRichBlock[] = [];
if (fiches?.checklist_validation_concours_tp?.length)
  ficheBlocks.push({
    type: "text",
    content: normInfo(
      `**Checklist de validation (concours / TP)**\n\n${fiches.checklist_validation_concours_tp.map((item) => `- ${item}`).join("\n")}`,
    ),
  });
if (fiches?.options_gcc_recommandees?.length)
  ficheBlocks.push({
    type: "truth_table",
    title: "Options gcc recommandées",
    headers: ["Option", "Rôle"],
    rows: fiches.options_gcc_recommandees.map((row) => [
      normInfo(row.flag ?? "") ?? "",
      normInfo(row.role ?? "") ?? "",
    ]),
  });
if (fiches?.commandes_gdb_essentielles?.length)
  ficheBlocks.push({
    type: "truth_table",
    title: "Commandes gdb essentielles",
    headers: ["Commande", "Rôle"],
    rows: fiches.commandes_gdb_essentielles.map((row) => [
      normInfo(row.commande ?? "") ?? "",
      normInfo(row.role ?? "") ?? "",
    ]),
  });
if (fiches?.valeurs_limites_par_type?.length)
  ficheBlocks.push({
    type: "truth_table",
    title: "Valeurs limites par type",
    headers: ["Type", "Valeurs à tester"],
    rows: fiches.valeurs_limites_par_type.map((row) => [
      normInfo(row.type ?? "") ?? "",
      normInfo(row.valeurs_a_tester ?? "") ?? "",
    ]),
  });
if (ficheBlocks.length)
  annexSubsections.push({ id: "0.3", title: "Fiches mémo", blocks: ficheBlocks });

if (annexSubsections.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : exercices, étude de cas et fiches mémo",
    subsections: annexSubsections.map((subsection, index) => ({
      ...subsection,
      id: `${partIndex}.${index + 1}`,
    })),
  });
}

export const INFO_MP2I_VALIDATION_TESTS_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.titre, source.metadata?.sous_titre]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
