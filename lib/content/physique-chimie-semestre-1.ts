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
    sections: [
      {
        id: "onde-progressive",
        kicker: "01 · Le modèle",
        title: "Ondes progressives",
        paragraphs: [
          String.raw`Une onde progressive transporte de l’énergie sans transport de matière. Dans un milieu unidimensionnel, l’ébranlement se propage à la célérité <span class="inline-tex" data-tex="c"></span> : la forme du signal est conservée si le milieu n’est pas dispersif.`,
          String.raw`La célérité dépend du milieu : pour une corde tendue, elle augmente avec la tension et diminue avec la masse linéique. Une onde sonore se propage par compressions et dilatations successives du milieu.`,
        ],
        formula: String.raw`s(x,t)=f\left(t-\frac{x}{c}\right)`,
        note: String.raw`Une onde transversale déplace le milieu perpendiculairement à sa direction de propagation ; une onde longitudinale le déplace parallèlement.`,
      },
      {
        id: "superposition",
        kicker: "02 · Superposition",
        title: "Ondes stationnaires",
        paragraphs: [
          String.raw`Deux ondes progressives de même fréquence qui se croisent s’additionnent : c’est le principe de superposition. Dans un milieu borné, l’onde incidente et l’onde réfléchie forment une onde stationnaire.`,
          String.raw`Une onde stationnaire possède des nœuds, qui restent immobiles, et des ventres, qui vibrent avec une amplitude maximale. La distance entre deux nœuds consécutifs vaut une demi-longueur d’onde.`,
        ],
        formula: String.raw`s(x,t)=2A\cos(kx)\cos(\omega t),\qquad k=\frac{2\pi}{\lambda}`,
        note: String.raw`Une corde fixée à ses deux extrémités ne peut vibrer qu’à des fréquences particulières : ce sont les modes propres, dont la fréquence dépend de la longueur de la corde.`,
      },
    ],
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
    sections: [
      {
        id: "trois-lois",
        kicker: "01 · Le socle",
        title: "Les trois lois de Newton",
        paragraphs: [
          String.raw`Dans un référentiel galiléen, un point matériel isolé conserve son vecteur vitesse. Une force modifie le mouvement : la somme des forces est égale à la masse fois l’accélération. La troisième loi relie les actions réciproques de deux corps.`,
          String.raw`Le poids, la réaction normale, la tension d’un fil, la force de rappel d’un ressort ou la force électrique se représentent par des vecteurs appliqués au point matériel.`,
        ],
        formula: String.raw`\sum_i \vec{F}_i=m\vec{a}`,
        note: String.raw`La masse mesure l’inertie et reste constante ; le poids est une force et dépend du lieu. Un objet de masse <span class="inline-tex" data-tex="m"></span> a un poids <span class="inline-tex" data-tex="\vec P=m\vec g"></span>.`,
      },
      {
        id: "mise-en-oeuvre",
        kicker: "02 · Méthode",
        title: "Mettre en œuvre la deuxième loi",
        paragraphs: [
          String.raw`La méthode est toujours la même : définir le système et le référentiel, faire le bilan des forces, écrire la deuxième loi, puis projeter sur une base adaptée. Les projections évitent les erreurs de signe.`,
          String.raw`Un référentiel en translation rectiligne uniforme par rapport à un référentiel galiléen est lui-même galiléen. Un référentiel tournant ou accéléré impose d’ajouter des forces d’inertie.`,
        ],
        formula: String.raw`\vec{a}=\frac{1}{m}\sum_i\vec{F}_i`,
        note: String.raw`Ne confonds pas la réaction normale et le poids : elles peuvent avoir des directions et des valeurs différentes, notamment sur un plan incliné.`,
      },
    ],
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
    sections: [
      {
        id: "travail-energie-cinetique",
        kicker: "01 · Le socle",
        title: "Travail et énergie cinétique",
        paragraphs: [
          String.raw`Le travail d’une force mesure l’énergie échangée. Le théorème de l’énergie cinétique relie la variation d’énergie cinétique au travail total des forces appliquées.`,
          String.raw`Une force conservative dérive d’une énergie potentielle. Le poids, la force de rappel d’un ressort ou la force électrique sont conservatifs ; les frottements ne le sont pas.`,
        ],
        formula: String.raw`\Delta E_c=\sum W(\vec{F}),\qquad E_c=\frac12mv^2`,
        note: String.raw`Le travail du poids ne dépend pas du chemin suivi : il vaut <span class="inline-tex" data-tex="mgh"></span> pour une dénivellation <span class="inline-tex" data-tex="h"></span>, avec un signe qui dépend du sens du déplacement.`,
      },
      {
        id: "energie-mecanique",
        kicker: "02 · Conservation",
        title: "Énergie mécanique et états d’équilibre",
        paragraphs: [
          String.raw`Lorsque seules des forces conservatives travaillent, l’énergie mécanique se conserve. Les frottements dissipent de l’énergie en chaleur : l’énergie mécanique diminue.`,
          String.raw`Le graphe de l’énergie potentielle permet de lire les zones accessibles et les positions d’équilibre : un minimum local correspond à un équilibre stable, un maximum à un équilibre instable.`,
        ],
        formula: String.raw`E_m=E_c+E_p=\text{constante}`,
        note: String.raw`Une force conservative est caractérisée par un travail qui ne dépend que des positions initiale et finale, pas du chemin suivi.`,
      },
    ],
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
    sections: [
      {
        id: "force-de-lorentz",
        kicker: "01 · La force",
        title: "La force de Lorentz",
        paragraphs: [
          String.raw`Une particule de charge <span class="inline-tex" data-tex="q"></span> plongée dans un champ électrique et un champ magnétique subit la force de Lorentz. Le champ électrique accélère ou freine la particule, le champ magnétique courbe sa trajectoire.`,
          String.raw`La force magnétique est toujours perpendiculaire à la vitesse : elle ne travaille pas et ne modifie donc pas l’énergie cinétique.`,
        ],
        formula: String.raw`\vec{F}=q(\vec{E}+\vec{v}\wedge\vec{B})`,
        note: String.raw`Le sens de la force magnétique dépend du signe de la charge : pour un électron, il est opposé à celui donné par la règle de la main droite pour une charge positive.`,
      },
      {
        id: "mouvements-types",
        kicker: "02 · Trajectoires",
        title: "Mouvements dans des champs uniformes",
        paragraphs: [
          String.raw`Dans un champ électrique uniforme, la trajectoire est parabolique, comme celle d’un projectile. Dans un champ magnétique uniforme, la particule décrit un cercle dans le plan perpendiculaire à <span class="inline-tex" data-tex="\vec B"></span>.`,
          String.raw`Le rayon croît avec la masse et la vitesse, et décroît avec la charge et le champ. La période du mouvement circulaire, elle, ne dépend pas de la vitesse.`,
        ],
        formula: String.raw`r=\frac{mv}{|q|B}`,
        note: String.raw`Un sélecteur de vitesse utilise des champs électrique et magnétique croisés tels que <span class="inline-tex" data-tex="qE=qvB"></span>, soit <span class="inline-tex" data-tex="v=E/B"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "systeme-transformation",
        kicker: "01 · Vue d’ensemble",
        title: "Système, état et transformation",
        paragraphs: [
          String.raw`Un système chimique est un ensemble d’espèces chimiques dans un état physique donné. Une transformation le fait passer d’un état initial à un état final, avec conservation des éléments et de la charge.`,
          String.raw`Le tableau d’avancement décrit l’évolution des quantités de matière. L’avancement <span class="inline-tex" data-tex="\xi"></span> mesure la progression de la réaction ; il permet de calculer les quantités restantes et le réactif limitant.`,
        ],
        formula: String.raw`n_i(\xi)=n_i(0)+\nu_i\,\xi`,
        note: String.raw`Cette fiche rassemble deux sections du programme. Chacune a sa page détaillée ci-dessous.`,
      },
    ],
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
    sections: [
      {
        id: "etat-systeme",
        kicker: "01 · Décrire",
        title: "L’état du système et le quotient de réaction",
        paragraphs: [
          String.raw`L’état initial précise les espèces présentes et leurs quantités. L’état final est obtenu après transformation : il peut être un équilibre chimique ou une transformation totale.`,
          String.raw`Le quotient de réaction caractérise l’état du système à un instant donné ; sa comparaison avec la constante d’équilibre indique le sens d’évolution.`,
        ],
        formula: String.raw`Q_r=\prod_i a_i^{\nu_i}`,
        note: String.raw`Les activités des solides et du solvant valent 1 : ils n’apparaissent pas dans l’expression du quotient de réaction.`,
      },
      {
        id: "tableau-avancement",
        kicker: "02 · Bilan",
        title: "Du tableau d’avancement au bilan final",
        paragraphs: [
          String.raw`Le tableau d’avancement s’écrit en trois lignes : quantités initiales, variations en fonction de <span class="inline-tex" data-tex="\xi"></span>, quantités finales. Le réactif limitant est celui qui s’épuise le premier.`,
          String.raw`Pour une transformation totale, l’avancement final est l’avancement maximal. Pour un équilibre, il est plus petit : la réaction s’arrête avant l’épuisement d’au moins un réactif.`,
        ],
        formula: String.raw`\xi_{\max}=\min_{i,\,\nu_i<0}\frac{n_i(0)}{|\nu_i|}`,
        note: String.raw`Le taux d’avancement final compare l’avancement final à l’avancement maximal : <span class="inline-tex" data-tex="\tau=\xi_f/\xi_{\max}"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "vitesse-reaction",
        kicker: "01 · Cinétique",
        title: "La vitesse de réaction",
        paragraphs: [
          String.raw`La cinétique étudie l’évolution temporelle d’un système chimique. La vitesse de réaction mesure la variation de l’avancement par unité de temps ; elle dépend des concentrations et de la température.`,
          String.raw`La loi de vitesse relie la vitesse aux concentrations. L’ordre global est la somme des exposants ; il n’est pas nécessairement égal aux coefficients stœchiométriques.`,
        ],
        formula: String.raw`v=-\frac{1}{a}\frac{\mathrm{d}[A]}{\mathrm{d}t}`,
        note: String.raw`La vitesse peut être suivie par conductimétrie, spectrophotométrie, mesure de pression ou dosage : choisis la grandeur qui varie le plus nettement.`,
      },
      {
        id: "ordres-temps",
        kicker: "02 · Ordres",
        title: "Ordres de réaction et temps caractéristiques",
        paragraphs: [
          String.raw`Pour une réaction du premier ordre, la concentration décroît exponentiellement et le temps de demi-réaction ne dépend pas de la concentration initiale. C’est un critère expérimental simple.`,
          String.raw`La température accélère généralement les réactions : la loi d’Arrhenius fait intervenir une énergie d’activation. Un catalyseur abaisse cette barrière sans modifier l’état final.`,
        ],
        formula: String.raw`[A](t)=[A]_0e^{-kt},\qquad t_{1/2}=\frac{\ln2}{k}`,
        note: String.raw`Un ordre 0 donne une décroissance linéaire ; un ordre 1 donne une droite en <span class="inline-tex" data-tex="\ln[A]"></span> en fonction du temps.`,
      },
    ],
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
    sections: [
      {
        id: "lewis-vsepr",
        kicker: "01 · Représenter",
        title: "Lewis et géométrie des molécules",
        paragraphs: [
          String.raw`La représentation de Lewis précise les doublets liants et non liants autour des atomes. Elle permet de repérer les sites donneurs et accepteurs, les liaisons polarisées et les éventuelles formes mésomères.`,
          String.raw`La géométrie locale se déduit de la répulsion des doublets selon la théorie VSEPR. Les doublets non liants occupent plus de place que les doublets liants et déforment les angles.`,
        ],
        formula: String.raw`\theta_{\mathrm{HOH}}\approx104{,}5^\circ`,
        note: String.raw`Deux doublets non liants sur l’oxygène de l’eau expliquent l’angle inférieur à <span class="inline-tex" data-tex="109{,}5^\circ"></span>, la valeur d’un tétraèdre parfait.`,
      },
      {
        id: "polarite",
        kicker: "02 · Polarité",
        title: "Polarité et interactions intermoléculaires",
        paragraphs: [
          String.raw`Une molécule est polaire si la somme des moments dipolaires des liaisons n’est pas nulle. La polarité conditionne les interactions de van der Waals, les liaisons hydrogène et donc la solubilité.`,
          String.raw`Les interactions de dispersion existent entre toutes les entités ; elles augmentent avec la taille et la polarisabilité. Les liaisons hydrogène, plus fortes et directionnelles, s’établissent entre un atome d’hydrogène lié à N, O ou F et un doublet non liant.`,
        ],
        formula: String.raw`\vec{\mu}=\sum_i q_i\,\vec{r}_i`,
        note: String.raw`Une molécule peut posséder des liaisons polarisées sans être globalement polaire : c’est le cas du dioxyde de carbone, linéaire et symétrique.`,
      },
    ],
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
    sections: [
      {
        id: "changements-etat",
        kicker: "01 · Cohésion",
        title: "Températures de changement d’état",
        paragraphs: [
          String.raw`Plus les interactions entre entités sont fortes, plus il faut fournir d’énergie pour les séparer : les températures de fusion et d’ébullition augmentent avec la cohésion du solide ou du liquide.`,
          String.raw`Les liaisons hydrogène, très directionnelles, expliquent les températures d’ébullition élevées de l’eau et des alcools. Les molécules apolaires n’ont que des interactions de dispersion, plus faibles.`,
        ],
        formula: String.raw`\Delta H_{\mathrm{vap}}>0`,
        note: String.raw`À pression atmosphérique, l’eau bout à <span class="inline-tex" data-tex="100^\circ\mathrm{C}"></span> ; le méthane, apolaire et léger, bout à <span class="inline-tex" data-tex="-162^\circ\mathrm{C}"></span>.`,
      },
      {
        id: "solubilite",
        kicker: "02 · Solubilité",
        title: "Solubilité et miscibilité",
        paragraphs: [
          String.raw`Une espèce se dissout préférentiellement dans un solvant avec lequel elle établit des interactions similaires : « qui se ressemble se dissout ». Les composés ioniques se dissolvent dans l’eau grâce aux interactions ion-dipôle.`,
          String.raw`La solubilité dépend de la température et, pour les espèces acides ou basiques, du pH. Un composé peu soluble peut être séparé par précipitation ou par extraction liquide-liquide.`,
        ],
        formula: String.raw`K_s=[\mathrm{A^+}]_{\mathrm{sat}}\,[\mathrm{B^-}]_{\mathrm{sat}}`,
        note: String.raw`L’éthanol et l’eau sont miscibles en toutes proportions : les deux molécules établissent des liaisons hydrogène. L’hexane, apolaire, ne se mélange pas à l’eau.`,
      },
    ],
  },
];
