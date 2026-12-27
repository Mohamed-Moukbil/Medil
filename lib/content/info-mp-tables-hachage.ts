import rawContent from "./info-mp-tables-hachage.json";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Tables de hachage ».
 *
 * Le contenu éditorial est stocké dans `info-mp-tables-hachage.json` et chargé à la demande
 * par `loadInformatiqueMpPsiRichChapter`.
 */
export const INFO_MP_TABLES_HACHAGE_CONTENT = rawContent as unknown as MathsRichChapterContent;
