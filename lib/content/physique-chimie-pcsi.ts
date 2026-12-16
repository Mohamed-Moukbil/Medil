import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import type { PhysicsCourseChapter } from "./physique-chimie-types";

export type { PhysicsCourseChapter, PhysicsCourseSection } from "./physique-chimie-types";

/**
 * Programme officiel de physique-chimie PCSI.
 *
 * La physique PCSI recoupe très largement la physique MPSI : les chapitres
 * communs réutilisent donc le cours déjà rédigé, avec leur numérotation PCSI.
 * La chimie est propre à la filière et se divise, au second semestre, entre
 * l’option PC et l’option PSI. Les chapitres partagés portent le numéro de
 * l’option PC et indiquent entre parenthèses leur numéro dans l’option PSI.
 */
function findChapter(id: string): PhysicsCourseChapter {
  const chapter = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find((entry) => entry.id === id);
  if (!chapter) throw new Error(`Chapitre de physique-chimie introuvable : ${id}`);
  return chapter;
}

const ENERGIE = "L’énergie : conversions et transferts";
const CHIMIE_MATIERE = "Transformations de la matière";
const CHIMIE_STRUCTURE = "Structure, propriétés et réactivité";
const CHIMIE_SOLIDES = "Structures microscopiques et propriétés des solides";
const CHIMIE_SOLUTIONS = "Transformations chimiques en solution aqueuse";
const CHIMIE_ORGANIQUE = "Réactivité et stratégie de synthèse";

const physique = (id: string): PhysicsCourseChapter => ({
  ...findChapter(id),
  subject: "Physique",
});

/* ------------------------------------------------------------------ */
/* Physique — premier semestre                                         */
/* ------------------------------------------------------------------ */

const formationImages = physique("formation-des-images");
const signauxElectriques = physique("signaux-electriques-arqs");
const circuitPremierOrdre = physique("circuit-lineaire-premier-ordre");
const oscillateurs = physique("oscillateurs-libres-forces");
const filtrage = physique("filtrage-lineaire");
const propagation = physique("propagation-d-un-signal");
const descriptionMouvement = physique("description-mouvement-point");
const loisNewton = physique("lois-de-newton");
const approcheEnergetique = physique("approche-energetique-mouvement");
const particulesChargees = physique("particules-chargees-champs");

/* ------------------------------------------------------------------ */
/* Physique — deuxième semestre                                        */
/* ------------------------------------------------------------------ */

const momentCinetique = physique("moment-cinetique");
const forceCentrale = physique("champ-force-centrale-conservatif");
const mouvementSolide = physique("mouvement-d-un-solide");
const descriptionsEquilibre = physique("descriptions-systeme-equilibre");
const energieEchangee = physique("energie-echangee-transformation");
const premierPrincipe = physique("premier-principe-bilans-energie");
const deuxiemePrincipe = physique("deuxieme-principe-bilans-entropie");
const machinesThermiques = physique("machines-thermiques");
const inductionParent = physique("induction-forces-laplace");
const champMagnetique = physique("champ-magnetique");
const actionsChampMagnetique = physique("actions-champ-magnetique");
const loisInduction = physique("lois-de-l-induction");
const circuitFixe = physique("circuit-fixe-champ-variable");
const circuitMobile = physique("circuit-mobile-champ-stationnaire");
const physiqueQuantique = physique("introduction-physique-quantique");

const statiqueDesFluides: PhysicsCourseChapter = {
  id: "statique-des-fluides",
  number: "3.6",
  semester: 2,
  theme: 3,
  themeTitle: ENERGIE,
  subject: "Physique",
  title: "Statique des fluides dans un référentiel galiléen",
  objectives: [
    "Relier la pression à la profondeur dans un fluide au repos.",
    "Appliquer le principe fondamental de l’hydrostatique.",
    "Calculer une poussée d’Archimède et prévoir la flottabilité d’un corps.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 15,
};

/* ------------------------------------------------------------------ */
/* Chimie — premier semestre                                           */
/* ------------------------------------------------------------------ */

const chimieDescription: PhysicsCourseChapter = {
  ...findChapter("description-systeme-etat-final"),
  number: "1.1",
  semester: 1,
  theme: 4,
  themeTitle: CHIMIE_MATIERE,
  subject: "Chimie",
  title:
    "Description et évolution d’un système vers un état final lors d’une transformation chimique",
};

const chimieEvolution: PhysicsCourseChapter = {
  ...findChapter("evolution-temporelle-systeme-chimique"),
  number: "1.2",
  semester: 1,
  theme: 4,
  themeTitle: CHIMIE_MATIERE,
  subject: "Chimie",
  title: "Évolution temporelle d’un système, siège d’une transformation chimique",
};

const chimieStructure: PhysicsCourseChapter = {
  ...findChapter("structure-entites-chimiques"),
  number: "2.1",
  semester: 1,
  theme: 4,
  themeTitle: CHIMIE_STRUCTURE,
  subject: "Chimie",
};

const chimieRelations: PhysicsCourseChapter = {
  ...findChapter("relations-structure-proprietes"),
  number: "2.2",
  semester: 1,
  theme: 4,
  themeTitle: CHIMIE_STRUCTURE,
  subject: "Chimie",
  title:
    "Relations entre structure des entités chimiques et propriétés physiques macroscopiques",
};

const chimieReactiviteOrganique: PhysicsCourseChapter = {
  id: "reactivite-especes-organiques",
  number: "2.3",
  semester: 1,
  theme: 4,
  themeTitle: CHIMIE_STRUCTURE,
  subject: "Chimie",
  title: "Réactivité des espèces organiques et premières applications en synthèse",
  objectives: [
    "Identifier les familles fonctionnelles et les sites réactifs d’une molécule.",
    "Distinguer un nucléophile d’un électrophile.",
    "Construire le schéma d’une synthèse organique simple et calculer son rendement.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 15,
};

/* ------------------------------------------------------------------ */
/* Chimie — deuxième semestre, option PC                               */
/* ------------------------------------------------------------------ */

const chimieMecanisme: PhysicsCourseChapter = {
  id: "mecanisme-reactionnel",
  number: "3",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_MATIERE,
  subject: "Chimie",
  option: "PC",
  title: "Transformations de la matière : évolution d’un système et mécanisme réactionnel",
  objectives: [
    "Décomposer une transformation en actes élémentaires.",
    "Écrire la loi de vitesse d’un acte élémentaire.",
    "Identifier l’étape cinétiquement déterminante et le rôle d’un catalyseur.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 15,
};

const chimieSolides: PhysicsCourseChapter = {
  ...findChapter("structure-proprietes-solides"),
  number: "4",
  alternateNumber: "3",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_SOLIDES,
  subject: "Chimie",
  option: "PC et PSI",
  title: "Structures microscopiques et propriétés physiques des solides",
  objectives: [
    "Décrire l’organisation d’un solide cristallin à partir de sa maille.",
    "Distinguer les différents types de cohésion d’un solide.",
    "Relier la structure microscopique aux propriétés macroscopiques.",
  ],
};

const chimieSolutionsParent: PhysicsCourseChapter = {
  ...findChapter("transformations-chimiques-solution-aqueuse"),
  number: "5",
  alternateNumber: "4",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_SOLUTIONS,
  subject: "Chimie",
  option: "PC et PSI",
  title: "Transformations chimiques en solution aqueuse",
};

const chimieAcideBase: PhysicsCourseChapter = {
  ...findChapter("reactions-acide-base-precipitation"),
  number: "5.1",
  alternateNumber: "4.1",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_SOLUTIONS,
  subject: "Chimie",
  option: "PC et PSI",
};

const chimieOxydoReduction: PhysicsCourseChapter = {
  ...findChapter("reactions-oxydo-reduction"),
  number: "5.2",
  alternateNumber: "4.2",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_SOLUTIONS,
  subject: "Chimie",
  option: "PC et PSI",
};

const chimieSpectroscopie: PhysicsCourseChapter = {
  id: "spectroscopie-caracterisation",
  number: "6.1",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_ORGANIQUE,
  subject: "Chimie",
  option: "PC",
  title: "Techniques spectroscopiques de caractérisation",
  objectives: [
    "Identifier les bandes caractéristiques d’un spectre infrarouge.",
    "Exploiter la loi de Beer-Lambert en UV-visible.",
    "Lire un spectre de RMN du proton et proposer une structure.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 6,
};

const chimieOxydoOrganique: PhysicsCourseChapter = {
  id: "oxydo-reduction-organique",
  number: "6.2",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_ORGANIQUE,
  subject: "Chimie",
  option: "PC",
  title: "Réactions d’oxydo-réduction en chimie organique",
  objectives: [
    "Repérer une oxydation par le nombre d’oxydation du carbone.",
    "Choisir un oxydant ou un réducteur adapté à une transformation.",
    "Prévoir le produit de l’oxydation d’un alcool.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 16,
};

const chimieActivation: PhysicsCourseChapter = {
  id: "activation-groupes-caracteristiques",
  number: "6.3",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_ORGANIQUE,
  subject: "Chimie",
  option: "PC",
  title: "Activation de groupes caractéristiques",
  objectives: [
    "Reconnaître un bon groupe partant et expliquer son départ.",
    "Comparer la réactivité des dérivés d’acides.",
    "Choisir une activation adaptée à une substitution ou à une addition.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 15,
};

const chimieProtection: PhysicsCourseChapter = {
  id: "protection-strategie-synthese",
  number: "6.4",
  semester: 2,
  theme: 4,
  themeTitle: CHIMIE_ORGANIQUE,
  subject: "Chimie",
  option: "PC",
  title: "Protection de groupes caractéristiques et stratégie de synthèse",
  objectives: [
    "Choisir un groupe protecteur adapté à une fonction sensible.",
    "Écrire les étapes de protection et de déprotection.",
    "Organiser une synthèse multi-étapes et calculer son rendement global.",
  ],
  // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
  sections: [],
  richSectionCount: 15,
};

/* ------------------------------------------------------------------ */
/* Programmes                                                          */
/* ------------------------------------------------------------------ */

export const PHYSIQUE_CHIMIE_PCSI_SEMESTER_1: PhysicsCourseChapter[] = [
  formationImages,
  signauxElectriques,
  circuitPremierOrdre,
  oscillateurs,
  filtrage,
  propagation,
  descriptionMouvement,
  loisNewton,
  approcheEnergetique,
  particulesChargees,
  chimieDescription,
  chimieEvolution,
  chimieStructure,
  chimieRelations,
  chimieReactiviteOrganique,
];

export const PHYSIQUE_CHIMIE_PCSI_SEMESTER_2: PhysicsCourseChapter[] = [
  momentCinetique,
  forceCentrale,
  mouvementSolide,
  descriptionsEquilibre,
  energieEchangee,
  premierPrincipe,
  deuxiemePrincipe,
  machinesThermiques,
  statiqueDesFluides,
  inductionParent,
  champMagnetique,
  actionsChampMagnetique,
  loisInduction,
  circuitFixe,
  circuitMobile,
  physiqueQuantique,
  chimieMecanisme,
  chimieSolides,
  chimieSolutionsParent,
  chimieAcideBase,
  chimieOxydoReduction,
  chimieSpectroscopie,
  chimieOxydoOrganique,
  chimieActivation,
  chimieProtection,
];

export const PHYSIQUE_CHIMIE_PCSI_CHAPTERS: PhysicsCourseChapter[] = [
  ...PHYSIQUE_CHIMIE_PCSI_SEMESTER_1,
  ...PHYSIQUE_CHIMIE_PCSI_SEMESTER_2,
];

export const PHYSIQUE_CHIMIE_PCSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Physique et chimie",
    chapters: PHYSIQUE_CHIMIE_PCSI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Physique, chimie et options PC / PSI",
    chapters: PHYSIQUE_CHIMIE_PCSI_SEMESTER_2,
  },
];

export const PHYSIQUE_CHIMIE_PCSI_COURSE = {
  title: "Physique-chimie — PCSI",
  shortTitle: "Physique-chimie PCSI",
  description:
    "Le programme officiel de physique-chimie PCSI en quarante chapitres : ondes et signaux, mouvements et interactions, énergie, statique des fluides, transformations de la matière, structure et réactivité.",
  path: "/cours/physique-chimie-pcsi",
  levelLabel: "PCSI",
  chapterCount: PHYSIQUE_CHIMIE_PCSI_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "Programme officiel",
      label: "Physique-chimie PCSI · BO 2021",
      url: "https://www.education.gouv.fr/bo/21/Special1/ESRS2035780A.htm",
    },
    {
      name: "Ministère",
      label: "Programme de physique et de chimie (PDF)",
      url: "https://cache.media.education.gouv.fr/file/SPE1-MEN-MESRI-4-2-2021/65/0/spe780_annexe_1373650.pdf",
    },
  ],
};

export function getPhysiqueChimiePcsiChapter(id: string) {
  return PHYSIQUE_CHIMIE_PCSI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getPhysiqueChimiePcsiChapterNeighbours(id: string) {
  const index = PHYSIQUE_CHIMIE_PCSI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_CHIMIE_PCSI_CHAPTERS[index - 1] : null,
    next:
      index < PHYSIQUE_CHIMIE_PCSI_CHAPTERS.length - 1
        ? PHYSIQUE_CHIMIE_PCSI_CHAPTERS[index + 1]
        : null,
  };
}

/** Chapitre parent lorsque la section est rattachée à une section plus générale. */
export function getPhysiqueChimiePcsiChapterParent(id: string) {
  return (
    PHYSIQUE_CHIMIE_PCSI_CHAPTERS.find((chapter) => chapter.parts?.includes(id)) ?? null
  );
}

/** URL de la page dédiée à un chapitre. */
export function physiqueChimiePcsiChapterPath(chapter: { id: string }) {
  return `${PHYSIQUE_CHIMIE_PCSI_COURSE.path}/${chapter.id}`;
}

/** Libellé de la matière et du thème, adapté à la physique et à la chimie. */
export function physiqueChimiePcsiChapterEyebrow(chapter: PhysicsCourseChapter) {
  if (chapter.subject === "Chimie") {
    return `Chimie · ${chapter.themeTitle}`;
  }
  return `Physique · Thème ${chapter.theme} · ${chapter.themeTitle}`;
}

/** Numérotation affichée, avec l’équivalence PSI pour la chimie partagée. */
export function physiqueChimiePcsiChapterNumber(chapter: PhysicsCourseChapter) {
  return chapter.alternateNumber
    ? `${chapter.number} · PSI ${chapter.alternateNumber}`
    : chapter.number;
}
