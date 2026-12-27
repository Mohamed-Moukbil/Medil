import type { MathsRichChapterContent } from "./maths-rich-types";
import { loadInformatiqueMp2iRichChapter } from "./informatique-mp2i-rich-chapters";
import { loadInformatiqueMpPsiRichChapter } from "./informatique-mp-psi-rich-chapters";

/**
 * Chargement à la demande du contenu riche du cours d'informatique MPI.
 *
 * Les dix-sept chapitres du programme MP2I/MPI réutilisent leur contenu riche,
 * complété par les chapitres de hachage, files de priorité et complexité.
 */
export async function loadInformatiqueMpiRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const mp2i = await loadInformatiqueMp2iRichChapter(chapterId);
  if (mp2i) return mp2i;
  return loadInformatiqueMpPsiRichChapter(chapterId);
}
