import rawContent from "./physique-electromagnetisme-maxwell.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Électromagnétisme : équations de Maxwell et potentiels ».
 *
 * Le contenu éditorial est stocké dans `physique-electromagnetisme-maxwell.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_ELECTROMAGNETISME_MAXWELL_CONTENT = rawContent as unknown as MathsRichChapterContent;
