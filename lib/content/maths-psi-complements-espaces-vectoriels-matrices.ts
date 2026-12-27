import rawContent from "./maths-psi-complements-espaces-vectoriels-matrices.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre PSI « Compléments sur les espaces vectoriels, les endomorphismes et les matrices ».
 *
 * Le contenu éditorial est stocké dans `maths-psi-complements-espaces-vectoriels-matrices.json` et chargé à la demande
 * par `loadMathsRichChapter` / `loadPhysiqueRichChapter`.
 */
export const MATHS_PSI_COMPLEMENTS_ESPACES_VECTORIELS_MATRICES_CONTENT = rawContent as unknown as MathsRichChapterContent;
