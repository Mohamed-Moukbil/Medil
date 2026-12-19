import rawContent from "./info-mp2i-bases-de-donnees.json";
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
 * Chapitre « Bases de données. » (informatique MP2I 7).
 *
 * Le JSON éditorial (`info-mp2i-bases-de-donnees.json`) découpe le cours en
 * 9 modules (programme, notions clés, illustration/animation SVG ou Mermaid,
 * blocs de code SQL/Python/C avec sorties attendues) autour d’une base fil
 * rouge ; les exercices de style DS/colle et les pièges de révision forment
 * la partie annexe. La base fil rouge devient la première partie, chaque
 * module une partie à une sous-partie ; le code est conservé verbatim dans
 * des blocs `code` (le schéma formel et les diagrammes Mermaid sans langage).
 */

type RawSortie =
  | string
  | { colonnes?: string[]; lignes?: unknown[][] }
  | undefined;
type RawCode = {
  titre?: string;
  langage?: string;
  role?: string;
  code?: string;
  sortie_attendue?: RawSortie;
  explication?: string;
};
type RawModule = {
  titre?: string;
  notions_cles?: string[];
  illustration_svg?: string;
  animation_svg?: string;
  illustration_mermaid?: string;
  blocs_de_code?: RawCode[];
};
type RawChapter = {
  meta?: { titre?: string };
  base_fil_rouge?: {
    description?: string;
    animation_svg?: string;
    illustration_mermaid?: string;
    jeu_de_donnees?: Record<string, Record<string, unknown>[]>;
  };
  modules?: RawModule[];
  exercices_style_ds_colle?: {
    enonce?: string;
    solution_sql?: string;
    solution_algebre?: string;
    sortie_attendue?: RawSortie;
    remarque?: string;
  }[];
  pieges_classiques_revision?: string[];
};

const source = rawContent as unknown as RawChapter;

function langOf(langage: string | undefined): string | null | undefined {
  if (!langage) return undefined;
  if (langage === "text") return null;
  return langage;
}

function sortieBlocks(sortie: RawSortie, title?: string): MathsRichBlock[] {
  if (!sortie) return [];
  if (typeof sortie === "string")
    return [{ type: "text", content: normInfo(`**Sortie attendue.** ${sortie}`) }];
  if (sortie.colonnes?.length && sortie.lignes?.length)
    return [
      {
        type: "truth_table",
        title: title ?? "Sortie attendue",
        headers: sortie.colonnes.map((colonne) => normInfo(colonne) ?? ""),
        rows: sortie.lignes.map((row) =>
          row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
        ),
      },
    ];
  return [];
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    const block = codeBlock(code.titre, code.code, langOf(code.langage));
    if (block) out.push(block);
    out.push(...sortieBlocks(code.sortie_attendue));
    if (code.explication)
      out.push({ type: "text", content: normInfo(code.explication) });
  }
  return out;
}

function mediaBlock(
  title: string | undefined,
  svg: string | undefined,
): MathsRichBlock[] {
  if (!svg) return [];
  return [
    svg.includes("<animate")
      ? animationBlock(title, undefined, svg)
      : illustrationBlock(title, undefined, svg),
  ];
}

function moduleBlocks(module: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  if (module.notions_cles?.length)
    blocks.push({
      type: "text",
      content: normInfo(
        `**Notions clés**\n\n${module.notions_cles.map((item) => `- ${item}`).join("\n")}`,
      ),
    });
  blocks.push(...mediaBlock(module.titre, module.illustration_svg));
  blocks.push(...mediaBlock(module.titre, module.animation_svg));
  if (module.illustration_mermaid) {
    const mermaid = codeBlock("Diagramme (Mermaid)", module.illustration_mermaid, null);
    if (mermaid) blocks.push(mermaid);
  }
  blocks.push(...codeBlocks(module.blocs_de_code));
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = [];

const filRouge = source.base_fil_rouge;
if (filRouge) {
  const blocks: MathsRichBlock[] = [];
  if (filRouge.description)
    blocks.push({ type: "text", content: normInfo(filRouge.description) });
  blocks.push(...mediaBlock("Base fil rouge", filRouge.animation_svg));
  if (filRouge.illustration_mermaid) {
    const mermaid = codeBlock(
      "Diagramme entités-associations (Mermaid)",
      filRouge.illustration_mermaid,
      null,
    );
    if (mermaid) blocks.push(mermaid);
  }
  for (const [table, rows] of Object.entries(filRouge.jeu_de_donnees ?? {})) {
    if (!rows.length) continue;
    const keys = Object.keys(rows[0]);
    blocks.push({
      type: "truth_table",
      title: `Table ${table}`,
      headers: keys.map((key) => normInfo(key) ?? ""),
      rows: rows.map((row) =>
        keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
      ),
    });
  }
  if (blocks.length)
    sections.push({
      id: "1",
      title: "Base fil rouge",
      subsections: [{ id: "1.1", title: "Base fil rouge", blocks }],
    });
}

for (const [moduleIndex, module] of (source.modules ?? []).entries()) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: stripTitleNumber(module.titre ?? `Module ${moduleIndex + 1}`),
    subsections: [
      {
        id: `${partIndex}.1`,
        title: stripTitleNumber(module.titre ?? ""),
        blocks: moduleBlocks(module),
      },
    ],
  });
}

const annexBlocks: MathsRichBlock[] = [];
for (const exo of source.exercices_style_ds_colle ?? []) {
  annexBlocks.push(
    exerciseBlock(undefined, exo.enonce, undefined, "Exercice style DS/colle"),
  );
  const solution = codeBlock("Solution SQL", exo.solution_sql, "sql");
  if (solution) annexBlocks.push(solution);
  annexBlocks.push(...sortieBlocks(exo.sortie_attendue));
  const meta: string[] = [];
  if (exo.solution_algebre)
    meta.push(`**En algèbre relationnelle.** ${exo.solution_algebre}`);
  if (exo.remarque) meta.push(`**Remarque.** ${exo.remarque}`);
  if (meta.length)
    annexBlocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
}
if (source.pieges_classiques_revision?.length)
  annexBlocks.push({
    type: "warning",
    title: "Pièges classiques de révision",
    items: source.pieges_classiques_revision.map((item) => normInfo(item) ?? item),
  });
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : exercices et pièges",
    subsections: [
      { id: `${partIndex}.1`, title: "Exercices style DS/colle et pièges", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_BASES_DE_DONNEES_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.meta?.titre) ?? "",
  sections,
};
