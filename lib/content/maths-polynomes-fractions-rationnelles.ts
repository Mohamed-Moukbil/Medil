import rawContent from "./maths-polynomes-fractions-rationnelles.json";
import {
  normalizeEditorialBlocks,
  normalizeIllustrationBlock,
  normalizeRichText,
  type RawEditorialBlock,
  type RawEditorialIllustration,
} from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Polynômes et fractions rationnelles ».
 *
 * Le JSON éditorial (`maths-polynomes-fractions-rationnelles.json`,
 * chapitres → sections → blocs `type`/`titre`/`contenu_latex`) est
 * normalisé vers `MathsRichChapterContent` par
 * `maths-editorial-normalize.ts`, comme pour les chapitres précédents.
 * L'illustration portée par chaque chapitre est rattachée à la fin de sa
 * première sous-partie.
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
  illustration?: RawEditorialIllustration;
  sections: RawSubsection[];
};

type RawChapter = {
  chapitres: RawChapterPart[];
};

const source = rawContent as unknown as RawChapter;

export const MATHS_POLYNOMES_FRACTIONS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: source.chapitres.map((chapter) => ({
    id: String(chapter.numero),
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.introduction),
    subsections: chapter.sections.map((section, index) => ({
      id: section.numero,
      title: normalizeRichText(section.titre) ?? section.titre,
      blocks: [
        ...normalizeEditorialBlocks(section.blocs),
        ...(index === 0 && chapter.illustration
          ? [normalizeIllustrationBlock(chapter.illustration)]
          : []),
      ],
    })),
  })),
};
