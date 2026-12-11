import rawContent from "./maths-raisonnement-ensembles.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Raisonnement et vocabulaire ensembliste ».
 *
 * Source éditoriale : `maths-raisonnement-ensembles.json`. Le JSON est importé
 * tel quel pour rester la référence unique du contenu ; le typage est vérifié
 * par `MathsRichChapterContent` et par les tests de la bibliothèque de cours.
 */
export const MATHS_RAISONNEMENT_CONTENT = rawContent as unknown as MathsRichChapterContent;
