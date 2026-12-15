import type { PhysicsCourseChapter } from "./physique-chimie-types";

const ONDES = "Ondes et signaux";
const MOUVEMENTS = "Mouvements et interactions";
const ENERGIE = "L’énergie : conversions et transferts";
const MATIERE = "Constitution et transformations de la matière";

/**
 * Programme officiel de physique-chimie MPSI — deuxième semestre.
 *
 * Les chapitres suivent l’ordre du Bulletin officiel. Les sections 1.7 et 4.4
 * rassemblent plusieurs sous-sections, qui ont chacune leur page.
 */
export const PHYSIQUE_CHIMIE_SEMESTER_2: PhysicsCourseChapter[] = [
  {
    id: "moment-cinetique",
    number: "2.5",
    semester: 2,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title: "Moment cinétique",
    objectives: [
      "Calculer un moment cinétique et un moment de force.",
      "Appliquer le théorème du moment cinétique.",
      "Exploiter la conservation du moment cinétique.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "champ-force-centrale-conservatif",
    number: "2.6",
    semester: 2,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title: "Mouvements dans un champ de force centrale conservatif",
    objectives: [
      "Montrer que le mouvement est plan et que le moment cinétique se conserve.",
      "Utiliser l’énergie potentielle effective.",
      "Relier les trajectoires aux lois de Kepler.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "mouvement-d-un-solide",
    number: "2.7",
    semester: 2,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title: "Mouvement d’un solide",
    objectives: [
      "Calculer un moment d’inertie par rapport à un axe.",
      "Appliquer la deuxième loi de Newton à la rotation.",
      "Exprimer l’énergie cinétique d’un solide en rotation.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "descriptions-systeme-equilibre",
    number: "3.1",
    semester: 2,
    theme: 3,
    themeTitle: ENERGIE,
    title: "Descriptions microscopique et macroscopique d’un système à l’équilibre",
    objectives: [
      "Distinguer les échelles microscopique et macroscopique.",
      "Utiliser l’équation d’état des gaz parfaits.",
      "Relier température et agitation thermique.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "energie-echangee-transformation",
    number: "3.2",
    semester: 2,
    theme: 3,
    themeTitle: ENERGIE,
    title: "Énergie échangée par un système au cours d’une transformation",
    objectives: [
      "Distinguer travail et transfert thermique.",
      "Calculer le travail d’une force de pression.",
      "Appliquer le premier principe à un système fermé.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 8,
  },
  {
    id: "premier-principe-bilans-energie",
    number: "3.3",
    semester: 2,
    theme: 3,
    themeTitle: ENERGIE,
    title: "Premier principe. Bilans d’énergie",
    objectives: [
      "Écrire un bilan d’énergie pour un système fermé.",
      "Utiliser l’enthalpie à pression constante.",
      "Exploiter les capacités thermiques.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "deuxieme-principe-bilans-entropie",
    number: "3.4",
    semester: 2,
    theme: 3,
    themeTitle: ENERGIE,
    title: "Deuxième principe. Bilans d’entropie",
    objectives: [
      "Définir l’entropie et l’entropie créée.",
      "Distinguer transformation réversible et irréversible.",
      "Calculer la variation d’entropie d’un gaz parfait.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "machines-thermiques",
    number: "3.5",
    semester: 2,
    theme: 3,
    themeTitle: ENERGIE,
    title: "Machines thermiques",
    objectives: [
      "Décrire le cycle d’une machine thermique.",
      "Calculer un rendement.",
      "Comparer le rendement réel au rendement de Carnot.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "induction-forces-laplace",
    number: "1.7",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Induction et forces de Laplace",
    objectives: [
      "Décrire le champ magnétique et ses sources.",
      "Calculer une force de Laplace et un couple magnétique.",
      "Appliquer la loi de Faraday et la loi de Lenz.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 3,
    parts: [
      "champ-magnetique",
      "actions-champ-magnetique",
      "lois-de-l-induction",
      "circuit-fixe-champ-variable",
      "circuit-mobile-champ-stationnaire",
    ],
  },
  {
    id: "champ-magnetique",
    number: "1.7.1",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Champ magnétique",
    objectives: [
      "Décrire le champ magnétique et ses lignes de champ.",
      "Calculer un champ créé par un courant simple.",
      "Utiliser le théorème d’Ampère dans les configurations symétriques.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 9,
  },
  {
    id: "actions-champ-magnetique",
    number: "1.7.2",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Actions d’un champ magnétique",
    objectives: [
      "Calculer la force de Laplace sur un conducteur.",
      "Déterminer le couple subi par un circuit.",
      "Relier force de Laplace et force de Lorentz.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "lois-de-l-induction",
    number: "1.7.3",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Lois de l’induction",
    objectives: [
      "Calculer un flux magnétique.",
      "Appliquer la loi de Faraday.",
      "Interpréter la loi de Lenz et l’auto-induction.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 6,
  },
  {
    id: "circuit-fixe-champ-variable",
    number: "1.7.4",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Circuit fixe dans un champ magnétique qui dépend du temps",
    objectives: [
      "Décrire l’apparition d’un courant induit dans un circuit fixe.",
      "Écrire l’équation électrique du circuit.",
      "Interpréter le bilan énergétique de l’induction.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 4,
  },
  {
    id: "circuit-mobile-champ-stationnaire",
    number: "1.7.5",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Circuit mobile dans un champ magnétique stationnaire",
    objectives: [
      "Calculer une force électromotrice induite par déplacement.",
      "Décrire l’opposition de la force de Laplace au mouvement.",
      "Relier induction et conversion d’énergie.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "introduction-physique-quantique",
    number: "1.8",
    semester: 2,
    theme: 1,
    themeTitle: ONDES,
    title: "Introduction à la physique quantique",
    objectives: [
      "Calculer l’énergie d’un photon.",
      "Relier longueur d’onde et quantité de mouvement.",
      "Interpréter l’effet photoélectrique et les niveaux d’énergie.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "structure-proprietes-solides",
    number: "4.3",
    semester: 2,
    theme: 4,
    themeTitle: MATIERE,
    title: "Structure et propriétés physiques des solides",
    objectives: [
      "Distinguer solide cristallin et solide amorphe.",
      "Relier la cohésion d’un solide à sa structure.",
      "Expliquer les propriétés macroscopiques par les liaisons mises en jeu.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "transformations-chimiques-solution-aqueuse",
    number: "4.4",
    semester: 2,
    theme: 4,
    themeTitle: MATIERE,
    title: "Transformations chimiques en solution aqueuse",
    objectives: [
      "Identifier les grands types de réactions en solution aqueuse.",
      "Écrire une équation de réaction et calculer un quotient.",
      "Prévoir l’état final d’un système.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
    parts: ["reactions-acide-base-precipitation", "reactions-oxydo-reduction"],
  },
  {
    id: "reactions-acide-base-precipitation",
    number: "4.4.1",
    semester: 2,
    theme: 4,
    themeTitle: MATIERE,
    title: "Réactions acide-base et de précipitation",
    objectives: [
      "Utiliser la définition de Brønsted et la constante d’acidité.",
      "Calculer un pH et interpréter un dosage.",
      "Prévoir la formation d’un précipité à partir du produit de solubilité.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "reactions-oxydo-reduction",
    number: "4.4.2",
    semester: 2,
    theme: 4,
    themeTitle: MATIERE,
    title: "Réactions d’oxydo-réduction",
    objectives: [
      "Identifier un oxydant, un réducteur et un nombre d’oxydation.",
      "Écrire une demi-équation électronique.",
      "Utiliser la relation de Nernst et le fonctionnement d’une pile.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
];
