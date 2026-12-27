import rawContent from "./physique-ondes-electromagnetiques.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Ondes électromagnétiques dans le vide et les milieux ».
 *
 * Le contenu éditorial est stocké dans `physique-ondes-electromagnetiques.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_ONDES_ELECTROMAGNETIQUES_CONTENT = rawContent as unknown as MathsRichChapterContent;
