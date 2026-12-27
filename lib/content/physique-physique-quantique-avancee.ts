import rawContent from "./physique-physique-quantique-avancee.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Physique quantique : dualité et équation de Schrödinger ».
 *
 * Le contenu éditorial est stocké dans `physique-physique-quantique-avancee.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_PHYSIQUE_QUANTIQUE_AVANCEE_CONTENT = rawContent as unknown as MathsRichChapterContent;
