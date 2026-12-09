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
      "Distinguer objet réel et objet virtuel, image réelle et image virtuelle.",
      "Appliquer les relations de conjugaison et de grandissement d’une lentille mince.",
      "Construire une image à partir des rayons remarquables.",
    ],
    sections: [
      {
        id: "rayon-lumineux",
        kicker: "01 · Le modèle",
        title: "Le rayon lumineux et la lentille mince",
        paragraphs: [
          String.raw`En optique géométrique, la lumière est décrite par des rayons qui se propagent en ligne droite dans un milieu transparent homogène. Ce modèle ignore la diffraction, mais il suffit à l’étude des images formées par les miroirs et les lentilles.`,
          String.raw`Une lentille mince convergente est caractérisée par sa distance focale image <span class="inline-tex" data-tex="f'"></span>. Dans l’approximation de Gauss, les rayons peu inclinés par rapport à l’axe optique convergent au foyer image <span class="inline-tex" data-tex="F'"></span> ; le foyer objet <span class="inline-tex" data-tex="F"></span> est symétrique par rapport au centre optique <span class="inline-tex" data-tex="O"></span>.`,
        ],
        formula: String.raw`\frac{1}{\overline{OA'}}-\frac{1}{\overline{OA}}=\frac{1}{f'}`,
        note: String.raw`Les mesures algébriques se font dans le sens de propagation de la lumière. Un objet réel placé avant la lentille vérifie <span class="inline-tex" data-tex="\overline{OA}<0"></span>.`,
      },
      {
        id: "construction-image",
        kicker: "02 · Méthode",
        title: "Construire et caractériser une image",
        paragraphs: [
          String.raw`Trois rayons suffisent : celui qui passe par le centre optique n’est pas dévié, celui qui arrive parallèlement à l’axe émerge en passant par <span class="inline-tex" data-tex="F'"></span>, et celui qui passe par <span class="inline-tex" data-tex="F"></span> émerge parallèlement à l’axe.`,
          String.raw`Le grandissement compare la taille de l’image à celle de l’objet. Une image réelle se forme après la lentille et peut être recueillie sur un écran ; une image virtuelle se forme avant et n’est visible qu’à travers le système optique.`,
        ],
        formula: String.raw`\gamma=\frac{\overline{A'B'}}{\overline{AB}}=\frac{\overline{OA'}}{\overline{OA}}`,
        note: String.raw`Une lentille convergente donne une image réelle d’un objet réel situé au-delà du foyer objet ; entre <span class="inline-tex" data-tex="O"></span> et <span class="inline-tex" data-tex="F"></span>, l’image est virtuelle et droite.`,
      },
    ],
  },
  {
    id: "signaux-electriques-arqs",
    number: "1.2",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Signaux électriques dans l’ARQS",
    objectives: [
      "Justifier l’approximation des régimes quasi stationnaires.",
      "Décrire un signal périodique ou sinusoïdal par ses grandeurs caractéristiques.",
      "Passer de la valeur crête à la valeur efficace.",
    ],
    sections: [
      {
        id: "arqs",
        kicker: "01 · Le cadre",
        title: "L’approximation des régimes quasi stationnaires",
        paragraphs: [
          String.raw`Dans un circuit de dimensions usuelles, le temps de propagation d’un signal est très petit devant les temps caractéristiques d’évolution : c’est l’approximation des régimes quasi stationnaires. L’intensité est alors la même en tout point d’une même branche.`,
          String.raw`L’ARQS permet d’utiliser les lois de Kirchhoff à chaque instant, comme en régime stationnaire. Elle cesse d’être valable lorsque la taille du circuit devient comparable à la longueur d’onde du signal.`,
        ],
        formula: String.raw`L\ll\lambda=\frac{c}{\nu}`,
        note: String.raw`À 50 Hz, la longueur d’onde vaut 6 000 km : l’ARQS est valable pour tous les circuits de laboratoire. À 1 GHz, elle tombe à 30 cm.`,
      },
      {
        id: "signal-sinusoidal",
        kicker: "02 · Représenter",
        title: "Décrire un signal sinusoïdal",
        paragraphs: [
          String.raw`Un signal sinusoïdal s’écrit avec une amplitude, une pulsation et une phase à l’origine. Sa valeur moyenne est nulle ; sa valeur efficace est l’amplitude divisée par <span class="inline-tex" data-tex="\sqrt{2}"></span>.`,
          String.raw`Deux signaux de même fréquence peuvent être déphasés. Le déphasage se lit sur un oscillogramme en convertissant la durée entre deux passages par zéro en fraction de période.`,
        ],
        formula: String.raw`u(t)=U_m\cos(\omega t+\varphi),\qquad U_{\mathrm{eff}}=\frac{U_m}{\sqrt2}`,
        note: String.raw`Un multimètre en position AC affiche la valeur efficace. La valeur crête vaut <span class="inline-tex" data-tex="U_m=\sqrt2\,U_{\mathrm{eff}}"></span>.`,
      },
    ],
  },
  {
    id: "circuit-lineaire-premier-ordre",
    number: "1.3",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Circuit linéaire du premier ordre",
    objectives: [
      "Reconnaître un circuit du premier ordre et sa constante de temps.",
      "Résoudre l’équation différentielle avec les conditions initiales.",
      "Exploiter la continuité de la tension d’un condensateur et du courant d’une bobine.",
    ],
    sections: [
      {
        id: "equation-premier-ordre",
        kicker: "01 · Le socle",
        title: "Un seul élément réactif",
        paragraphs: [
          String.raw`Un circuit linéaire du premier ordre contient un seul élément réactif : un condensateur ou une bobine. Après simplification, la grandeur étudiée <span class="inline-tex" data-tex="x"></span> obéit à une équation différentielle du premier ordre à coefficients constants.`,
          String.raw`La constante de temps <span class="inline-tex" data-tex="\tau"></span> caractérise la vitesse de réponse : au bout de <span class="inline-tex" data-tex="\tau"></span>, la variation a atteint environ 63 % de sa valeur finale ; au bout de <span class="inline-tex" data-tex="5\tau"></span>, le régime permanent est pratiquement atteint.`,
        ],
        formula: String.raw`\tau\,\frac{\mathrm{d}x}{\mathrm{d}t}+x=K`,
        note: String.raw`Pour un circuit RC, <span class="inline-tex" data-tex="\tau=RC"></span> ; pour un circuit RL, <span class="inline-tex" data-tex="\tau=L/R"></span>. Vérifie toujours l’homogénéité : un temps divisé par un temps.`,
      },
      {
        id: "resolution-transitoire",
        kicker: "02 · Résoudre",
        title: "Régime transitoire et régime permanent",
        paragraphs: [
          String.raw`La solution générale est la somme de la solution particulière, qui décrit le régime permanent, et de la solution homogène, qui décrit le transitoire. Les conditions initiales s’obtiennent par continuité.`,
          String.raw`La tension aux bornes d’un condensateur et le courant dans une bobine ne peuvent pas varier brutalement : ce sont des grandeurs d’état. En revanche, le courant d’un condensateur et la tension d’une bobine peuvent sauter.`,
        ],
        formula: String.raw`x(t)=x_\infty+\bigl(x(0^+)-x_\infty\bigr)e^{-t/\tau}`,
        note: String.raw`Avant d’écrire la solution, identifie le régime permanent en remplaçant les dérivées par zéro : c’est souvent le calcul le plus rapide.`,
      },
    ],
  },
  {
    id: "oscillateurs-libres-forces",
    number: "1.4",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Oscillateurs libres et forcés",
    objectives: [
      "Écrire l’équation d’un oscillateur harmonique amorti.",
      "Distinguer les régimes pseudo-périodique, critique et apériodique.",
      "Interpréter une résonance et le facteur de qualité.",
    ],
    sections: [
      {
        id: "oscillateur-amorti",
        kicker: "01 · Le modèle",
        title: "L’oscillateur harmonique amorti",
        paragraphs: [
          String.raw`Un oscillateur mécanique ou électrique soumis à une force de rappel proportionnelle à l’écart à l’équilibre et à un frottement fluide suit l’équation d’un oscillateur harmonique amorti.`,
          String.raw`Selon la valeur du coefficient d’amortissement <span class="inline-tex" data-tex="\xi"></span>, le régime est pseudo-périodique (<span class="inline-tex" data-tex="\xi&lt;1"></span>), critique (<span class="inline-tex" data-tex="\xi=1"></span>) ou apériodique (<span class="inline-tex" data-tex="\xi&gt;1"></span>). Le retour à l’équilibre le plus rapide est obtenu au régime critique.`,
        ],
        formula: String.raw`\ddot{x}+2\xi\omega_0\dot{x}+\omega_0^2x=\frac{F(t)}{m}`,
        note: String.raw`La pseudo-pulsation vérifie <span class="inline-tex" data-tex="\omega=\omega_0\sqrt{1-\xi^2}"></span> : elle est toujours inférieure à la pulsation propre.`,
      },
      {
        id: "resonance",
        kicker: "02 · Résonance",
        title: "Oscillations forcées et résonance",
        paragraphs: [
          String.raw`Lorsque l’excitation est sinusoïdale, l’oscillateur atteint un régime forcé de même pulsation. L’amplitude passe par un maximum à la résonance, d’autant plus marquée que l’amortissement est faible.`,
          String.raw`Le facteur de qualité mesure l’acuité de la résonance : il est grand lorsque l’amortissement est petit. En électricité, il vaut le rapport entre la pulsation propre et la largeur de la bande passante.`,
        ],
        formula: String.raw`Q=\frac{1}{2\xi}=\frac{\omega_0}{\Delta\omega}`,
        note: String.raw`Pour un circuit RLC série, <span class="inline-tex" data-tex="\omega_0=1/\sqrt{LC}"></span> et <span class="inline-tex" data-tex="Q=\frac{1}{R}\sqrt{L/C}"></span>.`,
      },
    ],
  },
  {
    id: "filtrage-lineaire",
    number: "1.5",
    semester: 1,
    theme: 1,
    themeTitle: ONDES,
    title: "Filtrage linéaire",
    objectives: [
      "Calculer une fonction de transfert et un gain en décibels.",
      "Reconnaître la nature d’un filtre d’après son diagramme de Bode.",
      "Déterminer une fréquence de coupure et une bande passante.",
    ],
    sections: [
      {
        id: "fonction-de-transfert",
        kicker: "01 · Le socle",
        title: "La fonction de transfert",
        paragraphs: [
          String.raw`Un filtre linéaire transforme un signal sinusoïdal d’entrée en un signal de même fréquence, mais d’amplitude et de phase différentes. La fonction de transfert complexe résume ce comportement.`,
          String.raw`Le diagramme de Bode trace le gain et la phase en fonction de la fréquence. Les asymptotes à basse et haute fréquence révèlent la nature du filtre : passe-bas, passe-haut, passe-bande ou coupe-bande.`,
        ],
        formula: String.raw`\underline{H}(j\omega)=\frac{\underline{s}}{\underline{e}},\qquad G_{\mathrm{dB}}=20\log|H|`,
        note: String.raw`Le gain en décibels est additif : deux filtres en cascade additionnent leurs gains, mais pas leurs phases.`,
      },
      {
        id: "ordres-filtres",
        kicker: "02 · Les ordres",
        title: "Filtres du premier et du second ordre",
        paragraphs: [
          String.raw`Un filtre du premier ordre possède une pente asymptotique de <span class="inline-tex" data-tex="\pm20\,\mathrm{dB/décade}"></span> ; un filtre du second ordre, <span class="inline-tex" data-tex="\pm40\,\mathrm{dB/décade}"></span>. La fréquence de coupure sépare les bandes passante et atténuée.`,
          String.raw`À la coupure, le gain vaut <span class="inline-tex" data-tex="-3\,\mathrm{dB}"></span>, soit une amplitude divisée par <span class="inline-tex" data-tex="\sqrt2"></span>. Pour un second ordre, la résonance éventuelle dépend du facteur de qualité.`,
        ],
        formula: String.raw`G_{\mathrm{dB}}=20\log\frac{1}{\sqrt{1+(\omega/\omega_0)^2}}`,
        note: String.raw`Une pente de <span class="inline-tex" data-tex="-20\,\mathrm{dB/décade}"></span> correspond à une décroissance en <span class="inline-tex" data-tex="1/\omega"></span> ; une pente de <span class="inline-tex" data-tex="-40\,\mathrm{dB/décade}"></span> à une décroissance en <span class="inline-tex" data-tex="1/\omega^2"></span>.`,
      },
    ],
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
      "Choisir un référentiel et un système de coordonnées adaptés.",
      "Calculer vitesse et accélération dans différentes bases.",
      "Reconnaître un mouvement circulaire uniforme.",
    ],
    sections: [
      {
        id: "reperes-vecteurs",
        kicker: "01 · Le socle",
        title: "Repère, position, vitesse et accélération",
        paragraphs: [
          String.raw`Décrire un mouvement, c’est choisir un référentiel et y repérer la position du point matériel. La vitesse est la dérivée du vecteur position, l’accélération la dérivée du vecteur vitesse.`,
          String.raw`Le choix des coordonnées adapte le calcul à la géométrie : cartésiennes pour un mouvement rectiligne, polaires ou cylindriques pour un mouvement circulaire ou à symétrie axiale, sphériques pour un problème central.`,
        ],
        formula: String.raw`\vec{v}=\frac{\mathrm{d}\vec{r}}{\mathrm{d}t},\qquad \vec{a}=\frac{\mathrm{d}\vec{v}}{\mathrm{d}t}`,
        note: String.raw`La vitesse et l’accélération dépendent du référentiel : un passager immobile dans un train en mouvement possède une vitesse non nulle dans le référentiel terrestre.`,
      },
      {
        id: "coordonnees-polaires",
        kicker: "02 · En pratique",
        title: "Coordonnées polaires et mouvement circulaire",
        paragraphs: [
          String.raw`En coordonnées polaires, la base tourne avec le point. La dérivation des vecteurs de base fait apparaître des termes en <span class="inline-tex" data-tex="\dot\theta"></span> qui traduisent la rotation du repère.`,
          String.raw`Pour un mouvement circulaire de rayon <span class="inline-tex" data-tex="R"></span> constant, la vitesse se réduit à <span class="inline-tex" data-tex="R\dot\theta\,\vec u_\theta"></span> et l’accélération comporte une composante centripète <span class="inline-tex" data-tex="-R\dot\theta^2\,\vec u_r"></span>.`,
        ],
        formula: String.raw`\vec{a}=(\ddot r-r\dot\theta^2)\,\vec u_r+(r\ddot\theta+2\dot r\dot\theta)\,\vec u_\theta`,
        note: String.raw`L’accélération n’est pas dirigée vers le centre dans un mouvement circulaire non uniforme : il s’y ajoute une composante tangentielle.`,
      },
    ],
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
