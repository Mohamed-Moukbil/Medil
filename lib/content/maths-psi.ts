import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme de mathématiques PSI.
 *
 * Dix-neuf chapitres répartis sur deux semestres. Le programme PSI approfondit
 * l’algèbre linéaire, les espaces euclidiens, la topologie des espaces normés,
 * l’analyse (séries, intégration, calcul différentiel) et les probabilités.
 * Chaque chapitre est servi au format riche via `loadMathsRichChapter`.
 */
export const MATHS_PSI_CHAPTERS: MathsCourseChapter[] = [
  {
    id: "complements-espaces-vectoriels-matrices",
    number: 1,
    semester: 1,
    title: "Compléments sur les espaces vectoriels, les endomorphismes et les matrices",
    tag: "Algèbre",
    objectives: [
      "Manipuler produits, sommes et sommes directes de sous-espaces vectoriels.",
      "Traduire la stabilité d’un sous-espace par une matrice triangulaire par blocs.",
      "Calculer une trace et exploiter son invariance par similitude.",
      "Utiliser les polynômes d’endomorphismes et l’interpolation de Lagrange.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "elements-propres-polynome-caracteristique",
    number: 2,
    semester: 1,
    title: "Éléments propres et polynôme caractéristique",
    tag: "Algèbre",
    objectives: [
      "Déterminer valeurs propres, vecteurs propres et sous-espaces propres.",
      "Calculer un polynôme caractéristique et exploiter ses coefficients.",
      "Comparer la multiplicité d’une valeur propre et la dimension de son sous-espace propre.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "reduction-endomorphismes-matrices",
    number: 3,
    semester: 1,
    title: "Réduction des endomorphismes et des matrices carrées",
    tag: "Algèbre",
    objectives: [
      "Diagonaliser une matrice ou un endomorphisme et construire une base propre.",
      "Décider de la diagonalisabilité à partir du polynôme caractéristique ou minimal.",
      "Trigonaliser lorsque le polynôme caractéristique est scindé.",
      "Reconnaître et caractériser un endomorphisme nilpotent.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "polynomes-endomorphismes",
    number: 4,
    semester: 1,
    title: "Polynômes d’endomorphismes et sous-espaces caractéristiques",
    tag: "Algèbre",
    objectives: [
      "Calculer avec l’algèbre K[u] des polynômes d’un endomorphisme.",
      "Déterminer le polynôme minimal et l’utiliser pour la réduction.",
      "Appliquer le lemme des noyaux et le théorème de Cayley-Hamilton.",
      "Décomposer l’espace en sous-espaces caractéristiques.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "espaces-prehilbertiens-reels-psi",
    number: 5,
    semester: 1,
    title: "Espaces préhilbertiens réels et projection orthogonale",
    tag: "Algèbre",
    objectives: [
      "Reconnaître un produit scalaire et appliquer l’inégalité de Cauchy-Schwarz.",
      "Construire une base orthonormée par le procédé de Gram-Schmidt.",
      "Déterminer le projeté orthogonal sur un sous-espace de dimension finie.",
      "Utiliser l’adjoint et les matrices orthogonales.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "endomorphismes-espace-euclidien",
    number: 6,
    semester: 1,
    title: "Endomorphismes d’un espace euclidien",
    tag: "Algèbre",
    objectives: [
      "Caractériser et réduire les isométries vectorielles.",
      "Énoncer et appliquer le théorème spectral aux endomorphismes autoadjoints.",
      "Étudier les endomorphismes autoadjoints positifs et les projecteurs orthogonaux.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "espaces-vectoriels-normes",
    number: 7,
    semester: 1,
    title: "Espaces vectoriels normés",
    tag: "Analyse",
    objectives: [
      "Manipuler les normes et les distances sans confusion.",
      "Étudier la convergence des suites et la continuité des applications.",
      "Comparer les normes et reconnaître les applications linéaires continues.",
      "Utiliser la norme subordonnée.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "compacite-dimension-finie",
    number: 8,
    semester: 1,
    title: "Compacité et continuité en dimension finie",
    tag: "Analyse",
    objectives: [
      "Identifier les parties compactes d’un espace vectoriel normé.",
      "Appliquer le théorème des bornes atteintes et le théorème de Heine.",
      "Exploiter l’équivalence des normes en dimension finie.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "series-numeriques",
    number: 9,
    semester: 2,
    title: "Compléments sur les séries numériques",
    tag: "Analyse",
    objectives: [
      "Étudier la convergence des séries à termes positifs.",
      "Choisir entre comparaison, équivalent, intégrale et d’Alembert.",
      "Traiter les séries alternées et la convergence absolue.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "suites-series-fonctions",
    number: 10,
    semester: 2,
    title: "Suites et séries de fonctions",
    tag: "Analyse",
    objectives: [
      "Distinguer convergence simple et convergence uniforme.",
      "Justifier la continuité, la dérivation et l’intégration d’une limite.",
      "Utiliser la convergence normale et le critère de Cauchy uniforme.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "series-entieres",
    number: 11,
    semester: 2,
    title: "Séries entières",
    tag: "Analyse",
    objectives: [
      "Déterminer le rayon de convergence d’une série entière.",
      "Dériver et intégrer une somme de série entière.",
      "Développer les fonctions usuelles en série entière.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "integration-intervalle-quelconque",
    number: 12,
    semester: 2,
    title: "Intégration sur un intervalle quelconque",
    tag: "Analyse",
    objectives: [
      "Définir et étudier la convergence d’une intégrale généralisée.",
      "Reconnaître les intégrales de référence et utiliser les comparaisons.",
      "Intégrer par parties et effectuer un changement de variable.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "convergence-dominee-integrales-parametres",
    number: 13,
    semester: 2,
    title: "Convergence dominée et intégrales à paramètres",
    tag: "Analyse",
    objectives: [
      "Appliquer le théorème de convergence dominée.",
      "Justifier la continuité et la dérivation sous le signe intégral.",
      "Échanger limite et intégrale avec les bonnes hypothèses.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "ensembles-denombrables-familles-sommables",
    number: 14,
    semester: 2,
    title: "Ensembles dénombrables et familles sommables",
    tag: "Analyse",
    objectives: [
      "Reconnaître un ensemble dénombrable.",
      "Définir et calculer la somme d’une famille sommable.",
      "Utiliser la sommation par paquets et le théorème de Fubini.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "probabilites-variables-discretes",
    number: 15,
    semester: 2,
    title: "Probabilités et variables aléatoires discrètes",
    tag: "Probabilités",
    objectives: [
      "Construire un espace probabilisé discret.",
      "Déterminer la loi d’une variable aléatoire et calculer son espérance.",
      "Étudier l’indépendance et les lois usuelles.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "fonctions-generatrices-lgn",
    number: 16,
    semester: 2,
    title: "Fonctions génératrices et loi faible des grands nombres",
    tag: "Probabilités",
    objectives: [
      "Utiliser les inégalités de Markov et de Bienaymé-Tchebychev.",
      "Déterminer la loi d’une variable aléatoire à partir de sa fonction génératrice.",
      "Énoncer et appliquer la loi faible des grands nombres.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "equations-differentielles-lineaires",
    number: 17,
    semester: 2,
    title: "Équations différentielles linéaires scalaires",
    tag: "Analyse",
    objectives: [
      "Résoudre une équation différentielle linéaire d’ordre 2 à coefficients constants.",
      "Utiliser l’exponentielle de matrice pour les systèmes linéaires.",
      "Appliquer la variation des constantes.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "derivabilite-fonctions-vectorielles",
    number: 18,
    semester: 2,
    title: "Dérivabilité des fonctions vectorielles",
    tag: "Analyse",
    objectives: [
      "Dériver une fonction vectorielle et interpréter les courbes paramétrées.",
      "Intégrer une fonction vectorielle sur un segment.",
      "Utiliser les formules de Taylor avec reste intégral.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "fonctions-plusieurs-variables-psi",
    number: 19,
    semester: 2,
    title: "Fonctions de plusieurs variables et optimisation",
    tag: "Analyse",
    objectives: [
      "Calculer une différentielle et une matrice jacobienne.",
      "Appliquer la règle de la chaîne et déterminer un plan tangent.",
      "Étudier les extrema libres et sous contrainte.",
      "Utiliser la matrice hessienne pour l’optimisation au second ordre.",
    ],
    sections: [],
    richSectionCount: 8,
  },
];

export const MATHS_PSI_SEMESTER_1 = MATHS_PSI_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const MATHS_PSI_SEMESTER_2 = MATHS_PSI_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const MATHS_PSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 8",
    chapters: MATHS_PSI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 9 à 19",
    chapters: MATHS_PSI_SEMESTER_2,
  },
];

export const MATHS_PSI_COURSE = {
  title: "Mathématiques — programme PSI",
  shortTitle: "Maths PSI",
  description:
    "Le cours complet de mathématiques du programme PSI : dix-neuf chapitres détaillés, de l’algèbre linéaire et des espaces euclidiens aux séries, à l’intégration, aux probabilités et au calcul différentiel, avec définitions, preuves, méthodes et figures.",
  path: "/cours/maths-psi",
  levelLabel: "PSI",
  chapterCount: MATHS_PSI_CHAPTERS.length,
  duration: "5 h 30",
  formula: "\\dim(F\\oplus G)=\\dim F+\\dim G",
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de mathématiques PSI",
      url: "https://prepas.org/ups.php?document=93",
    },
  ],
};

export function getMathsPsiChapter(id: string) {
  return MATHS_PSI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getMathsPsiChapterNeighbours(id: string) {
  const index = MATHS_PSI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? MATHS_PSI_CHAPTERS[index - 1] : null,
    next: index < MATHS_PSI_CHAPTERS.length - 1 ? MATHS_PSI_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function mathsPsiChapterPath(chapter: { id: string }) {
  return `${MATHS_PSI_COURSE.path}/${chapter.id}`;
}
