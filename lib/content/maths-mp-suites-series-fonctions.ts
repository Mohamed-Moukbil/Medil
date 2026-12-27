import rawContent from "./maths-mp-suites-series-fonctions.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « suites-series-fonctions ».
 *
 * Source éditoriale : `maths-mp-suites-series-fonctions.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_SUITES_SERIES_FONCTIONS_CONTENT = rawContent as unknown as MathsRichChapterContent;
