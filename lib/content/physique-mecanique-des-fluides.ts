import rawContent from "./physique-mecanique-des-fluides.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Mécanique des fluides ».
 *
 * Le contenu éditorial est stocké dans `physique-mecanique-des-fluides.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_MECANIQUE_DES_FLUIDES_CONTENT = rawContent as unknown as MathsRichChapterContent;
