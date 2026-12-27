import rawContent from "./maths-mp-polynomes-endomorphismes.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « polynomes-endomorphismes ».
 *
 * Source éditoriale : `maths-mp-polynomes-endomorphismes.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_POLYNOMES_ENDOMORPHISMES_CONTENT = rawContent as unknown as MathsRichChapterContent;
