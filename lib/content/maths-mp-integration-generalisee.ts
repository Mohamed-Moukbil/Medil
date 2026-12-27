import rawContent from "./maths-mp-integration-generalisee.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre MP « integration-generalisee ».
 *
 * Source éditoriale : `maths-mp-integration-generalisee.json`, importée telle quelle pour rester
 * la référence unique du contenu. Le typage est vérifié par
 * `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_MP_INTEGRATION_GENERALISEE_CONTENT = rawContent as unknown as MathsRichChapterContent;
