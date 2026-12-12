import rawContent from "./maths-integration.json";
import {
  normalizeEditorialBlocks,
  normalizeIllustrationBlock,
  normalizeRichText,
  type RawEditorialBlock,
  type RawEditorialIllustration,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Intégration ».
 *
 * Le JSON éditorial découpe le cours en 13 pages, une sous-section par
 * page (`I.1`, `II.2`…), avec une illustration portée par la page. Les
 * pages sont regroupées par chapitre d'après le préfixe romain de
 * `sous_section`, l'illustration est rattachée à sa sous-partie, et les
 * blocs sont normalisés par `maths-editorial-normalize.ts`, comme pour
 * les chapitres précédents.
 */

type RawPage = {
  chapitre: string;
  sous_section: string;
  illustration?: RawEditorialIllustration;
  blocs: RawEditorialBlock[];
};

type RawChapter = {
  pages: RawPage[];
};

const ROMAN_ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** « I.1. Subdivisions… » → { id: "I.1", title: "Subdivisions…" } */
function splitSubsectionLabel(label: string): { id: string; title: string } {
  const match = label.match(/^([IVX]+\.\d+)\.?\s*(.*)$/);
  if (!match) return { id: label, title: label };
  return { id: match[1], title: match[2] };
}

const source = rawContent as unknown as RawChapter;

const byChapter = new Map<string, { title: string; pages: RawPage[] }>();
for (const page of source.pages) {
  const roman = page.chapitre.split(".")[0].trim();
  const entry = byChapter.get(roman) ?? {
    title: page.chapitre.replace(/^[IVX]+\.\s*/, ""),
    pages: [],
  };
  entry.pages.push(page);
  byChapter.set(roman, entry);
}

export const MATHS_INTEGRATION_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: ROMAN_ORDER.filter((roman) => byChapter.has(roman)).map((roman) => {
    const entry = byChapter.get(roman)!;
    return {
      id: roman,
      title: normalizeRichText(entry.title) ?? entry.title,
      subsections: entry.pages.map((page) => {
        const { id, title } = splitSubsectionLabel(page.sous_section);
        return {
          id,
          title: normalizeRichText(title) ?? title,
          blocks: [
            ...normalizeEditorialBlocks(page.blocs),
            ...(page.illustration ? [normalizeIllustrationBlock(page.illustration)] : []),
          ],
        };
      }),
    };
  }),
};
