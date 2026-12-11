import { MATHS_CALCUL_ALGEBRIQUE_CONTENT } from "./maths-calcul-algebrique-trigonometrie";
import { MATHS_NOMBRES_COMPLEXES_CONTENT } from "./maths-nombres-complexes";
import { MATHS_RAISONNEMENT_CONTENT } from "./maths-raisonnement-ensembles";
import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme commun MPSI / MP2I — premier semestre.
 *
 * Les chapitres suivent l'ordre officiel du programme de mathématiques.
 * Les chapitres 1 à 3 utilisent le format riche (parties, sous-parties,
 * blocs typés) ; les autres gardent la structure compacte.
 */
export const MATHS_SEMESTER_1: MathsCourseChapter[] = [
  {
    id: "raisonnement-vocabulaire-ensembliste",
    number: 1,
    semester: 1,
    title: "Raisonnement et vocabulaire ensembliste",
    tag: "Fondements",
    objectives: [
      "Lire et écrire un énoncé quantifié sans inverser les dépendances.",
      "Manipuler les opérations sur les ensembles et les applications.",
      "Choisir le schéma de preuve adapté : direct, contraposée, absurde ou récurrence.",
    ],
    sections: [],
    richContent: MATHS_RAISONNEMENT_CONTENT,
  },
  {
    id: "calcul-algebrique-trigonometrie",
    number: 2,
    semester: 1,
    title: "Compléments de calcul algébrique et de trigonométrie",
    tag: "Analyse",
    objectives: [
      "Calculer une somme par télescopage, réindexation ou formule du binôme.",
      "Factoriser les expressions algébriques classiques.",
      "Linéariser et résoudre les équations trigonométriques sans perdre de solutions.",
    ],
    sections: [],
    richContent: MATHS_CALCUL_ALGEBRIQUE_CONTENT,
  },
  {
    id: "nombres-complexes",
    number: 3,
    semester: 1,
    title: "Nombres complexes",
    tag: "Algèbre",
    objectives: [
      "Passer librement de l’écriture algébrique à l’écriture trigonométrique.",
      "Résoudre les équations du second degré et les équations z^n = a.",
      "Traduire une configuration géométrique par une relation complexe.",
    ],
    sections: [],
    richContent: MATHS_NOMBRES_COMPLEXES_CONTENT,
  },
  {
    id: "calcul-differentiel-integral",
    number: 4,
    semester: 1,
    title: "Techniques fondamentales de calcul différentiel et intégral",
    subtitle: "A – Fonctions d’une variable réelle · B – Primitives et équations différentielles linéaires",
    tag: "Analyse",
    objectives: [
      "Dériver une composition et interpréter la dérivée localement.",
      "Calculer une primitive et résoudre une équation différentielle linéaire.",
      "Choisir entre intégration par parties, changement de variable et décomposition.",
    ],
    sections: [
      {
        id: "derivee",
        kicker: "01 · Le socle",
        title: "Dérivée, tangente et approximation affine",
        paragraphs: [
          String.raw`La dérivée mesure une variation locale. Elle fournit la tangente, le sens de variation et une approximation affine qui est la base de l’analyse asymptotique.`,
          String.raw`Les théorèmes de composition et d’inverse se retiennent par la chaîne : <span class="inline-tex" data-tex="(f\circ g)'=(f'\circ g)g'"></span> et <span class="inline-tex" data-tex="(f^{-1})'=1/(f'\circ f^{-1})"></span>.`,
        ],
        formula: String.raw`f(a+h)=f(a)+f'(a)h+o(h)`,
        note: String.raw`Dérivable entraîne continu, l’inverse est faux. Le contre-exemple à garder en tête est <span class="inline-tex" data-tex="x\mapsto|x|"></span> en <span class="inline-tex" data-tex="0"></span>.`,
      },
      {
        id: "primitives-ode",
        kicker: "02 · Les équations",
        title: "Primitives et équations différentielles linéaires",
        paragraphs: [
          String.raw`Une primitive est définie à constante près. Les primitives usuelles se lisent à l’envers du tableau des dérivées ; les formes composées se reconnaissent par la présence de la dérivée intérieure.`,
          String.raw`Une équation différentielle linéaire du premier ordre se résout en multipliant par un facteur intégrant. Pour le second ordre à coefficients constants, on résout l’équation caractéristique, puis on ajoute une solution particulière.`,
          String.raw`<strong>Théorème.</strong> Soit <span class="inline-tex" data-tex="a,b"></span> continues sur un intervalle <span class="inline-tex" data-tex="I"></span> et <span class="inline-tex" data-tex="A"></span> une primitive de <span class="inline-tex" data-tex="a"></span> sur <span class="inline-tex" data-tex="I"></span>. Les solutions de <span class="inline-tex" data-tex="y'+a(x)y=b(x)"></span> sur <span class="inline-tex" data-tex="I"></span> sont exactement les fonctions <span class="inline-tex" data-tex="y(x)=e^{-A(x)}\left(\int b(t)e^{A(t)}\,dt+C\right)"></span>.`,
          String.raw`<strong>Démonstration.</strong> Posons <span class="inline-tex" data-tex="z=e^{A}y"></span>. Alors <span class="inline-tex" data-tex="z'=e^{A}(y'+ay)=e^{A}b"></span> : la fonction <span class="inline-tex" data-tex="z"></span> est une primitive de <span class="inline-tex" data-tex="e^{A}b"></span>, d'où la formule. La constante <span class="inline-tex" data-tex="C"></span> est déterminée par une condition initiale. Deux solutions qui coïncident en un point sont égales, par unicité de la primitive à constante près.`,
        ],
        formula: String.raw`y'+a(x)y=b(x)\ \Rightarrow\ y(x)=e^{-A(x)}\left(\int b(t)e^{A(t)}\,dt+C\right),\quad A'=a`,
        note: String.raw`Une équation différentielle n’est résolue qu’avec son intervalle et ses conditions initiales. Sans eux, la réponse est incomplète.`,
      },
      {
        id: "methodes-integration",
        kicker: "03 · En pratique",
        title: "Intégrer : les trois réflexes",
        paragraphs: [
          String.raw`Intégration par parties, changement de variable et décomposition en éléments simples forment les trois réflexes du calcul intégral. Le choix dépend de la forme de l’intégrande, pas de ton inspiration du moment.`,
          String.raw`Pour les fractions rationnelles, on factorise le dénominateur sur <span class="inline-tex" data-tex="\mathbb{R}"></span>, puis on écrit la décomposition avant d’intégrer terme à terme.`,
          String.raw`<strong>Exemple.</strong> Pour <span class="inline-tex" data-tex="\int x e^x\,dx"></span>, on pose <span class="inline-tex" data-tex="u=x"></span> et <span class="inline-tex" data-tex="v'=e^x"></span> : <span class="inline-tex" data-tex="\int x e^x\,dx=x e^x-\int e^x\,dx=(x-1)e^x+C"></span>. On vérifie en dérivant : <span class="inline-tex" data-tex="(x-1)e^x+e^x=x e^x"></span>.`,
        ],
        formula: String.raw`\int_a^b u'v=[uv]_a^b-\int_a^b uv'`,
        note: String.raw`Un changement de variable exige de transformer les bornes. C’est l’oubli le plus coûteux en concours, et il est immédiatement visible dans la copie.`,
      },
    ],
  },
  {
    id: "nombres-reels-suites",
    number: 5,
    semester: 1,
    title: "Nombres réels et suites numériques",
    tag: "Analyse",
    objectives: [
      "Utiliser la borne supérieure et la densité de Q dans R.",
      "Démontrer la convergence d’une suite par majoration ou monotonie.",
      "Résoudre les récurrences classiques et étudier u_{n+1} = f(u_n).",
    ],
    sections: [
      {
        id: "corps-reels",
        kicker: "01 · Le socle",
        title: "Le corps des réels et la borne supérieure",
        paragraphs: [
          String.raw`<span class="inline-tex" data-tex="\mathbb{R}"></span> est un corps totalement ordonné et complet : toute partie non vide majorée admet une borne supérieure. C’est cette propriété qui distingue <span class="inline-tex" data-tex="\mathbb{R}"></span> de <span class="inline-tex" data-tex="\mathbb{Q}"></span>.`,
          String.raw`La densité de <span class="inline-tex" data-tex="\mathbb{Q}"></span> et la propriété d’Archimède permettent d’encadrer tout réel par des rationnels et de faire tendre des pas vers <span class="inline-tex" data-tex="0"></span>.`,
        ],
        formula: String.raw`\sup A=s\iff (\forall a\in A,\ a\le s)\ \wedge\ (\forall\varepsilon>0,\ \exists a\in A,\ a>s-\varepsilon)`,
        note: String.raw`La borne supérieure n’appartient pas nécessairement à l’ensemble. Ne l’appelle pas maximum sans le justifier.`,
      },
      {
        id: "convergence-suites",
        kicker: "02 · La convergence",
        title: "Suites : définition, monotonie et extractions",
        paragraphs: [
          String.raw`Une suite converge si ses termes se rapprochent définitivement de <span class="inline-tex" data-tex="\ell"></span>. La définition par <span class="inline-tex" data-tex="\varepsilon"></span> quantifie cette idée et sert de base à toutes les majorations.`,
          String.raw`Les théorèmes de convergence monotone, des suites adjacentes et de Bolzano-Weierstrass évitent souvent une étude explicite. Encore faut-il vérifier leurs hypothèses : monotonie, bornes, encadrements.`,
          String.raw`<strong>Théorème.</strong> Toute suite réelle croissante et majorée converge vers sa borne supérieure ; toute suite décroissante et minorée converge vers sa borne inférieure. Si deux suites <span class="inline-tex" data-tex="(u_n)"></span> et <span class="inline-tex" data-tex="(v_n)"></span> sont adjacentes, elles convergent vers la même limite.`,
          String.raw`<strong>Démonstration.</strong> Soit <span class="inline-tex" data-tex="(u_n)"></span> croissante et majorée, et <span class="inline-tex" data-tex="s=\sup\{u_n\}"></span>. Pour <span class="inline-tex" data-tex="\varepsilon>0"></span>, <span class="inline-tex" data-tex="s-\varepsilon"></span> n'est pas un majorant : il existe <span class="inline-tex" data-tex="N"></span> tel que <span class="inline-tex" data-tex="u_N>s-\varepsilon"></span>. La croissance donne, pour tout <span class="inline-tex" data-tex="n\ge N"></span>, <span class="inline-tex" data-tex="s-\varepsilon<u_n\le s"></span>. Donc <span class="inline-tex" data-tex="u_n\to s"></span>.`,
        ],
        formula: String.raw`u_n\to\ell\iff \forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ |u_n-\ell|<\varepsilon`,
        note: String.raw`Une suite extraite converge vers la même limite que la suite. Utilise-le pour prouver qu’une suite diverge : deux sous-suites qui donnent deux limites différentes suffisent.`,
        figure: "epsilon-band",
      },
      {
        id: "methodes-suites",
        kicker: "03 · En pratique",
        title: "Récurrences, télescopage et points fixes",
        paragraphs: [
          String.raw`Suites arithmétiques, géométriques et récurrentes linéaires d’ordre 1 se mettent sous forme explicite. Pour <span class="inline-tex" data-tex="u_{n+1}=f(u_n)"></span>, on étudie d’abord <span class="inline-tex" data-tex="f"></span>, puis les points fixes.`,
          String.raw`Le télescopage s’écrit <span class="inline-tex" data-tex="u_n=u_0+\sum_{k=0}^{n-1}(u_{k+1}-u_k)"></span>. Beaucoup de sommes se calculent en reconnaissant cette forme.`,
          String.raw`<strong>Exemple.</strong> Soit <span class="inline-tex" data-tex="u_0=0"></span> et <span class="inline-tex" data-tex="u_{n+1}=\sqrt{2+u_n}"></span>. On montre par récurrence que <span class="inline-tex" data-tex="0\le u_n\le2"></span>, puis que <span class="inline-tex" data-tex="(u_n)"></span> est croissante : <span class="inline-tex" data-tex="u_1=\sqrt2>u_0"></span> et la fonction <span class="inline-tex" data-tex="x\mapsto\sqrt{2+x}"></span> est croissante. La suite converge donc vers <span class="inline-tex" data-tex="\ell\in[0,2]"></span> vérifiant <span class="inline-tex" data-tex="\ell=\sqrt{2+\ell}"></span>, c'est-à-dire <span class="inline-tex" data-tex="\ell=2"></span>.`,
        ],
        formula: String.raw`u_{n+1}=a u_n+b\ \Rightarrow\ u_n=a^n(u_0-\ell)+\ell,\quad \ell=\frac{b}{1-a}\ (a\neq1)`,
        note: String.raw`Une suite récurrente n’est pas toujours monotone. Étudie le signe de <span class="inline-tex" data-tex="u_{n+1}-u_n"></span> avant de conclure.`,
      },
    ],
  },
  {
    id: "fonctions-limites-continuite-derivabilite-convexite",
    number: 6,
    semester: 1,
    title: "Fonctions d’une variable réelle : limites, continuité, dérivabilité, convexité",
    subtitle: "A – Limites et continuité · B – Dérivabilité · C – Convexité",
    tag: "Analyse",
    objectives: [
      "Utiliser le théorème des valeurs intermédiaires et ses variantes.",
      "Appliquer Rolle et les accroissements finis avec les bonnes hypothèses.",
      "Exploiter la convexité pour produire des inégalités.",
    ],
    sections: [
      {
        id: "limites-continuite",
        kicker: "01 · Le socle",
        title: "Limites et continuité",
        paragraphs: [
          String.raw`La limite se définit avec des <span class="inline-tex" data-tex="\varepsilon"></span> et des <span class="inline-tex" data-tex="\delta"></span>, mais se manipule avec les théorèmes d’opérations, de composition et d’encadrement.`,
          String.raw`Sur un segment, une fonction continue est bornée et atteint ses bornes. Le théorème des valeurs intermédiaires garantit l’existence de solutions, pas l’unicité.`,
        ],
        formula: String.raw`\lim_{x\to a}f(x)=\ell\iff \forall\varepsilon>0,\ \exists\delta>0,\ |x-a|<\delta\Rightarrow|f(x)-\ell|<\varepsilon`,
        note: String.raw`La continuité est une propriété locale. Sur un intervalle qui n’est pas un segment, une fonction continue peut ne pas être bornée : pense à <span class="inline-tex" data-tex="x\mapsto1/x"></span> sur <span class="inline-tex" data-tex="]0,1]"></span>. Le T.V.I. reste vrai, mais l’existence d’un minimum ou d’un maximum n’est plus garantie.`,
      },
      {
        id: "derivabilite",
        kicker: "02 · La moyenne",
        title: "Dérivabilité et théorèmes de la moyenne",
        paragraphs: [
          String.raw`La dérivabilité est plus forte que la continuité. Elle autorise les théorèmes de Rolle et des accroissements finis, qui relient variation globale et dérivée locale.`,
          String.raw`Une dérivée positive implique la croissance ; une dérivée qui s’annule seulement en des points isolés aussi. Le signe de <span class="inline-tex" data-tex="f'"></span> se lit sur un tableau, pas au hasard.`,
          String.raw`<strong>Théorème.</strong> Soit <span class="inline-tex" data-tex="f"></span> continue sur <span class="inline-tex" data-tex="[a,b]"></span>, dérivable sur <span class="inline-tex" data-tex="]a,b["></span>, avec <span class="inline-tex" data-tex="f(a)=f(b)"></span>. Alors il existe <span class="inline-tex" data-tex="c\in]a,b["></span> tel que <span class="inline-tex" data-tex="f'(c)=0"></span>. Si <span class="inline-tex" data-tex="f"></span> n'est pas constante, le théorème des accroissements finis fournit même <span class="inline-tex" data-tex="c"></span> avec <span class="inline-tex" data-tex="f(b)-f(a)=f'(c)(b-a)"></span>.`,
          String.raw`<strong>Démonstration.</strong> Une fonction continue sur un segment est bornée et atteint ses bornes. Si <span class="inline-tex" data-tex="f"></span> est constante, tout point convient. Sinon, l'une des bornes est atteinte en un point intérieur <span class="inline-tex" data-tex="c"></span> ; en un extremum intérieur, la dérivée s'annule. Pour les accroissements finis, on applique Rolle à <span class="inline-tex" data-tex="g(x)=f(x)-\frac{f(b)-f(a)}{b-a}(x-a)"></span>.`,
        ],
        formula: String.raw`\exists c\in]a,b[,\ f(b)-f(a)=f'(c)(b-a)`,
        note: String.raw`Le théorème des accroissements finis exige la continuité sur <span class="inline-tex" data-tex="[a,b]"></span> et la dérivabilité sur <span class="inline-tex" data-tex="]a,b["></span>. Les deux hypothèses comptent.`,
      },
      {
        id: "convexite",
        kicker: "03 · Les inégalités",
        title: "Convexité et inégalités",
        paragraphs: [
          String.raw`Une fonction convexe a une corde au-dessus du graphe et une tangente en dessous. C’est la source d’innombrables inégalités de concours.`,
          String.raw`Pour une fonction deux fois dérivable, la convexité équivaut à <span class="inline-tex" data-tex="f''\ge0"></span>. Les points d’inflexion sont les changements de convexité.`,
          String.raw`<strong>Exemple.</strong> Pour <span class="inline-tex" data-tex="x,y\in\mathbb{R}"></span>, le théorème des accroissements finis appliqué à <span class="inline-tex" data-tex="\sin"></span> donne <span class="inline-tex" data-tex="|\sin x-\sin y|\le|x-y|"></span>, car <span class="inline-tex" data-tex="|\cos c|\le1"></span>. C'est une inégalité de Lipschitz globale, obtenue sans étudier la fonction sur tout <span class="inline-tex" data-tex="\mathbb{R}"></span>.`,
        ],
        formula: String.raw`f(tx+(1-t)y)\le t f(x)+(1-t)f(y),\quad t\in[0,1]`,
        note: String.raw`Convexité et croissance sont indépendantes. <span class="inline-tex" data-tex="x^2"></span> est convexe, <span class="inline-tex" data-tex="e^{-x}"></span> est convexe et décroissante.`,
        figure: "convexity",
      },
    ],
  },
  {
    id: "arithmetique-entiers-relatifs",
    number: 7,
    semester: 1,
    title: "Arithmétique dans l’ensemble des entiers relatifs",
    tag: "Algèbre",
    objectives: [
      "Appliquer la division euclidienne et l’algorithme d’Euclide.",
      "Utiliser les valuations p-adiques et le théorème de Gauss.",
      "Résoudre un système de congruences par le théorème chinois.",
    ],
    sections: [
      {
        id: "division-congruences",
        kicker: "01 · Le socle",
        title: "Division euclidienne et congruences",
        paragraphs: [
          String.raw`La division euclidienne est le squelette de l’arithmétique : elle fournit quotient, reste et algorithme d’Euclide. Le pgcd se calcule sans factoriser, par soustractions successives.`,
          String.raw`Les congruences permettent de ne garder que le reste. Une équation de congruence se résout en discutant modulo le module, puis en relevant les solutions.`,
        ],
        formula: String.raw`a=bq+r,\qquad 0\le r<|b|`,
        note: String.raw`Un entier est congru à son reste, pas à son quotient. Simplifier une congruence par un facteur non premier avec le module est interdit.`,
      },
      {
        id: "premiers-valuations",
        kicker: "02 · La structure",
        title: "Nombres premiers et valuations",
        paragraphs: [
          String.raw`Tout entier s’écrit de façon unique comme produit de nombres premiers. La valuation <span class="inline-tex" data-tex="p"></span>-adique transforme les questions de divisibilité en questions d’exposants.`,
          String.raw`Le pgcd est le minimum des valuations, le ppcm le maximum. Cette lecture rend les preuves de divisibilité immédiates et évite les factorisations lourdes.`,
          String.raw`<strong>Théorème.</strong> Tout entier <span class="inline-tex" data-tex="n\ge2"></span> s'écrit de façon unique, à l'ordre des facteurs près, comme produit de nombres premiers. Autrement dit, <span class="inline-tex" data-tex="n=\prod_p p^{v_p(n)}"></span>, où les <span class="inline-tex" data-tex="v_p(n)"></span> sont des entiers presque tous nuls.`,
          String.raw`<strong>Démonstration.</strong> L'existence se prouve par récurrence forte : si <span class="inline-tex" data-tex="n"></span> est premier, c'est fini ; sinon <span class="inline-tex" data-tex="n=ab"></span> avec <span class="inline-tex" data-tex="1<a,b<n"></span>, et l'hypothèse de récurrence s'applique à <span class="inline-tex" data-tex="a"></span> et <span class="inline-tex" data-tex="b"></span>. Pour l'unicité, on utilise le lemme d'Euclide : si <span class="inline-tex" data-tex="p"></span> est premier et divise <span class="inline-tex" data-tex="ab"></span>, alors <span class="inline-tex" data-tex="p\mid a"></span> ou <span class="inline-tex" data-tex="p\mid b"></span>. On compare alors les valuations <span class="inline-tex" data-tex="p"></span>-adiques des deux décompositions.`,
        ],
        formula: String.raw`a=\prod_p p^{v_p(a)},\qquad v_p(ab)=v_p(a)+v_p(b)`,
        note: String.raw`L’infinité des nombres premiers se prouve par l’absurde en considérant le produit des premiers plus un. C’est un classique à savoir rédiger proprement.`,
      },
      {
        id: "fermat-chinois",
        kicker: "03 · En pratique",
        title: "Fermat, Wilson et théorème chinois",
        paragraphs: [
          String.raw`Fermat, Wilson et le théorème chinois sont les trois résultats qui reviennent le plus souvent en MPSI. Ils permettent de calculer des puissances et de résoudre des systèmes.`,
          String.raw`Le théorème chinois transforme un système de congruences en une congruence modulo le produit lorsque les modules sont premiers entre eux. C’est un isomorphisme d’anneaux.`,
          String.raw`<strong>Exemple.</strong> Pour <span class="inline-tex" data-tex="84=2^2\cdot3\cdot7"></span> et <span class="inline-tex" data-tex="126=2\cdot3^2\cdot7"></span>, on lit <span class="inline-tex" data-tex="\gcd(84,126)=2\cdot3\cdot7=42"></span> et <span class="inline-tex" data-tex="\operatorname{lcm}(84,126)=2^2\cdot3^2\cdot7=252"></span>. L'algorithme d'Euclide retrouve le pgcd sans factoriser : <span class="inline-tex" data-tex="126=1\cdot84+42"></span>, puis <span class="inline-tex" data-tex="84=2\cdot42+0"></span>.`,
        ],
        formula: String.raw`a^{p-1}\equiv1\pmod p\quad\text{pour }p\text{ premier et }p\nmid a`,
        note: String.raw`Le petit théorème de Fermat exige <span class="inline-tex" data-tex="p"></span> premier et <span class="inline-tex" data-tex="a"></span> non divisible par <span class="inline-tex" data-tex="p"></span>. Sans cette hypothèse, l’énoncé est faux.`,
      },
    ],
  },
  {
    id: "structures-algebriques-usuelles",
    number: 8,
    semester: 1,
    title: "Structures algébriques usuelles",
    tag: "Algèbre",
    objectives: [
      "Reconnaître un groupe, un anneau, un corps et un morphisme.",
      "Utiliser le théorème de Lagrange et l’ordre d’un élément.",
      "Calculer un noyau, une image et un quotient.",
    ],
    sections: [
      {
        id: "groupes",
        kicker: "01 · Le socle",
        title: "Groupes et sous-groupes",
        paragraphs: [
          String.raw`Un groupe est un ensemble muni d’une loi associative, d’un neutre et d’inverses. Les exemples à garder en tête : <span class="inline-tex" data-tex="(\mathbb{Z},+)"></span>, <span class="inline-tex" data-tex="(\mathbb{R}^*,\times)"></span>, <span class="inline-tex" data-tex="\mathrm{GL}_n(\mathbb{R})"></span>, <span class="inline-tex" data-tex="\mathbb{Z}/n\mathbb{Z}"></span>.`,
          String.raw`Un sous-groupe se teste par la stabilité et l’inverse. L’ordre d’un élément divise l’ordre du groupe lorsque le groupe est fini, par le théorème de Lagrange.`,
        ],
        formula: String.raw`(xy)^{-1}=y^{-1}x^{-1}`,
        note: String.raw`La loi n’est pas nécessairement commutative. Écris les produits dans le bon ordre, surtout dans les groupes de matrices.`,
      },
      {
        id: "anneaux-corps",
        kicker: "02 · La structure",
        title: "Anneaux, idéaux et corps",
        paragraphs: [
          String.raw`Un anneau ajoute une multiplication distributive. Un corps est un anneau où tout élément non nul est inversible.`,
          String.raw`<span class="inline-tex" data-tex="\mathbb{Z}/n\mathbb{Z}"></span> est un corps si et seulement si <span class="inline-tex" data-tex="n"></span> est premier. Les idéaux de <span class="inline-tex" data-tex="\mathbb{Z}"></span> sont les <span class="inline-tex" data-tex="n\mathbb{Z}"></span>, ce qui explique la structure des quotients.`,
          String.raw`<strong>Théorème.</strong> L'anneau <span class="inline-tex" data-tex="\mathbb{Z}/n\mathbb{Z}"></span> est un corps si et seulement si <span class="inline-tex" data-tex="n"></span> est premier.`,
          String.raw`<strong>Démonstration.</strong> Si <span class="inline-tex" data-tex="n"></span> est composé, <span class="inline-tex" data-tex="n=ab"></span> avec <span class="inline-tex" data-tex="1<a,b<n"></span> : les classes <span class="inline-tex" data-tex="\bar a"></span> et <span class="inline-tex" data-tex="\bar b"></span> sont non nulles et leur produit est nul, donc l'anneau n'est pas intègre. Si <span class="inline-tex" data-tex="n"></span> est premier et <span class="inline-tex" data-tex="a\not\equiv0"></span>, alors <span class="inline-tex" data-tex="a\wedge n=1"></span> ; le théorème de Bézout donne <span class="inline-tex" data-tex="au+nv=1"></span>, donc <span class="inline-tex" data-tex="\bar a\bar u=\bar1"></span> : toute classe non nulle est inversible.`,
        ],
        formula: String.raw`(a+b)^p\equiv a^p+b^p\pmod p`,
        note: String.raw`Dans un anneau non intègre, un produit peut être nul sans qu’aucun facteur le soit. C’est le cas dans <span class="inline-tex" data-tex="\mathbb{Z}/6\mathbb{Z}"></span>.`,
      },
      {
        id: "morphismes",
        kicker: "03 · En pratique",
        title: "Morphismes, noyau et image",
        paragraphs: [
          String.raw`Un morphisme respecte les lois. Son noyau mesure le défaut d’injectivité, son image le défaut de surjectivité.`,
          String.raw`Le premier théorème d’isomorphisme permet de remplacer un quotient par une image. C’est l’outil de calcul structural par excellence.`,
          String.raw`<strong>Exemple.</strong> Dans <span class="inline-tex" data-tex="\mathbb{Z}/6\mathbb{Z}"></span>, <span class="inline-tex" data-tex="\bar2\cdot\bar3=\bar0"></span> alors que <span class="inline-tex" data-tex="\bar2"></span> et <span class="inline-tex" data-tex="\bar3"></span> sont non nuls : l'anneau n'est pas intègre. Dans <span class="inline-tex" data-tex="\mathbb{Z}/7\mathbb{Z}"></span>, l'inverse de <span class="inline-tex" data-tex="\bar3"></span> est <span class="inline-tex" data-tex="\bar5"></span>, car <span class="inline-tex" data-tex="3\cdot5=15\equiv1\pmod7"></span>.`,
        ],
        formula: String.raw`G/\ker f\simeq\operatorname{Im}f`,
        note: String.raw`Pour montrer qu’un morphisme est injectif, calcule son noyau. Pour la surjectivité, décris l’image, pas seulement un élément générique.`,
      },
    ],
  },
  {
    id: "calcul-matriciel-systemes-lineaires",
    number: 9,
    semester: 1,
    title: "Calcul matriciel et systèmes linéaires",
    tag: "Algèbre",
    objectives: [
      "Calculer avec des matrices sans confondre dimensions et coefficients.",
      "Échelonner un système et discuter l’existence des solutions.",
      "Inverser une matrice et résoudre plusieurs seconds membres.",
    ],
    sections: [
      {
        id: "operations-matricielles",
        kicker: "01 · Le socle",
        title: "Matrices : opérations et inversibilité",
        paragraphs: [
          String.raw`Une matrice est un tableau de scalaires. Le produit matriciel compose les applications linéaires : il n’est pas commutatif et sa définition impose la compatibilité des dimensions.`,
          String.raw`Les puissances, la transposition et l’inverse ont des règles qu’il faut connaître par cœur. Une matrice inversible représente un isomorphisme.`,
        ],
        formula: String.raw`(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}`,
        note: String.raw`<span class="inline-tex" data-tex="AB=0"></span> n’implique pas <span class="inline-tex" data-tex="A=0"></span> ou <span class="inline-tex" data-tex="B=0"></span>. Les matrices ne forment pas un anneau intègre en général.`,
      },
      {
        id: "systemes-gauss",
        kicker: "02 · La méthode",
        title: "Systèmes linéaires et pivot de Gauss",
        paragraphs: [
          String.raw`Un système linéaire s’écrit <span class="inline-tex" data-tex="AX=B"></span>. Le pivot de Gauss transforme la matrice augmentée en forme échelonnée sans changer l’ensemble des solutions.`,
          String.raw`Le rang compare le nombre d’inconnues et le nombre d’équations indépendantes. Un système homogène a toujours au moins la solution nulle.`,
          String.raw`<strong>Théorème.</strong> Soit <span class="inline-tex" data-tex="A\in\mathrm{M}_{n,p}(\mathbb{R})"></span> et <span class="inline-tex" data-tex="B\in\mathrm{M}_{n,1}(\mathbb{R})"></span>. Le système <span class="inline-tex" data-tex="AX=B"></span> est compatible si et seulement si <span class="inline-tex" data-tex="\operatorname{rg}(A)=\operatorname{rg}(A\mid B)"></span>. S'il est compatible, l'ensemble des solutions est un sous-espace affine de dimension <span class="inline-tex" data-tex="p-\operatorname{rg}(A)"></span>.`,
          String.raw`<strong>Démonstration.</strong> L'image de l'application linéaire associée à <span class="inline-tex" data-tex="A"></span> est le sous-espace engendré par les colonnes de <span class="inline-tex" data-tex="A"></span>. Dire que <span class="inline-tex" data-tex="B"></span> est dans cette image revient à dire que l'ajout de la colonne <span class="inline-tex" data-tex="B"></span> ne fait pas augmenter le rang. Si <span class="inline-tex" data-tex="X_0"></span> est une solution, toute autre solution s'écrit <span class="inline-tex" data-tex="X_0+H"></span> avec <span class="inline-tex" data-tex="AH=0"></span> ; le théorème du rang donne <span class="inline-tex" data-tex="\dim\ker A=p-\operatorname{rg}A"></span>.`,
        ],
        formula: String.raw`AX=B,\qquad \operatorname{rg}(A)=\operatorname{rg}(A\mid B)\ \text{pour la compatibilité}`,
        note: String.raw`Un système peut avoir une infinité de solutions : la réponse doit alors décrire l’ensemble des solutions, pas seulement un exemple.`,
        figure: "linear-system",
      },
      {
        id: "inverse-resolution",
        kicker: "03 · En pratique",
        title: "Inverser et résoudre",
        paragraphs: [
          String.raw`L’inverse d’une matrice carrée se calcule par Gauss-Jordan ou par la comatrice. En petite dimension, la formule explicite fait gagner du temps.`,
          String.raw`Pour résoudre plusieurs seconds membres, on inverse une seule fois ou on échelonne la matrice augmentée avec plusieurs colonnes.`,
          String.raw`<strong>Exemple.</strong> Le système <span class="inline-tex" data-tex="x+y+z=2"></span>, <span class="inline-tex" data-tex="x-y=0"></span> a une infinité de solutions. En posant <span class="inline-tex" data-tex="y=x=t"></span>, on obtient <span class="inline-tex" data-tex="z=2-2t"></span> : l'ensemble des solutions est la droite affine <span class="inline-tex" data-tex="\{(t,t,2-2t)\mid t\in\mathbb{R}\}"></span>. Un système de deux équations à trois inconnues ne peut pas avoir une solution unique en général.`,
        ],
        formula: String.raw`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`,
        note: String.raw`Vérifie toujours <span class="inline-tex" data-tex="AA^{-1}=I"></span>. Une erreur de signe dans la comatrice est la faute la plus fréquente.`,
      },
    ],
  },
  {
    id: "polynomes-fractions-rationnelles",
    number: 10,
    semester: 1,
    title: "Polynômes et fractions rationnelles",
    tag: "Algèbre",
    objectives: [
      "Diviser deux polynômes et exploiter les racines avec multiplicité.",
      "Utiliser les relations coefficients-racines et factoriser sur R ou C.",
      "Décomposer une fraction rationnelle en éléments simples.",
    ],
    sections: [
      {
        id: "division-racines",
        kicker: "01 · Le socle",
        title: "Division euclidienne et racines",
        paragraphs: [
          String.raw`Un polynôme est une suite finie de coefficients. La division euclidienne et la notion de racine structurent tout le chapitre.`,
          String.raw`Le reste de la division par <span class="inline-tex" data-tex="X-a"></span> est <span class="inline-tex" data-tex="P(a)"></span>. La multiplicité d’une racine se lit dans les dérivées successives.`,
        ],
        formula: String.raw`P=(X-a)Q\iff P(a)=0`,
        note: String.raw`Un polynôme de degré <span class="inline-tex" data-tex="n"></span> a au plus <span class="inline-tex" data-tex="n"></span> racines dans un corps, mais peut en avoir davantage dans un anneau non intègre. Reste dans <span class="inline-tex" data-tex="\mathbb{R}"></span> ou <span class="inline-tex" data-tex="\mathbb{C}"></span>.`,
      },
      {
        id: "coefficients-racines",
        kicker: "02 · La structure",
        title: "Relations coefficients-racines et factorisation",
        paragraphs: [
          String.raw`Les relations coefficients-racines permettent de calculer des sommes et produits de racines sans les expliciter.`,
          String.raw`Sur <span class="inline-tex" data-tex="\mathbb{C}"></span>, tout polynôme est scindé. Sur <span class="inline-tex" data-tex="\mathbb{R}"></span>, on factorise en irréductibles de degré <span class="inline-tex" data-tex="1"></span> ou <span class="inline-tex" data-tex="2"></span>.`,
          String.raw`<strong>Théorème.</strong> Soit <span class="inline-tex" data-tex="P=a_nX^n+\cdots+a_0"></span> de degré <span class="inline-tex" data-tex="n"></span>, scindé sur <span class="inline-tex" data-tex="\mathbb{C}"></span> : <span class="inline-tex" data-tex="P=a_n\prod_{i=1}^{n}(X-\lambda_i)"></span>. Alors <span class="inline-tex" data-tex="\sum_i\lambda_i=-\frac{a_{n-1}}{a_n}"></span> et <span class="inline-tex" data-tex="\prod_i\lambda_i=(-1)^n\frac{a_0}{a_n}"></span>. Plus généralement, le coefficient de <span class="inline-tex" data-tex="X^{n-k}"></span> vaut <span class="inline-tex" data-tex="(-1)^k a_n e_k(\lambda_1,\dots,\lambda_n)"></span>, où <span class="inline-tex" data-tex="e_k"></span> est la somme des produits de <span class="inline-tex" data-tex="k"></span> racines distinctes.`,
          String.raw`<strong>Démonstration.</strong> On développe le produit <span class="inline-tex" data-tex="a_n\prod_{i=1}^{n}(X-\lambda_i)"></span>. Le terme de degré <span class="inline-tex" data-tex="n-1"></span> s'obtient en choisissant <span class="inline-tex" data-tex="X"></span> dans <span class="inline-tex" data-tex="n-1"></span> facteurs et <span class="inline-tex" data-tex="-\lambda_i"></span> dans le dernier : son coefficient est <span class="inline-tex" data-tex="-a_n\sum_i\lambda_i"></span>. Le terme constant est <span class="inline-tex" data-tex="a_n(-1)^n\prod_i\lambda_i"></span>. On identifie avec les coefficients de <span class="inline-tex" data-tex="P"></span>.`,
        ],
        formula: String.raw`\sum_{i=1}^{n}\lambda_i=-\frac{a_{n-1}}{a_n},\qquad \prod_{i=1}^{n}\lambda_i=(-1)^n\frac{a_0}{a_n}`,
        note: String.raw`Les relations de Viète comptent les racines avec multiplicité. C’est indispensable pour les contrôles de cohérence.`,
      },
      {
        id: "elements-simples",
        kicker: "03 · En pratique",
        title: "Fractions rationnelles et éléments simples",
        paragraphs: [
          String.raw`Une fraction rationnelle se décompose en éléments simples après factorisation du dénominateur. La partie polynomiale s’obtient par division euclidienne.`,
          String.raw`Sur <span class="inline-tex" data-tex="\mathbb{R}"></span>, les pôles complexes conjugués donnent des termes du second degré. La méthode des coefficients indéterminés est systématique.`,
          String.raw`<strong>Exemple.</strong> Le polynôme <span class="inline-tex" data-tex="X^2-3X+2"></span> a pour racines <span class="inline-tex" data-tex="1"></span> et <span class="inline-tex" data-tex="2"></span> : leur somme vaut bien <span class="inline-tex" data-tex="3"></span> et leur produit <span class="inline-tex" data-tex="2"></span>. Le polynôme de degré <span class="inline-tex" data-tex="2"></span> ayant pour racines <span class="inline-tex" data-tex="1+\sqrt2"></span> et <span class="inline-tex" data-tex="1-\sqrt2"></span> est <span class="inline-tex" data-tex="X^2-2X-1"></span>, car la somme vaut <span class="inline-tex" data-tex="2"></span> et le produit <span class="inline-tex" data-tex="-1"></span>.`,
        ],
        formula: String.raw`\frac{P}{Q}=E+\sum_i\frac{a_i}{X-\alpha_i}\quad\text{pour des pôles simples}`,
        note: String.raw`La décomposition dépend du corps de base. Sur <span class="inline-tex" data-tex="\mathbb{C}"></span>, seuls les pôles simples apparaissent ; sur <span class="inline-tex" data-tex="\mathbb{R}"></span>, les pôles complexes se regroupent.`,
      },
    ],
  },
];
