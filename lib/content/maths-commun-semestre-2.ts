import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme commun MPSI / MP2I — second semestre.
 *
 * Les chapitres 11 à 20 utilisent le format riche chargé à la demande
 * via `loadMathsRichChapter` ; les suivants gardent le format compact
 * (trois sections, une formule centrale et un point de vigilance).
 */
export const MATHS_SEMESTER_2: MathsCourseChapter[] = [
  {
    id: "analyse-asymptotique",
    number: 11,
    semester: 2,
    title: "Analyse asymptotique",
    tag: "Analyse",
    objectives: [
      "Comparer deux fonctions avec o, O et ~ sans confondre les ordres.",
      "Calculer un développement limité et l’utiliser pour lever une indétermination.",
      "Déterminer une asymptote et la position relative d’une courbe.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "espaces-vectoriels-applications-lineaires",
    number: 12,
    semester: 2,
    title: "Espaces vectoriels et applications linéaires",
    subtitle: "A – Espaces vectoriels · B – Dimension finie · C – Applications linéaires · D – Sous-espaces affines",
    tag: "Algèbre",
    objectives: [
      "Reconnaître un sous-espace vectoriel et une somme directe.",
      "Utiliser les notions de famille libre, génératrice et de base.",
      "Appliquer le théorème du rang et décrire un sous-espace affine.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "matrices-applications-lineaires",
    number: 13,
    semester: 2,
    title: "Matrices",
    subtitle: "A – Matrices et applications linéaires · B – Changements de bases, équivalence et similitude",
    tag: "Algèbre",
    objectives: [
      "Écrire la matrice d’une application linéaire dans des bases données.",
      "Effectuer un changement de base sans inverser le sens de la formule.",
      "Distinguer équivalence et similitude par leurs invariants.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "groupe-symetrique-determinants",
    number: 14,
    semester: 2,
    title: "Groupe symétrique et déterminants",
    subtitle: "A – Groupe symétrique · B – Déterminants",
    tag: "Algèbre",
    objectives: [
      "Décomposer une permutation en cycles et calculer sa signature.",
      "Calculer un déterminant par expansion ou opérations élémentaires.",
      "Utiliser le déterminant comme critère d’inversibilité et outil de volume.",
    ],
    sections: [],
    richSectionCount: 4,
  },
  {
    id: "integration",
    number: 15,
    semester: 2,
    title: "Intégration",
    tag: "Analyse",
    objectives: [
      "Utiliser les propriétés de l’intégrale de Riemann sur un segment.",
      "Calculer une intégrale par parties, changement de variable ou reconnaissance.",
      "Passer d’une somme de Riemann à une intégrale.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "denombrement",
    number: 16,
    semester: 2,
    title: "Dénombrement",
    tag: "Probabilités",
    objectives: [
      "Choisir le bon modèle de comptage selon l’ordre et les répétitions.",
      "Utiliser les coefficients binomiaux et les bijections.",
      "Compter les surjections par inclusion-exclusion.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "probabilites-univers-fini",
    number: 17,
    semester: 2,
    title: "Probabilités",
    subtitle: "A – Probabilités sur un univers fini, variables aléatoires et lois · B – Espérance et variance",
    tag: "Probabilités",
    objectives: [
      "Modéliser un espace probabilisé fini et conditionner proprement.",
      "Identifier la loi d’une variable aléatoire classique.",
      "Calculer espérance, variance et covariance sans hypothèse inutile.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "espaces-prehilbertiens-reels",
    number: 18,
    semester: 2,
    title: "Espaces préhilbertiens réels",
    tag: "Algèbre",
    objectives: [
      "Utiliser Cauchy-Schwarz et l’inégalité triangulaire.",
      "Construire une projection orthogonale et calculer une distance.",
      "Orthonormaliser une famille par le procédé de Gram-Schmidt.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "procedes-sommatoires-discrets",
    number: 19,
    semester: 2,
    title: "Procédés sommatoires discrets",
    tag: "Analyse",
    objectives: [
      "Réindexer et télescoper une somme sans erreur de bornes.",
      "Calculer les sommes classiques et les sommes pondérées par k.",
      "Intervertir deux sommes sur une famille finie.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "fonctions-deux-variables",
    number: 20,
    semester: 2,
    title: "Fonctions de deux variables",
    tag: "Analyse",
    objectives: [
      "Étudier la continuité et la différentiabilité d’une fonction de deux variables.",
      "Déterminer les extrema locaux grâce à la hessienne.",
      "Lire une surface par ses lignes de niveau et son gradient.",
    ],
    sections: [],
    richSectionCount: 7,
  },
];
