import rawContent from "./info-mp-cryptographie-arithmetique.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Arithmétique modulaire et cryptographie ».
 *
 * Le contenu éditorial est stocké dans `info-mp-cryptographie-arithmetique.json` et chargé à la demande
 * par `loadInformatiqueMpPsiRichChapter`.
 */
export const INFO_MP_CRYPTOGRAPHIE_ARITHMETIQUE_CONTENT = rawContent as unknown as MathsRichChapterContent;
