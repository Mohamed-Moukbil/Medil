import type { ComputerScienceCourseChapter } from "./informatique-types";

export type { ComputerScienceCourseChapter, ComputerScienceCourseSection } from "./informatique-types";

/**
 * Programme d'informatique MP.
 *
 * Les chapitres couvrent l'algorithmique, la programmation, les structures de
 * données, les graphes, la logique, les bases de données et la complexité.
 * Le contenu riche de chaque chapitre est chargé à la demande via
 * `loadInformatiqueMpPsiRichChapter`.
 */
export const INFORMATIQUE_MP_CHAPTERS: ComputerScienceCourseChapter[] = [
  {
    id: "methodes-programmation-analyse",
    number: "1",
    semester: 1,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Complexité et analyse des algorithmes",
    objectives: [
      "Mesurer la complexité d’un algorithme en fonction de la taille de l’entrée.",
      "Utiliser les notations asymptotiques et comparer deux algorithmes.",
      "Analyser la correction et la terminaison d’un algorithme.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "discipline-programmation",
    number: "2",
    semester: 1,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Discipline de programmation",
    objectives: [
      "Écrire un code lisible, testable et correctement commenté.",
      "Respecter les conventions de nommage et les types.",
      "Organiser un programme en fonctions et modules.",
    ],
    sections: [],
    richSectionCount: 10,
  },
  {
    id: "structures-sequentielles",
    number: "3",
    semester: 1,
    theme: 2,
    themeTitle: "Structures de données",
    title: "Structures de données séquentielles",
    objectives: [
      "Comparer tableaux, listes chaînées, piles et files.",
      "Choisir la structure adaptée aux opérations demandées.",
      "Analyser les complexités des opérations usuelles.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "recursivite-induction",
    number: "4",
    semester: 1,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Récursivité et induction",
    objectives: [
      "Écrire une fonction récursive correcte et démontrer sa terminaison.",
      "Utiliser l’induction pour prouver la correction.",
      "Analyser la complexité des appels récursifs.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "algorithmes-dichotomiques",
    number: "5",
    semester: 1,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Algorithmes dichotomiques",
    objectives: [
      "Maintenir un invariant de boucle dans une recherche dichotomique.",
      "Éviter les erreurs de bornes et de dépassement.",
      "Adapter la dichotomie aux problèmes de seuil.",
    ],
    sections: [],
    richSectionCount: 4,
  },
  {
    id: "tris",
    number: "6",
    semester: 1,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Tris comparatifs et tris linéaires",
    objectives: [
      "Implémenter et analyser les tris classiques.",
      "Comparer leurs complexités et leurs propriétés.",
      "Choisir un tri adapté aux contraintes de mémoire.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "structures-hierarchiques",
    number: "7",
    semester: 1,
    theme: 2,
    themeTitle: "Structures de données",
    title: "Arbres binaires et structures hiérarchiques",
    objectives: [
      "Parcourir un arbre en profondeur et en largeur.",
      "Implémenter un arbre binaire de recherche.",
      "Analyser les complexités des opérations sur les arbres.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "algorithmique-graphes",
    number: "8",
    semester: 1,
    theme: 3,
    themeTitle: "Graphes et optimisation",
    title: "Algorithmique des graphes",
    objectives: [
      "Représenter un graphe par matrice ou listes d’adjacence.",
      "Implémenter les parcours en largeur et en profondeur.",
      "Résoudre les problèmes de chemins et de connexité.",
    ],
    sections: [],
    richSectionCount: 11,
  },
  {
    id: "decomposition-sous-problemes",
    number: "9",
    semester: 1,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Décomposition d’un problème en sous-problèmes",
    objectives: [
      "Reconnaître une structure récursive ou diviser pour régner.",
      "Écrire la relation de récurrence d’un algorithme.",
      "Estimer la complexité par le théorème maître.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "exploration-exhaustive",
    number: "10",
    semester: 1,
    theme: 3,
    themeTitle: "Graphes et optimisation",
    title: "Exploration exhaustive et retour sur trace",
    objectives: [
      "Modéliser un problème de recherche de solution.",
      "Écrire un algorithme de backtracking avec élagage.",
      "Analyser le coût dans le pire cas.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "dictionnaires-programmation-dynamique",
    number: "11",
    semester: 2,
    theme: 3,
    themeTitle: "Graphes et optimisation",
    title: "Dictionnaires et programmation dynamique",
    objectives: [
      "Utiliser un dictionnaire pour mémoriser des résultats.",
      "Formuler une récurrence de programmation dynamique.",
      "Optimiser la mémoire d’une table dynamique.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "tables-hachage",
    number: "12",
    semester: 2,
    theme: 2,
    themeTitle: "Structures de données",
    title: "Tables de hachage",
    objectives: [
      "Comprendre le rôle d’une fonction de hachage.",
      "Gérer les collisions par chaînage ou adressage ouvert.",
      "Analyser les complexités moyennes et le rehachage.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "files-priorite-tas",
    number: "13",
    semester: 2,
    theme: 2,
    themeTitle: "Structures de données",
    title: "Files de priorité et tas binaires",
    objectives: [
      "Implémenter les opérations d’un tas binaire.",
      "Construire un tas en temps linéaire.",
      "Utiliser une file de priorité dans les algorithmes de graphes.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "syntaxe-formules-logiques",
    number: "14",
    semester: 2,
    theme: 4,
    themeTitle: "Logique, données et sécurité",
    title: "Syntaxe des formules logiques",
    objectives: [
      "Reconnaître la syntaxe du calcul propositionnel.",
      "Traduire un énoncé en formule logique.",
      "Manipuler les connecteurs et les variables.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "semantique-verite",
    number: "15",
    semester: 2,
    theme: 4,
    themeTitle: "Logique, données et sécurité",
    title: "Sémantique de vérité du calcul propositionnel",
    objectives: [
      "Évaluer une formule pour une affectation donnée.",
      "Reconnaître tautologies, contradictions et équivalences.",
      "Utiliser les tables de vérité et les formes normales.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "algorithmique-textes",
    number: "16",
    semester: 2,
    theme: 1,
    themeTitle: "Algorithmique et programmation",
    title: "Algorithmique des textes",
    objectives: [
      "Rechercher un motif dans un texte.",
      "Comparer les algorithmes naïfs et efficaces.",
      "Comprendre les automates de recherche de motifs.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "bases-de-donnees",
    number: "17",
    semester: 2,
    theme: 4,
    themeTitle: "Logique, données et sécurité",
    title: "Bases de données relationnelles",
    objectives: [
      "Concevoir un schéma relationnel simple.",
      "Écrire des requêtes SQL avec jointures et agrégats.",
      "Comprendre clés, contraintes et transactions.",
    ],
    sections: [],
    richSectionCount: 11,
  },
  {
    id: "complexite-classes",
    number: "18",
    semester: 2,
    theme: 4,
    themeTitle: "Logique, données et sécurité",
    title: "Complexité, classes P et NP",
    objectives: [
      "Définir les classes P et NP.",
      "Utiliser les certificats et les réductions polynomiales.",
      "Reconnaître des problèmes NP-complets classiques.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "cryptographie-arithmetique",
    number: "19",
    semester: 2,
    theme: 4,
    themeTitle: "Logique, données et sécurité",
    title: "Arithmétique modulaire et cryptographie",
    objectives: [
      "Calculer PGCD, inverses et puissances modulo n.",
      "Comprendre le chiffrement RSA et Diffie-Hellman.",
      "Appliquer les bonnes pratiques de sécurité.",
    ],
    sections: [],
    richSectionCount: 6,
  },
];

export const INFORMATIQUE_MP_SEMESTER_1 = INFORMATIQUE_MP_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const INFORMATIQUE_MP_SEMESTER_2 = INFORMATIQUE_MP_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const INFORMATIQUE_MP_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: `Chapitres 1 à ${INFORMATIQUE_MP_SEMESTER_1.length}`,
    chapters: INFORMATIQUE_MP_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: `Chapitres ${INFORMATIQUE_MP_SEMESTER_1.length + 1} à ${INFORMATIQUE_MP_CHAPTERS.length}`,
    chapters: INFORMATIQUE_MP_SEMESTER_2,
  },
];

export const INFORMATIQUE_MP_COURSE = {
  title: "Informatique — programme MP",
  shortTitle: "Informatique MP",
  description:
    "Le cours d'informatique MP en dix-neuf chapitres : complexité, programmation, structures de données, arbres, graphes, programmation dynamique, hachage, files de priorité, logique, bases de données et cryptographie.",
  path: "/cours/informatique-mp",
  levelLabel: "MP",
  chapterCount: INFORMATIQUE_MP_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel d'informatique MP",
      url: "https://prepas.org/ups.php?document=86",
    },
  ],
};

export function getInformatiqueMPChapter(id: string) {
  return INFORMATIQUE_MP_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getInformatiqueMPChapterNeighbours(id: string) {
  const index = INFORMATIQUE_MP_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? INFORMATIQUE_MP_CHAPTERS[index - 1] : null,
    next: index < INFORMATIQUE_MP_CHAPTERS.length - 1 ? INFORMATIQUE_MP_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function informatiqueMPChapterPath(chapter: { id: string }) {
  return `${INFORMATIQUE_MP_COURSE.path}/${chapter.id}`;
}
