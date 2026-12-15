import rawContent from "./physique-systeme-equilibre.json";
import { stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Descriptions microscopique et macroscopique d’un système à
 * l’équilibre » (MPSI 3.1).
 *
 * Le JSON éditorial (`physique-systeme-equilibre.json`) découpe le cours en
 * 6 sections de 24 sous-sections à blocs typés
 * (`definition`/`theorem`/`proof`/`remark`/`example`/`paragraph`/`list`/
 * `exercise`). Chaque section devient une partie et chaque sous-section une
 * sous-partie ; les 5 illustrations SVG sont conservées et les 4 animations
 * Manim remplacées par des animations SVG/SMIL générées.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  title?: string;
  caption?: string;
  description?: string;
  svg?: string;
};
type RawSubsection = {
  id?: string;
  title: string;
  content?: RawBlock[];
};
type RawSection = {
  section_id?: string;
  title: string;
  introduction?: string;
  subsections?: RawSubsection[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { sections: RawSection[] };

const source = rawContent as unknown as RawChapter;

/** Retire « 1.1. » / « 1.1 » en tête de titre. */
function stripTitle(title: string): string {
  return stripNumbering(title.replace(/^\d+(?:\.\d+)*\.?\s+/, ""));
}

const sections: MathsRichChapterContent["sections"] = source.sections.map(
  (section, sectionIndex) => {
    const subsections = (section.subsections ?? []).map((subsection, index) => ({
      id: `${sectionIndex + 1}.${index + 1}`,
      title: stripTitle(subsection.title),
      blocks: (subsection.content ?? []).flatMap((block) =>
        typedBlocks(block),
      ),
    }));

    const tail: MathsRichBlock[] = [
      ...(section.illustrations ?? [])
        .filter((media) => media.svg)
        .map((media) => illustrationBlock(media.title, media.caption, media.svg)),
      ...(section.animations ?? []).map((media) =>
        animationBlock(media.title, media.description, media.svg),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(sectionIndex + 1),
      title: stripTitle(section.title),
      intro: norm(section.introduction),
      subsections,
    };
  },
);

export const PHYSIQUE_SYSTEME_EQUILIBRE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
