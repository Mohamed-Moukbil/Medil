import rawContent from "./maths-matrices.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Matrices ».
 *
 * Le JSON éditorial (`maths-matrices.json`, chapitres → sous-sections →
 * blocs `type`/`titre`/`contenu_latex` avec `demonstration_latex` séparée,
 * remarques Bertault et pièges Troesch en champs annexes, illustrations en
 * blocs dédiés) est normalisé vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  introduction_pedagogique?: string;
  sous_sections: RawSubsection[];
};

type RawChapter = {
  chapitres: RawChapterPart[];
};

const source = rawContent as unknown as RawChapter;

export const MATHS_MATRICES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: source.chapitres.map((chapter) => ({
    id: chapter.numero,
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.introduction_pedagogique),
    subsections: chapter.sous_sections.map((section) => ({
      id: section.numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  })),
};
