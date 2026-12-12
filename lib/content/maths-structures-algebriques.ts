import rawContent from "./maths-structures-algebriques.json";
import {
  normalizeEditorialBlocks,
  normalizeRichText,
  type RawEditorialBlock,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Structures algébriques usuelles ».
 *
 * Le JSON éditorial (`maths-structures-algebriques.json`, chapitres →
 * sections → blocs `type`/`titre`/`contenu_latex`, illustrations intégrées
 * à certains blocs) est normalisé vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 * Le chapitre 8 du JSON (synthèse méthodologique et exercices corrigés)
 * devient la dernière partie du cours.
 */

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawEditorialBlock[];
};

type RawChapterPart = {
  numero: number;
  titre: string;
  introduction?: string;
  sections: RawSubsection[];
};

type RawChapter = {
  metadata: {
    sous_titre?: string;
  };
  chapitres: RawChapterPart[];
};

const source = rawContent as unknown as RawChapter;

export const MATHS_STRUCTURES_ALGEBRIQUES_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.metadata.sous_titre) ?? "",
  sections: source.chapitres.map((chapter) => ({
    id: String(chapter.numero),
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.introduction),
    subsections: chapter.sections.map((section) => ({
      id: section.numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: normalizeEditorialBlocks(section.blocs),
    })),
  })),
};
