/**
 * Programme officiel de physique-chimie MPSI.
 *
 * Ce module reprend le découpage du Bulletin officiel : deux semestres,
 * quatre thèmes, et les intitulés des sections telles qu’elles figurent au
 * programme. Les pages dédiées réutilisent la mise en page du cours de maths
 * MPSI / MP2I (pleine largeur, semestres, sommaire plat).
 */

export type PhysicsProgrammeItem = {
  number: string;
  title: string;
};

export type PhysicsProgrammeSection = {
  id: string;
  /** Numéro officiel de la section, par exemple « 1.1 » ou « 4.4 ». */
  number: string;
  title: string;
  /** Sous-sections éventuelles (4.1.1, 1.7.2…). */
  items?: PhysicsProgrammeItem[];
};

export type PhysicsProgrammeTheme = {
  id: string;
  /** Numéro de classement continu, de 1 à 7. */
  number: number;
  semester: 1 | 2;
  /** Numéro officiel du thème, de 1 à 4. */
  theme: number;
  title: string;
  sections: PhysicsProgrammeSection[];
};

const ONDES_S1: PhysicsProgrammeTheme = {
  id: "s1-ondes-et-signaux",
  number: 1,
  semester: 1,
  theme: 1,
  title: "Ondes et signaux",
  sections: [
    {
      id: "1-1",
      number: "1.1",
      title: "Formation des images",
    },
    {
      id: "1-2",
      number: "1.2",
      title: "Signaux électriques dans l’ARQS",
    },
    {
      id: "1-3",
      number: "1.3",
      title: "Circuit linéaire du premier ordre",
    },
    {
      id: "1-4",
      number: "1.4",
      title: "Oscillateurs libres et forcés",
    },
    {
      id: "1-5",
      number: "1.5",
      title: "Filtrage linéaire",
    },
    {
      id: "1-6",
      number: "1.6",
      title: "Propagation d’un signal",
    },
  ],
};

const MOUVEMENTS_S1: PhysicsProgrammeTheme = {
  id: "s1-mouvements-et-interactions",
  number: 2,
  semester: 1,
  theme: 2,
  title: "Mouvements et interactions",
  sections: [
    {
      id: "2-1",
      number: "2.1",
      title: "Description et paramétrage du mouvement d’un point",
    },
    {
      id: "2-2",
      number: "2.2",
      title: "Lois de Newton",
    },
    {
      id: "2-3",
      number: "2.3",
      title: "Approche énergétique du mouvement d’un point matériel",
    },
    {
      id: "2-4",
      number: "2.4",
      title:
        "Mouvement de particules chargées dans des champs électrique et magnétostatique, uniformes et stationnaires",
    },
  ],
};

const MATIERE_S1: PhysicsProgrammeTheme = {
  id: "s1-constitution-transformations-matiere",
  number: 3,
  semester: 1,
  theme: 4,
  title: "Constitution et transformations de la matière",
  sections: [
    {
      id: "4-1",
      number: "4.1",
      title: "Transformations de la matière",
      items: [
        {
          number: "4.1.1",
          title: "Description d’un système et de son évolution vers un état final",
        },
        {
          number: "4.1.2",
          title: "Évolution temporelle d’un système chimique",
        },
      ],
    },
    {
      id: "4-2",
      number: "4.2",
      title:
        "Relations entre la structure des entités chimiques et les propriétés physiques macroscopiques",
      items: [
        {
          number: "4.2.1",
          title: "Structure des entités chimiques",
        },
        {
          number: "4.2.2",
          title: "Relations structure des entités – propriétés physiques macroscopiques",
        },
      ],
    },
  ],
};

const MOUVEMENTS_S2: PhysicsProgrammeTheme = {
  id: "s2-mouvements-et-interactions",
  number: 4,
  semester: 2,
  theme: 2,
  title: "Mouvements et interactions",
  sections: [
    {
      id: "2-5",
      number: "2.5",
      title: "Moment cinétique",
    },
    {
      id: "2-6",
      number: "2.6",
      title: "Mouvements dans un champ de force centrale conservatif",
    },
    {
      id: "2-7",
      number: "2.7",
      title: "Mouvement d’un solide",
    },
  ],
};

const ENERGIE_S2: PhysicsProgrammeTheme = {
  id: "s2-energie",
  number: 5,
  semester: 2,
  theme: 3,
  title: "L’énergie : conversions et transferts",
  sections: [
    {
      id: "3-1",
      number: "3.1",
      title: "Descriptions microscopique et macroscopique d’un système à l’équilibre",
    },
    {
      id: "3-2",
      number: "3.2",
      title: "Énergie échangée par un système au cours d’une transformation",
    },
    {
      id: "3-3",
      number: "3.3",
      title: "Premier principe. Bilans d’énergie",
    },
    {
      id: "3-4",
      number: "3.4",
      title: "Deuxième principe. Bilans d’entropie",
    },
    {
      id: "3-5",
      number: "3.5",
      title: "Machines thermiques",
    },
  ],
};

const ONDES_S2: PhysicsProgrammeTheme = {
  id: "s2-ondes-et-signaux",
  number: 6,
  semester: 2,
  theme: 1,
  title: "Ondes et signaux",
  sections: [
    {
      id: "1-7",
      number: "1.7",
      title: "Induction et forces de Laplace",
      items: [
        {
          number: "1.7.1",
          title: "Champ magnétique",
        },
        {
          number: "1.7.2",
          title: "Actions d’un champ magnétique",
        },
        {
          number: "1.7.3",
          title: "Lois de l’induction",
        },
        {
          number: "1.7.4",
          title: "Circuit fixe dans un champ magnétique qui dépend du temps",
        },
        {
          number: "1.7.5",
          title: "Circuit mobile dans un champ magnétique stationnaire",
        },
      ],
    },
    {
      id: "1-8",
      number: "1.8",
      title: "Introduction à la physique quantique",
    },
  ],
};

const MATIERE_S2: PhysicsProgrammeTheme = {
  id: "s2-constitution-transformations-matiere",
  number: 7,
  semester: 2,
  theme: 4,
  title: "Constitution et transformations de la matière",
  sections: [
    {
      id: "4-3",
      number: "4.3",
      title: "Structure et propriétés physiques des solides",
    },
    {
      id: "4-4",
      number: "4.4",
      title: "Transformations chimiques en solution aqueuse",
      items: [
        {
          number: "4.4.1",
          title: "Réactions acide-base et de précipitation",
        },
        {
          number: "4.4.2",
          title: "Réactions d’oxydo-réduction",
        },
      ],
    },
  ],
};

export const PHYSIQUE_CHIMIE_MPSI_THEMES: PhysicsProgrammeTheme[] = [
  ONDES_S1,
  MOUVEMENTS_S1,
  MATIERE_S1,
  MOUVEMENTS_S2,
  ENERGIE_S2,
  ONDES_S2,
  MATIERE_S2,
];

export const PHYSIQUE_CHIMIE_MPSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Thèmes 1, 2 et 4",
    themes: [ONDES_S1, MOUVEMENTS_S1, MATIERE_S1],
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Thèmes 1, 2, 3 et 4",
    themes: [MOUVEMENTS_S2, ENERGIE_S2, ONDES_S2, MATIERE_S2],
  },
];

const SECTION_COUNT = PHYSIQUE_CHIMIE_MPSI_THEMES.reduce(
  (total, theme) => total + theme.sections.length,
  0,
);

export const PHYSIQUE_CHIMIE_MPSI_COURSE = {
  title: "Physique-chimie — MPSI",
  shortTitle: "Physique-chimie MPSI",
  description:
    "Le programme officiel de physique-chimie MPSI, semestre par semestre : ondes et signaux, mouvements et interactions, énergie, constitution et transformations de la matière.",
  path: "/cours/physique-chimie-mpsi",
  levelLabel: "MPSI",
  themeCount: PHYSIQUE_CHIMIE_MPSI_THEMES.length,
  sectionCount: SECTION_COUNT,
  sources: [
    {
      name: "Programme officiel",
      label: "Physique-chimie MPSI · BO 2021",
      url: "https://prepas.org/ups.php?document=71",
    },
    {
      name: "Ministère",
      label: "Bulletin officiel de l’Éducation nationale",
      url: "https://www.education.gouv.fr/pid285/bulletin_officiel.html?pid_bo=40147",
    },
  ],
};

export function getPhysiqueChimieTheme(id: string) {
  return PHYSIQUE_CHIMIE_MPSI_THEMES.find((theme) => theme.id === id) ?? null;
}

export function getPhysiqueChimieThemeNeighbours(id: string) {
  const index = PHYSIQUE_CHIMIE_MPSI_THEMES.findIndex((theme) => theme.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_CHIMIE_MPSI_THEMES[index - 1] : null,
    next:
      index < PHYSIQUE_CHIMIE_MPSI_THEMES.length - 1
        ? PHYSIQUE_CHIMIE_MPSI_THEMES[index + 1]
        : null,
  };
}

/** URL de la page dédiée à un thème. */
export function physiqueChimieThemePath(theme: { id: string }) {
  return `${PHYSIQUE_CHIMIE_MPSI_COURSE.path}/${theme.id}`;
}
