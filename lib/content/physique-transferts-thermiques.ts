import rawContent from "./physique-transferts-thermiques.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Transferts thermiques et diffusion ».
 *
 * Le contenu éditorial est stocké dans `physique-transferts-thermiques.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_TRANSFERTS_THERMIQUES_CONTENT = rawContent as unknown as MathsRichChapterContent;
