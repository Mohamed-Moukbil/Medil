import rawContent from "./physique-structure-entites-chimiques.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Structure des entités chimiques ».
 *
 * Le JSON éditorial (`physique-structure-entites-chimiques.json`)
 * découpe le cours en 15 pages de sections composites : texte,
 * `bullet_points`, `definitions`, `formulas_latex`,
 * `theorems_and_rules`, `methodology`, `pitfalls` et `worked_examples`
 * en champs optionnels. Chaque section devient une sous-partie dont
 * les blocs suivent cet ordre ; les illustrations et animations SVG
 * de la page sont rattachées à sa dernière sous-partie.
 */

type RawSection = {
  heading?: string;
  content?: string;
  bullet_points?: string[];
  definitions?: { term?: string; text?: string }[];
  formulas_latex?: string[];
  theorems_and_rules?: { name?: string; statement?: string }[];
  methodology?: string[];
  pitfalls?: string[];
  worked_examples?: { problem?: string; solution?: string }[];
};

type RawPage = {
  page_number: number;
  part?: string;
  title: string;
  subtitle?: string;
  learning_objectives?: string[];
  sections?: RawSection[];
  illustrations?: { title?: string; caption?: string; svg?: string }[];
  animations?: { title?: string; description?: string; svg?: string }[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (section.content) {
    blocks.push({ type: "text", content: normalizeText(section.content) });
  }

  if (section.bullet_points?.length) {
    blocks.push({
      type: "text",
      content: normalizeText(
        section.bullet_points.map((item) => `- ${item}`).join("\n"),
      ),
    });
  }

  for (const definition of section.definitions ?? []) {
    blocks.push({
      type: "definition",
      title: normalizeText(definition.term),
      content: normalizeText(definition.text),
    });
  }

  for (const theorem of section.theorems_and_rules ?? []) {
    blocks.push({
      type: "theorem",
      title: normalizeText(theorem.name),
      content: normalizeText(theorem.statement),
    });
  }

  if (section.formulas_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: normalizeText(
        section.formulas_latex.map(displayFormula).join("\n\n"),
      ),
    });
  }

  if (section.methodology?.length) {
    blocks.push({
      type: "method",
      title: "Méthodologie",
      content: normalizeText(
        section.methodology.map((item) => `- ${item}`).join("\n"),
      ),
    });
  }

  for (const example of section.worked_examples ?? []) {
    blocks.push({
      type: "example",
      statement: normalizeText(example.problem),
      solution: normalizeText(example.solution),
    });
  }

  if (section.pitfalls?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges classiques",
      content: normalizeText(section.pitfalls.map((item) => `- ${item}`).join("\n")),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const subsections = (page.sections ?? []).map((section, index) => ({
    id: `${page.page_number}.${index + 1}`,
    title: stripNumbering(section.heading ?? ""),
    blocks: sectionBlocks(section),
  }));

  const tail: MathsRichBlock[] = [];

  for (const illustration of page.illustrations ?? []) {
    if (illustration.svg) {
      tail.push({
        type: "illustration",
        title: normalizeText(illustration.title),
        caption: normalizeText(illustration.caption),
        description: illustration.title,
        svg: illustration.svg,
      });
    } else if (illustration.title) {
      tail.push(describedMediaBlock(illustration.title, illustration.caption ?? ""));
    }
  }

  for (const animation of page.animations ?? []) {
    if (animation.svg) {
      tail.push({
        type: "animation",
        title: normalizeText(animation.title),
        caption: normalizeText(animation.description),
        description: animation.title,
        svg: animation.svg,
      });
    } else if (animation.title) {
      tail.push(describedMediaBlock(animation.title, animation.description ?? ""));
    }
  }

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.page_number),
    title: page.title,
    intro: objectivesIntro(page.learning_objectives, page.part ?? page.subtitle),
    subsections,
  };
});

export const PHYSIQUE_STRUCTURE_ENTITES_CHIMIQUES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
