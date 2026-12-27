import rawContent from "./physique-thermodynamique-avancee.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Thermodynamique avancée : potentiels et transitions de phase ».
 *
 * Le contenu éditorial est stocké dans `physique-thermodynamique-avancee.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_THERMODYNAMIQUE_AVANCEE_CONTENT = rawContent as unknown as MathsRichChapterContent;
