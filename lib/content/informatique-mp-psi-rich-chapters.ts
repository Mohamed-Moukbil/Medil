import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chargement à la demande du contenu riche des cours d'informatique MP et PSI.
 *
 * Les chapitres communs avec le tronc commun MPSI / PCSI ou le programme MP2I
 * réutilisent leur contenu déjà rédigé ; les chapitres spécifiques (hachage,
 * files de priorité, complexité et cryptographie) disposent de leur propre JSON.
 */

const RICH_CHAPTER_LOADERS: Record<
  string,
  () => Promise<{ content: MathsRichChapterContent }>
> = {
  "methodes-programmation-analyse": async () => ({
    content: (await import("./info-methodes-analyse")).INFO_METHODES_ANALYSE_CONTENT,
  }),
  "discipline-programmation": async () => ({
    content: (await import("./info-mp2i-discipline-programmation"))
      .INFO_MP2I_DISCIPLINE_PROGRAMMATION_CONTENT,
  }),
  "structures-sequentielles": async () => ({
    content: (await import("./info-mp2i-structures-sequentielles"))
      .INFO_MP2I_STRUCTURES_SEQUENTIELLES_CONTENT,
  }),
  "recursivite-induction": async () => ({
    content: (await import("./info-mp2i-recursivite-induction"))
      .INFO_MP2I_RECURSIVITE_INDUCTION_CONTENT,
  }),
  "algorithmes-dichotomiques": async () => ({
    content: (await import("./info-algorithmes-dichotomiques"))
      .INFO_ALGORITHMES_DICHOTOMIQUES_CONTENT,
  }),
  tris: async () => ({
    content: (await import("./info-tris")).INFO_TRIS_CONTENT,
  }),
  "structures-hierarchiques": async () => ({
    content: (await import("./info-mp2i-structures-hierarchiques"))
      .INFO_MP2I_STRUCTURES_HIERARCHIQUES_CONTENT,
  }),
  "algorithmique-graphes": async () => ({
    content: (await import("./info-mp2i-algorithmique-graphes"))
      .INFO_MP2I_ALGORITHMIQUE_GRAPHES_CONTENT,
  }),
  "decomposition-sous-problemes": async () => ({
    content: (await import("./info-mp2i-decomposition-sous-problemes"))
      .INFO_MP2I_DECOMPOSITION_SOUS_PROBLEMES_CONTENT,
  }),
  "exploration-exhaustive": async () => ({
    content: (await import("./info-mp2i-exploration-exhaustive"))
      .INFO_MP2I_EXPLORATION_EXHAUSTIVE_CONTENT,
  }),
  "dictionnaires-programmation-dynamique": async () => ({
    content: (await import("./info-dictionnaires-programmation-dynamique"))
      .INFO_DICTIONNAIRES_PROGRAMMATION_DYNAMIQUE_CONTENT,
  }),
  "tables-hachage": async () => ({
    content: (await import("./info-mp-tables-hachage")).INFO_MP_TABLES_HACHAGE_CONTENT,
  }),
  "files-priorite-tas": async () => ({
    content: (await import("./info-mp-files-priorite-tas"))
      .INFO_MP_FILES_PRIORITE_TAS_CONTENT,
  }),
  "syntaxe-formules-logiques": async () => ({
    content: (await import("./info-mp2i-syntaxe-logique"))
      .INFO_MP2I_SYNTAXE_LOGIQUE_CONTENT,
  }),
  "semantique-verite": async () => ({
    content: (await import("./info-mp2i-semantique-verite"))
      .INFO_MP2I_SEMANTIQUE_VERITE_CONTENT,
  }),
  "algorithmique-textes": async () => ({
    content: (await import("./info-mp2i-algorithmique-textes"))
      .INFO_MP2I_ALGORITHMIQUE_TEXTES_CONTENT,
  }),
  "bases-de-donnees": async () => ({
    content: (await import("./info-mp2i-bases-de-donnees"))
      .INFO_MP2I_BASES_DE_DONNEES_CONTENT,
  }),
  "validation-test": async () => ({
    content: (await import("./info-mp2i-validation-tests"))
      .INFO_MP2I_VALIDATION_TESTS_CONTENT,
  }),
  "gestion-memoire": async () => ({
    content: (await import("./info-mp2i-gestion-memoire"))
      .INFO_MP2I_GESTION_MEMOIRE_CONTENT,
  }),
  "complexite-classes": async () => ({
    content: (await import("./info-mp-complexite-classes"))
      .INFO_MP_COMPLEXITE_CLASSES_CONTENT,
  }),
  "cryptographie-arithmetique": async () => ({
    content: (await import("./info-mp-cryptographie-arithmetique"))
      .INFO_MP_CRYPTOGRAPHIE_ARITHMETIQUE_CONTENT,
  }),
};

/** Contenu riche d'un chapitre d'informatique MP ou PSI. */
export async function loadInformatiqueMpPsiRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
