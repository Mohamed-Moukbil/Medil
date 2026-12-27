import rawContent from "./maths-mp-compacite-connexite.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « compacite-connexite ».
 *
 * Source éditoriale : `maths-mp-compacite-connexite.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_COMPACITE_CONNEXITE_CONTENT = rawContent as unknown as MathsRichChapterContent;
