import rawContent from "./physique-optique-ondulatoire.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Optique ondulatoire : interférences et diffraction ».
 *
 * Le contenu éditorial est stocké dans `physique-optique-ondulatoire.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_OPTIQUE_ONDULATOIRE_CONTENT = rawContent as unknown as MathsRichChapterContent;
