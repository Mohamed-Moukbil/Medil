import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME_3 = 3;
const THEME_3_TITLE = "Structures de données";
const THEME_4 = 4;
const THEME_4_TITLE = "Algorithmique";
const THEME_6 = 6;
const THEME_6_TITLE = "Logique";
const THEME_7 = 7;
const THEME_7_TITLE = "Bases de données";

export const INFORMATIQUE_MP2I_SEMESTER_2: ComputerScienceCourseChapter[] = [
  {
    id: "structures-hierarchiques",
    number: "3.3",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Structures de données hiérarchiques.",
    objectives: [
      "Représenter arbres et arbres binaires.",
      "Parcourir un arbre dans différents ordres.",
      "Estimer les coûts des opérations.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "structures-relationnelles",
    number: "3.4",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Structures de données relationnelles.",
    objectives: [
      "Représenter un graphe par matrice ou listes d’adjacence.",
      "Parcourir un graphe en largeur et en profondeur.",
      "Calculer plus courts chemins et arbres couvrants de poids minimal.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 10,
  },
  {
    id: "exploration-exhaustive",
    number: "4.2",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Exploration exhaustive.",
    objectives: [
      "Explorer systématiquement un espace de solutions.",
      "Écrire un algorithme de backtracking.",
      "Évaluer le coût de l’exploration.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "decomposition-sous-problemes",
    number: "4.3",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Décomposition d’un problème en sous-problèmes.",
    objectives: [
      "Reconnaître une structure récursive.",
      "Écrire un algorithme divise-pour-régner.",
      "Choisir entre mémoïsation et programmation dynamique.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "algorithmique-textes",
    number: "4.4",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Algorithmique des textes.",
    objectives: [
      "Rechercher un motif dans un texte.",
      "Comprendre les automates et les expressions régulières.",
      "Comparer les algorithmes naïf et linéaire.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "algorithmique-graphes",
    number: "4.5",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Algorithmique des graphes.",
    objectives: [
      "Représenter un graphe efficacement.",
      "Parcourir un graphe.",
      "Calculer des chemins et des composantes.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 11,
  },
  {
    id: "syntaxe-formules-logiques",
    number: "6.1",
    semester: 2,
    theme: THEME_6,
    themeTitle: THEME_6_TITLE,
    title: "Syntaxe des formules logiques.",
    objectives: [
      "Définir la syntaxe du calcul propositionnel.",
      "Distinguer formule, variable et connecteur.",
      "Construire et représenter des arbres syntaxiques.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "semantique-verite",
    number: "6.2",
    semester: 2,
    theme: THEME_6,
    themeTitle: THEME_6_TITLE,
    title: "Sémantique de vérité du calcul propositionnel.",
    objectives: [
      "Évaluer une formule dans une valuation.",
      "Construire une table de vérité.",
      "Reconnaître tautologies, contradictions et équivalences.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "bases-de-donnees",
    number: "7",
    semester: 2,
    theme: THEME_7,
    themeTitle: THEME_7_TITLE,
    title: "Bases de données.",
    objectives: [
      "Concevoir une base relationnelle.",
      "Écrire des requêtes SQL.",
      "Comprendre contraintes et jointures.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 11,
  },
];
