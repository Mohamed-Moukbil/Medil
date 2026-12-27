/**
 * Sommaire compact du cours de maths MP.
 *
 * Même rôle que `maths-pcsi-library.ts` : uniquement les métadonnées
 * nécessaires à la bibliothèque de cours (`course-library`), sans importer le
 * contenu détaillé (`maths-mp.ts`, qui embarque les semestres et leurs
 * chapitres). Sans ce découplage, la page d’accueil et `/cours` paieraient le
 * chargement des JSON éditoriaux à chaque démarrage du Worker Cloudflare.
 *
 * Les métadonnées ci-dessous doivent rester alignées sur `MATHS_MP_CHAPTERS`
 * (vérifié par `maths-mp-library.test.ts`).
 */
export type MathsMpLibraryChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  subtitle?: string;
};

/** Chemin de base du cours de maths MP. */
export const MATHS_MP_COURSE_PATH = "/cours/maths-mp";

export const MATHS_MP_LIBRARY_CHAPTERS: readonly MathsMpLibraryChapter[] = [
  {
    id: "complements-groupes-anneaux",
    number: 1,
    semester: 1,
    title: "Compléments sur les groupes et les anneaux",
  },
  {
    id: "ideaux-z-nz-kx",
    number: 2,
    semester: 1,
    title: "Idéaux de ℤ, anneaux ℤ/nℤ et arithmétique de K[X]",
  },
  {
    id: "elements-propres-polynome-caracteristique",
    number: 3,
    semester: 1,
    title: "Éléments propres et polynôme caractéristique",
  },
  {
    id: "diagonalisation-trigonalisation",
    number: 4,
    semester: 1,
    title: "Diagonalisation, trigonalisation et nilpotence",
  },
  {
    id: "polynomes-endomorphismes",
    number: 5,
    semester: 1,
    title: "Polynômes d’endomorphismes et sous-espaces caractéristiques",
  },
  {
    id: "adjoint-matrices-orthogonales",
    number: 6,
    semester: 1,
    title: "Adjoint d’un endomorphisme et matrices orthogonales",
  },
  {
    id: "isometries-theoreme-spectral",
    number: 7,
    semester: 1,
    title: "Isométries vectorielles et théorème spectral",
  },
  {
    id: "topologie-evn",
    number: 8,
    semester: 1,
    title: "Topologie des espaces vectoriels normés",
  },
  {
    id: "compacite-connexite",
    number: 9,
    semester: 1,
    title: "Compacité et connexité par arcs",
  },
  {
    id: "series-numeriques-vectorielles",
    number: 10,
    semester: 1,
    title: "Séries numériques et vectorielles",
  },
  {
    id: "familles-sommables",
    number: 11,
    semester: 2,
    title: "Ensembles dénombrables et familles sommables",
  },
  {
    id: "suites-series-fonctions",
    number: 12,
    semester: 2,
    title: "Suites et séries de fonctions",
  },
  {
    id: "series-entieres",
    number: 13,
    semester: 2,
    title: "Séries entières",
  },
  {
    id: "fonctions-vectorielles",
    number: 14,
    semester: 2,
    title: "Fonctions vectorielles",
  },
  {
    id: "integration-generalisee",
    number: 15,
    semester: 2,
    title: "Intégration sur un intervalle quelconque",
  },
  {
    id: "convergence-dominee-integrales-parametres",
    number: 16,
    semester: 2,
    title: "Convergence dominée et intégrales à paramètres",
  },
  {
    id: "equations-differentielles-lineaires",
    number: 17,
    semester: 2,
    title: "Équations différentielles linéaires",
  },
  {
    id: "probabilites-discretes",
    number: 18,
    semester: 2,
    title: "Probabilités sur un univers discret",
  },
  {
    id: "fonctions-generatrices-lgn",
    number: 19,
    semester: 2,
    title: "Fonctions génératrices, inégalités et loi faible des grands nombres",
  },
  {
    id: "calcul-differentiel-optimisation",
    number: 20,
    semester: 2,
    title: "Calcul différentiel et optimisation",
  },
];
