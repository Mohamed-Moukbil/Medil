import rawContent from "./maths-procedes-sommatoires.json";
import {
  normalizeEditorialBlocks,
  normalizeIllustrationBlock,
  normalizeRichText,
  type RawEditorialBlock,
  type RawEditorialIllustration,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Procédés sommatoires discrets ».
 *
 * Le JSON éditorial découpe le cours en 19 pages (`section_code` type
 * « I.1 », blocs en clés anglaises `title`/`content_latex`, illustrations
 * par page). Les pages sont regroupées par chapitre d'après le préfixe
 * romain du code (les titres de chapitres viennent de `table_of_contents`),
 * l'illustration de la page est rattachée à sa sous-partie, et les blocs
 * sont normalisés par `maths-editorial-normalize.ts`, comme pour les
 * chapitres précédents.
 */

type RawPage = {
  section_code: string;
  section_title: string;
  blocks: RawEditorialBlock[];
  illustrations?: RawEditorialIllustration[];
};

type RawChapter = {
  table_of_contents?: { section: string; title: string }[];
  pages: RawPage[];
};

const ROMAN_ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** « I. Généralités… — 1. Définition… » → « Définition… » */
function subsectionTitle(sectionTitle: string): string {
  const afterDash = sectionTitle.split(" — ").slice(1).join(" — ").trim();
  const cleaned = (afterDash || sectionTitle).replace(/^\d+\.\s*/, "");
  return cleaned || sectionTitle;
}

const source = rawContent as unknown as RawChapter;

const tocTitles = new Map(
  (source.table_of_contents ?? []).map((entry) => [entry.section, entry.title]),
);

const byChapter = new Map<string, RawPage[]>();
for (const page of source.pages) {
  const roman = page.section_code.split(".")[0];
  const pages = byChapter.get(roman) ?? [];
  pages.push(page);
  byChapter.set(roman, pages);
}

export const MATHS_PROCEDES_SOMMATOIRES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: ROMAN_ORDER.filter((roman) => byChapter.has(roman)).map((roman) => ({
    id: roman,
    title:
      normalizeRichText(tocTitles.get(roman)) ??
      tocTitles.get(roman) ??
      `Chapitre ${roman}`,
    subsections: byChapter.get(roman)!.map((page) => ({
      id: page.section_code,
      title: normalizeRichText(subsectionTitle(page.section_title)) ?? page.section_title,
      blocks: [
        ...normalizeEditorialBlocks(page.blocks),
        ...(page.illustrations ?? []).map(normalizeIllustrationBlock),
      ],
    })),
  })),
};
