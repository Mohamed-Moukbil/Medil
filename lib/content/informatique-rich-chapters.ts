import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chargement à la demande du contenu riche d’un chapitre d’informatique
 * (tronc commun MPSI / PCSI, premier semestre).
 *
 * Même principe que `physique-rich-chapters.ts` : l’adaptateur (et le JSON
 * éditorial) ne sont importés que pour la page du chapitre concerné.
 */

const RICH_CHAPTER_LOADERS: Record<
  string,
  () => Promise<{ content: MathsRichChapterContent }>
> = {
  "recherche-sequentielle-dictionnaire": async () => ({
    content: (await import("./info-recherche-dictionnaire"))
      .INFO_RECHERCHE_DICTIONNAIRE_CONTENT,
  }),
  "manipulations-tableau": async () => ({
    content: (await import("./info-manipulations-tableau"))
      .INFO_MANIPULATIONS_TABLEAU_CONTENT,
  }),
  "boucles-imbriquees": async () => ({
    content: (await import("./info-boucles-imbriquees"))
      .INFO_BOUCLES_IMBRIQUEES_CONTENT,
  }),
  "modules-bibliotheques": async () => ({
    content: (await import("./info-modules-bibliotheques"))
      .INFO_MODULES_BIBLIOTHEQUES_CONTENT,
  }),
  "algorithmes-dichotomiques": async () => ({
    content: (await import("./info-algorithmes-dichotomiques"))
      .INFO_ALGORITHMES_DICHOTOMIQUES_CONTENT,
  }),
  "fonctions-recursives": async () => ({
    content: (await import("./info-fonctions-recursives"))
      .INFO_FONCTIONS_RECURSIVES_CONTENT,
  }),
  "algorithmes-gloutons": async () => ({
    content: (await import("./info-algorithmes-gloutons"))
      .INFO_ALGORITHMES_GLOUTONS_CONTENT,
  }),
  "matrices-pixels-images": async () => ({
    content: (await import("./info-matrices-images"))
      .INFO_MATRICES_IMAGES_CONTENT,
  }),
  "tris": async () => ({
    content: (await import("./info-tris")).INFO_TRIS_CONTENT,
  }),
  "methodes-programmation-analyse": async () => ({
    content: (await import("./info-methodes-analyse"))
      .INFO_METHODES_ANALYSE_CONTENT,
  }),
  "representation-des-nombres": async () => ({
    content: (await import("./info-representation-nombres"))
      .INFO_REPRESENTATION_NOMBRES_CONTENT,
  }),
  "bases-des-graphes": async () => ({
    content: (await import("./info-graphes-plus-courts-chemins"))
      .INFO_GRAPHES_PLUS_COURTS_CHEMINS_CONTENT,
  }),
  "bases-de-donnees": async () => ({
    content: (await import("./info-bases-de-donnees"))
      .INFO_BASES_DE_DONNEES_CONTENT,
  }),
  "dictionnaires-programmation-dynamique": async () => ({
    content: (await import("./info-dictionnaires-programmation-dynamique"))
      .INFO_DICTIONNAIRES_PROGRAMMATION_DYNAMIQUE_CONTENT,
  }),
  "algorithmique-ia-jeux": async () => ({
    content: (await import("./info-ia-jeux")).INFO_IA_JEUX_CONTENT,
  }),
};

/** Contenu riche du chapitre, ou `null` pour les chapitres au format compact. */
export async function loadInformatiqueRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
