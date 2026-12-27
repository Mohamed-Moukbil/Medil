/**
 * Sommaire compact du cours de maths PSI.
 *
 * Même rôle que `maths-mp-library.ts` : uniquement les métadonnées nécessaires
 * à la bibliothèque de cours, sans importer le contenu détaillé.
 * Les métadonnées ci-dessous doivent rester alignées sur `MATHS_PSI_CHAPTERS`
 * (vérifié par `maths-psi-library.test.ts`).
 */
export type MathsPsiLibraryChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  subtitle?: string;
};

/** Chemin de base du cours de maths PSI. */
export const MATHS_PSI_COURSE_PATH = "/cours/maths-psi";

export const MATHS_PSI_LIBRARY_CHAPTERS: readonly MathsPsiLibraryChapter[] = [
  {
    id: "complements-espaces-vectoriels-matrices",
    number: 1,
    semester: 1,
    title: "Compléments sur les espaces vectoriels, les endomorphismes et les matrices",
  },
  {
    id: "elements-propres-polynome-caracteristique",
    number: 2,
    semester: 1,
    title: "Éléments propres et polynôme caractéristique",
  },
  {
    id: "reduction-endomorphismes-matrices",
    number: 3,
    semester: 1,
    title: "Réduction des endomorphismes et des matrices carrées",
  },
  {
    id: "polynomes-endomorphismes",
    number: 4,
    semester: 1,
    title: "Polynômes d’endomorphismes et sous-espaces caractéristiques",
  },
  {
    id: "espaces-prehilbertiens-reels-psi",
    number: 5,
    semester: 1,
    title: "Espaces préhilbertiens réels et projection orthogonale",
  },
  {
    id: "endomorphismes-espace-euclidien",
    number: 6,
    semester: 1,
    title: "Endomorphismes d’un espace euclidien",
  },
  {
    id: "espaces-vectoriels-normes",
    number: 7,
    semester: 1,
    title: "Espaces vectoriels normés",
  },
  {
    id: "compacite-dimension-finie",
    number: 8,
    semester: 1,
    title: "Compacité et continuité en dimension finie",
  },
  {
    id: "series-numeriques",
    number: 9,
    semester: 2,
    title: "Compléments sur les séries numériques",
  },
  {
    id: "suites-series-fonctions",
    number: 10,
    semester: 2,
    title: "Suites et séries de fonctions",
  },
  {
    id: "series-entieres",
    number: 11,
    semester: 2,
    title: "Séries entières",
  },
  {
    id: "integration-intervalle-quelconque",
    number: 12,
    semester: 2,
    title: "Intégration sur un intervalle quelconque",
  },
  {
    id: "convergence-dominee-integrales-parametres",
    number: 13,
    semester: 2,
    title: "Convergence dominée et intégrales à paramètres",
  },
  {
    id: "ensembles-denombrables-familles-sommables",
    number: 14,
    semester: 2,
    title: "Ensembles dénombrables et familles sommables",
  },
  {
    id: "probabilites-variables-discretes",
    number: 15,
    semester: 2,
    title: "Probabilités et variables aléatoires discrètes",
  },
  {
    id: "fonctions-generatrices-lgn",
    number: 16,
    semester: 2,
    title: "Fonctions génératrices et loi faible des grands nombres",
  },
  {
    id: "equations-differentielles-lineaires",
    number: 17,
    semester: 2,
    title: "Équations différentielles linéaires scalaires",
  },
  {
    id: "derivabilite-fonctions-vectorielles",
    number: 18,
    semester: 2,
    title: "Dérivabilité des fonctions vectorielles",
  },
  {
    id: "fonctions-plusieurs-variables-psi",
    number: 19,
    semester: 2,
    title: "Fonctions de plusieurs variables et optimisation",
  },
];
