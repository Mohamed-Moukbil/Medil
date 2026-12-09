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
    sections: [
      {
        id: "moment-cinetique-point",
        kicker: "01 · Le socle",
        title: "Moment cinétique d’un point matériel",
        paragraphs: [
          String.raw`Le moment cinétique d’un point matériel par rapport à un point <span class="inline-tex" data-tex="O"></span> mesure sa rotation autour de ce point. Il dépend du bras de levier et de la quantité de mouvement.`,
          String.raw`Le théorème du moment cinétique relie la variation du moment cinétique au moment des forces. Il est particulièrement utile lorsque le moment des forces est nul : le moment cinétique se conserve.`,
        ],
        formula: String.raw`\vec{L}_O=\vec{r}\wedge m\vec{v}`,
        note: String.raw`Le moment cinétique est perpendiculaire au plan formé par le vecteur position et le vecteur vitesse. Son sens est donné par la règle de la main droite.`,
      },
      {
        id: "theoreme-moment",
        kicker: "02 · Dynamique",
        title: "Théorème du moment cinétique",
        paragraphs: [
          String.raw`Pour un point matériel, la dérivée du moment cinétique par rapport au temps est égale à la somme des moments des forces appliquées, calculés par rapport au même point fixe.`,
          String.raw`Pour un solide en rotation autour d’un axe fixe, le moment cinétique est proportionnel à la vitesse angulaire ; le coefficient est le moment d’inertie.`,
        ],
        formula: String.raw`\frac{\mathrm{d}\vec{L}_O}{\mathrm{d}t}=\sum_i\vec{\mathcal{M}}_O(\vec{F}_i)`,
        note: String.raw`Un moment de force nul n’implique pas l’immobilité : le moment cinétique est simplement constant.`,
      },
    ],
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
    sections: [
      {
        id: "force-centrale",
        kicker: "01 · Le cadre",
        title: "Force centrale et conservation du moment cinétique",
        paragraphs: [
          String.raw`Une force centrale est dirigée vers un point fixe et ne dépend que de la distance à ce point. Son moment par rapport au centre est nul, donc le moment cinétique se conserve : le mouvement est plan.`,
          String.raw`L’énergie mécanique se conserve si la force est conservative. Le mouvement radial se réduit à une particule de masse <span class="inline-tex" data-tex="m"></span> soumise à une énergie potentielle effective.`,
        ],
        formula: String.raw`\vec{F}=F(r)\,\vec{u}_r,\qquad \vec{L}_O=\text{constante}`,
        note: String.raw`Le terme <span class="inline-tex" data-tex="L^2/(2mr^2)"></span> est une barrière centrifuge : il empêche la particule d’atteindre le centre si <span class="inline-tex" data-tex="L\neq0"></span>.`,
      },
      {
        id: "trajectoires-kepler",
        kicker: "02 · Trajectoires",
        title: "Coniques et lois de Kepler",
        paragraphs: [
          String.raw`Dans un champ newtonien attractif, les trajectoires sont des coniques : ellipse, parabole ou hyperbole selon l’énergie. Les planètes décrivent des ellipses dont le Soleil occupe un foyer.`,
          String.raw`La troisième loi de Kepler relie la période au demi-grand axe de l’orbite. Elle ne dépend que de la masse du corps central, pas de la masse de l’astre en orbite.`,
        ],
        formula: String.raw`\frac{T^2}{a^3}=\frac{4\pi^2}{GM}`,
        note: String.raw`Une énergie négative correspond à une orbite liée (ellipse), une énergie nulle à une parabole, une énergie positive à une hyperbole.`,
      },
    ],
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
    sections: [
      {
        id: "rotation-solide",
        kicker: "01 · Le modèle",
        title: "Solide en rotation autour d’un axe fixe",
        paragraphs: [
          String.raw`Un solide indéformable en rotation autour d’un axe fixe est décrit par un seul degré de liberté : l’angle <span class="inline-tex" data-tex="\theta"></span>. Tous ses points ont la même vitesse angulaire.`,
          String.raw`Le moment d’inertie mesure la répartition de la masse autour de l’axe ; il dépend de la géométrie et de l’axe choisi. Le théorème de Huygens permet de le calculer pour un axe parallèle à un axe passant par le centre de masse.`,
        ],
        formula: String.raw`J_\Delta=\sum_i m_i r_i^2`,
        note: String.raw`Le moment d’inertie s’exprime en <span class="inline-tex" data-tex="\mathrm{kg\cdot m^2}"></span>. Plus la masse est loin de l’axe, plus il est grand.`,
      },
      {
        id: "dynamique-rotation",
        kicker: "02 · Dynamique",
        title: "Dynamique et énergie de rotation",
        paragraphs: [
          String.raw`La deuxième loi de Newton appliquée à la rotation relie le moment des forces extérieures au moment d’inertie et à l’accélération angulaire.`,
          String.raw`L’énergie cinétique de rotation s’exprime avec le moment d’inertie et la vitesse angulaire. Le travail du couple moteur vaut le produit du moment par l’angle balayé.`,
        ],
        formula: String.raw`J_\Delta\ddot\theta=\sum\mathcal{M}_\Delta(\vec{F}),\qquad E_c=\frac12J_\Delta\omega^2`,
        note: String.raw`Pour un cylindre plein de rayon <span class="inline-tex" data-tex="R"></span> tournant autour de son axe, <span class="inline-tex" data-tex="J=\frac12mR^2"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "description-macroscopique",
        kicker: "01 · Macroscopique",
        title: "Variables d’état et équilibre",
        paragraphs: [
          String.raw`À l’échelle macroscopique, un système thermodynamique est décrit par un petit nombre de variables d’état : pression, volume, température, quantité de matière. Un état d’équilibre ne dépend pas de l’histoire du système.`,
          String.raw`L’équation d’état relie ces variables. Pour un gaz parfait, la pression est proportionnelle à la température absolue et à la densité moléculaire.`,
        ],
        formula: String.raw`PV=nRT`,
        note: String.raw`La température thermodynamique est toujours exprimée en kelvins : <span class="inline-tex" data-tex="T(\mathrm{K})=t(^\circ\mathrm{C})+273{,}15"></span>.`,
      },
      {
        id: "description-microscopique",
        kicker: "02 · Microscopique",
        title: "Pression et température à l’échelle microscopique",
        paragraphs: [
          String.raw`À l’échelle microscopique, la pression résulte des chocs des molécules sur les parois, la température mesure l’agitation thermique moyenne. La théorie cinétique relie ces grandeurs.`,
          String.raw`Le gaz parfait est un modèle où les molécules n’interagissent pas à distance et occupent un volume négligeable. Il décrit bien les gaz réels à faible pression et haute température.`,
        ],
        formula: String.raw`\langle E_c\rangle=\frac32k_BT`,
        note: String.raw`La constante de Boltzmann vaut <span class="inline-tex" data-tex="k_B=1{,}38\times10^{-23}\,\mathrm{J/K}"></span> ; la constante des gaz parfaits vaut <span class="inline-tex" data-tex="R=N_Ak_B"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "travail-chaleur",
        kicker: "01 · Les transferts",
        title: "Travail et chaleur",
        paragraphs: [
          String.raw`Un système échange de l’énergie avec l’extérieur sous deux formes : le travail, associé à une force macroscopique, et le transfert thermique, associé à une différence de température.`,
          String.raw`Le travail d’une force de pression lors d’une transformation quasi statique se calcule en intégrant la pression sur la variation de volume.`,
        ],
        formula: String.raw`W=-\int_{V_1}^{V_2}P\,\mathrm{d}V`,
        note: String.raw`Une compression (<span class="inline-tex" data-tex="\mathrm{d}V<0"></span>) correspond à un travail reçu positif ; une détente fournit du travail au milieu extérieur.`,
      },
      {
        id: "premier-principe",
        kicker: "02 · Premier principe",
        title: "Énergie interne et premier principe",
        paragraphs: [
          String.raw`L’énergie interne est une fonction d’état : sa variation ne dépend que de l’état initial et de l’état final, pas du chemin suivi. Le premier principe traduit la conservation de l’énergie.`,
          String.raw`Pour une transformation isochore, le travail de pression est nul ; à pression constante, on utilise l’enthalpie.`,
        ],
        formula: String.raw`\Delta U=W+Q`,
        note: String.raw`À volume constant, <span class="inline-tex" data-tex="\Delta U=Q_V"></span> ; à pression constante, <span class="inline-tex" data-tex="\Delta H=Q_P"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "bilans-energie",
        kicker: "01 · Bilans",
        title: "Bilans d’énergie et enthalpie",
        paragraphs: [
          String.raw`Le premier principe s’applique à toute transformation, réversible ou non. Pour un système fermé, la variation d’énergie interne est la somme du travail et du transfert thermique reçus.`,
          String.raw`L’enthalpie est adaptée aux transformations à pression constante, très courantes en chimie. Elle s’écrit <span class="inline-tex" data-tex="H=U+PV"></span> et sa variation vaut le transfert thermique à pression constante.`,
        ],
        formula: String.raw`\Delta H=\Delta U+\Delta(PV)`,
        note: String.raw`L’enthalpie est une fonction d’état, comme l’énergie interne : sa variation ne dépend pas du chemin suivi.`,
      },
      {
        id: "capacites-thermiques",
        kicker: "02 · Calorimétrie",
        title: "Capacités thermiques et calorimétrie",
        paragraphs: [
          String.raw`La capacité thermique à volume constant mesure l’énergie nécessaire pour élever la température d’un kelvin. Pour un gaz parfait, elle relie les échanges d’énergie aux variations de température.`,
          String.raw`Dans un calorimètre, les transferts thermiques se compensent si les pertes sont négligeables. Cette bilan permet de déterminer une capacité thermique ou une énergie de changement d’état.`,
        ],
        formula: String.raw`\Delta U=nC_V\Delta T,\qquad \Delta H=nC_P\Delta T`,
        note: String.raw`Pour un gaz parfait, <span class="inline-tex" data-tex="C_P-C_V=R"></span> (relation de Mayer). Pour un gaz monoatomique, <span class="inline-tex" data-tex="C_V=\frac32R"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "entropie-second-principe",
        kicker: "01 · Le principe",
        title: "Entropie et second principe",
        paragraphs: [
          String.raw`L’entropie est une fonction d’état qui mesure le désordre microscopique. Le second principe affirme que l’entropie d’un système isolé ne peut pas diminuer.`,
          String.raw`Pour un système non isolé, on distingue l’entropie échangée avec l’extérieur et l’entropie créée par les irréversibilités.`,
        ],
        formula: String.raw`\Delta S=S_{\mathrm{éch}}+S_{\mathrm{créée}},\qquad S_{\mathrm{créée}}\ge0`,
        note: String.raw`Une transformation réversible est une limite idéale : elle est quasi statique et sans frottement. Dans ce cas, <span class="inline-tex" data-tex="S_{\mathrm{créée}}=0"></span>.`,
      },
      {
        id: "entropie-gaz-parfait",
        kicker: "02 · Calculs",
        title: "Entropie d’un gaz parfait",
        paragraphs: [
          String.raw`Pour un gaz parfait, l’entropie dépend de la température et du volume. Une transformation réversible isotherme échange de la chaleur avec un thermostat, ce qui permet de calculer la variation d’entropie.`,
          String.raw`L’entropie d’un système isolé augmente lors d’une transformation irréversible : c’est une mesure de l’irréversibilité.`,
        ],
        formula: String.raw`\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}`,
        note: String.raw`Pour une transformation isotherme d’un gaz parfait, <span class="inline-tex" data-tex="\Delta S=nR\ln(V_2/V_1)"></span>.`,
      },
    ],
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
    sections: [
      {
        id: "moteur-thermique",
        kicker: "01 · Le principe",
        title: "Moteurs et machines thermiques",
        paragraphs: [
          String.raw`Une machine thermique échange de la chaleur avec une ou plusieurs sources et fournit un travail. Le rendement compare le travail utile à l’énergie thermique reçue.`,
          String.raw`Le cycle de Carnot, constitué de deux isothermes et de deux adiabatiques réversibles, donne le rendement maximal possible entre deux sources.`,
        ],
        formula: String.raw`\eta=\frac{W_{\mathrm{utile}}}{Q_{\mathrm{chaud}}}`,
        note: String.raw`Un moteur réel a toujours un rendement inférieur au rendement de Carnot entre les mêmes températures.`,
      },
      {
        id: "carnot-frigo",
        kicker: "02 · Limites",
        title: "Rendement de Carnot et machines inverses",
        paragraphs: [
          String.raw`Le rendement de Carnot ne dépend que des températures des sources. Il montre qu’aucune machine ne peut convertir intégralement la chaleur d’une source en travail.`,
          String.raw`Un réfrigérateur ou une pompe à chaleur fonctionnent en sens inverse : le travail sert à extraire de la chaleur à la source froide et à la transférer à la source chaude.`,
        ],
        formula: String.raw`\eta_{\mathrm{Carnot}}=1-\frac{T_{\mathrm{froid}}}{T_{\mathrm{chaud}}}`,
        note: String.raw`Les températures doivent être exprimées en kelvins. Un rendement de Carnot supérieur à 1 est impossible.`,
      },
    ],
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
    sections: [
      {
        id: "magnetisme-induction",
        kicker: "01 · Vue d’ensemble",
        title: "Le magnétisme en régime stationnaire",
        paragraphs: [
          String.raw`Les champs magnétiques sont produits par des aimants ou par des courants. Ils agissent sur les charges en mouvement et sur les circuits parcourus par un courant.`,
          String.raw`Les lois de l’induction décrivent les phénomènes qui apparaissent lorsqu’un flux magnétique varie à travers un circuit : elles relient électricité et magnétisme.`,
        ],
        note: String.raw`Cette fiche rassemble cinq sections du programme. Chacune a sa page détaillée ci-dessous.`,
      },
    ],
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
    sections: [
      {
        id: "champ-magnetique-definition",
        kicker: "01 · Le champ",
        title: "Définir le champ magnétique",
        paragraphs: [
          String.raw`Le champ magnétique <span class="inline-tex" data-tex="\vec B"></span> est un champ vectoriel. On le représente par des lignes de champ ; une aiguille aimantée s’oriente tangentiellement à ces lignes.`,
          String.raw`Un courant rectiligne crée un champ magnétique dont les lignes sont des cercles centrés sur le fil. Le sens est donné par la règle de la main droite.`,
        ],
        formula: String.raw`\mathrm{d}\vec{B}=\frac{\mu_0 i}{4\pi}\frac{\mathrm{d}\vec{l}\wedge\vec{u}}{r^2}`,
        note: String.raw`Le champ magnétique se mesure en teslas (T). Le champ terrestre vaut environ <span class="inline-tex" data-tex="5\times10^{-5}\,\mathrm{T}"></span>.`,
      },
      {
        id: "sources-superposition",
        kicker: "02 · Sources",
        title: "Sources et superposition",
        paragraphs: [
          String.raw`Le champ magnétique créé par plusieurs sources s’obtient par superposition. Le théorème d’Ampère permet de calculer le champ dans les configurations de forte symétrie.`,
          String.raw`Un solénoïde parcouru par un courant crée un champ presque uniforme à l’intérieur, orienté selon son axe.`,
        ],
        formula: String.raw`\oint\vec{B}\cdot\mathrm{d}\vec{l}=\mu_0 I_{\mathrm{enlacé}}`,
        note: String.raw`Le sens du champ à l’intérieur d’une bobine est donné par la règle de la main droite : les doigts indiquent le sens du courant, le pouce celui du champ.`,
      },
    ],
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
    sections: [
      {
        id: "force-laplace",
        kicker: "01 · La force",
        title: "Force de Laplace",
        paragraphs: [
          String.raw`Un conducteur parcouru par un courant et placé dans un champ magnétique subit une force macroscopique : la force de Laplace. Elle résulte de la force de Lorentz sur les charges mobiles.`,
          String.raw`Pour un segment rectiligne, la force est perpendiculaire au fil et au champ. Son sens est donné par la règle de la main droite.`,
        ],
        formula: String.raw`\vec{F}=\int i\,\mathrm{d}\vec{l}\wedge\vec{B}`,
        note: String.raw`Si le fil est parallèle au champ, la force de Laplace est nulle : c’est le cas d’un conducteur placé selon l’axe d’un solénoïde.`,
      },
      {
        id: "couple-magnetique",
        kicker: "02 · Couple",
        title: "Actions sur un circuit",
        paragraphs: [
          String.raw`Un circuit fermé dans un champ magnétique peut subir un couple qui tend à orienter son moment magnétique parallèlement au champ. Ce couple est à la base du moteur électrique.`,
          String.raw`Le moment magnétique est perpendiculaire à la surface du circuit ; son sens dépend du sens du courant.`,
        ],
        formula: String.raw`\vec{\mathcal{M}}=\vec{m}\wedge\vec{B},\qquad \vec{m}=i\vec{S}`,
        note: String.raw`Le couple est maximal lorsque le moment magnétique est perpendiculaire au champ, et nul lorsqu’il lui est parallèle.`,
      },
    ],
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
    sections: [
      {
        id: "faraday",
        kicker: "01 · La loi",
        title: "Flux et force électromotrice",
        paragraphs: [
          String.raw`Le flux magnétique à travers un circuit mesure le nombre de lignes de champ qui le traversent. Lorsque ce flux varie, une force électromotrice induite apparaît : c’est la loi de Faraday.`,
          String.raw`Le signe moins traduit la loi de Lenz : le courant induit s’oppose à la variation de flux qui l’a créé.`,
        ],
        formula: String.raw`e=-\frac{\mathrm{d}\Phi}{\mathrm{d}t},\qquad \Phi=\iint_S\vec{B}\cdot\mathrm{d}\vec{S}`,
        note: String.raw`Le flux s’exprime en webers (Wb). Il dépend de l’orientation de la surface et du sens de parcours choisi pour le circuit.`,
      },
      {
        id: "auto-induction",
        kicker: "02 · Auto-induction",
        title: "Le phénomène d’auto-induction",
        paragraphs: [
          String.raw`Un circuit parcouru par un courant crée un champ magnétique qui le traverse lui-même. Lorsque le courant varie, ce flux propre varie et induit une force électromotrice dans le circuit.`,
          String.raw`L’inductance mesure l’opposition du circuit aux variations de courant. Une bobine s’oppose aux variations brutales : le courant ne peut pas y sauter.`,
        ],
        formula: String.raw`e=-L\frac{\mathrm{d}i}{\mathrm{d}t}`,
        note: String.raw`L’inductance <span class="inline-tex" data-tex="L"></span> se mesure en henrys (H). Une bobine de grande inductance stocke davantage d’énergie magnétique.`,
      },
    ],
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
    sections: [
      {
        id: "circuit-fixe",
        kicker: "01 · Le phénomène",
        title: "Un circuit fixe dans un champ variable",
        paragraphs: [
          String.raw`Un circuit fixe traversé par un champ magnétique variable est le siège d’un courant induit. La force électromotrice induite dépend de la vitesse de variation du flux.`,
          String.raw`Le courant induit crée à son tour un champ magnétique qui modère la variation de flux : c’est encore la loi de Lenz.`,
        ],
        formula: String.raw`e=-\frac{\mathrm{d}\Phi}{\mathrm{d}t}`,
        note: String.raw`Le phénomène est indépendant de la cause de la variation : champ variable dans le temps, déplacement du circuit ou déformation de la surface.`,
      },
      {
        id: "bilan-induction",
        kicker: "02 · Énergie",
        title: "Bilan énergétique",
        paragraphs: [
          String.raw`L’énergie électrique induite provient de l’énergie magnétique ou mécanique mise en jeu. Dans un circuit résistif, elle est dissipée par effet Joule.`,
          String.raw`Les courants de Foucault sont des courants induits dans les masses métalliques ; ils dissipent de l’énergie et peuvent être exploités pour le freinage.`,
        ],
        formula: String.raw`\mathcal{P}_{\mathrm{Joule}}=Ri^2`,
        note: String.raw`Pour limiter les courants de Foucault, on feuillette les noyaux magnétiques : les tôles isolées réduisent les boucles de courant.`,
      },
    ],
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
    sections: [
      {
        id: "induction-mouvement",
        kicker: "01 · Le phénomène",
        title: "Induction de mouvement",
        paragraphs: [
          String.raw`Lorsqu’un circuit se déplace dans un champ magnétique stationnaire, le flux qui le traverse varie : une force électromotrice induite apparaît. C’est l’induction de mouvement.`,
          String.raw`Pour une tige qui glisse sur deux rails parallèles dans un champ uniforme, la force électromotrice est proportionnelle au champ, à la longueur et à la vitesse.`,
        ],
        formula: String.raw`e=B\ell v`,
        note: String.raw`L’orientation de la force électromotrice dépend du sens du champ et du déplacement : utilise la règle de la main droite pour la retrouver.`,
      },
      {
        id: "conversion-energie",
        kicker: "02 · Conversion",
        title: "Conversion d’énergie",
        paragraphs: [
          String.raw`Le courant induit subit une force de Laplace qui s’oppose au mouvement : il faut fournir un travail mécanique pour maintenir la vitesse. L’énergie mécanique est convertie en énergie électrique.`,
          String.raw`Si le circuit est fermé sur une résistance, cette énergie est dissipée par effet Joule. Si le circuit est ouvert, il n’y a pas de courant : la force de Laplace s’annule.`,
        ],
        formula: String.raw`\mathcal{P}_{\mathrm{méca}}=Fv`,
        note: String.raw`C’est le principe de la génératrice : une machine tournante convertit de l’énergie mécanique en énergie électrique.`,
      },
    ],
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
    sections: [
      {
        id: "quanta-photons",
        kicker: "01 · Les quanta",
        title: "Quanta d’énergie et photons",
        paragraphs: [
          String.raw`La physique quantique introduit la notion de quantum : l’énergie d’un rayonnement est échangée par paquets indivisibles, les photons. L’énergie d’un photon est proportionnelle à sa fréquence.`,
          String.raw`La constante de Planck <span class="inline-tex" data-tex="h"></span> est une constante fondamentale. Pour la lumière visible, l’énergie des photons est de l’ordre de quelques électronvolts.`,
        ],
        formula: String.raw`E=h\nu=\frac{hc}{\lambda}`,
        note: String.raw`Un photon bleu possède plus d’énergie qu’un photon rouge : la longueur d’onde est plus courte.`,
      },
      {
        id: "dualite-onde-particule",
        kicker: "02 · Dualité",
        title: "Dualité onde-particule",
        paragraphs: [
          String.raw`À toute particule est associée une onde de matière de longueur d’onde d’autant plus petite que la quantité de mouvement est grande. Cette dualité est négligeable à l’échelle macroscopique mais essentielle à l’échelle atomique.`,
          String.raw`L’effet photoélectrique s’interprète avec des photons : l’énergie cinétique des électrons émis augmente avec la fréquence de la lumière, pas avec son intensité.`,
        ],
        formula: String.raw`\lambda=\frac{h}{p}`,
        note: String.raw`Les niveaux d’énergie d’un atome sont quantifiés : un atome émet ou absorbe un photon lorsque son énergie passe d’un niveau à un autre.`,
      },
    ],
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
    sections: [
      {
        id: "structure-solides",
        kicker: "01 · Structure",
        title: "Solides cristallins et amorphes",
        paragraphs: [
          String.raw`Un solide cristallin est constitué d’un motif répété périodiquement dans les trois directions de l’espace. La maille élémentaire décrit cette répétition ; le réseau cristallin en donne la géométrie.`,
          String.raw`Les solides amorphes, comme le verre, n’ont pas d’ordre à grande distance. Leurs propriétés macroscopiques diffèrent de celles des cristaux.`,
        ],
        formula: String.raw`a=\|\vec{a}\|`,
        note: String.raw`Le paramètre de maille <span class="inline-tex" data-tex="a"></span> se mesure en picomètres ou en nanomètres ; il dépend de la nature des entités et des interactions.`,
      },
      {
        id: "cohesion-solides",
        kicker: "02 · Propriétés",
        title: "Cohésion et propriétés macroscopiques",
        paragraphs: [
          String.raw`La cohésion d’un solide repose sur des liaisons ioniques, covalentes ou métalliques, et sur des interactions intermoléculaires. Elle explique la dureté, la fusibilité, la conductivité et la solubilité.`,
          String.raw`Les métaux conduisent l’électricité grâce à des électrons délocalisés ; les solides ioniques sont isolants à l’état solide mais conducteurs en solution ou fondus.`,
        ],
        note: String.raw`Le graphite conduit l’électricité grâce à ses électrons délocalisés dans les feuillets, contrairement au diamant où tous les électrons sont engagés dans des liaisons covalentes.`,
      },
    ],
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
    sections: [
      {
        id: "reactions-solution",
        kicker: "01 · Vue d’ensemble",
        title: "Les réactions en solution aqueuse",
        paragraphs: [
          String.raw`En solution aqueuse, les espèces dissoutes réagissent selon des équilibres acide-base, de précipitation ou d’oxydoréduction. Les constantes d’équilibre permettent de prévoir l’état final.`,
          String.raw`Les deux sections ci-dessous détaillent les réactions acide-base et de précipitation, puis les réactions d’oxydoréduction.`,
        ],
        note: String.raw`Cette fiche rassemble deux sections du programme. Chacune a sa page détaillée ci-dessous.`,
      },
    ],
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
    sections: [
      {
        id: "acide-base",
        kicker: "01 · Acide-base",
        title: "Acides, bases et pH",
        paragraphs: [
          String.raw`Un acide de Brønsted cède un proton, une base le capte. Le couple acide/base est caractérisé par sa constante d’acidité <span class="inline-tex" data-tex="K_a"></span> ; plus <span class="inline-tex" data-tex="K_a"></span> est grande, plus l’acide est fort.`,
          String.raw`Le pH d’une solution dépend des espèces présentes et de leurs concentrations. Un dosage acido-basique suit l’évolution du pH lors de l’ajout d’une solution titrante.`,
        ],
        formula: String.raw`\mathrm{pH}=-\log[\mathrm{H_3O^+}],\qquad K_a=\frac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]}`,
        note: String.raw`Pour un acide faible peu dissocié, <span class="inline-tex" data-tex="\mathrm{pH}\approx\frac12(\mathrm{p}K_a-\log c)"></span>. À l’équivalence d’un dosage, les quantités de matière des réactifs sont dans les proportions stœchiométriques.`,
      },
      {
        id: "precipitation",
        kicker: "02 · Précipitation",
        title: "Précipitation et solubilité",
        paragraphs: [
          String.raw`Un précipité apparaît lorsque le produit des concentrations dépasse le produit de solubilité. La comparaison du quotient de réaction à <span class="inline-tex" data-tex="K_s"></span> indique s’il y a précipitation.`,
          String.raw`La solubilité est la concentration maximale d’un solide dissous à l’équilibre. Elle dépend de la température et de la présence d’ions communs.`,
        ],
        formula: String.raw`Q_s=[\mathrm{A^+}][\mathrm{B^-}],\qquad K_s=[\mathrm{A^+}]_{\mathrm{sat}}[\mathrm{B^-}]_{\mathrm{sat}}`,
        note: String.raw`Si <span class="inline-tex" data-tex="Q_s&gt;K_s"></span>, il y a précipitation ; si <span class="inline-tex" data-tex="Q_s&lt;K_s"></span>, le solide se dissout s’il est présent.`,
      },
    ],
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
    sections: [
      {
        id: "oxydant-reducteur",
        kicker: "01 · Les couples",
        title: "Oxydant, réducteur et nombre d’oxydation",
        paragraphs: [
          String.raw`Un oxydant capte des électrons, un réducteur en cède. Une réaction d’oxydoréduction met en jeu deux couples et s’écrit par demi-équations électroniques.`,
          String.raw`Le nombre d’oxydation permet de repérer les transferts d’électrons et d’équilibrer les demi-équations.`,
        ],
        formula: String.raw`\mathrm{Ox}+n\,\mathrm{e^-}\rightleftharpoons\mathrm{Red}`,
        note: String.raw`Le nombre d’oxydation d’un élément seul vaut 0 ; celui de l’oxygène vaut généralement <span class="inline-tex" data-tex="-II"></span> et celui de l’hydrogène <span class="inline-tex" data-tex="+I"></span>.`,
      },
      {
        id: "nernst-piles",
        kicker: "02 · Potentiels",
        title: "Potentiel d’électrode et piles",
        paragraphs: [
          String.raw`Le potentiel d’électrode d’un couple dépend des concentrations selon la relation de Nernst. La différence de potentiel entre deux électrodes est à l’origine de la force électromotrice d’une pile.`,
          String.raw`À l’équation d’un dosage redox, les potentiels d’électrode sont égaux ; le point d’équivalence se repère par un saut de potentiel.`,
        ],
        formula: String.raw`E=E^\circ+\frac{0{,}06}{n}\log\frac{[\mathrm{Ox}]}{[\mathrm{Red}]}`,
        note: String.raw`Le potentiel standard <span class="inline-tex" data-tex="E^\circ"></span> se mesure par rapport à l’électrode standard à hydrogène, à laquelle on attribue la valeur 0.`,
      },
    ],
  },
];
