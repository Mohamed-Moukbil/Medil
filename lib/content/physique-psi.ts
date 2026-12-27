import type { PhysicsCourseChapter } from "./physique-chimie-types";

export type { PhysicsCourseChapter, PhysicsCourseSection } from "./physique-chimie-types";

/**
 * Programme de physique PSI.
 *
 * Les chapitres reprennent les grands domaines de la deuxième année :
 * mécanique, électromagnétisme et ondes, thermodynamique et physique quantique.
 * Le contenu riche de chaque chapitre est chargé à la demande via
 * `loadPhysiqueRichChapter`.
 */
export const PHYSIQUE_PSI_CHAPTERS: PhysicsCourseChapter[] = [
  {
    id: "changement-de-referentiel",
    number: "1",
    semester: 1,
    theme: 1,
    themeTitle: "Mécanique",
    subject: "Physique",
    title: "Changement de référentiel et référentiels non galiléens",
    objectives: [
      "Établir les lois de composition des vitesses et des accélérations.",
      "Identifier les forces d’inertie d’entraînement et de Coriolis.",
      "Résoudre un problème de mécanique dans un référentiel non galiléen.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "dynamique-solide",
    number: "2",
    semester: 1,
    theme: 1,
    themeTitle: "Mécanique",
    subject: "Physique",
    title: "Dynamique du solide et mouvements de rotation",
    objectives: [
      "Calculer un moment d’inertie et un moment cinétique.",
      "Appliquer le théorème du moment cinétique à un solide en rotation.",
      "Exploiter la conservation de l’énergie mécanique.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "champ-force-centrale",
    number: "3",
    semester: 1,
    theme: 1,
    themeTitle: "Mécanique",
    subject: "Physique",
    title: "Mouvements dans un champ de force centrale conservatif",
    objectives: [
      "Montrer que le mouvement est plan et que le moment cinétique se conserve.",
      "Utiliser l’énergie potentielle effective.",
      "Relier les trajectoires aux lois de Kepler.",
    ],
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "mecanique-des-fluides",
    number: "4",
    semester: 1,
    theme: 1,
    themeTitle: "Mécanique",
    subject: "Physique",
    title: "Mécanique des fluides",
    objectives: [
      "Décrire un écoulement et appliquer la conservation du débit.",
      "Utiliser l’équation d’Euler et le théorème de Bernoulli.",
      "Étudier un écoulement visqueux avec la loi de Poiseuille.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "electromagnetisme-maxwell",
    number: "5",
    semester: 1,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Électromagnétisme : équations de Maxwell et potentiels",
    objectives: [
      "Écrire et interpréter les quatre équations de Maxwell.",
      "Introduire les potentiels scalaire et vecteur et la jauge de Lorenz.",
      "Établir et utiliser le bilan d’énergie de Poynting.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "magnetostatique",
    number: "6",
    semester: 1,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Magnétostatique : champ et actions magnétiques",
    objectives: [
      "Calculer un champ magnétique par le théorème d’Ampère.",
      "Déterminer la force de Laplace et un couple magnétique.",
      "Relier force de Laplace et force de Lorentz.",
    ],
    sections: [],
    richSectionCount: 9,
  },
  {
    id: "induction-electromagnetique",
    number: "7",
    semester: 1,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Induction électromagnétique",
    objectives: [
      "Calculer un flux magnétique et une force électromotrice induite.",
      "Appliquer la loi de Faraday et interpréter la loi de Lenz.",
      "Écrire le bilan énergétique d’un circuit inductif.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "ondes-electromagnetiques",
    number: "8",
    semester: 1,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Ondes électromagnétiques dans le vide et les milieux",
    objectives: [
      "Décrire la structure d’une onde plane progressive harmonique.",
      "Calculer l’énergie et la pression de radiation.",
      "Expliquer dispersion et absorption dans un milieu matériel.",
    ],
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "optique-ondulatoire",
    number: "9",
    semester: 1,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Optique ondulatoire : interférences et diffraction",
    objectives: [
      "Interpréter les interférences de deux ondes cohérentes.",
      "Analyser le dispositif de Young, le Michelson et les lames minces.",
      "Calculer une figure de diffraction par une fente ou un réseau.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "ondes-mecaniques",
    number: "10",
    semester: 1,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Ondes mécaniques et propagation d’un signal",
    objectives: [
      "Décrire une onde progressive et sa célérité.",
      "Distinguer onde transversale et onde longitudinale.",
      "Interpréter la superposition et les ondes stationnaires.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "signaux-electriques",
    number: "11",
    semester: 2,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Signaux électriques dans l’ARQS",
    objectives: [
      "Justifier l’approximation des régimes quasi stationnaires.",
      "Appliquer les lois de Kirchhoff et les théorèmes de superposition et de Millman.",
      "Décrire un signal sinusoïdal et utiliser les impédances complexes.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "circuits-premier-ordre",
    number: "12",
    semester: 2,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Circuits linéaires du premier ordre",
    objectives: [
      "Écrire et résoudre l’équation différentielle d’un circuit du premier ordre.",
      "Étudier la charge et la décharge d’un condensateur.",
      "Analyser la réponse à un échelon ou à une rampe.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "oscillateurs",
    number: "13",
    semester: 2,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Oscillateurs libres et forcés",
    objectives: [
      "Linéariser un mouvement autour d’un équilibre stable.",
      "Distinguer les régimes pseudo-périodique, critique et apériodique.",
      "Interpréter les résonances et la bande passante.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "regime-sinusoidal-force",
    number: "14",
    semester: 2,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Régime sinusoïdal forcé",
    objectives: [
      "Décrire la réponse permanente d’un circuit à une excitation sinusoïdale.",
      "Utiliser les impédances complexes des composants linéaires.",
      "Interpréter une résonance et le facteur de qualité.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "filtrage-lineaire",
    number: "15",
    semester: 2,
    theme: 2,
    themeTitle: "Électromagnétisme et ondes",
    subject: "Physique",
    title: "Filtrage linéaire et analyse de Fourier",
    objectives: [
      "Décomposer un signal périodique en série de Fourier.",
      "Calculer une fonction de transfert et tracer un diagramme de Bode.",
      "Reconnaître les filtres des premier et second ordres.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "premier-principe",
    number: "16",
    semester: 2,
    theme: 3,
    themeTitle: "Thermodynamique",
    subject: "Physique",
    title: "Premier principe et bilans d’énergie",
    objectives: [
      "Distinguer travail et transfert thermique.",
      "Appliquer le premier principe à un système fermé.",
      "Utiliser l’enthalpie et les capacités thermiques.",
    ],
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "deuxieme-principe",
    number: "17",
    semester: 2,
    theme: 3,
    themeTitle: "Thermodynamique",
    subject: "Physique",
    title: "Deuxième principe et bilans d’entropie",
    objectives: [
      "Définir l’entropie et l’entropie créée.",
      "Distinguer transformation réversible et irréversible.",
      "Calculer la variation d’entropie d’un gaz parfait.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "machines-thermiques",
    number: "18",
    semester: 2,
    theme: 3,
    themeTitle: "Thermodynamique",
    subject: "Physique",
    title: "Machines thermiques et cycles",
    objectives: [
      "Décrire le cycle d’une machine thermique.",
      "Calculer un rendement et le comparer au rendement de Carnot.",
      "Analyser un cycle moteur ou récepteur.",
    ],
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "transferts-thermiques",
    number: "19",
    semester: 2,
    theme: 3,
    themeTitle: "Thermodynamique",
    subject: "Physique",
    title: "Transferts thermiques et diffusion",
    objectives: [
      "Appliquer la loi de Fourier et l’équation de la chaleur.",
      "Calculer une résistance thermique et un flux.",
      "Estimer un temps de diffusion thermique.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "thermodynamique-avancee",
    number: "20",
    semester: 2,
    theme: 3,
    themeTitle: "Thermodynamique",
    subject: "Physique",
    title: "Potentiels thermodynamiques et transitions de phase",
    objectives: [
      "Manipuler les potentiels thermodynamiques et les relations de Maxwell.",
      "Étudier un équilibre et un changement de phase.",
      "Appliquer la relation de Clausius-Clapeyron.",
    ],
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "physique-quantique-avancee",
    number: "21",
    semester: 2,
    theme: 4,
    themeTitle: "Physique quantique",
    subject: "Physique",
    title: "Dualité onde-corpuscule et équation de Schrödinger",
    objectives: [
      "Relier longueur d’onde de de Broglie et quantité de mouvement.",
      "Résoudre l’équation de Schrödinger dans les cas 1D usuels.",
      "Interpréter la quantification de l’énergie et l’effet tunnel.",
    ],
    sections: [],
    richSectionCount: 6,
  },
];

export const PHYSIQUE_PSI_SEMESTER_1 = PHYSIQUE_PSI_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const PHYSIQUE_PSI_SEMESTER_2 = PHYSIQUE_PSI_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const PHYSIQUE_PSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: `Chapitres 1 à ${PHYSIQUE_PSI_SEMESTER_1.length}`,
    chapters: PHYSIQUE_PSI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: `Chapitres ${PHYSIQUE_PSI_SEMESTER_1.length + 1} à ${PHYSIQUE_PSI_CHAPTERS.length}`,
    chapters: PHYSIQUE_PSI_SEMESTER_2,
  },
];

export const PHYSIQUE_PSI_COURSE = {
  title: "Physique — programme PSI",
  shortTitle: "Physique PSI",
  description:
    "Le cours de physique PSI en vingt-et-un chapitres : référentiels non galiléens, mécanique des fluides, électromagnétisme et ondes, optique ondulatoire, signaux et filtrage, thermodynamique et physique quantique, avec définitions, démonstrations, méthodes et figures.",
  path: "/cours/physique-psi",
  levelLabel: "PSI",
  chapterCount: PHYSIQUE_PSI_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de physique-chimie PSI",
      url: "https://prepas.org/ups.php?document=94",
    },
  ],
};

export function getPhysiquePSIChapter(id: string) {
  return PHYSIQUE_PSI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getPhysiquePSIChapterNeighbours(id: string) {
  const index = PHYSIQUE_PSI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_PSI_CHAPTERS[index - 1] : null,
    next: index < PHYSIQUE_PSI_CHAPTERS.length - 1 ? PHYSIQUE_PSI_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function physiquePSIChapterPath(chapter: { id: string }) {
  return `${PHYSIQUE_PSI_COURSE.path}/${chapter.id}`;
}
