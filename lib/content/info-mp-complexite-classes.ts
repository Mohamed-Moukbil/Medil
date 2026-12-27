import rawContent from "./info-mp-complexite-classes.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Complexité, classes P et NP ».
 *
 * Le contenu éditorial est stocké dans `info-mp-complexite-classes.json` et chargé à la demande
 * par `loadInformatiqueMpPsiRichChapter`.
 */
export const INFO_MP_COMPLEXITE_CLASSES_CONTENT = rawContent as unknown as MathsRichChapterContent;
