import rawContent from "./info-mp2i-recursivite-induction.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Récursivité et induction. » (informatique MP2I 2).
 *
 * Le JSON éditorial (`info-mp2i-recursivite-induction.json`) découpe le
 * cours en 7 sections (objectifs, théorie en sous-parties, définitions,
 * théorèmes, illustration, animation par trames, blocs de code OCaml/C
 * commentés, exercices rapides) ; les fiches de synthèse et les exercices
 * de synthèse forment la partie annexe. Chaque section devient une partie :
 * les points de théorie sont ses sous-parties, suivis des définitions, des
 * théorèmes, des codes commentés et des exercices rapides.
 */

type RawTheorie = { sous_titre?: string; contenu?: string };
type RawDefinition = { terme?: string; definition?: string };
type RawTheorem = { nom?: string; enonce?: string; preuve_esquisse?: string };
type RawIllustration = { titre?: string; caption?: string; svg?: string };
type RawAnimation = { titre?: string; description?: string; frames?: unknown[] };
type RawCode = {
  titre?: string;
  langage?: string;
  objectif?: string;
  code?: string;
  sortie_attendue?: string;
  complexite?: { temps?: string; espace_pile?: string; espace_tas?: string };
  pieges_et_remarques?: string[];
};
type RawSection = {
  titre?: string;
  objectifs?: string[];
  theorie?: RawTheorie[];
  definitions?: RawDefinition[];
  theoremes?: RawTheorem[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  code_blocks?: RawCode[];
  exercices_rapides?: { enonce?: string; indication?: string }[];
};
type RawChapter = {
  metadata?: { title?: string; subtitle?: string };
  notations_et_prerequis?: Record<string, unknown>;
  sections?: RawSection[];
  fiches_synthese?: {
    methodologie_preuve_recursif?: { titre?: string; detail?: string }[];
    comparatif_recursif_vs_iteratif?: Record<string, unknown>[];
    complexites_classiques?: { recurrence?: string; solution?: string; exemple?: string }[];
    erreurs_classiques_concours?: string[];
  };
  exercices_synthese_mp2i?: {
    titre?: string;
    enonce?: string;
    solution_code_lang?: string;
    solution_code?: string;
    preuve?: string;
    sortie_attendue?: string;
  }[];
};

const source = rawContent as unknown as RawChapter;

function mediaBlocks(section: RawSection): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const ill of section.illustrations ?? []) {
    if (!ill.svg) continue;
    out.push(
      ill.svg.includes("<animate")
        ? animationBlock(ill.titre, ill.caption, ill.svg)
        : illustrationBlock(ill.titre, ill.caption, ill.svg),
    );
  }
  for (const anim of section.animations ?? []) {
    out.push(
      animationBlock(
        anim.titre,
        normInfo(frameCaption(anim.frames) ?? anim.description),
      ),
    );
  }
  return out;
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    if (code.objectif) out.push({ type: "text", content: normInfo(code.objectif) });
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) out.push(block);
    const meta: string[] = [];
    if (code.complexite?.temps)
      meta.push(`**Complexité temporelle.** ${code.complexite.temps}`);
    if (code.complexite?.espace_pile)
      meta.push(`**Espace de pile.** ${code.complexite.espace_pile}`);
    if (code.complexite?.espace_tas)
      meta.push(`**Espace de tas.** ${code.complexite.espace_tas}`);
    if (code.sortie_attendue) meta.push(`**Sortie attendue.** ${code.sortie_attendue}`);
    if (code.pieges_et_remarques?.length)
      meta.push(
        `**Pièges et remarques.**\n\n${code.pieges_et_remarques.map((item) => `- ${item}`).join("\n")}`,
      );
    if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return out;
}

function subsectionsOf(section: RawSection, sectionIndex: number): MathsRichChapterContent["sections"][number]["subsections"] {
  const subsections: MathsRichChapterContent["sections"][number]["subsections"] = [];
  const push = (title: string, blocks: MathsRichBlock[]) => {
    if (!blocks.length) return;
    subsections.push({
      id: `${sectionIndex + 1}.${subsections.length + 1}`,
      title: stripTitleNumber(title),
      blocks,
    });
  };

  const theorie = section.theorie ?? [];
  theorie.forEach((item, itemIndex) => {
    const blocks: MathsRichBlock[] = item.contenu
      ? [{ type: "text", content: normInfo(item.contenu) }]
      : [];
    // Illustrations et animations de la section clôturent le dernier point de théorie.
    if (itemIndex === theorie.length - 1) blocks.push(...mediaBlocks(section));
    push(item.sous_titre ?? `Point ${itemIndex + 1}`, blocks);
  });
  if (!theorie.length) push(section.titre ?? "", mediaBlocks(section));

  if (section.definitions?.length) {
    push(
      "Définitions",
      section.definitions.map((definition) => ({
        type: "definition" as const,
        title: definition.terme,
        content: normInfo(definition.definition),
      })),
    );
  }

  if (section.theoremes?.length) {
    const blocks: MathsRichBlock[] = [];
    for (const theorem of section.theoremes) {
      blocks.push({
        type: "theorem",
        title: theorem.nom,
        content: normInfo(theorem.enonce),
      });
      if (theorem.preuve_esquisse)
        blocks.push({
          type: "proof",
          target: theorem.nom ?? "Théorème",
          content: normInfo(theorem.preuve_esquisse),
        });
    }
    push("Théorèmes et preuves", blocks);
  }

  push("Codes commentés", codeBlocks(section.code_blocks));

  if (section.exercices_rapides?.length) {
    push(
      "Exercices rapides",
      section.exercices_rapides.map((exo) =>
        exerciseBlock(undefined, exo.enonce, exo.indication, "Exercice"),
      ),
    );
  }

  return subsections;
}

const sections: MathsRichChapterContent["sections"] = (source.sections ?? []).map(
  (section, sectionIndex) => ({
    id: String(sectionIndex + 1),
    title: stripTitleNumber(section.titre ?? `Section ${sectionIndex + 1}`),
    intro: section.objectifs?.length
      ? normInfo(
          `**Objectifs de la partie**\n\n${section.objectifs.map((item) => `- ${item}`).join("\n")}`,
        )
      : undefined,
    subsections: subsectionsOf(section, sectionIndex),
  }),
);

const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] = [];
if (source.notations_et_prerequis) {
  annexSubsections.push({
    id: "0.1",
    title: "Notations et prérequis",
    blocks: [
      {
        type: "text",
        content: normInfo(labelledDictText(source.notations_et_prerequis)),
      },
    ],
  });
}

const fiches = source.fiches_synthese;
const ficheBlocks: MathsRichBlock[] = [];
if (fiches?.methodologie_preuve_recursif?.length)
  ficheBlocks.push({
    type: "text",
    content: normInfo(
      `**Méthodologie de preuve d’un programme récursif**\n\n${fiches.methodologie_preuve_recursif
        .map((item, index) => `${index + 1}. **${item.titre ?? ""}** — ${item.detail ?? ""}`)
        .join("\n\n")}`,
    ),
  });
if (fiches?.comparatif_recursif_vs_iteratif?.length) {
  const rows = fiches.comparatif_recursif_vs_iteratif;
  const keys = Object.keys(rows[0]);
  const labels: Record<string, string> = {
    critere: "Critère",
    non_terminal: "Récursif non terminal",
    terminal_ocaml: "Terminal OCaml",
    iteratif_c: "Itératif C",
  };
  ficheBlocks.push({
    type: "truth_table",
    title: "Récursif vs itératif",
    headers: keys.map((key) => labels[key] ?? key),
    rows: rows.map((row) => keys.map((key) => normInfo(String(row[key] ?? "")) ?? "")),
  });
}
if (fiches?.complexites_classiques?.length)
  ficheBlocks.push({
    type: "truth_table",
    title: "Complexités classiques",
    headers: ["Récurrence", "Solution", "Exemple"],
    rows: fiches.complexites_classiques.map((row) => [
      normInfo(row.recurrence ?? "") ?? "",
      normInfo(row.solution ?? "") ?? "",
      normInfo(row.exemple ?? "") ?? "",
    ]),
  });
if (fiches?.erreurs_classiques_concours?.length)
  ficheBlocks.push({
    type: "warning",
    title: "Erreurs classiques de concours",
    items: fiches.erreurs_classiques_concours.map((item) => normInfo(item) ?? item),
  });
if (ficheBlocks.length)
  annexSubsections.push({ id: "0.2", title: "Fiches de synthèse", blocks: ficheBlocks });

const exoBlocks: MathsRichBlock[] = [];
for (const exo of source.exercices_synthese_mp2i ?? []) {
  exoBlocks.push(exerciseBlock(exo.titre, exo.enonce, undefined, "Exercice de synthèse"));
  const solution = codeBlock("Solution", exo.solution_code, exo.solution_code_lang);
  if (solution) exoBlocks.push(solution);
  const meta: string[] = [];
  if (exo.preuve) meta.push(`**Preuve.** ${exo.preuve}`);
  if (exo.sortie_attendue) meta.push(`**Sortie attendue.** ${exo.sortie_attendue}`);
  if (meta.length) exoBlocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
}
if (exoBlocks.length)
  annexSubsections.push({ id: "0.3", title: "Exercices de synthèse MP2I", blocks: exoBlocks });

if (annexSubsections.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : notations, synthèses et exercices",
    subsections: annexSubsections.map((subsection, index) => ({
      ...subsection,
      id: `${partIndex}.${index + 1}`,
    })),
  });
}

export const INFO_MP2I_RECURSIVITE_INDUCTION_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.title, source.metadata?.subtitle]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
