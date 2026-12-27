import rawContent from "./maths-mp-series-numeriques-vectorielles.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « series-numeriques-vectorielles ».
 *
 * Source éditoriale : `maths-mp-series-numeriques-vectorielles.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_SERIES_NUMERIQUES_VECTORIELLES_CONTENT = rawContent as unknown as MathsRichChapterContent;
