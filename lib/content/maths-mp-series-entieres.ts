import rawContent from "./maths-mp-series-entieres.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « series-entieres ».
 *
 * Source éditoriale : `maths-mp-series-entieres.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_SERIES_ENTIERES_CONTENT = rawContent as unknown as MathsRichChapterContent;
