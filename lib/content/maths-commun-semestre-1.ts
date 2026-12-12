import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme commun MPSI / MP2I — premier semestre.
 *
 * Les chapitres suivent l'ordre officiel du programme de mathématiques.
 * Les chapitres 1 à 10 utilisent le format riche (parties, sous-parties,
 * blocs typés) chargé à la demande via `loadMathsRichChapter` — ici on ne
 * stocke que `richSectionCount` ; les autres gardent la structure compacte.
 */
export const MATHS_SEMESTER_1: MathsCourseChapter[] = [
  {
    id: "raisonnement-vocabulaire-ensembliste",
    number: 1,
    semester: 1,
    title: "Raisonnement et vocabulaire ensembliste",
    tag: "Fondements",
    objectives: [
      "Lire et écrire un énoncé quantifié sans inverser les dépendances.",
      "Manipuler les opérations sur les ensembles et les applications.",
      "Choisir le schéma de preuve adapté : direct, contraposée, absurde ou récurrence.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "calcul-algebrique-trigonometrie",
    number: 2,
    semester: 1,
    title: "Compléments de calcul algébrique et de trigonométrie",
    tag: "Analyse",
    objectives: [
      "Calculer une somme par télescopage, réindexation ou formule du binôme.",
      "Factoriser les expressions algébriques classiques.",
      "Linéariser et résoudre les équations trigonométriques sans perdre de solutions.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "nombres-complexes",
    number: 3,
    semester: 1,
    title: "Nombres complexes",
    tag: "Algèbre",
    objectives: [
      "Passer librement de l’écriture algébrique à l’écriture trigonométrique.",
      "Résoudre les équations du second degré et les équations z^n = a.",
      "Traduire une configuration géométrique par une relation complexe.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "calcul-differentiel-integral",
    number: 4,
    semester: 1,
    title: "Techniques fondamentales de calcul différentiel et intégral",
    subtitle: "A – Fonctions d’une variable réelle · B – Primitives et équations différentielles linéaires",
    tag: "Analyse",
    objectives: [
      "Dériver une composition et interpréter la dérivée localement.",
      "Calculer une primitive et résoudre une équation différentielle linéaire.",
      "Choisir entre intégration par parties, changement de variable et décomposition.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "nombres-reels-suites",
    number: 5,
    semester: 1,
    title: "Nombres réels et suites numériques",
    tag: "Analyse",
    objectives: [
      "Utiliser la borne supérieure et la densité de Q dans R.",
      "Démontrer la convergence d’une suite par majoration ou monotonie.",
      "Résoudre les récurrences classiques et étudier u_{n+1} = f(u_n).",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "fonctions-limites-continuite-derivabilite-convexite",
    number: 6,
    semester: 1,
    title: "Fonctions d’une variable réelle : limites, continuité, dérivabilité, convexité",
    subtitle: "A – Limites et continuité · B – Dérivabilité · C – Convexité",
    tag: "Analyse",
    objectives: [
      "Utiliser le théorème des valeurs intermédiaires et ses variantes.",
      "Appliquer Rolle et les accroissements finis avec les bonnes hypothèses.",
      "Exploiter la convexité pour produire des inégalités.",
    ],
    sections: [],
    richSectionCount: 4,
  },
  {
    id: "arithmetique-entiers-relatifs",
    number: 7,
    semester: 1,
    title: "Arithmétique dans l’ensemble des entiers relatifs",
    tag: "Algèbre",
    objectives: [
      "Appliquer la division euclidienne et l’algorithme d’Euclide.",
      "Utiliser les valuations p-adiques et le théorème de Gauss.",
      "Résoudre un système de congruences par le théorème chinois.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "structures-algebriques-usuelles",
    number: 8,
    semester: 1,
    title: "Structures algébriques usuelles",
    tag: "Algèbre",
    objectives: [
      "Reconnaître un groupe, un anneau, un corps et un morphisme.",
      "Utiliser le théorème de Lagrange et l’ordre d’un élément.",
      "Calculer un noyau, une image et un quotient.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "calcul-matriciel-systemes-lineaires",
    number: 9,
    semester: 1,
    title: "Calcul matriciel et systèmes linéaires",
    tag: "Algèbre",
    objectives: [
      "Calculer avec des matrices sans confondre dimensions et coefficients.",
      "Échelonner un système et discuter l’existence des solutions.",
      "Inverser une matrice et résoudre plusieurs seconds membres.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "polynomes-fractions-rationnelles",
    number: 10,
    semester: 1,
    title: "Polynômes et fractions rationnelles",
    tag: "Algèbre",
    objectives: [
      "Diviser deux polynômes et exploiter les racines avec multiplicité.",
      "Utiliser les relations coefficients-racines et factoriser sur R ou C.",
      "Décomposer une fraction rationnelle en éléments simples.",
    ],
    sections: [],
    richSectionCount: 7,
  },
];
