import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme de mathématiques MP.
 *
 * Vingt chapitres répartis sur deux semestres : dix au premier (algèbre,
 * réduction, espaces euclidiens, topologie, séries) et dix au second
 * (familles sommables, suites et séries de fonctions, séries entières,
 * intégration, équations différentielles, probabilités, calcul différentiel).
 *
 * Chaque chapitre est servi au format riche via `loadMathsRichChapter` :
 * `sections` reste vide dans ce catalogue pour ne pas embarquer les JSON
 * éditoriaux dans le bundle. `richSectionCount` donne le nombre de parties.
 */
export const MATHS_MP_CHAPTERS: MathsCourseChapter[] = [
  {
    id: "complements-groupes-anneaux",
    number: 1,
    semester: 1,
    title: "Compléments sur les groupes et les anneaux",
    tag: "Algèbre",
    objectives: [
      "Déterminer le sous-groupe engendré par une partie d’un groupe.",
      "Reconnaître un groupe monogène ou cyclique et calculer l’ordre d’un élément.",
      "Appliquer le théorème de Lagrange et manipuler les morphismes d’anneaux.",
      "Interpréter les idéaux d’un anneau commutatif et la divisibilité.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "ideaux-z-nz-kx",
    number: 2,
    semester: 1,
    title: "Idéaux de ℤ, anneaux ℤ/nℤ et arithmétique de K[X]",
    tag: "Algèbre",
    objectives: [
      "Décrire les idéaux de ℤ et de K[X] et calculer un PGCD par l’algorithme d’Euclide.",
      "Étudier l’anneau ℤ/nℤ : inversibles, corps ℤ/pℤ et théorème chinois.",
      "Calculer l’indicatrice d’Euler et appliquer les théorèmes d’Euler et de Fermat.",
      "Factoriser un polynôme sur C ou sur R en produits d’irréductibles unitaires.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "elements-propres-polynome-caracteristique",
    number: 3,
    semester: 1,
    title: "Éléments propres et polynôme caractéristique",
    tag: "Algèbre",
    objectives: [
      "Manipuler sommes directes, projecteurs et matrices par blocs.",
      "Étudier la stabilité d’un sous-espace et les sous-espaces propres.",
      "Calculer le polynôme caractéristique et déterminer le spectre.",
      "Comparer la dimension d’un sous-espace propre à la multiplicité de la valeur propre.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "diagonalisation-trigonalisation",
    number: 4,
    semester: 1,
    title: "Diagonalisation, trigonalisation et nilpotence",
    tag: "Algèbre",
    objectives: [
      "Diagonaliser une matrice ou un endomorphisme et construire une base propre.",
      "Utiliser le polynôme caractéristique pour décider de la diagonalisabilité.",
      "Trigonaliser lorsque le polynôme caractéristique est scindé.",
      "Reconnaître et caractériser un endomorphisme nilpotent.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "polynomes-endomorphismes",
    number: 5,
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
    id: "adjoint-matrices-orthogonales",
    number: 6,
    semester: 1,
    title: "Adjoint d’un endomorphisme et matrices orthogonales",
    tag: "Algèbre",
    objectives: [
      "Définir et calculer l’adjoint d’un endomorphisme en base orthonormée.",
      "Relier adjoint, stabilité et orthogonalité des sous-espaces.",
      "Reconnaître une matrice orthogonale et l’interpréter comme changement de base orthonormée.",
      "Utiliser l’orientation et le déterminant d’une isométrie.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "isometries-theoreme-spectral",
    number: 7,
    semester: 1,
    title: "Isométries vectorielles et théorème spectral",
    tag: "Algèbre",
    objectives: [
      "Caractériser et décomposer les isométries vectorielles, en particulier en dimensions 2 et 3.",
      "Réduire une isométrie en base orthonormée.",
      "Démontrer et appliquer le théorème spectral aux endomorphismes autoadjoints.",
      "Étudier les endomorphismes autoadjoints positifs et les projecteurs orthogonaux.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "topologie-evn",
    number: 8,
    semester: 1,
    title: "Topologie des espaces vectoriels normés",
    tag: "Analyse",
    objectives: [
      "Comparer les normes usuelles et reconnaître un ouvert, un fermé, un intérieur, une adhérence.",
      "Étudier la convergence des suites et les valeurs d’adhérence.",
      "Caractériser la continuité par les images réciproques et par les suites.",
      "Montrer qu’une application linéaire est continue et calculer sa norme subordonnée.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "compacite-connexite",
    number: 9,
    semester: 1,
    title: "Compacité et connexité par arcs",
    tag: "Analyse",
    objectives: [
      "Caractériser les parties compactes en dimension finie.",
      "Appliquer les théorèmes des bornes atteintes et de Heine.",
      "Montrer qu’une partie est connexe par arcs et exploiter le théorème des valeurs intermédiaires.",
      "Résoudre des problèmes d’extremum sur un compact.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "series-numeriques-vectorielles",
    number: 10,
    semester: 1,
    title: "Séries numériques et vectorielles",
    tag: "Analyse",
    objectives: [
      "Étudier la convergence d’une série à termes positifs par comparaison, équivalent ou intégrale.",
      "Appliquer la règle de d’Alembert et sommer les relations de comparaison.",
      "Utiliser le critère spécial des séries alternées et la convergence absolue.",
      "Maîtriser la convergence des séries à valeurs vectorielles en dimension finie.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "familles-sommables",
    number: 11,
    semester: 2,
    title: "Ensembles dénombrables et familles sommables",
    tag: "Analyse",
    objectives: [
      "Reconnaître un ensemble dénombrable et construire des bijections utiles.",
      "Définir la somme d’une famille de réels positifs et appliquer le théorème de Fubini positif.",
      "Caractériser la sommabilité d’une famille complexe ou vectorielle.",
      "Utiliser le produit de Cauchy de séries absolument convergentes.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "suites-series-fonctions",
    number: 12,
    semester: 2,
    title: "Suites et séries de fonctions",
    tag: "Analyse",
    objectives: [
      "Distinguer convergence simple et convergence uniforme, et tester la convergence normale d’une série.",
      "Transmettre continuité, limite et intégration sous convergence uniforme.",
      "Dériver une suite ou une série de fonctions sous les bonnes hypothèses.",
      "Utiliser l’approximation uniforme par des fonctions en escalier ou des polynômes.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "series-entieres",
    number: 13,
    semester: 2,
    title: "Séries entières",
    tag: "Analyse",
    objectives: [
      "Déterminer le rayon de convergence d’une série entière.",
      "Additionner, multiplier et dériver terme à terme une série entière.",
      "Développer les fonctions usuelles en série entière et reconnaître une somme.",
      "Résoudre une équation différentielle linéaire par une série entière.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "fonctions-vectorielles",
    number: 14,
    semester: 2,
    title: "Fonctions vectorielles",
    tag: "Analyse",
    objectives: [
      "Dériver une fonction vectorielle et calculer ses dérivées en coordonnées.",
      "Intégrer une fonction vectorielle continue par morceaux sur un segment.",
      "Appliquer l’inégalité des accroissements finis et les formules de Taylor.",
      "Utiliser les développements limités et l’inégalité de Taylor-Lagrange.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "integration-generalisee",
    number: 15,
    semester: 2,
    title: "Intégration sur un intervalle quelconque",
    tag: "Analyse",
    objectives: [
      "Étudier la convergence d’une intégrale généralisée sur un intervalle quelconque.",
      "Appliquer les critères de comparaison et les intégrales de référence.",
      "Intégrer par parties et changer de variable sur un intervalle généralisé.",
      "Manipuler l’intégrabilité et les restes d’intégrales.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "convergence-dominee-integrales-parametres",
    number: 16,
    semester: 2,
    title: "Convergence dominée et intégrales à paramètres",
    tag: "Analyse",
    objectives: [
      "Appliquer le théorème de convergence dominée et l’intégration terme à terme.",
      "Montrer la continuité d’une intégrale à paramètre par domination.",
      "Dériver sous le signe intégral et caractériser la classe C^k.",
      "Calculer des intégrales classiques par changement de variable ou paramètre.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "equations-differentielles-lineaires",
    number: 17,
    semester: 2,
    title: "Équations différentielles linéaires",
    tag: "Analyse",
    objectives: [
      "Appliquer le théorème de Cauchy linéaire et décrire l’espace des solutions.",
      "Calculer l’exponentielle d’un endomorphisme ou d’une matrice.",
      "Résoudre un système linéaire à coefficients constants.",
      "Mettre en œuvre la variation des constantes et le wronskien.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "probabilites-discretes",
    number: 18,
    semester: 2,
    title: "Probabilités sur un univers discret",
    tag: "Probabilités",
    objectives: [
      "Construire un espace probabilisé discret et appliquer les propriétés d’une probabilité.",
      "Manipuler probabilités conditionnelles, formule des probabilités totales et indépendance.",
      "Étudier une variable aléatoire discrète, sa loi, son espérance et sa variance.",
      "Calculer covariance et corrélation et exploiter l’inégalité de Cauchy-Schwarz.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "fonctions-generatrices-lgn",
    number: 19,
    semester: 2,
    title: "Fonctions génératrices, inégalités et loi faible des grands nombres",
    tag: "Probabilités",
    objectives: [
      "Appliquer les inégalités de Markov et de Bienaymé-Tchebychev.",
      "Énoncer et démontrer la loi faible des grands nombres dans le cadre du programme.",
      "Déterminer la fonction génératrice d’une variable à valeurs dans ℕ.",
      "Retrouver espérance et variance par dérivation de la fonction génératrice.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "calcul-differentiel-optimisation",
    number: 20,
    semester: 2,
    title: "Calcul différentiel et optimisation",
    tag: "Analyse",
    objectives: [
      "Calculer dérivées partielles, différentielle, jacobienne et gradient.",
      "Composer des applications différentiables et intégrer une différentielle le long d’un arc.",
      "Déterminer l’espace tangent à une partie définie par des équations.",
      "Rechercher et classifier les extrema locaux à l’aide de la hessienne.",
    ],
    sections: [],
    richSectionCount: 8,
  },
];

export const MATHS_MP_SEMESTER_1 = MATHS_MP_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const MATHS_MP_SEMESTER_2 = MATHS_MP_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const MATHS_MP_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 10",
    chapters: MATHS_MP_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 11 à 20",
    chapters: MATHS_MP_SEMESTER_2,
  },
];

export const MATHS_MP_COURSE = {
  title: "Mathématiques — programme MP",
  shortTitle: "Maths MP",
  description:
    "Le cours complet de mathématiques du programme MP : vingt chapitres détaillés, de l’algèbre et la réduction aux séries, à l’intégration, aux probabilités et au calcul différentiel, avec les définitions, les preuves, les méthodes et les figures.",
  path: "/cours/maths-mp",
  levelLabel: "MP",
  chapterCount: MATHS_MP_CHAPTERS.length,
  duration: "6 h",
  formula: "\\chi_u(X)=\\det(XI-u)=\\prod_{\\lambda}\\left(X-\\lambda\\right)^{m_\\lambda}",
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de mathématiques MP / MPI",
      url: "https://prepas.org/ups.php?document=85",
    },
    {
      name: "Exo7",
      label: "Cours de mathématiques",
      url: "https://exo7.emath.fr/",
    },
    {
      name: "Bibmath",
      label: "Ressources de mathématiques",
      url: "https://www.bibmath.net/",
    },
  ],
};

export function getMathsMpChapter(id: string) {
  return MATHS_MP_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getMathsMpChapterNeighbours(id: string) {
  const index = MATHS_MP_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? MATHS_MP_CHAPTERS[index - 1] : null,
    next: index < MATHS_MP_CHAPTERS.length - 1 ? MATHS_MP_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function mathsMpChapterPath(chapter: { id: string }) {
  return `${MATHS_MP_COURSE.path}/${chapter.id}`;
}
