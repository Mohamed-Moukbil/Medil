/**
 * Sommaire compact du cours de maths PCSI.
 *
 * Même rôle que `maths-commun-library.ts` pour MPSI / MP2I : uniquement les
 * métadonnées nécessaires à la bibliothèque de cours (`course-library`),
 * sans importer le contenu détaillé (`maths-pcsi.ts`, qui embarque les
 * semestres et leurs chapitres riches). Sans ce découplage, la page d’accueil
 * et `/cours` paient le chargement et la normalisation de tous les JSON
 * éditoriaux des chapitres riches à chaque démarrage du Worker Cloudflare
 * (erreur 1102 : dépassement des limites CPU/mémoire).
 *
 * Les métadonnées ci-dessous doivent rester alignées sur
 * `MATHS_PCSI_CHAPTERS` (vérifié par `maths-pcsi-library.test.ts`).
 */
export type MathsPcsiLibraryChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  subtitle?: string;
};

/** Chemin de base du cours de maths PCSI. */
export const MATHS_PCSI_COURSE_PATH = "/cours/maths-pcsi";

export const MATHS_PCSI_LIBRARY_CHAPTERS: readonly MathsPcsiLibraryChapter[] = [
  {
    id: "raisonnement-vocabulaire-ensembliste",
    number: 1,
    semester: 1,
    title: "Raisonnement et vocabulaire ensembliste",
  },
  {
    id: "calcul-algebrique-trigonometrie",
    number: 2,
    semester: 1,
    title: "Compléments de calcul algébrique et de trigonométrie",
  },
  {
    id: "nombres-complexes",
    number: 3,
    semester: 1,
    title: "Nombres complexes",
  },
  {
    id: "calcul-differentiel-integral",
    number: 4,
    semester: 1,
    title: "Techniques fondamentales de calcul différentiel et intégral",
    subtitle:
      "A – Fonctions d’une variable réelle · B – Primitives et équations différentielles linéaires",
  },
  {
    id: "nombres-reels-suites",
    number: 5,
    semester: 1,
    title: "Nombres réels et suites numériques",
  },
  {
    id: "fonctions-limites-continuite-derivabilite",
    number: 6,
    semester: 1,
    title: "Fonctions d’une variable réelle : limites et continuité, dérivabilité",
    subtitle: "A – Limites et continuité · B – Dérivabilité",
  },
  {
    id: "calcul-matriciel-systemes-lineaires",
    number: 7,
    semester: 1,
    title: "Calcul matriciel et systèmes linéaires",
  },
  {
    id: "polynomes",
    number: 8,
    semester: 1,
    title: "Polynômes",
  },
  {
    id: "analyse-asymptotique",
    number: 9,
    semester: 2,
    title: "Analyse asymptotique",
  },
  {
    id: "espaces-vectoriels-applications-lineaires",
    number: 10,
    semester: 2,
    title: "Espaces vectoriels et applications linéaires",
    subtitle:
      "A – Espaces vectoriels · B – Espaces de dimension finie · C – Applications linéaires",
  },
  {
    id: "matrices-determinants",
    number: 11,
    semester: 2,
    title: "Matrices et déterminants",
    subtitle: "A – Matrices et applications linéaires · B – Déterminants",
  },
  {
    id: "integration",
    number: 12,
    semester: 2,
    title: "Intégration",
  },
  {
    id: "denombrement",
    number: 13,
    semester: 2,
    title: "Dénombrement",
  },
  {
    id: "probabilites-univers-fini",
    number: 14,
    semester: 2,
    title: "Probabilités",
    subtitle:
      "A – Probabilités sur un univers fini, variables aléatoires et lois · B – Espérance et variance",
  },
  {
    id: "espaces-prehilbertiens-reels",
    number: 15,
    semester: 2,
    title: "Espaces préhilbertiens réels",
  },
  {
    id: "series-numeriques",
    number: 16,
    semester: 2,
    title: "Séries numériques",
  },
  {
    id: "fonctions-deux-variables",
    number: 17,
    semester: 2,
    title: "Fonctions de deux variables",
  },
];
