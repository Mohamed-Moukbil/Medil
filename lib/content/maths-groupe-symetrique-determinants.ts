import rawContent from "./maths-groupe-symetrique-determinants.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Groupe symétrique et déterminants ».
 *
 * Le JSON éditorial découpe le cours en pages (1 à 11), chaque page
 * contenant des sections numérotées (`I.1`, `II.2`…). Les pages sont ici
 * regroupées par chapitre d'après le préfixe romain de `section_numero`
 * (une page peut contenir la fin d'un chapitre et le début du suivant),
 * puis normalisées vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 */

type RawSection = {
  section_numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawPage = {
  chapitre: string;
  sections: RawSection[];
};

type RawChapter = {
  metadata: {
    sous_titre?: string;
  };
  pages: RawPage[];
};

const ROMAN_ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** « Chapitre II (fin) & Chapitre III — Déterminant… » → titre du chapitre `roman`. */
function chapterTitle(label: string, roman: string): string {
  const part = label
    .split("&")
    .map((chunk) => chunk.trim())
    .find((chunk) => chunk.startsWith(`Chapitre ${roman}`));
  const cleaned = (part ?? label)
    .replace(new RegExp(`^Chapitre ${roman}(?:\\s*\\((?:suite|fin)\\))?\\s*(?:—|-)\\s*`), "")
    .replace(/\\s*\\((?:suite|fin)\\)\\s*$/, "")
    .trim();
  return cleaned || `Chapitre ${roman}`;
}

const source = rawContent as unknown as RawChapter;

// Regroupement des sections par chapitre (préfixe romain du numéro).
const byChapter = new Map<string, { title: string; sections: RawSection[] }>();
for (const page of source.pages) {
  for (const section of page.sections) {
    const roman = section.section_numero.split(".")[0];
    const entry = byChapter.get(roman) ?? {
      title: chapterTitle(page.chapitre, roman),
      sections: [],
    };
    entry.sections.push(section);
    byChapter.set(roman, entry);
  }
}

const sections: MathsRichChapterContent["sections"] = ROMAN_ORDER.filter((roman) =>
  byChapter.has(roman),
).map((roman) => {
  const entry = byChapter.get(roman)!;
  return {
    id: roman,
    title: normalizeRichText(entry.title) ?? entry.title,
    subsections: entry.sections.map((section) => ({
      id: section.section_numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  };
});

export const MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.metadata.sous_titre) ?? "",
  sections,
};
