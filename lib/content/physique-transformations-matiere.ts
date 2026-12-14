import rawContent from "./physique-transformations-matiere.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Transformations de la matière ».
 *
 * Le JSON éditorial (`physique-transformations-matiere.json`) découpe
 * le cours en 6 chapitres de sections à `content_blocks` uniformes
 * (`definition`, `law`, `theorem`, `proof`, `methodology`,
 * `worked_example`, `pitfall`, `remark`), avec par chapitre une
 * illustration SVG, une animation SVG et un formulaire. L’annexe
 * méthodologique (« checklist ») devient une partie finale ; les
 * scripts Manim ne sont pas repris.
 */

type RawContentBlock = {
  type?: string;
  title?: string;
  content?: string;
};

type RawSection = {
  section_id?: string;
  title?: string;
  content_blocks?: RawContentBlock[];
};

type RawChapter = {
  illustrations?: { titre?: string; title?: string; caption?: string; svg_code?: string }[];
  animations?: { title?: string; description?: string; animated_svg?: string }[];
  formula_sheet?: { grandeur?: string; formule?: string; unite?: string }[];
};

type RawChapterEntry = RawChapter & {
  chapter_number: number | string;
  title: string;
  subtitle?: string;
  learning_objectives?: string[];
  sections?: RawSection[];
};

type RawSource = {
  chapters?: RawChapterEntry[];
  appendix_methodologie_concours?: {
    title?: string;
    strategic_checklist?: { domaine?: string; reflexe?: string }[];
  };
};

const source = rawContent as unknown as RawSource;

function blockToBlock(block: RawContentBlock): MathsRichBlock {
  const title = stripNumbering(block.title ?? "");
  const content = normalizeText(block.content);

  switch (block.type) {
    case "definition":
      return { type: "definition", title: title || undefined, content };
    case "law":
      return { type: "proposition", title: title || undefined, content };
    case "theorem":
      return { type: "theorem", title: title || undefined, content };
    case "proof":
      return { type: "proof", target: title || "Démonstration", content };
    case "methodology":
      return { type: "method", title: title || undefined, content };
    case "worked_example":
      return { type: "example", title: title || undefined, content };
    case "pitfall":
      return { type: "warning", title: title || undefined, content };
    case "remark":
      return { type: "remark", title: title || undefined, content };
    default:
      return {
        type: "text",
        content: normalizeText(title ? `**${title}**\n\n${block.content ?? ""}` : block.content),
      };
  }
}

function formulaSheetBlock(chapter: RawChapterEntry): MathsRichBlock | null {
  if (!chapter.formula_sheet?.length) return null;
  const lines = chapter.formula_sheet.map((entry) => {
    const formule = entry.formule ?? "";
    const display = formule.trim().startsWith("$$") || formule.trim().startsWith("$");
    const rendered = display ? formule : displayFormula(formule.trim());
    const unite = entry.unite ? ` (unité : ${entry.unite})` : "";
    return `**${entry.grandeur ?? ""}**${unite}\n\n${rendered}`;
  });
  return {
    type: "method",
    title: "Formulaire",
    content: normalizeText(lines.join("\n\n")),
  };
}

const sections: MathsRichChapterContent["sections"] = (source.chapters ?? []).map(
  (chapter) => {
    const subsections = (chapter.sections ?? []).map((section, sectionIndex) => ({
      id: section.section_id ?? `${chapter.chapter_number}.${sectionIndex + 1}`,
      title: stripNumbering(section.title ?? ""),
      blocks: (section.content_blocks ?? []).map(blockToBlock),
    }));

    const tail: MathsRichBlock[] = [];

    for (const illustration of chapter.illustrations ?? []) {
      const titre = illustration.titre ?? illustration.title ?? "";
      if (illustration.svg_code) {
        tail.push({
          type: "illustration",
          title: normalizeText(titre),
          caption: normalizeText(illustration.caption),
          description: titre,
          svg: illustration.svg_code,
        });
      } else if (titre) {
        tail.push(describedMediaBlock(titre, illustration.caption ?? ""));
      }
    }

    for (const animation of chapter.animations ?? []) {
      if (animation.animated_svg) {
        tail.push({
          type: "animation",
          title: normalizeText(animation.title),
          caption: normalizeText(animation.description),
          description: animation.title,
          svg: animation.animated_svg,
        });
      } else if (animation.title) {
        tail.push(describedMediaBlock(animation.title, animation.description ?? ""));
      }
    }

    const formules = formulaSheetBlock(chapter);
    if (formules) tail.push(formules);

    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(chapter.chapter_number),
      title: chapter.title,
      intro: objectivesIntro(chapter.learning_objectives, chapter.subtitle),
      subsections,
    };
  },
);

const appendix = source.appendix_methodologie_concours;
if (appendix?.strategic_checklist?.length) {
  const nextId = sections.length + 1;
  sections.push({
    id: String(nextId),
    title: appendix.title ?? "Synthèse méthodologique",
    subsections: [
      {
        id: `${nextId}.1`,
        title: "Checklist stratégique",
        blocks: [
          {
            type: "method",
            title: "Checklist stratégique",
            content: normalizeText(
              appendix.strategic_checklist
                .map(
                  (item) =>
                    `**${item.domaine ?? ""}.** ${item.reflexe ?? ""}`,
                )
                .join("\n\n"),
            ),
          },
        ],
      },
    ],
  });
}

export const PHYSIQUE_TRANSFORMATIONS_MATIERE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
