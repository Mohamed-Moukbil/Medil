/**
 * Sommaire compact du cours de maths MPSI / MP2I.
 *
 * Ce fichier ne contient que les métadonnées nécessaires à la bibliothèque de
 * cours. Le contenu détaillé vit dans `maths-commun-semestre-1.ts` et
 * `maths-commun-semestre-2.ts`, pour ne pas l’embarquer dans le bundle client
 * de la page `/cours`.
 */
export type MathsLibraryChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  subtitle?: string;
};

export const MATHS_LIBRARY_CHAPTERS: readonly MathsLibraryChapter[] = [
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
    id: "fonctions-limites-continuite-derivabilite-convexite",
    number: 6,
    semester: 1,
    title:
      "Fonctions d’une variable réelle : limites, continuité, dérivabilité, convexité",
    subtitle: "A – Limites et continuité · B – Dérivabilité · C – Convexité",
  },
  {
    id: "arithmetique-entiers-relatifs",
    number: 7,
    semester: 1,
    title: "Arithmétique dans l’ensemble des entiers relatifs",
  },
  {
    id: "structures-algebriques-usuelles",
    number: 8,
    semester: 1,
    title: "Structures algébriques usuelles",
  },
  {
    id: "calcul-matriciel-systemes-lineaires",
    number: 9,
    semester: 1,
    title: "Calcul matriciel et systèmes linéaires",
  },
  {
    id: "polynomes-fractions-rationnelles",
    number: 10,
    semester: 1,
    title: "Polynômes et fractions rationnelles",
  },
  {
    id: "analyse-asymptotique",
    number: 11,
    semester: 2,
    title: "Analyse asymptotique",
  },
  {
    id: "espaces-vectoriels-applications-lineaires",
    number: 12,
    semester: 2,
    title: "Espaces vectoriels et applications linéaires",
    subtitle:
      "A – Espaces vectoriels · B – Dimension finie · C – Applications linéaires · D – Sous-espaces affines",
  },
  {
    id: "matrices-applications-lineaires",
    number: 13,
    semester: 2,
    title: "Matrices",
    subtitle:
      "A – Matrices et applications linéaires · B – Changements de bases, équivalence et similitude",
  },
  {
    id: "groupe-symetrique-determinants",
    number: 14,
    semester: 2,
    title: "Groupe symétrique et déterminants",
    subtitle: "A – Groupe symétrique · B – Déterminants",
  },
  {
    id: "integration",
    number: 15,
    semester: 2,
    title: "Intégration",
  },
  {
    id: "denombrement",
    number: 16,
    semester: 2,
    title: "Dénombrement",
  },
  {
    id: "probabilites-univers-fini",
    number: 17,
    semester: 2,
    title: "Probabilités",
    subtitle:
      "A – Probabilités sur un univers fini, variables aléatoires et lois · B – Espérance et variance",
  },
  {
    id: "espaces-prehilbertiens-reels",
    number: 18,
    semester: 2,
    title: "Espaces préhilbertiens réels",
  },
  {
    id: "procedes-sommatoires-discrets",
    number: 19,
    semester: 2,
    title: "Procédés sommatoires discrets",
  },
  {
    id: "fonctions-deux-variables",
    number: 20,
    semester: 2,
    title: "Fonctions de deux variables",
  },
];
