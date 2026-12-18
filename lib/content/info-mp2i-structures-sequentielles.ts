import rawContent from "./info-mp2i-structures-sequentielles.json";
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
 * Chapitre « Structures de données séquentielles. » (informatique MP2I 3.2).
 *
 * Le JSON éditorial (`info-mp2i-structures-sequentielles.json`, clés en
 * anglais) découpe le cours en 7 chapitres (résumé, concepts, illustrations
 * SVG, animations par trames, blocs de code C99/OCaml, pièges et conseils
 * de concours) ; le tableau comparatif de complexités, les exercices
 * corrigés et la cheatsheet forment la partie annexe. Chaque chapitre
 * devient une partie à une sous-partie ; le code est conservé verbatim
 * dans des blocs `code`.
 */

type RawCode = {
  title?: string;
  language?: string;
  purpose?: string;
  complexity?: { time?: string; space?: string };
  invariants?: string[];
  code?: string;
  key_notes?: string[];
};
type RawConcept = {
  title?: string;
  explanation?: string;
  key_properties?: string[];
  formal_definitions?: string[];
};
type RawIllustration = { title?: string; description?: string; svg?: string };
type RawAnimation = { title?: string; description?: string; frames?: unknown[] };
type RawChapterItem = {
  title?: string;
  summary?: string;
  concepts?: RawConcept[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  code_blocks?: RawCode[];
  pitfalls?: string[];
  exam_tips?: string[];
};
type RawExercice = {
  title?: string;
  difficulty?: string;
  statement?: string;
  hints?: string[];
  complexity?: { time?: string; space?: string };
  code_blocks?: RawCode[];
};
type RawChapter = {
  metadata?: { title?: string; subtitle?: string };
  chapters?: RawChapterItem[];
  complexity_comparison?: { columns?: string[]; rows?: string[][]; footnotes?: string[] };
  exercises_with_solutions?: RawExercice[];
  cheat_sheet?: Record<string, string[]>;
};

const source = rawContent as unknown as RawChapter;

const CHEAT_TITLES: Record<string, string> = {
  c_memory_rules: "Règles mémoire en C",
  ocaml_list_rules: "Règles des listes en OCaml",
  choosing_the_right_structure: "Choisir la bonne structure",
};

function conceptBlocks(concepts: RawConcept[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const concept of concepts ?? []) {
    const parts: string[] = [];
    // Déréférences entre parenthèses (`(*head)`, `((*prev)->next)`) :
    // astérisque typographique pour ne pas déclencher l’italique Markdown.
    if (concept.explanation)
      parts.push(concept.explanation.replace(/\(\*/g, "(∗"));
    if (concept.key_properties?.length)
      parts.push(concept.key_properties.map((item) => `- ${item}`).join("\n"));
    if (concept.formal_definitions?.length)
      parts.push(
        `**Définitions formelles.**\n\n${concept.formal_definitions.map((item) => `- ${item}`).join("\n")}`,
      );
    out.push({
      type: "definition",
      title: normInfo(concept.title),
      content: normInfo(parts.join("\n\n")),
    });
  }
  return out;
}

function mediaBlocks(chapter: RawChapterItem): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const ill of chapter.illustrations ?? []) {
    if (!ill.svg) continue;
    out.push(
      ill.svg.includes("<animate")
        ? animationBlock(ill.title, ill.description, ill.svg)
        : illustrationBlock(ill.title, ill.description, ill.svg),
    );
  }
  for (const anim of chapter.animations ?? []) {
    out.push(
      animationBlock(
        anim.title,
        normInfo(frameCaption(anim.frames) ?? anim.description),
      ),
    );
  }
  return out;
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    if (code.purpose) out.push({ type: "text", content: normInfo(code.purpose) });
    const block = codeBlock(code.title, code.code, code.language);
    if (block) out.push(block);
    const meta: string[] = [];
    if (code.complexity?.time)
      meta.push(`**Complexité temporelle.** ${code.complexity.time}`);
    if (code.complexity?.space)
      meta.push(`**Complexité spatiale.** ${code.complexity.space}`);
    if (code.invariants?.length)
      meta.push(
        `**Invariants.**\n\n${code.invariants.map((item) => `- ${item}`).join("\n")}`,
      );
    if (code.key_notes?.length)
      meta.push(
        `**Notes clés.**\n\n${code.key_notes.map((item) => `- ${item}`).join("\n")}`,
      );
    if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return out;
}

function chapterBlocks(chapter: RawChapterItem): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  blocks.push(...conceptBlocks(chapter.concepts));
  blocks.push(...mediaBlocks(chapter));
  blocks.push(...codeBlocks(chapter.code_blocks));
  if (chapter.pitfalls?.length)
    blocks.push({
      type: "warning",
      title: "Pièges classiques",
      items: chapter.pitfalls.map((item) => normInfo(item) ?? item),
    });
  if (chapter.exam_tips?.length)
    blocks.push({
      type: "text",
      content: normInfo(
        `**Conseils de concours**\n\n${chapter.exam_tips.map((item) => `- ${item}`).join("\n")}`,
      ),
    });
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.chapters ?? []).map(
  (chapter, chapterIndex) => ({
    id: String(chapterIndex + 1),
    title: stripTitleNumber(chapter.title ?? `Chapitre ${chapterIndex + 1}`),
    intro: normInfo(chapter.summary),
    subsections: [
      {
        id: `${chapterIndex + 1}.1`,
        title: stripTitleNumber(chapter.title ?? ""),
        blocks: chapterBlocks(chapter),
      },
    ],
  }),
);

const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] = [];
const comparison = source.complexity_comparison;
if (comparison?.columns?.length && comparison.rows?.length) {
  const blocks: MathsRichBlock[] = [
    {
      type: "truth_table",
      title: "Comparatif des complexités",
      headers: comparison.columns.map((colonne) => normInfo(colonne) ?? ""),
      rows: comparison.rows.map((row) =>
        row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
      ),
    },
  ];
  if (comparison.footnotes?.length)
    blocks.push({
      type: "text",
      content: normInfo(comparison.footnotes.map((item) => `- ${item}`).join("\n")),
    });
  annexSubsections.push({ id: "0.1", title: "Comparatif des complexités", blocks });
}

const exoBlocks: MathsRichBlock[] = [];
for (const exo of source.exercises_with_solutions ?? []) {
  const statement = [
    exo.statement,
    exo.hints?.length
      ? `**Indices.**\n\n${exo.hints.map((item) => `- ${item}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  exoBlocks.push(
    exerciseBlock(exo.title, statement || undefined, undefined, "Exercice corrigé"),
  );
  exoBlocks.push(...codeBlocks(exo.code_blocks));
  const meta: string[] = [];
  if (exo.complexity?.time) meta.push(`**Complexité temporelle.** ${exo.complexity.time}`);
  if (exo.complexity?.space) meta.push(`**Complexité spatiale.** ${exo.complexity.space}`);
  if (meta.length) exoBlocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
}
if (exoBlocks.length)
  annexSubsections.push({ id: "0.2", title: "Exercices corrigés", blocks: exoBlocks });

const cheatBlocks: MathsRichBlock[] = Object.entries(source.cheat_sheet ?? {}).flatMap(
  ([key, items]) =>
    items?.length
      ? [
          {
            type: "text" as const,
            content: normInfo(
              `**${CHEAT_TITLES[key] ?? key}**\n\n${items.map((item) => `- ${item}`).join("\n")}`,
            ),
          },
        ]
      : [],
);
if (cheatBlocks.length)
  annexSubsections.push({ id: "0.3", title: "Cheatsheet", blocks: cheatBlocks });

if (annexSubsections.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : comparatif, exercices et cheatsheet",
    subsections: annexSubsections.map((subsection, index) => ({
      ...subsection,
      id: `${partIndex}.${index + 1}`,
    })),
  });
}

export const INFO_MP2I_STRUCTURES_SEQUENTIELLES_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.title, source.metadata?.subtitle]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
