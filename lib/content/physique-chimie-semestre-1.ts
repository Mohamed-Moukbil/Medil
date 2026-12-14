import type { PhysicsCourseChapter } from "./physique-chimie-types";

const ONDES = "Ondes et signaux";
const MOUVEMENTS = "Mouvements et interactions";
const MATIERE = "Constitution et transformations de la matière";

/**
 * Programme officiel de physique-chimie MPSI — premier semestre.
 *
 * Chaque section numérotée du Bulletin officiel devient un chapitre. Les
 * chapitres 4.1 et 4.2 rassemblent leurs sous-sections, qui ont elles aussi
 * leur page dédiée.
 */
export const PHYSIQUE_CHIMIE_SEMESTER_1: PhysicsCourseChapter[] = [
  {
    id: "formation-des-images",
    number: "1.1",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Formation des images",
    objectives: [
      "Décrire la propagation de la lumière et appliquer les lois de Snell-Descartes.",
      "Distinguer objet réel et objet virtuel, image réelle et image virtuelle.",
      "Appliquer les relations de conjugaison et de grandissement des miroirs et des lentilles minces.",
      "Construire une image à partir des rayons remarquables.",
      "Modéliser l’œil, l’appareil photographique, la loupe, la lunette et le microscope.",
    ],
    // Contenu riche (« physique-formation-des-images.json », 15 parties)
    // chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "signaux-electriques-arqs",
    number: "1.2",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Signaux électriques dans l’ARQS",
    objectives: [
      "Justifier l’approximation des régimes quasi stationnaires (critères spatial et temporel).",
      "Appliquer les lois de Kirchhoff et choisir les conventions d’orientation.",
      "Modéliser les dipôles linéaires R, L, C et les sources de Thévenin et Norton.",
      "Utiliser la superposition, le théorème de Millman et les ponts diviseurs.",
      "Décrire un signal sinusoïdal (valeur moyenne, valeur efficace, déphasage) et les impédances complexes.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "circuit-lineaire-premier-ordre",
    number: "1.3",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Circuit linéaire du premier ordre",
    objectives: [
      "Écrire l’équation différentielle d’un circuit du premier ordre sous la forme τ x' + x = x∞.",
      "Résoudre la charge et la décharge d’un condensateur (continuité de u_C).",
      "Étudier le circuit RL et la roue libre (continuité de i_L).",
      "Exploiter le portrait de phase et le bilan énergétique.",
      "Répondre à un échelon, un créneau ou une rampe et déterminer les constantes de temps.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "oscillateurs-libres-forces",
    number: "1.4",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Oscillateurs libres et forcés",
    objectives: [
      "Linéariser le mouvement autour d’un équilibre stable et faire l’analogie électromécanique.",
      "Résoudre l’oscillateur harmonique idéal et analyser son bilan énergétique.",
      "Distinguer les régimes pseudo-périodique, critique et apériodique selon le facteur de qualité.",
      "Étudier le régime transitoire indiciel et le régime sinusoïdal forcé par la méthode complexe.",
      "Interpréter les résonances en élongation et en vitesse et la bande passante.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "filtrage-lineaire",
    number: "1.5",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Filtrage linéaire",
    objectives: [
      "Décomposer un signal périodique en série de Fourier.",
      "Calculer une fonction de transfert H(jω) et un gain en décibels.",
      "Construire les diagrammes de Bode (pentes ±20 et ±40 dB/décade).",
      "Reconnaître les filtres des premier et second ordres (passe-bas, passe-haut, passe-bande, coupe-bande).",
      "Comprendre les comportements intégrateur et dérivateur et le filtrage actif à ALI.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "propagation-d-un-signal",
    number: "1.6",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Propagation d’un signal",
    objectives: [
      "Décrire une onde progressive et sa célérité.",
      "Distinguer onde transversale et onde longitudinale.",
      "Interpréter la superposition et la formation d’ondes stationnaires.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "description-mouvement-point",
    number: "2.1",
    semester: 1,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title: "Description et paramétrage du mouvement d’un point",
    objectives: [
      "Choisir un référentiel, un repère et un système de coordonnées adaptés.",
      "Exprimer position, vitesse et accélération en coordonnées cartésiennes, cylindriques et sphériques.",
      "Dériver les vecteurs d’une base mobile tournante.",
      "Utiliser le repère de Frenet et le rayon de courbure.",
      "Paramétrer les mouvements usuels : rectiligne, circulaire, hélicoïdal, cycloïdal et à accélération centrale.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "lois-de-newton",
    number: "2.2",
    semester: 1,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title: "Lois de Newton",
    objectives: [
      "Énoncer les trois lois de Newton et définir un référentiel galiléen.",
      "Faire le bilan des forces et projeter la deuxième loi.",
      "Distinguer masse et poids.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "approche-energetique-mouvement",
    number: "2.3",
    semester: 1,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title: "Approche énergétique du mouvement d’un point matériel",
    objectives: [
      "Calculer le travail d’une force et appliquer le théorème de l’énergie cinétique.",
      "Identifier une force conservative et son énergie potentielle.",
      "Exploiter la conservation de l’énergie mécanique.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 5,
  },
  {
    id: "particules-chargees-champs",
    number: "2.4",
    semester: 1,
    theme: 2,
    themeTitle: MOUVEMENTS,
    title:
      "Mouvement de particules chargées dans des champs électrique et magnétostatique, uniformes et stationnaires",
    objectives: [
      "Écrire la force de Lorentz et identifier ses effets.",
      "Décrire le mouvement dans un champ électrique uniforme.",
      "Calculer le rayon d’une trajectoire circulaire dans un champ magnétique.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "transformations-de-la-matiere",
    number: "4.1",
    semester: 1,
    theme: 4,
    themeTitle: MATIERE,
    title: "Transformations de la matière",
    objectives: [
      "Décrire un système chimique et son évolution.",
      "Distinguer transformation totale et équilibre chimique.",
      "Relier avancement, quantités de matière et réactif limitant.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
    parts: ["description-systeme-etat-final", "evolution-temporelle-systeme-chimique"],
  },
  {
    id: "description-systeme-etat-final",
    number: "4.1.1",
    semester: 1,
    theme: 4,
    themeTitle: MATIERE,
    title: "Description d’un système et de son évolution vers un état final",
    objectives: [
      "Décrire l’état initial et l’état final d’un système chimique.",
      "Construire un tableau d’avancement et identifier le réactif limitant.",
      "Utiliser le quotient de réaction pour prévoir le sens d’évolution.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 7,
  },
  {
    id: "evolution-temporelle-systeme-chimique",
    number: "4.1.2",
    semester: 1,
    theme: 4,
    themeTitle: MATIERE,
    title: "Évolution temporelle d’un système chimique",
    objectives: [
      "Définir la vitesse d’une réaction chimique.",
      "Exploiter une loi de vitesse et un temps de demi-réaction.",
      "Identifier les facteurs cinétiques.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "structure-proprietes-macroscopiques",
    number: "4.2",
    semester: 1,
    theme: 4,
    themeTitle: MATIERE,
    title:
      "Relations entre la structure des entités chimiques et les propriétés physiques macroscopiques",
    objectives: [
      "Relier la structure d’une entité à sa polarité.",
      "Identifier les interactions intermoléculaires mises en jeu.",
      "Expliquer une propriété macroscopique par la cohésion du milieu.",
    ],
    sections: [
      {
        id: "structure-proprietes",
        kicker: "01 · Vue d’ensemble",
        title: "De la structure aux propriétés",
        paragraphs: [
          String.raw`Les propriétés macroscopiques d’un corps dépendent de la nature des entités qui le constituent et des interactions entre elles. La géométrie, la polarité et les liaisons hydrogène expliquent la cohésion, la solubilité et les températures de changement d’état.`,
          String.raw`Deux entités de même formule brute peuvent avoir des propriétés très différentes : c’est le cas des isomères, dont la structure et donc les interactions varient.`,
        ],
        note: String.raw`Cette fiche rassemble deux sections du programme. Chacune a sa page détaillée ci-dessous.`,
      },
    ],
    parts: ["structure-entites-chimiques", "relations-structure-proprietes"],
  },
  {
    id: "structure-entites-chimiques",
    number: "4.2.1",
    semester: 1,
    theme: 4,
    themeTitle: MATIERE,
    title: "Structure des entités chimiques",
    objectives: [
      "Écrire une représentation de Lewis et repérer les doublets non liants.",
      "Prévoir la géométrie locale d’une molécule par la méthode VSEPR.",
      "Déterminer la polarité d’une molécule.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
  {
    id: "relations-structure-proprietes",
    number: "4.2.2",
    semester: 1,
    theme: 4,
    themeTitle: MATIERE,
    title: "Relations structure des entités – propriétés physiques macroscopiques",
    objectives: [
      "Relier la cohésion d’un corps à ses températures de changement d’état.",
      "Expliquer la solubilité et la miscibilité par les interactions.",
      "Prévoir l’effet de la structure sur les propriétés physiques.",
    ],
    // Contenu riche chargé à la demande via `loadPhysiqueRichChapter`.
    sections: [],
    richSectionCount: 15,
  },
];
