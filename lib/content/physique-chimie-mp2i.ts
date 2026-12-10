import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import type { PhysicsCourseChapter } from "./physique-chimie-types";

export type { PhysicsCourseChapter, PhysicsCourseSection } from "./physique-chimie-types";

/**
 * Programme officiel de physique-chimie MP2I.
 *
 * La physique MP2I reprend le socle de la MPSI avec sa propre progression :
 * les chapitres communs réutilisent donc le cours déjà rédigé, avec les
 * intitulés et la numérotation MP2I. La chimie est réservée aux étudiants qui
 * suivent l’option sciences de l’ingénieur au second semestre ; elle occupe le
 * thème 4 du programme.
 */
function findChapter(id: string): PhysicsCourseChapter {
  const chapter = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find((entry) => entry.id === id);
  if (!chapter) throw new Error(`Chapitre de physique-chimie introuvable : ${id}`);
  return chapter;
}

function sectionsOf(id: string) {
  return findChapter(id).sections;
}

const ONDES = "Ondes et signaux";
const ENERGIE = "L’énergie : conversions et transferts";
const MATIERE = "Constitution et transformations de la matière";

const physique = (id: string): PhysicsCourseChapter => ({
  ...findChapter(id),
  subject: "Physique",
});

/* ------------------------------------------------------------------ */
/* Physique — premier semestre                                         */
/* ------------------------------------------------------------------ */

const formationImages = physique("formation-des-images");

const signaux: PhysicsCourseChapter = {
  ...physique("signaux-electriques-arqs"),
  title: "Signaux et composants électriques",
  sections: [
    ...sectionsOf("signaux-electriques-arqs"),
    {
      id: "composants-lineaires",
      kicker: "03 · Les composants",
      title: "Résistances, bobines et condensateurs",
      paragraphs: [
        String.raw`Les composants linéaires usuels sont la résistance, la bobine et le condensateur. En convention récepteur, la tension et l’intensité sont orientées en sens opposés : la puissance reçue vaut <span class="inline-tex" data-tex="p=ui"></span>.`,
        String.raw`La résistance convertit l’énergie électrique en chaleur, la bobine stocke de l’énergie magnétique et le condensateur de l’énergie électrostatique. Leurs relations constitutives sont linéaires, ce qui permet d’écrire les équations différentielles des circuits.`,
      ],
      formula: String.raw`u_R=Ri,\qquad u_L=L\frac{\mathrm{d}i}{\mathrm{d}t},\qquad i_C=C\frac{\mathrm{d}u_C}{\mathrm{d}t}`,
      note: String.raw`La puissance dissipée par une résistance vaut <span class="inline-tex" data-tex="P=Ri^2=u^2/R"></span>. Une bobine et un condensateur idéaux ne dissipent pas d’énergie : ils l’emmagasinent puis la restituent.`,
    },
  ],
};

const circuitDeuxOrdres: PhysicsCourseChapter = {
  id: "circuit-lineaire-deux-ordres",
  number: "1.3",
  semester: 1,
  theme: 1,
  themeTitle: ONDES,
  subject: "Physique",
  title: "Circuit linéaire du premier ordre et du deuxième ordre",
  objectives: [
    "Reconnaître un circuit du premier ou du deuxième ordre.",
    "Résoudre l’équation différentielle avec les conditions initiales.",
    "Distinguer les régimes pseudo-périodique, critique et apériodique.",
  ],
  sections: [
    ...sectionsOf("circuit-lineaire-premier-ordre"),
    sectionsOf("oscillateurs-libres-forces")[0],
  ],
};

const propagation: PhysicsCourseChapter = {
  ...physique("propagation-d-un-signal"),
  number: "1.4",
};
const descriptionMouvement = physique("description-mouvement-point");
const loisNewton = physique("lois-de-newton");
const approcheEnergetique = physique("approche-energetique-mouvement");
const particulesChargees = physique("particules-chargees-champs");

const equilibreThermodynamique: PhysicsCourseChapter = {
  ...physique("descriptions-systeme-equilibre"),
  number: "3.1",
  semester: 1,
  title:
    "Descriptions microscopique et macroscopique d’un système : modèle du gaz parfait et de la phase condensée incompressible indilatable",
  sections: [
    ...sectionsOf("descriptions-systeme-equilibre"),
    {
      id: "phase-condensee",
      kicker: "03 · Phase condensée",
      title: "Le modèle de la phase condensée incompressible indilatable",
      paragraphs: [
        String.raw`Une phase condensée, solide ou liquide, est souvent modélisée comme incompressible et indilatable : son volume ne dépend pratiquement ni de la pression ni de la température, et sa masse volumique reste constante.`,
        String.raw`Dans ce modèle, le travail des forces de pression est négligeable devant les transferts thermiques. L’énergie interne et l’enthalpie ne dépendent alors que de la température.`,
      ],
      formula: String.raw`\mathrm{d}V=0,\qquad \Delta U=\Delta H=mc\,\Delta T`,
      note: String.raw`La capacité thermique massique de l’eau liquide vaut environ <span class="inline-tex" data-tex="4{,}18\ \mathrm{kJ\,kg^{-1}\,K^{-1}}"></span>.`,
    },
  ],
};

const bilanEnergie: PhysicsCourseChapter = {
  id: "bilan-energie-systeme-thermodynamique",
  number: "3.2",
  semester: 1,
  theme: 3,
  themeTitle: ENERGIE,
  subject: "Physique",
  title: "Bilan d’énergie pour un système thermodynamique",
  objectives: [
    "Distinguer travail et transfert thermique.",
    "Appliquer le premier principe à un système fermé.",
    "Utiliser l’enthalpie et les capacités thermiques.",
  ],
  sections: [
    ...sectionsOf("energie-echangee-transformation"),
    sectionsOf("premier-principe-bilans-energie")[0],
  ],
};

/* ------------------------------------------------------------------ */
/* Physique — deuxième semestre                                        */
/* ------------------------------------------------------------------ */

const regimeSinusoidalForce: PhysicsCourseChapter = {
  id: "regime-sinusoidal-force",
  number: "1.5",
  semester: 2,
  theme: 1,
  themeTitle: ONDES,
  subject: "Physique",
  title: "Régime sinusoïdal forcé",
  objectives: [
    "Décrire la réponse permanente d’un circuit à une excitation sinusoïdale.",
    "Utiliser les impédances complexes des composants linéaires.",
    "Interpréter une résonance et le facteur de qualité.",
  ],
  sections: [
    {
      id: "reponse-forcee",
      kicker: "01 · La réponse",
      title: "La réponse permanente à une excitation sinusoïdale",
      paragraphs: [
        String.raw`Lorsqu’un circuit linéaire est soumis à une excitation sinusoïdale, le régime transitoire s’éteint et le régime permanent est sinusoïdal de même pulsation. Son amplitude et son déphasage dépendent de la pulsation d’excitation.`,
        String.raw`L’impédance complexe d’un dipôle généralise la loi d’Ohm en régime sinusoïdal. Les associations en série et en parallèle se calculent comme celles des résistances, ce qui permet de résoudre les circuits sans équation différentielle.`,
      ],
      formula: String.raw`\underline{Z}_R=R,\qquad \underline{Z}_L=jL\omega,\qquad \underline{Z}_C=\frac{1}{jC\omega}`,
      note: String.raw`À basse fréquence, un condensateur se comporte comme un circuit ouvert et une bobine comme un fil ; c’est l’inverse à haute fréquence.`,
    },
    sectionsOf("oscillateurs-libres-forces")[1],
  ],
};

const filtrage: PhysicsCourseChapter = {
  ...physique("filtrage-lineaire"),
  number: "1.6",
  semester: 2,
};
const momentCinetique: PhysicsCourseChapter = {
  ...physique("moment-cinetique"),
  number: "2.5",
  title: "Moment cinétique d’un point matériel",
};
const gravitation: PhysicsCourseChapter = {
  ...physique("champ-force-centrale-conservatif"),
  title: "Mouvements dans un champ de gravitation newtonien",
};
const mouvementSolide = physique("mouvement-d-un-solide");
const deuxiemePrincipe: PhysicsCourseChapter = {
  ...physique("deuxieme-principe-bilans-entropie"),
  number: "3.3",
};
const machinesThermiques = physique("machines-thermiques");

const transitionsPhases: PhysicsCourseChapter = {
  id: "transitions-de-phases",
  number: "3.4",
  semester: 2,
  theme: 3,
  themeTitle: ENERGIE,
  subject: "Physique",
  title: "Transitions de phases",
  objectives: [
    "Décrire un changement d’état et son enthalpie de transition.",
    "Lire un diagramme de phases d’un corps pur.",
    "Relier pression saturante et température.",
  ],
  sections: [
    {
      id: "changement-phase",
      kicker: "01 · Les transitions",
      title: "Changements d’état et enthalpie de transition",
      paragraphs: [
        String.raw`Une transition de phase fait passer un corps d’un état physique à un autre : fusion, solidification, vaporisation, liquéfaction ou sublimation. Sous pression donnée, elle se produit à température constante.`,
        String.raw`L’énergie nécessaire au changement d’état est l’enthalpie de transition. Elle est proportionnelle à la masse transformée et ne modifie pas la température tant que les deux phases coexistent.`,
      ],
      formula: String.raw`Q=m\,L_{\mathrm{transition}}=n\,\Delta_{\mathrm{transition}}H`,
      note: String.raw`La vaporisation demande beaucoup plus d’énergie que la fusion : il faut séparer complètement les entités, et pas seulement détruire l’ordre cristallin.`,
    },
    {
      id: "diagramme-phases",
      kicker: "02 · Le diagramme",
      title: "Diagramme de phases et équilibre liquide-vapeur",
      paragraphs: [
        String.raw`Le diagramme pression-température d’un corps pur délimite les domaines solide, liquide et gazeux. Les trois courbes d’équilibre se rencontrent au point triple, où les trois phases coexistent.`,
        String.raw`La courbe de vaporisation s’arrête au point critique, au-delà duquel liquide et gaz ne sont plus distincts. La pression de vapeur saturante augmente avec la température.`,
      ],
      formula: String.raw`\frac{\mathrm{d}P}{\mathrm{d}T}=\frac{\Delta_{\mathrm{transition}}H}{T\,\Delta_{\mathrm{transition}}V}`,
      note: String.raw`L’équation de Clapeyron donne la pente des courbes du diagramme. Pour l’équilibre liquide-vapeur, elle conduit à la loi de Clausius-Clapeyron.`,
    },
  ],
};

const inductionParent = physique("induction-forces-laplace");
const champMagnetique = physique("champ-magnetique");
const actionsChampMagnetique = physique("actions-champ-magnetique");
const loisInduction = physique("lois-de-l-induction");
const circuitFixe = physique("circuit-fixe-champ-variable");
const circuitMobile = physique("circuit-mobile-champ-stationnaire");
const physiqueQuantique = physique("introduction-physique-quantique");

/* ------------------------------------------------------------------ */
/* Chimie — deuxième semestre, option sciences de l’ingénieur          */
/* ------------------------------------------------------------------ */

const chimieStructureParent: PhysicsCourseChapter = {
  ...findChapter("structure-proprietes-macroscopiques"),
  number: "4.1",
  semester: 2,
  theme: 4,
  themeTitle: MATIERE,
  subject: "Chimie",
  option: "SI",
  title:
    "Relations entre la structure des entités chimiques et les propriétés physiques macroscopiques",
  parts: ["structure-entites-chimiques", "relations-structure-proprietes"],
};

const chimieStructureEntites: PhysicsCourseChapter = {
  ...findChapter("structure-entites-chimiques"),
  number: "4.1.1",
  semester: 2,
  theme: 4,
  themeTitle: MATIERE,
  subject: "Chimie",
  option: "SI",
};

const chimieRelationsStructure: PhysicsCourseChapter = {
  ...findChapter("relations-structure-proprietes"),
  number: "4.1.2",
  semester: 2,
  theme: 4,
  themeTitle: MATIERE,
  subject: "Chimie",
  option: "SI",
  title:
    "Relations entre la structure des entités et les propriétés physiques macroscopiques",
};

const chimieTransformationsParent: PhysicsCourseChapter = {
  ...findChapter("transformations-de-la-matiere"),
  number: "4.2",
  semester: 2,
  theme: 4,
  themeTitle: MATIERE,
  subject: "Chimie",
  option: "SI",
  title: "Transformations de la matière",
  parts: ["description-systeme-etat-final", "evolution-temporelle-systeme-chimique"],
};

const chimieDescriptionSysteme: PhysicsCourseChapter = {
  ...findChapter("description-systeme-etat-final"),
  number: "4.2.1",
  semester: 2,
  theme: 4,
  themeTitle: MATIERE,
  subject: "Chimie",
  option: "SI",
  title:
    "Description d’un système et de son évolution vers un état final lors d’une transformation chimique",
};

const chimieEvolutionTemporelle: PhysicsCourseChapter = {
  ...findChapter("evolution-temporelle-systeme-chimique"),
  number: "4.2.2",
  semester: 2,
  theme: 4,
  themeTitle: MATIERE,
  subject: "Chimie",
  option: "SI",
  title: "Évolution temporelle d’un système chimique",
};

/* ------------------------------------------------------------------ */
/* Programmes                                                          */
/* ------------------------------------------------------------------ */

export const PHYSIQUE_CHIMIE_MP2I_SEMESTER_1: PhysicsCourseChapter[] = [
  formationImages,
  signaux,
  circuitDeuxOrdres,
  propagation,
  descriptionMouvement,
  loisNewton,
  approcheEnergetique,
  particulesChargees,
  equilibreThermodynamique,
  bilanEnergie,
];

export const PHYSIQUE_CHIMIE_MP2I_SEMESTER_2: PhysicsCourseChapter[] = [
  regimeSinusoidalForce,
  filtrage,
  momentCinetique,
  gravitation,
  mouvementSolide,
  deuxiemePrincipe,
  transitionsPhases,
  machinesThermiques,
  inductionParent,
  champMagnetique,
  actionsChampMagnetique,
  loisInduction,
  circuitFixe,
  circuitMobile,
  physiqueQuantique,
  chimieStructureParent,
  chimieStructureEntites,
  chimieRelationsStructure,
  chimieTransformationsParent,
  chimieDescriptionSysteme,
  chimieEvolutionTemporelle,
];

export const PHYSIQUE_CHIMIE_MP2I_CHAPTERS: PhysicsCourseChapter[] = [
  ...PHYSIQUE_CHIMIE_MP2I_SEMESTER_1,
  ...PHYSIQUE_CHIMIE_MP2I_SEMESTER_2,
];

export const PHYSIQUE_CHIMIE_MP2I_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Physique — tronc commun",
    chapters: PHYSIQUE_CHIMIE_MP2I_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Physique, options info / SI · chimie SI",
    chapters: PHYSIQUE_CHIMIE_MP2I_SEMESTER_2,
  },
];

export const PHYSIQUE_CHIMIE_MP2I_COURSE = {
  title: "Physique-chimie — MP2I",
  shortTitle: "Physique-chimie MP2I",
  description:
    "Le programme officiel de physique-chimie MP2I en trente et un chapitres : ondes et signaux, mouvements et interactions, énergie, et chimie pour l’option sciences de l’ingénieur.",
  path: "/cours/physique-chimie-mp2i",
  levelLabel: "MP2I",
  chapterCount: PHYSIQUE_CHIMIE_MP2I_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "Programme officiel",
      label: "Physique-chimie MP2I · BO 2021",
      url: "https://www.education.gouv.fr/bo/21/Special1/ESRS2035777A.htm",
    },
    {
      name: "prepas.org",
      label: "Programme de physique-chimie MP2I (PDF)",
      url: "https://prepas.org/ups.php?document=74",
    },
  ],
};

export function getPhysiqueChimieMp2iChapter(id: string) {
  return PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getPhysiqueChimieMp2iChapterNeighbours(id: string) {
  const index = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_CHIMIE_MP2I_CHAPTERS[index - 1] : null,
    next:
      index < PHYSIQUE_CHIMIE_MP2I_CHAPTERS.length - 1
        ? PHYSIQUE_CHIMIE_MP2I_CHAPTERS[index + 1]
        : null,
  };
}

/** Chapitre parent lorsque la section est rattachée à une section plus générale. */
export function getPhysiqueChimieMp2iChapterParent(id: string) {
  return (
    PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((chapter) => chapter.parts?.includes(id)) ?? null
  );
}

/** URL de la page dédiée à un chapitre. */
export function physiqueChimieMp2iChapterPath(chapter: { id: string }) {
  return `${PHYSIQUE_CHIMIE_MP2I_COURSE.path}/${chapter.id}`;
}

/** Libellé de la matière et du thème, adapté à la physique et à la chimie. */
export function physiqueChimieMp2iChapterEyebrow(chapter: PhysicsCourseChapter) {
  if (chapter.subject === "Chimie") {
    return `Chimie · ${chapter.themeTitle}`;
  }
  return `Physique · Thème ${chapter.theme} · ${chapter.themeTitle}`;
}

/** Numérotation affichée dans les listes. */
export function physiqueChimieMp2iChapterNumber(chapter: PhysicsCourseChapter) {
  return chapter.number;
}
