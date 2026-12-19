import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chargement à la demande du contenu riche d’un chapitre d’informatique
 * MP2I (premier semestre).
 *
 * Même principe que `informatique-rich-chapters.ts` (tronc commun
 * MPSI / PCSI) : l’adaptateur (et le JSON éditorial) ne sont importés que
 * pour la page du chapitre concerné.
 */

const RICH_CHAPTER_LOADERS: Record<
  string,
  () => Promise<{ content: MathsRichChapterContent }>
> = {
  "algorithmes-programmes": async () => ({
    content: (await import("./info-mp2i-algorithmes-programmes"))
      .INFO_MP2I_ALGORITHMES_PROGRAMMES_CONTENT,
  }),
  "discipline-programmation": async () => ({
    content: (await import("./info-mp2i-discipline-programmation"))
      .INFO_MP2I_DISCIPLINE_PROGRAMMATION_CONTENT,
  }),
  "recursivite-induction": async () => ({
    content: (await import("./info-mp2i-recursivite-induction"))
      .INFO_MP2I_RECURSIVITE_INDUCTION_CONTENT,
  }),
  "types-abstraction": async () => ({
    content: (await import("./info-mp2i-types-abstraction"))
      .INFO_MP2I_TYPES_ABSTRACTION_CONTENT,
  }),
  "structures-sequentielles": async () => ({
    content: (await import("./info-mp2i-structures-sequentielles"))
      .INFO_MP2I_STRUCTURES_SEQUENTIELLES_CONTENT,
  }),
  "gestion-memoire": async () => ({
    content: (await import("./info-mp2i-gestion-memoire"))
      .INFO_MP2I_GESTION_MEMOIRE_CONTENT,
  }),
  "gestion-fichiers": async () => ({
    content: (await import("./info-mp2i-fichiers-io")).INFO_MP2I_FICHIERS_IO_CONTENT,
  }),
  "validation-test": async () => ({
    content: (await import("./info-mp2i-validation-tests"))
      .INFO_MP2I_VALIDATION_TESTS_CONTENT,
  }),
  "structures-hierarchiques": async () => ({
    content: (await import("./info-mp2i-structures-hierarchiques"))
      .INFO_MP2I_STRUCTURES_HIERARCHIQUES_CONTENT,
  }),
  "structures-relationnelles": async () => ({
    content: (await import("./info-mp2i-structures-relationnelles"))
      .INFO_MP2I_STRUCTURES_RELATIONNELLES_CONTENT,
  }),
  "exploration-exhaustive": async () => ({
    content: (await import("./info-mp2i-exploration-exhaustive"))
      .INFO_MP2I_EXPLORATION_EXHAUSTIVE_CONTENT,
  }),
  "decomposition-sous-problemes": async () => ({
    content: (await import("./info-mp2i-decomposition-sous-problemes"))
      .INFO_MP2I_DECOMPOSITION_SOUS_PROBLEMES_CONTENT,
  }),
  "algorithmique-textes": async () => ({
    content: (await import("./info-mp2i-algorithmique-textes"))
      .INFO_MP2I_ALGORITHMIQUE_TEXTES_CONTENT,
  }),
  "algorithmique-graphes": async () => ({
    content: (await import("./info-mp2i-algorithmique-graphes"))
      .INFO_MP2I_ALGORITHMIQUE_GRAPHES_CONTENT,
  }),
  "syntaxe-formules-logiques": async () => ({
    content: (await import("./info-mp2i-syntaxe-logique"))
      .INFO_MP2I_SYNTAXE_LOGIQUE_CONTENT,
  }),
  "semantique-verite": async () => ({
    content: (await import("./info-mp2i-semantique-verite"))
      .INFO_MP2I_SEMANTIQUE_VERITE_CONTENT,
  }),
  "bases-de-donnees": async () => ({
    content: (await import("./info-mp2i-bases-de-donnees"))
      .INFO_MP2I_BASES_DE_DONNEES_CONTENT,
  }),
};

/** Contenu riche du chapitre, ou `null` pour les chapitres au format compact. */
export async function loadInformatiqueMp2iRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
