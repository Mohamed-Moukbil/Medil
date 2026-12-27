import rawContent from "./maths-mp-familles-sommables.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « familles-sommables ».
 *
 * Source éditoriale : `maths-mp-familles-sommables.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_FAMILLES_SOMMABLES_CONTENT = rawContent as unknown as MathsRichChapterContent;
