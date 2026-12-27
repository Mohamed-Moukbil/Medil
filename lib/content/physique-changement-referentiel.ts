import rawContent from "./physique-changement-referentiel.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Changement de référentiel et référentiels non galiléens ».
 *
 * Le contenu éditorial est stocké dans `physique-changement-referentiel.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_CHANGEMENT_REFERENTIEL_CONTENT = rawContent as unknown as MathsRichChapterContent;
