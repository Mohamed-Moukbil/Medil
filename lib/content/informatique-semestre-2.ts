import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME_2 = 2;
const THEME_2_TITLE = "Représentation de l’information";
const THEME_3 = 3;
const THEME_3_TITLE = "Données et algorithmes";

export const INFORMATIQUE_SEMESTER_2: ComputerScienceCourseChapter[] = [
  {
    id: "methodes-programmation-analyse",
    number: "2.1",
    semester: 2,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Méthodes de programmation et analyse des algorithmes.",
    objectives: [
      "Structurer un programme en fonctions et en modules.",
      "Prouver la correction d’une boucle par invariant.",
      "Estimer la complexité temporelle et spatiale.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "representation-des-nombres",
    number: "2.2",
    semester: 2,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Représentation des nombres.",
    objectives: [
      "Passer d’une base à une autre.",
      "Comprendre la représentation binaire des entiers.",
      "Expliquer les limites des nombres flottants.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 9,
  },
  {
    id: "bases-des-graphes",
    number: "2.3",
    semester: 2,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Bases des graphes, plus courts chemins.",
    objectives: [
      "Modéliser un problème par un graphe.",
      "Parcourir un graphe en largeur ou en profondeur.",
      "Calculer un plus court chemin.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "bases-de-donnees",
    number: "3.1",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Bases de données.",
    objectives: [
      "Concevoir un schéma relationnel.",
      "Écrire des requêtes SQL.",
      "Comprendre clés, contraintes et jointures.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 10,
  },
  {
    id: "dictionnaires-programmation-dynamique",
    number: "3.2",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Dictionnaires et programmation dynamique.",
    objectives: [
      "Mémoïser des résultats intermédiaires.",
      "Écrire une relation de récurrence.",
      "Résoudre un problème d’optimisation par programmation dynamique.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "algorithmique-ia-jeux",
    number: "3.3",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Algorithmique pour l’intelligence artificielle et l’étude des jeux.",
    objectives: [
      "Modéliser un jeu à deux joueurs.",
      "Appliquer minimax et l’élagage alpha-bêta.",
      "Comprendre le principe de l’apprentissage par renforcement.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
];
