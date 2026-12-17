import rawContent from "./info-ia-jeux.json";
import { objectivesIntro } from "./physique-rich-helpers";
import {
  animationBlock,
  bullets,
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
 * Chapitre « Algorithmique pour l’intelligence artificielle et l’étude des
 * jeux. » (informatique tronc commun 3.3).
 *
 * Le JSON éditorial (`info-ia-jeux.json`) découpe le cours en un bloc de
 * prérequis MPSI puis 7 modules (`summary`, `objectives`, `concepts` avec
 * formules LaTeX/tableaux, illustrations SVG ou ASCII, animations
 * SVG/step, blocs de code, `pitfalls`, exercices) ; le dernier unite
 * porte la checklist concours. Chaque bloc/unite devient une partie à
 * une sous-partie ; le code Python est conservé verbatim, les formules
 * des concepts sont rendues en LaTeX display.
 */

type RawCode = {
  title?: string;
  language?: string;
  description?: string;
  code?: string;
  complexity?: Record<string, unknown> | string;
  expected_output?: string;
  pedagogical_notes?: string[];
};
type RawConcept = {
  name?: string;
  definition?: string;
  formula_latex?: string;
  exam_trap?: string;
  comparison_table?: Record<string, unknown>[];
};
type RawMedia = {
  title?: string;
  format?: string;
  content?: string;
  frames?: unknown[];
  description?: string;
};
type RawModule = {
  title: string;
  summary?: string;
  objectives?: string[];
  concepts?: RawConcept[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
  code_blocks?: RawCode[];
  pitfalls?: string[];
  exercises?: { title?: string; statement?: string; solution?: string }[];
  concours_checklist?: string[];
};
type RawChapter = {
  prerequisites_mpsi?: {
    title?: string;
    checklist?: string[];
    code_blocks?: RawCode[];
  };
  modules: RawModule[];
};

const source = rawContent as unknown as RawChapter;

function codeEntries(codes: RawCode[] | undefined): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const code of codes ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.title, code.code, code.language);
    if (block) blocks.push(block);
    if (code.complexity) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(
          typeof code.complexity === "string"
            ? code.complexity
            : labelledDictText(code.complexity),
        ),
      });
    }
    if (code.expected_output) {
      blocks.push({
        type: "remark",
        title: "Sortie attendue",
        content: normInfo(code.expected_output),
      });
    }
    if (code.pedagogical_notes?.length) {
      blocks.push({
        type: "remark",
        title: "Notes pédagogiques",
        content: normInfo(bullets(code.pedagogical_notes)),
      });
    }
  }
  return blocks;
}

function mediaBlocks(unite: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const media of unite.illustrations ?? []) {
    if (media.format === "svg" && media.content) {
      blocks.push(illustrationBlock(media.title, undefined, media.content));
    } else if (media.content) {
      const block = codeBlock(media.title, media.content, null);
      if (block) blocks.push(block);
    }
  }
  for (const media of unite.animations ?? []) {
    blocks.push(
      animationBlock(
        media.title,
        normInfo(frameCaption(media.frames) ?? media.description),
        media.content,
      ),
    );
  }
  return blocks;
}

function moduleBlocks(unite: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(unite.summary) },
  ];

  for (const concept of unite.concepts ?? []) {
    if (concept.comparison_table?.length) {
      const rows = concept.comparison_table;
      const keys = Object.keys(rows[0]);
      blocks.push({
        type: "truth_table",
        title: normInfo(concept.name),
        headers: keys.map((key) =>
          key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        ),
        rows: rows.map((row) =>
          keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
        ),
      });
    } else {
      const parts: string[] = [];
      if (concept.definition) parts.push(concept.definition);
      if (concept.formula_latex) parts.push(`$$${concept.formula_latex}$$`);
      blocks.push({
        type: "definition",
        title: normInfo(concept.name),
        content: normInfo(parts.join("\n\n")),
      });
    }
    if (concept.exam_trap) {
      blocks.push({
        type: "warning",
        title: "Piège d’examen",
        content: normInfo(concept.exam_trap),
      });
    }
  }

  blocks.push(...codeEntries(unite.code_blocks));

  if (unite.pitfalls?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges",
      content: normInfo(bullets(unite.pitfalls)),
    });
  }

  for (const exercice of unite.exercises ?? []) {
    blocks.push(
      exerciseBlock(exercice.title, exercice.statement, exercice.solution, "Exercice corrigé"),
    );
  }

  if (unite.concours_checklist?.length) {
    blocks.push({
      type: "method",
      title: "Checklist concours",
      content: normInfo(bullets(unite.concours_checklist)),
    });
  }

  blocks.push(...mediaBlocks(unite));

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = [];

const prereq = source.prerequisites_mpsi;
if (prereq && (prereq.checklist?.length || prereq.code_blocks?.length)) {
  const blocks: MathsRichBlock[] = [];
  if (prereq.checklist?.length) {
    blocks.push({
      type: "method",
      title: "Checklist des prérequis MPSI",
      content: normInfo(bullets(prereq.checklist)),
    });
  }
  blocks.push(...codeEntries(prereq.code_blocks));
  sections.push({
    id: String(sections.length + 1),
    title: stripTitleNumber(prereq.title ?? "Prérequis MPSI"),
    subsections: [
      {
        id: `${sections.length + 1}.1`,
        title: stripTitleNumber(prereq.title ?? "Prérequis MPSI"),
        blocks,
      },
    ],
  });
}

for (const unite of source.modules) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: stripTitleNumber(unite.title),
    intro: objectivesIntro(unite.objectives, unite.summary),
    subsections: [
      {
        id: `${partIndex}.1`,
        title: stripTitleNumber(unite.title),
        blocks: moduleBlocks(unite),
      },
    ],
  });
}

export const INFO_IA_JEUX_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
