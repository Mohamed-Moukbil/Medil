import rawContent from "./maths-mp-probabilites-discretes.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « probabilites-discretes ».
 *
 * Source éditoriale : `maths-mp-probabilites-discretes.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_PROBABILITES_DISCRETES_CONTENT = rawContent as unknown as MathsRichChapterContent;
