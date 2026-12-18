import rawContent from "./info-mp2i-types-abstraction.json";
import {
  codeBlock,
  exerciseBlock,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Types et abstraction. » (informatique MP2I 3.1).
 *
 * Le JSON éditorial (`info-mp2i-types-abstraction.json`, clés en anglais)
 * découpe le cours en 6 modules (concepts en Markdown, blocs de code
 * C11/OCaml, illustrations et animations SVG, tableau comparatif,
 * mini-exercices) ; les problèmes de concours, la cheatsheet et le quiz
 * forment la partie annexe. Chaque module devient une partie à une
 * sous-partie ; le code est conservé verbatim dans des blocs `code`.
 * Les SVG d’animation sources ne contiennent pas de SMIL : ils sont
 * rendus en illustrations, fidèles à la source.
 */

type RawCode = {
  title?: string;
  language?: string;
  code?: string;
  expected_output_or_signature?: string;
  explanation?: string;
  complexity?: string;
};
type RawConcept = {
  title?: string;
  theory_markdown?: string;
  formal_definitions?: string[];
  key_rules?: string[];
  pitfalls?: string[];
};
type RawIllustration = { title?: string; description?: string; svg?: string };
type RawModule = {
  title?: string;
  summary?: string;
  concepts?: RawConcept[];
  code_blocks?: RawCode[];
  illustrations?: RawIllustration[];
  animations?: RawIllustration[];
  comparison_table?: { title?: string; headers?: string[]; rows?: string[][] };
  mini_exercises?: { question?: string; answer?: string }[];
};
type RawChapter = {
  metadata?: { title?: string; subtitle?: string };
  modules?: RawModule[];
  exam_problems?: {
    title?: string;
    statement?: string;
    invariants?: string[];
    solution_code_blocks?: RawCode[];
    key_lesson?: string;
  }[];
  cheatsheet?: {
    ocaml_vs_c?: { concept?: string; ocaml?: string; c?: string }[];
    compiler_commands?: Record<string, string>;
    golden_rules?: string[];
  };
  quiz?: { question?: string; options?: string[]; correct?: string; explanation?: string }[];
};

const source = rawContent as unknown as RawChapter;

function mediaBlocks(module: RawModule): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const ill of [...(module.illustrations ?? []), ...(module.animations ?? [])]) {
    if (!ill.svg) continue;
    out.push(illustrationBlock(ill.title, ill.description, ill.svg));
  }
  return out;
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    const block = codeBlock(code.title, code.code, code.language);
    if (block) out.push(block);
    const output = codeBlock("Sortie attendue / signature", code.expected_output_or_signature, null);
    if (output) out.push(output);
    const meta: string[] = [];
    if (code.explanation) meta.push(code.explanation);
    if (code.complexity) meta.push(`**Complexité.** ${code.complexity}`);
    if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return out;
}

function moduleBlocks(module: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const concept of module.concepts ?? []) {
    if (concept.theory_markdown)
      blocks.push({ type: "text", content: normInfo(concept.theory_markdown) });
    if (concept.formal_definitions?.length)
      blocks.push({
        type: "definition",
        title: concept.title,
        content: normInfo(
          concept.formal_definitions.map((item) => `- ${item}`).join("\n"),
        ),
      });
    if (concept.key_rules?.length)
      blocks.push({
        type: "text",
        content: normInfo(
          `**Règles clés**\n\n${concept.key_rules.map((item) => `- ${item}`).join("\n")}`,
        ),
      });
    if (concept.pitfalls?.length)
      blocks.push({
        type: "warning",
        title: "Pièges classiques",
        items: concept.pitfalls.map((item) => normInfo(item) ?? item),
      });
  }
  blocks.push(...mediaBlocks(module));
  blocks.push(...codeBlocks(module.code_blocks));
  const table = module.comparison_table;
  if (table?.headers?.length && table.rows?.length)
    blocks.push({
      type: "truth_table",
      title: table.title,
      headers: table.headers.map((header) => normInfo(header) ?? ""),
      rows: table.rows.map((row) =>
        row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
      ),
    });
  for (const mini of module.mini_exercises ?? []) {
    blocks.push(exerciseBlock(undefined, mini.question, mini.answer, "Mini-exercice"));
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.modules ?? []).map(
  (module, moduleIndex) => ({
    id: String(moduleIndex + 1),
    title: stripTitleNumber(module.title ?? `Module ${moduleIndex + 1}`),
    intro: normInfo(module.summary),
    subsections: [
      {
        id: `${moduleIndex + 1}.1`,
        title: stripTitleNumber(module.title ?? ""),
        blocks: moduleBlocks(module),
      },
    ],
  }),
);

const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] = [];

const examBlocks: MathsRichBlock[] = [];
for (const problem of source.exam_problems ?? []) {
  const statement = [
    problem.statement,
    problem.invariants?.length
      ? `**Invariants.**\n\n${problem.invariants.map((item) => `- ${item}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  examBlocks.push(
    exerciseBlock(problem.title, statement || undefined, undefined, "Problème de concours"),
  );
  examBlocks.push(...codeBlocks(problem.solution_code_blocks));
  if (problem.key_lesson)
    examBlocks.push({
      type: "remark",
      title: "Leçon clé",
      content: normInfo(problem.key_lesson),
    });
}
if (examBlocks.length)
  annexSubsections.push({ id: "0.1", title: "Problèmes de concours", blocks: examBlocks });

const cheatBlocks: MathsRichBlock[] = [];
if (source.cheatsheet?.ocaml_vs_c?.length)
  cheatBlocks.push({
    type: "truth_table",
    title: "OCaml vs C",
    headers: ["Concept", "OCaml", "C"],
    rows: source.cheatsheet.ocaml_vs_c.map((row) => [
      normInfo(row.concept ?? "") ?? "",
      normInfo(row.ocaml ?? "") ?? "",
      normInfo(row.c ?? "") ?? "",
    ]),
  });
if (source.cheatsheet?.compiler_commands)
  cheatBlocks.push({
    type: "truth_table",
    title: "Commandes de compilation",
    headers: ["Cas", "Commande"],
    rows: Object.entries(source.cheatsheet.compiler_commands).map(([key, value]) => [
      normInfo(key.replace(/_/g, " ")) ?? "",
      normInfo(value) ?? "",
    ]),
  });
if (source.cheatsheet?.golden_rules?.length)
  cheatBlocks.push({
    type: "text",
    content: normInfo(
      `**Règles d’or**\n\n${source.cheatsheet.golden_rules.map((item) => `- ${item}`).join("\n")}`,
    ),
  });
if (cheatBlocks.length)
  annexSubsections.push({ id: "0.2", title: "Cheatsheet", blocks: cheatBlocks });

const quizBlocks: MathsRichBlock[] = (source.quiz ?? []).map((quiz) => {
  const correctOption = (quiz.options ?? []).find((option) =>
    option.startsWith(`${quiz.correct}.`),
  );
  return exerciseBlock(
    undefined,
    [quiz.question, ...(quiz.options ?? [])].join("\n\n"),
    [
      `**Bonne réponse : ${quiz.correct ?? ""}**${correctOption ? ` — ${correctOption}` : ""}`,
      quiz.explanation ?? "",
    ]
      .filter(Boolean)
      .join("\n\n"),
    "Quiz",
  );
});
if (quizBlocks.length)
  annexSubsections.push({ id: "0.3", title: "Quiz", blocks: quizBlocks });

if (annexSubsections.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : concours, cheatsheet et quiz",
    subsections: annexSubsections.map((subsection, index) => ({
      ...subsection,
      id: `${partIndex}.${index + 1}`,
    })),
  });
}

export const INFO_MP2I_TYPES_ABSTRACTION_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.title, source.metadata?.subtitle]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
