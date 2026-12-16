import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME = 1;
const THEME_TITLE = "Algorithmique et programmation";

export const INFORMATIQUE_SEMESTER_1: ComputerScienceCourseChapter[] = [
  {
    id: "recherche-sequentielle-dictionnaire",
    number: "1.1",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Recherche séquentielle dans un tableau. Dictionnaire.",
    objectives: [
      "Parcourir un tableau pour y chercher une valeur.",
      "Distinguer recherche séquentielle et accès par clé dans un dictionnaire.",
      "Choisir la structure adaptée au problème.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 3,
  },
  {
    id: "manipulations-tableau",
    number: "1.2",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Manipulations élémentaires d’un tableau unidimensionnel.",
    objectives: [
      "Créer, parcourir et modifier un tableau.",
      "Calculer une somme, une moyenne, un minimum ou un maximum.",
      "Éviter les erreurs d’indice et les alias.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 9,
  },
  {
    id: "boucles-imbriquees",
    number: "1.3",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Algorithmes opérant sur une structure séquentielle par boucles imbriquées.",
    objectives: [
      "Reconnaître les problèmes à double parcours.",
      "Écrire des boucles imbriquées correctes.",
      "Estimer une complexité quadratique.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "modules-bibliotheques",
    number: "1.4",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Utilisation de modules, de bibliothèques.",
    objectives: [
      "Importer et utiliser un module de la bibliothèque standard.",
      "Écrire un module réutilisable.",
      "Choisir une bibliothèque sans réinventer la roue.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "algorithmes-dichotomiques",
    number: "1.5",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Algorithmes dichotomiques.",
    objectives: [
      "Appliquer la dichotomie sur un tableau trié.",
      "Écrire une recherche bornée sans erreur d’indice.",
      "Reconnaître les problèmes à seuil monotone.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 4,
  },
  {
    id: "fonctions-recursives",
    number: "1.6",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Fonctions récursives.",
    objectives: [
      "Écrire une fonction récursive avec une condition d’arrêt.",
      "Comprendre la pile d’appels.",
      "Transformer une récursion simple en itération.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "algorithmes-gloutons",
    number: "1.7",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Algorithmes gloutons.",
    objectives: [
      "Construire une solution par choix local.",
      "Justifier qu’un choix glouton est optimal.",
      "Reconnaître les cas où le glouton échoue.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "matrices-pixels-images",
    number: "1.8",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Matrices de pixels et images.",
    objectives: [
      "Représenter une image par une matrice de pixels.",
      "Parcourir une image en deux dimensions.",
      "Appliquer des transformations simples.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "tris",
    number: "1.9",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Tris.",
    objectives: [
      "Comparer les principaux algorithmes de tri.",
      "Choisir un tri adapté aux données.",
      "Mesurer la complexité et la stabilité.",
    ],
    // Contenu riche chargé à la demande via `loadInformatiqueRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
];
