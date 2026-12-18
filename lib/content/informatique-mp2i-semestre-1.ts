import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME_1 = 1;
const THEME_1_TITLE = "Méthodes de programmation";
const THEME_2 = 2;
const THEME_2_TITLE = "Récursivité et induction";
const THEME_3 = 3;
const THEME_3_TITLE = "Structures de données";
const THEME_5 = 5;
const THEME_5_TITLE = "Gestion des ressources de la machine";

export const INFORMATIQUE_MP2I_SEMESTER_1: ComputerScienceCourseChapter[] = [
  {
    id: "algorithmes-programmes",
    number: "1.1",
    semester: 1,
    theme: THEME_1,
    themeTitle: THEME_1_TITLE,
    title: "Algorithmes et programmes.",
    objectives: [
      "Distinguer spécification, algorithme et programme.",
      "Décrire un algorithme en pseudo-code.",
      "Passer d’une idée à une implémentation correcte.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 9,
  },
  {
    id: "discipline-programmation",
    number: "1.2",
    semester: 1,
    theme: THEME_1,
    themeTitle: THEME_1_TITLE,
    title: "Discipline de programmation.",
    objectives: [
      "Écrire un code lisible et défensif.",
      "Nommer variables et fonctions sans ambiguïté.",
      "Gérer les erreurs au lieu de les ignorer.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 10,
  },
  {
    id: "validation-test",
    number: "1.3",
    semester: 1,
    theme: THEME_1,
    themeTitle: THEME_1_TITLE,
    title: "Validation, test.",
    objectives: [
      "Concevoir des jeux de tests pertinents.",
      "Distinguer test unitaire, test d’intégration et test de non-régression.",
      "Utiliser assertions et outils de débogage.",
    ],
    sections: [
      {
        id: "tester-ce-qui-compte",
        kicker: "Cours",
        title: "Tester ce qui compte",
        paragraphs: [
          String.raw`Un test compare le résultat observé à un résultat attendu. Les cas limites — vide, un élément, borne, valeur invalide — révèlent la plupart des erreurs.`,
          String.raw`Les tests unitaires isolent une fonction ; les tests d’intégration vérifient les interactions ; les tests de non-régression figent les bugs corrigés.`,
        ],
        formula: String.raw`\text{couverture}\neq\text{correction}`,
        note: "Un jeu de tests qui ne teste que le cas nominal donne une fausse impression de sécurité.",
      },
      {
        id: "assertions-debogage",
        kicker: "Méthode",
        title: "Assertions et débogage",
        paragraphs: [
          String.raw`Une assertion documente une hypothèse et arrête le programme si elle est fausse. Elle se place aux endroits où une erreur silencieuse serait coûteuse.`,
          String.raw`Le débogage procède par réduction : reproduire, isoler, instrumenter, corriger, puis ajouter un test de non-régression.`,
        ],
        formula: String.raw`\texttt{assert(condition)}`,
        note: "En production, les assertions peuvent être désactivées ; ne pas les utiliser pour valider une entrée utilisateur.",
      },
    ],
  },
  {
    id: "recursivite-induction",
    number: "2",
    semester: 1,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Récursivité et induction.",
    objectives: [
      "Écrire une fonction récursive correcte.",
      "Prouver sa terminaison et sa correction par induction.",
      "Choisir entre récursion et itération.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "types-abstraction",
    number: "3.1",
    semester: 1,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Types et abstraction.",
    objectives: [
      "Distinguer type concret et interface abstraite.",
      "Utiliser le typage pour prévenir les erreurs.",
      "Définir une structure de données derrière une interface.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "structures-sequentielles",
    number: "3.2",
    semester: 1,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Structures de données séquentielles.",
    objectives: [
      "Comparer tableaux, listes et files.",
      "Choisir la structure selon les opérations dominantes.",
      "Estimer les coûts des opérations.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "gestion-memoire",
    number: "5.1",
    semester: 1,
    theme: THEME_5,
    themeTitle: THEME_5_TITLE,
    title: "Gestion de la mémoire d’un programme.",
    objectives: [
      "Distinguer pile, tas et segment statique.",
      "Comprendre allocation et libération.",
      "Éviter fuites et accès invalides.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 9,
  },
  {
    id: "gestion-fichiers",
    number: "5.2",
    semester: 1,
    theme: THEME_5,
    themeTitle: THEME_5_TITLE,
    title: "Gestion des fichiers et entrées-sorties.",
    objectives: [
      "Ouvrir, lire, écrire et fermer un fichier.",
      "Gérer les erreurs d’entrée-sortie.",
      "Distinguer texte et binaire.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueMp2iRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
];
