import rawContent from "./physique-evolution-temporelle-chimique.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Évolution temporelle d’un système chimique ».
 *
 * Le JSON éditorial (`physique-evolution-temporelle-chimique.json`)
 * découpe le cours en 15 pages de sections uniformes
 * (`content_latex`, `heading`, `key_equations`, `type`). Chaque section
 * devient une sous-partie, ses équations clés un bloc « Formules
 * clés » ; les illustrations et animations SVG de la page sont
 * rattachées à sa dernière sous-partie (les scripts Manim ne sont pas
 * repris).
 */

type RawSection = {
  type?: string;
  heading?: string;
  content_latex?: string;
  key_equations?: string[];
};

type RawPage = {
  page_number: number;
  title: string;
  subtitle?: string;
  learning_objectives?: string[];
  sections?: RawSection[];
  illustrations?: { title?: string; caption?: string; svg?: string }[];
  animations?: { title?: string; description?: string; svg_animated?: string }[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const title = stripNumbering(section.heading ?? "");
  const content = normalizeText(section.content_latex);
  const blocks: MathsRichBlock[] = [];

  switch (section.type) {
    case "definition":
      blocks.push({ type: "definition", title: title || undefined, content });
      break;
    case "theoreme":
      blocks.push({ type: "theorem", title: title || undefined, content });
      break;
    case "demonstration":
      blocks.push({
        type: "proof",
        target: title || "Démonstration",
        content,
      });
      break;
    case "methode":
      blocks.push({ type: "method", title: title || undefined, content });
      break;
    case "remarque":
      blocks.push({ type: "remark", title: title || undefined, content });
      break;
    case "exemple":
      blocks.push({ type: "example", title: title || undefined, content });
      break;
    case "exercice_corrige":
      blocks.push({
        type: "exercise",
        label: "Exercice corrigé",
        title: title || undefined,
        statement: content,
      });
      break;
    default:
      blocks.push({
        type: "text",
        content: normalizeText(
          title ? `**${title}**\n\n${section.content_latex ?? ""}` : section.content_latex,
        ),
      });
      break;
  }

  if (section.key_equations?.length) {
    blocks.push({
      type: "method",
      title: "Formules clés",
      content: normalizeText(
        section.key_equations.map(displayFormula).join("\n\n"),
      ),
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
    if (animation.svg_animated) {
      tail.push({
        type: "animation",
        title: normalizeText(animation.title),
        caption: normalizeText(animation.description),
        description: animation.title,
        svg: animation.svg_animated,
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
    intro: objectivesIntro(page.learning_objectives, page.subtitle),
    subsections,
  };
});

export const PHYSIQUE_EVOLUTION_TEMPORELLE_CHIMIQUE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
