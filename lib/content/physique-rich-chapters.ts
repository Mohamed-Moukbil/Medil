import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chargement à la demande du contenu riche d’un chapitre de physique.
 *
 * Même principe que `maths-rich-chapters.ts` : l’adaptateur (et le JSON
 * éditorial) ne sont importés que pour la page du chapitre concerné, au
 * lieu d’être embarqués dans chaque isolate Cloudflare.
 */

const RICH_CHAPTER_LOADERS: Record<
  string,
  () => Promise<{ content: MathsRichChapterContent }>
> = {
  "formation-des-images": async () => ({
    content: (await import("./physique-formation-des-images"))
      .PHYSIQUE_FORMATION_DES_IMAGES_CONTENT,
  }),
};

/** Contenu riche du chapitre, ou `null` pour les chapitres au format compact. */
export async function loadPhysiqueRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
