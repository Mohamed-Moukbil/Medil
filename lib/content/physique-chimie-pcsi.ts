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
  sections: [
    {
      id: "pression-hydrostatique",
      kicker: "01 · Le fluide au repos",
      title: "Pression et équilibre hydrostatique",
      paragraphs: [
        String.raw`Un fluide au repos exerce sur une surface une force pressante perpendiculaire à celle-ci. La pression est le quotient de cette force par l’aire de la surface ; elle se mesure en pascals et ne dépend pas de l’orientation de la surface.`,
        String.raw`Dans un fluide incompressible et homogène, la pression augmente linéairement avec la profondeur. Deux points situés à la même altitude dans un même fluide ont la même pression : c’est le principe des vases communicants.`,
      ],
      formula: String.raw`p(z)=p_0+\rho g z`,
      note: String.raw`La pression atmosphérique vaut environ <span class="inline-tex" data-tex="1{,}013\times10^5\,\mathrm{Pa}"></span>. La pression mesurée par un manomètre est souvent une pression relative, la différence avec la pression atmosphérique.`,
    },
    {
      id: "poussee-archimede",
      kicker: "02 · Flottabilité",
      title: "Poussée d’Archimède",
      paragraphs: [
        String.raw`Tout corps immergé dans un fluide subit une force verticale dirigée vers le haut, égale au poids du fluide déplacé. Cette poussée s’applique au centre de poussée, qui coïncide avec le centre de masse du fluide déplacé.`,
        String.raw`Un corps flotte lorsque son poids est compensé par la poussée d’Archimède. Sa masse volumique moyenne doit alors être inférieure à celle du fluide ; la fraction immergée est le rapport des masses volumiques.`,
      ],
      formula: String.raw`\vec{\Pi}=-\rho_{\mathrm{fluide}}\,V_{\mathrm{immergé}}\,\vec{g}`,
      note: String.raw`La glace, de masse volumique <span class="inline-tex" data-tex="917\,\mathrm{kg/m^3}"></span>, flotte avec environ 90 % de son volume immergé dans l’eau.`,
    },
  ],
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
  sections: [
    {
      id: "familles-sites-reactifs",
      kicker: "01 · Les acteurs",
      title: "Familles fonctionnelles et sites réactifs",
      paragraphs: [
        String.raw`Une famille fonctionnelle est un groupe d’atomes qui impose à la molécule une réactivité caractéristique : alcool, aldéhyde, cétone, acide carboxylique, ester, amine, amide. Reconnaître la fonction, c’est déjà prévoir les transformations possibles.`,
        String.raw`Les espèces riches en électrons, comme les carbanions ou les doubles liaisons, sont nucléophiles ; les espèces déficientes en électrons, comme le carbone d’un carbonyle, sont électrophiles. Une réaction organique s’interprète souvent comme la rencontre d’un site nucléophile et d’un site électrophile.`,
      ],
      formula: String.raw`\mathrm{Nu^-}+\mathrm{E^+}\longrightarrow\mathrm{Nu{-}E}`,
      note: String.raw`Un atome d’hydrogène lié à un hétéroatome est acide : sa rupture fournit un proton et un anion nucléophile. C’est le point de départ de nombreuses réactions de condensation.`,
    },
    {
      id: "premieres-syntheses",
      kicker: "02 · Synthétiser",
      title: "Premières applications en synthèse",
      paragraphs: [
        String.raw`Une synthèse organique se conçoit à partir du produit cible : on remonte par rétrosynthèse aux molécules de départ, puis on choisit les réactifs et les conditions de chaque étape. La sélectivité et la protection des fonctions sensibles sont les deux difficultés principales.`,
        String.raw`Le rendement mesure l’efficacité d’une étape : il compare la quantité de produit effectivement obtenue à la quantité théorique maximale. Un rendement global se calcule en multipliant les rendements des étapes successives.`,
      ],
      formula: String.raw`\eta=\frac{n_{\mathrm{exp}}}{n_{\mathrm{théorique}}},\qquad \eta_{\mathrm{global}}=\prod_i \eta_i`,
      note: String.raw`Un rendement de 80 % sur chacune de cinq étapes ne laisse que <span class="inline-tex" data-tex="0{,}8^5\approx33\,\%"></span> du produit initial : mieux vaut limiter le nombre d’étapes.`,
    },
  ],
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
  sections: [
    {
      id: "actes-elementaires",
      kicker: "01 · Le mécanisme",
      title: "Actes élémentaires et loi de vitesse",
      paragraphs: [
        String.raw`Un mécanisme réactionnel décompose une transformation globale en une suite d’actes élémentaires. Chaque acte élémentaire décrit une collision efficace entre un petit nombre d’entités ; sa molécularité est le nombre d’entités qui y participent.`,
        String.raw`La vitesse d’un acte élémentaire suit la loi d’action de masse : elle est proportionnelle au produit des concentrations des réactifs, chacune affectée de son coefficient stœchiométrique. Les intermédiaires réactionnels, souvent très réactifs, ne figurent pas dans l’équation bilan.`,
      ],
      formula: String.raw`v=k\,[A]^a[B]^b`,
      note: String.raw`Les ordres partiels d’une réaction globale ne sont pas forcément les coefficients stœchiométriques : ils se déduisent du mécanisme, pas de l’équation bilan.`,
    },
    {
      id: "etape-determinante-catalyse",
      kicker: "02 · La cinétique",
      title: "Étape déterminante et catalyse",
      paragraphs: [
        String.raw`Dans une suite d’actes élémentaires, l’étape la plus lente impose souvent la vitesse globale : c’est l’étape cinétiquement déterminante. Les étapes rapides qui la précèdent sont alors considérées à l’équilibre.`,
        String.raw`Un catalyseur accélère la réaction en ouvrant un chemin réactionnel d’énergie d’activation plus faible. Il est régénéré à la fin de la transformation et ne modifie ni l’état initial, ni l’état final, ni la constante d’équilibre.`,
      ],
      formula: String.raw`E_a^{\mathrm{catalysée}}<E_a^{\mathrm{non\ catalysée}}`,
      note: String.raw`Un catalyseur hétérogène est dans une phase différente des réactifs ; un catalyseur homogène est dans la même phase. Dans les deux cas, il ne change pas le rendement thermodynamique.`,
    },
  ],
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
  sections: [
    {
      id: "infrarouge",
      kicker: "01 · Les vibrations",
      title: "Spectroscopie infrarouge",
      paragraphs: [
        String.raw`Le rayonnement infrarouge excite les vibrations des liaisons chimiques. Une liaison absorbe à une fréquence d’autant plus élevée que ses atomes sont légers et que sa constante de raideur est grande.`,
        String.raw`La position et l’intensité des bandes renseignent sur les groupes fonctionnels : une bande fine et intense vers <span class="inline-tex" data-tex="1\,700\ \mathrm{cm^{-1}}"></span> signale souvent un carbonyle, tandis qu’une bande large autour de <span class="inline-tex" data-tex="3\,300\ \mathrm{cm^{-1}}"></span> évoque une liaison O–H.`,
      ],
      formula: String.raw`\tilde{\nu}=\frac{1}{\lambda}`,
      note: String.raw`Le nombre d’onde s’exprime en <span class="inline-tex" data-tex="\mathrm{cm^{-1}}"></span>. Un spectre infrarouge se lit de droite à gauche, des grands nombres d’onde vers les petits.`,
    },
    {
      id: "uv-rmn",
      kicker: "02 · UV et RMN",
      title: "UV-visible et RMN du proton",
      paragraphs: [
        String.raw`En UV-visible, les molécules absorbent la lumière lors de transitions électroniques. L’absorbance est proportionnelle à la concentration et à l’épaisseur de la solution, ce qui permet un dosage spectrophotométrique.`,
        String.raw`En RMN du proton, chaque environnement chimique donne un signal déplacé par rapport au TMS. L’intégration renseigne sur le nombre de protons équivalents et la multiplicité sur le nombre de protons voisins.`,
      ],
      formula: String.raw`A=\varepsilon\,\ell\,c,\qquad \delta=\frac{\nu-\nu_{\mathrm{TMS}}}{\nu_0}\times10^6`,
      note: String.raw`Le déplacement chimique est indépendant du champ appliqué : il s’exprime en ppm. Un singulet large échangeable correspond souvent à un proton de O–H ou N–H.`,
    },
  ],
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
  sections: [
    {
      id: "oxydants-reducteurs",
      kicker: "01 · Les couples",
      title: "Oxydants et réducteurs usuels",
      paragraphs: [
        String.raw`En chimie organique, oxyder revient à augmenter le nombre d’oxydation d’un atome de carbone, généralement en remplaçant une liaison C–H par une liaison C–O ou C–X. Réduire revient à l’opération inverse.`,
        String.raw`Le permanganate de potassium et le dichromate de potassium sont des oxydants forts, souvent utilisés en milieu acide. Le borohydrure de sodium et l’hydrure d’aluminium et de lithium sont des réducteurs sélectifs des composés carbonylés.`,
      ],
      formula: String.raw`\mathrm{MnO_4^-+8\,H^++5\,e^-\rightleftharpoons Mn^{2+}+4\,H_2O}`,
      note: String.raw`En milieu basique, le permanganate se réduit en dioxyde de manganèse, un solide brun. La couleur des ions permet de repérer la fin d’un dosage.`,
    },
    {
      id: "oxydation-alcools",
      kicker: "02 · Les alcools",
      title: "Oxydation des alcools et des aldéhydes",
      paragraphs: [
        String.raw`Un alcool primaire s’oxyde d’abord en aldéhyde, puis en acide carboxylique. Pour s’arrêter à l’aldéhyde, on distille le produit au fur et à mesure de sa formation ou on utilise un oxydant doux comme le PCC.`,
        String.raw`Un alcool secondaire donne une cétone, qui résiste à une oxydation ultérieure dans les conditions usuelles. Un alcool tertiaire ne possède pas d’hydrogène sur le carbone fonctionnel : il n’est pas oxydé.`,
      ],
      formula: String.raw`\mathrm{RCH_2OH}\xrightarrow{[\mathrm{O}]}\mathrm{RCHO}\xrightarrow{[\mathrm{O}]}\mathrm{RCO_2H}`,
      note: String.raw`Le test au réactif de Tollens ou à la liqueur de Fehling détecte un aldéhyde : il ne réagit pas avec une cétone.`,
    },
  ],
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
  sections: [
    {
      id: "groupes-partants",
      kicker: "01 · Faire partir",
      title: "Groupes partants et nucléofuges",
      paragraphs: [
        String.raw`Un groupe partant est une entité qui se détache avec le doublet de liaison lors d’une substitution ou d’une élimination. Un bon groupe partant est une base faible, stabilisée par résonance ou par l’électronégativité de l’atome qui le porte.`,
        String.raw`Les ions halogénures sont de bons groupes partants, et les sulfonates comme le tosylate encore meilleurs. L’hydroxyde n’est pas un bon groupe partant : il faut activer l’alcool, par exemple en le transformant en tosylate ou en halogénure.`,
      ],
      formula: String.raw`\mathrm{ROH}\longrightarrow\mathrm{ROTs}\longrightarrow\mathrm{R{-}Nu}`,
      note: String.raw`Le triflate est un groupe partant encore plus efficace que le tosylate, mais plus fragile et plus coûteux.`,
    },
    {
      id: "derives-acides",
      kicker: "02 · Les dérivés d’acides",
      title: "Activation des dérivés d’acides",
      paragraphs: [
        String.raw`Les dérivés d’acides possèdent un carbone électrophile d’autant plus réactif que le groupe partant est stable. L’ordre de réactivité décroît du chlorure d’acyle à l’amide, en passant par l’anhydride et l’ester.`,
        String.raw`Cette réactivité permet de préparer des esters, des amides ou des acides à partir d’un chlorure d’acyle. L’hydrolyse, l’alcoolyse et l’ammonolyse sont les réactions typiques de ces dérivés.`,
      ],
      formula: String.raw`\mathrm{RCOCl}>\mathrm{(RCO)_2O}>\mathrm{RCO_2R'}>\mathrm{RCONH_2}`,
      note: String.raw`Le chlorure d’acyle est sensible à l’humidité : il s’hydrolyse en acide carboxylique et en chlorure d’hydrogène. On le conserve à l’abri de l’eau.`,
    },
  ],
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
  sections: [
    {
      id: "groupes-protecteurs",
      kicker: "01 · Protéger",
      title: "Protection de groupes fonctionnels",
      paragraphs: [
        String.raw`Un groupe protecteur masque temporairement une fonction réactive pour éviter qu’elle ne participe à une réaction indésirable. Il doit être facile à introduire, stable dans les conditions des étapes suivantes et retirable sans abîmer le reste de la molécule.`,
        String.raw`On protège un alcool en éther silylé ou en éther benzylique, une cétone ou un aldéhyde en acétal, une amine en amide. Le choix du protecteur dépend des conditions ultérieures : c’est la notion d’orthogonalité des protections.`,
      ],
      formula: String.raw`\mathrm{R_2C{=}O+2\,R'OH\rightleftharpoons R_2C(OR')_2+H_2O}`,
      note: String.raw`La formation d’un acétal est catalysée par un acide et déplacée par élimination de l’eau. L’hydrolyse acide régénère le carbonyle.`,
    },
    {
      id: "strategie-multi-etapes",
      kicker: "02 · Planifier",
      title: "Stratégie de synthèse multi-étapes",
      paragraphs: [
        String.raw`Une synthèse multi-étapes s’organise par rétrosynthèse : on part du produit cible, on coupe les liaisons stratégiques et on remonte aux matières premières disponibles. Chaque étape doit être compatible avec les fonctions déjà présentes.`,
        String.raw`Le rendement global est le produit des rendements des étapes. La sélectivité, la protection et l’ordre des transformations déterminent donc la faisabilité pratique d’une synthèse, au-delà du simple schéma théorique.`,
      ],
      formula: String.raw`\eta_{\mathrm{global}}=\prod_i \eta_i`,
      note: String.raw`Une étape à faible rendement ou peu sélective peut ruiner toute la synthèse. Les chimistes privilégient souvent des réactions robustes et peu nombreuses.`,
    },
  ],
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
