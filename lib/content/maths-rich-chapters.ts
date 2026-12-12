import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chargement à la demande du contenu riche d’un chapitre de maths.
 *
 * Chaque loader importe dynamiquement l’adaptateur du chapitre concerné :
 * une page de chapitre ne paie alors que le JSON et la normalisation de son
 * propre chapitre, au lieu de tous (~700 Ko de JSON éditorial et leurs
 * copies normalisées) à chaque démarrage d’isolate Cloudflare.
 */

const RICH_CHAPTER_LOADERS: Record<
  string,
  () => Promise<{ content: MathsRichChapterContent }>
> = {
  "raisonnement-vocabulaire-ensembliste": async () => ({
    content: (await import("./maths-raisonnement-ensembles")).MATHS_RAISONNEMENT_CONTENT,
  }),
  "calcul-algebrique-trigonometrie": async () => ({
    content: (await import("./maths-calcul-algebrique-trigonometrie"))
      .MATHS_CALCUL_ALGEBRIQUE_CONTENT,
  }),
  "nombres-complexes": async () => ({
    content: (await import("./maths-nombres-complexes")).MATHS_NOMBRES_COMPLEXES_CONTENT,
  }),
  "calcul-differentiel-integral": async () => ({
    content: (await import("./maths-calcul-differentiel-integral"))
      .MATHS_CALCUL_DIFF_INTEGRAL_CONTENT,
  }),
  "nombres-reels-suites": async () => ({
    content: (await import("./maths-nombres-reels-suites")).MATHS_NOMBRES_REELS_SUITES_CONTENT,
  }),
  "fonctions-limites-continuite-derivabilite-convexite": async () => ({
    content: (await import("./maths-fonctions-variable-reelle"))
      .MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT,
  }),
  "arithmetique-entiers-relatifs": async () => ({
    content: (await import("./maths-arithmetique-z")).MATHS_ARITHMETIQUE_Z_CONTENT,
  }),
  "structures-algebriques-usuelles": async () => ({
    content: (await import("./maths-structures-algebriques"))
      .MATHS_STRUCTURES_ALGEBRIQUES_CONTENT,
  }),
  "calcul-matriciel-systemes-lineaires": async () => ({
    content: (await import("./maths-calcul-matriciel"))
      .MATHS_CALCUL_MATRICIEL_CONTENT,
  }),
  "polynomes-fractions-rationnelles": async () => ({
    content: (await import("./maths-polynomes-fractions-rationnelles"))
      .MATHS_POLYNOMES_FRACTIONS_CONTENT,
  }),
  // Variante PCSI du chapitre « Polynômes et fractions rationnelles » :
  // même contenu, l'intitulé PCSI omet simplement « fractions rationnelles ».
  polynomes: async () => ({
    content: (await import("./maths-polynomes-fractions-rationnelles"))
      .MATHS_POLYNOMES_FRACTIONS_CONTENT,
  }),
  "analyse-asymptotique": async () => ({
    content: (await import("./maths-analyse-asymptotique"))
      .MATHS_ANALYSE_ASYMPTOTIQUE_CONTENT,
  }),
  "espaces-vectoriels-applications-lineaires": async () => ({
    content: (await import("./maths-espaces-vectoriels"))
      .MATHS_ESPACES_VECTORIELS_CONTENT,
  }),
  "matrices-applications-lineaires": async () => ({
    content: (await import("./maths-matrices")).MATHS_MATRICES_CONTENT,
  }),
  "groupe-symetrique-determinants": async () => ({
    content: (await import("./maths-groupe-symetrique-determinants"))
      .MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT,
  }),
  integration: async () => ({
    content: (await import("./maths-integration")).MATHS_INTEGRATION_CONTENT,
  }),
  denombrement: async () => ({
    content: (await import("./maths-denombrement")).MATHS_DENOMBREMENT_CONTENT,
  }),
  "probabilites-univers-fini": async () => ({
    content: (await import("./maths-probabilites")).MATHS_PROBABILITES_CONTENT,
  }),
  "espaces-prehilbertiens-reels": async () => ({
    content: (await import("./maths-espaces-prehilbertiens"))
      .MATHS_ESPACES_PREHILBERTIENS_CONTENT,
  }),
  "procedes-sommatoires-discrets": async () => ({
    content: (await import("./maths-procedes-sommatoires"))
      .MATHS_PROCEDES_SOMMATOIRES_CONTENT,
  }),
  "fonctions-deux-variables": async () => ({
    content: (await import("./maths-fonctions-deux-variables"))
      .MATHS_FONCTIONS_DEUX_VARIABLES_CONTENT,
  }),
  // Variante PCSI « Matrices et déterminants » : parties I–II du cours
  // Matrices + parties II–III (formes multilinéaires, déterminant) du cours
  // Groupe symétrique et déterminants, renumérotées 1–4.
  "matrices-determinants": async () => {
    const [matrices, determinants] = await Promise.all([
      import("./maths-matrices"),
      import("./maths-groupe-symetrique-determinants"),
    ]);
    const parts = [
      ...matrices.MATHS_MATRICES_CONTENT.sections.slice(0, 2),
      ...determinants.MATHS_GROUPE_SYMETRIQUE_DETERMINANTS_CONTENT.sections.slice(1, 3),
    ];
    return {
      content: {
        introduction: matrices.MATHS_MATRICES_CONTENT.introduction,
        sections: parts.map((section, index) => ({
          ...section,
          id: String(index + 1),
          subsections: section.subsections.map((subsection, subIndex) => ({
            ...subsection,
            id: `${index + 1}.${subIndex + 1}`,
          })),
        })),
      },
    };
  },
  // Variante PCSI du chapitre « Fonctions » : même contenu sans la convexité (partie IV).
  "fonctions-limites-continuite-derivabilite": async () => {
    const content = (await import("./maths-fonctions-variable-reelle"))
      .MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT;
    return { content: { ...content, sections: content.sections.slice(0, 3) } };
  },
};

/** Contenu riche du chapitre, ou `null` pour les chapitres au format compact. */
export async function loadMathsRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
