/* ==========================================================================
   MEDIL — Données générées depuis le Studio
   Export du 26/11/2026 04:29:53
   Remplace data.js par ce fichier pour publier ces modifications.
   ========================================================================== */

window.MEDIL_EDITORIAL = {
  "version": 2,
  "savedAt": "2026-12-01T14:46:23.969Z",
  "courses": [
    {
      "id": "reduction-endomorphismes",
      "title": "Réduction des endomorphismes",
      "tag": "Algèbre",
      "subject": "Maths",
      "level": "MP",
      "color": "lime",
      "coverType": "matrix",
      "coverEq": "A = PDP^{-1}",
      "chaptersCount": 18,
      "duration": "6 h 20",
      "students": "2,4k",
      "rating": 4.9,
      "progress": 68,
      "featured": true,
      "description": "Polynômes d'endomorphismes, diagonalisation, trigonalisation et forme de Jordan : la réduction racontée sans trous.",
      "formula": "A = PDP^{-1}",
      "objectives": [
        "Manipuler les polynômes d’un endomorphisme avec assurance.",
        "Savoir quand diagonaliser — et quoi faire quand ce n’est pas possible.",
        "Construire une réduction de Jordan sans réciter un théorème."
      ],
      "toc": [
        "Polynômes d’endomorphismes",
        "Le lemme des noyaux",
        "Diagonalisation",
        "Trigonalisation",
        "Réduction de Jordan",
        "Applications aux suites et aux matrices"
      ],
      "sections": [
        {
          "id": "poly",
          "kicker": "01 · Le socle",
          "title": "Faire agir un polynôme sur un endomorphisme",
          "paragraphs": [
            "Soit <span class=\"inline-tex\" data-tex=\"u \\in \\mathcal{L}(E)\"></span>. Pour <span class=\"inline-tex\" data-tex=\"P = \\sum a_k X^k \\in \\mathbb{K}[X]\"></span>, on définit naturellement <span class=\"inline-tex\" data-tex=\"P(u) = \\sum a_k u^k\"></span>. Cette petite construction transforme un problème de géométrie en un problème d’algèbre commutative.",
            "L’objet central est l’idéal annulateur <span class=\"inline-tex\" data-tex=\"I_u = \\{P \\in \\mathbb{K}[X] \\mid P(u)=0\\}\"></span>. Comme <span class=\"inline-tex\" data-tex=\"\\mathbb{K}[X]\"></span> est principal, cet idéal admet un unique générateur unitaire : le polynôme minimal <span class=\"inline-tex\" data-tex=\"\\pi_u\"></span>."
          ],
          "formula": "\\chi_u(u)=0 \\quad \\text{et} \\quad \\pi_u \\mid \\chi_u",
          "note": "Cayley–Hamilton n’est pas une astuce de calcul : c’est l’énoncé qui relie spectre, trace et réduction. Garde toujours en tête que <strong>π<sub>u</sub></strong> divise <strong>χ<sub>u</sub></strong>, et qu’ils ont les mêmes racines."
        },
        {
          "id": "noyaux",
          "kicker": "02 · La mécanique",
          "title": "Le lemme des noyaux, votre meilleur ami",
          "paragraphs": [
            "Si <span class=\"inline-tex\" data-tex=\"P = P_1 \\cdots P_r\"></span> avec les <span class=\"inline-tex\" data-tex=\"P_i\"></span> deux à deux premiers entre eux, alors <span class=\"inline-tex\" data-tex=\"\\ker P(u) = \\bigoplus_{i=1}^{r} \\ker P_i(u)\"></span>. C’est ce résultat, bien plus que la formule de changement de base, qui fait vivre toute la réduction.",
            "En particulier, on récupère les sous-espaces caractéristiques et l’on décompose l’espace en morceaux stables sur lesquels l’endomorphisme est plus simple."
          ],
          "formula": "\\ker\\bigl((P_1P_2)(u)\\bigr) = \\ker P_1(u) \\oplus \\ker P_2(u)",
          "note": "Réflexe de rédaction : vérifie toujours l’hypothèse de coprimalité avant d’écrire une somme directe de noyaux. Sans elle, le lemme peut tomber en défaut."
        },
        {
          "id": "diagonalisation",
          "kicker": "03 · Le critère",
          "title": "Diagonaliser, vraiment",
          "paragraphs": [
            "Un endomorphisme est diagonalisable si et seulement si son polynôme minimal est scindé à racines simples. En pratique, on cherche le spectre, puis on teste si la somme des dimensions des espaces propres vaut <span class=\"inline-tex\" data-tex=\"\\dim E\"></span>.",
            "La matrice de passage n’est pas un détail : ses colonnes sont des vecteurs propres. Une réduction correctement rédigée se termine donc toujours par une phrase du type « après regroupement des colonnes en bases adaptées »."
          ],
          "formula": "E = \\bigoplus_{\\lambda \\in \\operatorname{Sp}(u)} \\ker(u-\\lambda \\mathrm{Id})",
          "note": "Astuce anti-erreur : diagonaliser <strong>u</strong> et diagonaliser sa matrice dans une base donnée sont deux énoncés différents. Le second nécessite la matrice de passage."
        }
      ],
      "exercise": {
        "prompt": "Soit <span class=\"inline-tex\" data-tex=\"A \\in \\mathrm{M}_n(\\mathbb{R})\"></span> telle que <span class=\"inline-tex\" data-tex=\"A^3 = 0\"></span>. Montrer que <span class=\"inline-tex\" data-tex=\"I_n + A\"></span> est inversible et exprimer son inverse comme un polynôme en <span class=\"inline-tex\" data-tex=\"A\"></span>.",
        "answer": "I_n - A + A^2"
      }
    },
    {
      "id": "suites-series-fonctions",
      "title": "Suites & séries de fonctions",
      "tag": "Analyse",
      "subject": "Maths",
      "level": "MP",
      "color": "sky",
      "coverType": "graph",
      "coverEq": "\\sum_{n\\ge 0} \\frac{x^n}{n!}",
      "chaptersCount": 14,
      "duration": "5 h 10",
      "students": "1,8k",
      "rating": 4.8,
      "featured": true,
      "description": "Convergence simple, uniforme, normale et interversion limite / intégrale : les bons réflexes pour rédiger sans se tromper.",
      "formula": "\\sum_{n \\ge 0} \\frac{x^n}{n!}",
      "objectives": [
        "Distinguer convergence simple et convergence uniforme sur un exemple.",
        "Utiliser le critère de Cauchy uniforme sans hésitation.",
        "Justifier une interversion par convergence normale en trois lignes."
      ],
      "toc": [
        "Convergence simple",
        "Convergence uniforme",
        "Convergence normale",
        "Continuité de la limite",
        "Dérivation et intégration",
        "Séries entières"
      ],
      "sections": [
        {
          "id": "simple",
          "kicker": "01 · Point de départ",
          "title": "Convergence simple : la définition qui ne pardonne pas",
          "paragraphs": [
            "La convergence simple est une propriété <em>ponctuelle</em>. Pour chaque <span class=\"inline-tex\" data-tex=\"x \\in I\"></span>, la suite numérique <span class=\"inline-tex\" data-tex=\"(f_n(x))\"></span> converge. Rien de plus. Rien qui autorise à échanger limite et intégrale.",
            "L’erreur classique consiste à fixer un <span class=\"inline-tex\" data-tex=\"\\varepsilon\"></span> qui dépend de <span class=\"inline-tex\" data-tex=\"x\"></span> puis à prétendre avoir montré l’uniformité. Le rang <span class=\"inline-tex\" data-tex=\"N\"></span> doit être commun à tous les points."
          ],
          "formula": "\\forall x\\in I,\\ \\forall \\varepsilon>0,\\ \\exists N_{x,\\varepsilon},\\quad n\\ge N_{x,\\varepsilon} \\Longrightarrow |f_n(x)-f(x)|\\le \\varepsilon",
          "note": "Pour réfuter l’uniformité, cherche une suite <strong>x<sub>n</sub></strong> telle que <strong>|f<sub>n</sub>(x<sub>n</sub>) − f(x<sub>n</sub>)|</strong> ne tende pas vers 0. C’est souvent plus rapide que de calculer un sup."
        },
        {
          "id": "uniforme",
          "kicker": "02 · Le saut de qualité",
          "title": "La norme uniforme comme boussole",
          "paragraphs": [
            "Sur un espace de fonctions bornées, la convergence uniforme n’est autre que la convergence au sens de <span class=\"inline-tex\" data-tex=\"\\lVert f \\rVert_\\infty = \\sup_{x\\in I}|f(x)|\"></span>. Cette lecture linéaire clarifie beaucoup de théorèmes d’échange.",
            "Le théorème d’interversion est alors une conséquence de l’inégalité triangulaire : on contrôle l’écart à la limite uniformément, puis on conclut intégrale par intégrale."
          ],
          "formula": "\\left|\\int_a^b f_n(t)\\,dt - \\int_a^b f(t)\\,dt\\right| \\le (b-a)\\,\\lVert f_n-f\\rVert_\\infty",
          "note": "Sur un segment, convergence uniforme + continuité donne continuité de la limite. Sur un intervalle non borné, il faut un argument supplémentaire."
        },
        {
          "id": "normale",
          "kicker": "03 · La boîte à outils",
          "title": "Convergence normale : l’arme fatale",
          "paragraphs": [
            "La convergence normale est plus forte que la convergence uniforme. Elle a un immense avantage : elle se teste avec des majorations de séries numériques, sans calcul de sup de reste.",
            "Dès que tu reconnais un terme d’une série entière, pense « convergence normale sur tout compact ». C’est presque toujours le bon cadre pour dériver terme à terme."
          ],
          "formula": "\\sum_{n\\ge 0} \\lVert f_n \\rVert_\\infty < +\\infty \\quad\\Longrightarrow\\quad \\sum f_n \\text{ converge normalement}",
          "note": "La réciproque est fausse. Une série peut converger uniformément sans converger normalement ; la série alternée de fonctions est le contre-exemple à garder en tête."
        }
      ],
      "exercise": {
        "prompt": "Étudier la convergence de <span class=\"inline-tex\" data-tex=\"\\sum_{n\\ge 1} f_n\"></span> avec <span class=\"inline-tex\" data-tex=\"f_n(x)=\\frac{x^n}{1+x^n}\"></span> sur <span class=\"inline-tex\" data-tex=\"[0,1[\"></span>.",
        "answer": "Convergence simple, mais pas uniforme."
      }
    },
    {
      "id": "probabilites-discretes",
      "title": "Probabilités & variables aléatoires",
      "tag": "Probabilités",
      "subject": "Maths",
      "level": "MPSI",
      "color": "rose",
      "coverType": "dots",
      "coverEq": "\\mathbb{P}(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}",
      "chaptersCount": 12,
      "duration": "4 h 40",
      "students": "2,1k",
      "rating": 4.7,
      "featured": false,
      "description": "De l’espace probabilisé aux variables aléatoires finies : les bases solides, avec les pièges de rédaction classiques.",
      "formula": "\\mathbb{P}(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}",
      "objectives": [
        "Modéliser proprement un espace probabilisé fini.",
        "Calculer loi, espérance et variance sans oublier les hypothèses.",
        "Utiliser la linéarité de l’espérance avec discernement."
      ],
      "toc": [
        "Espaces probabilisés finis",
        "Conditionnement",
        "Indépendance",
        "Variables aléatoires",
        "Espérance et variance",
        "Lois usuelles"
      ],
      "sections": [
        {
          "id": "modele",
          "kicker": "01 · Le modèle",
          "title": "Nommer l’univers avant de calculer",
          "paragraphs": [
            "Un calcul probabiliste commence par une phrase de modélisation. Quelle expérience ? Quel univers ? Quelle hypothèse d’équiprobabilité ? Sans ces mots, la formule la plus juste devient une réponse incomplète.",
            "Sur un univers fini, une probabilité est une masse totale égale à 1 répartie sur les issues. Le passage aux événements est ensuite entièrement additif."
          ],
          "formula": "\\mathbb{P}\\left(\\bigcup_{i\\in I} A_i\\right) = \\sum_{i\\in I} \\mathbb{P}(A_i) \\quad \\text{si les } A_i \\text{ sont deux à deux incompatibles}",
          "note": "Astuce de rédaction : note <strong>A</strong> l’événement en lettres, puis sa probabilité. Cela évite les phrases floues du type « il y a 2 chances sur 5 ici »."
        },
        {
          "id": "conditionnement",
          "kicker": "02 · L’information",
          "title": "Conditionner, ce n’est pas biaiser",
          "paragraphs": [
            "La probabilité conditionnelle <span class=\"inline-tex\" data-tex=\"\\mathbb{P}(A\\mid B)\"></span> est une probabilité sur le même univers, mais restreinte à l’événement <span class=\"inline-tex\" data-tex=\"B\"></span>. La formule des probabilités totales découpe naturellement un univers en scénarios incompatibles.",
            "Le piège fréquent : oublier que la probabilité conditionnelle change l’espace de référence. Un changement de conditionnement peut transformer un événement rare en événement presque certain."
          ],
          "formula": "\\mathbb{P}(A\\mid B) = \\frac{\\mathbb{P}(A\\cap B)}{\\mathbb{P}(B)}, \\qquad \\mathbb{P}(B)>0",
          "note": "La formule de Bayes se retrouve en trente secondes avec un arbre pondéré. Dessine l’arbre avant de manipuler les formules."
        },
        {
          "id": "variables",
          "kicker": "03 · La loi",
          "title": "Lire une variable aléatoire comme une fonction",
          "paragraphs": [
            "Une variable aléatoire finie est une application de l’univers vers <span class=\"inline-tex\" data-tex=\"\\mathbb{R}\"></span>. Sa loi est l’image de la probabilité : elle regroupe les issues qui donnent la même valeur.",
            "L’espérance est une moyenne pondérée. Sa linéarité ne demande aucune hypothèse d’indépendance, contrairement à la variance d’une somme."
          ],
          "formula": "\\mathbb{E}(X+Y)=\\mathbb{E}(X)+\\mathbb{E}(Y), \\qquad \\mathbb{V}(X+Y)=\\mathbb{V}(X)+\\mathbb{V}(Y)+2\\operatorname{Cov}(X,Y)",
          "note": "L’indépendance sert à factoriser les espérances de produits. Pour une somme, la linéarité suffit toujours."
        }
      ],
      "exercise": {
        "prompt": "Une urne contient <span class=\"inline-tex\" data-tex=\"n\"></span> boules numérotées. On tire sans remise jusqu’à obtenir la boule 1. Calculer l’espérance du rang d’arrêt.",
        "answer": "\\frac{n+1}{2}"
      }
    },
    {
      "id": "electromagnetisme",
      "title": "Électromagnétisme",
      "tag": "Physique",
      "subject": "Physique",
      "level": "MP",
      "color": "butter",
      "coverType": "field",
      "coverEq": "\\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}",
      "chaptersCount": 16,
      "duration": "5 h 50",
      "students": "1,6k",
      "rating": 4.8,
      "featured": true,
      "description": "Maxwell, potentiels et induction : les équations prennent enfin du sens grâce aux schémas et aux cas d’école.",
      "formula": "\\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}",
      "objectives": [
        "Passer d’une carte de champ à une description locale.",
        "Choisir entre potentiel scalaire et vecteur.",
        "Rédiger proprement un problème d’induction."
      ],
      "toc": [
        "Champ et potentiel",
        "Théorème de Gauss",
        "Équations de Maxwell",
        "Induction",
        "Ondes électromagnétiques",
        "Milieux diélectriques"
      ],
      "sections": [
        {
          "id": "gauss",
          "kicker": "01 · Symétries",
          "title": "Gauss commence par un dessin",
          "paragraphs": [
            "Les symétries et invariances déterminent la direction du champ avant tout calcul. Une surface de Gauss correcte épouse ces symétries : sphère pour une distribution sphérique, cylindre pour un fil infini.",
            "Le théorème de Gauss relie le flux à la charge enfermée. Mais la rédaction doit préciser la surface choisie, son orientation et le champ qui la traverse."
          ],
          "formula": "\\oiint_{\\Sigma}\\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\rm int}}{\\varepsilon_0}",
          "note": "Le champ électrique est toujours normal à la surface d’un conducteur en équilibre : c’est souvent le premier argument à poser."
        },
        {
          "id": "maxwell",
          "kicker": "02 · Le cœur",
          "title": "Quatre équations, une histoire",
          "paragraphs": [
            "Les équations de Maxwell disent comment les charges créent le champ et comment les champs s’auto-entretiennent. Le terme de courant de déplacement, souvent oublié, est précisément ce qui rend les ondes possibles.",
            "En régime stationnaire, les équations découplent électricité et magnétisme. Dès que le régime varie, les deux champs deviennent inséparables."
          ],
          "formula": "\\nabla\\times\\vec{B} = \\mu_0\\vec{j} + \\mu_0\\varepsilon_0\\frac{\\partial \\vec{E}}{\\partial t}",
          "note": "Pour un écran de concours, commence par indiquer le référentiel, le régime et les approximations. Une équation hors contexte ne vaut que la moitié des points."
        },
        {
          "id": "induction",
          "kicker": "03 · Le mouvement",
          "title": "L’induction, ou la variation comme moteur",
          "paragraphs": [
            "La force électromotrice induite mesure le flux qui varie. Le signe n’est jamais décoratif : il traduit la loi de Lenz, donc l’opposition à la cause qui a produit le courant.",
            "Un bon raisonnement caractérise d’abord le sens du champ inducteur, puis le sens du flux, enfin le sens du courant induit. Le calcul vient après."
          ],
          "formula": "e = -\\frac{d\\Phi}{dt}",
          "note": "Deux causes possibles de variation du flux : la surface ou le champ. Pense à traiter les deux, même si l’énoncé semble n’en désigner qu’une."
        }
      ],
      "exercise": {
        "prompt": "Une tige conductrice de longueur <span class=\"inline-tex\" data-tex=\"\\ell\"></span> tourne à vitesse angulaire <span class=\"inline-tex\" data-tex=\"\\omega\"></span> dans un champ uniforme <span class=\"inline-tex\" data-tex=\"\\vec B\"></span>. Calculer la fem induite aux bornes de la tige.",
        "answer": "\\frac{1}{2}B\\omega\\ell^2"
      }
    },
    {
      "id": "mecanique-quantique",
      "title": "Mécanique quantique",
      "tag": "Physique",
      "subject": "Physique",
      "level": "MP",
      "color": "lilac",
      "coverType": "wave",
      "coverEq": "i\\hbar\\,\\partial_t\\psi = \\hat H\\psi",
      "chaptersCount": 10,
      "duration": "4 h 15",
      "students": "980",
      "rating": 4.9,
      "featured": false,
      "description": "Fonction d’onde, superposition et puits de potentiel : une introduction rigoureuse, sans détour métaphysique.",
      "formula": "i\\hbar\\,\\partial_t\\psi = \\hat H\\psi",
      "objectives": [
        "Relier amplitude et probabilité de présence.",
        "Résoudre l’équation de Schrödinger dans les cas 1D usuels.",
        "Interpréter un spectre quantifié sans réciter."
      ],
      "toc": [
        "Fonction d’onde",
        "Équation de Schrödinger",
        "Marche et barrière",
        "Puits infini",
        "Oscillateur harmonique",
        "Effet tunnel"
      ],
      "sections": [
        {
          "id": "onde",
          "kicker": "01 · Le vocabulaire",
          "title": "Une amplitude, pas une trajectoire",
          "paragraphs": [
            "En mécanique quantique, l’état d’une particule est décrit par une fonction d’onde. Son module au carré donne une densité de probabilité de présence. Cette lecture probabiliste est au cœur de l’interprétation de Born.",
            "La fonction d’onde doit être normalisable et remplir les conditions de raccordement imposées par le potentiel. Les conditions aux limites sont donc les véritables guides de calcul."
          ],
          "formula": "\\int_{\\mathbb{R}} |\\psi(x,t)|^2\\,dx = 1, \\qquad dP = |\\psi(x,t)|^2\\,dx",
          "note": "Une fonction d’onde n’est pas une onde matérielle. Ce que l’on suit, c’est une amplitude de probabilité, pas une trajectoire déterministe."
        },
        {
          "id": "schrodinger",
          "kicker": "02 · Le moteur",
          "title": "Schrödinger, version stationnaire",
          "paragraphs": [
            "Pour un potentiel indépendant du temps, on cherche des solutions séparables. L’équation de Schrödinger stationnaire devient une équation différentielle en espace, avec l’énergie comme paramètre.",
            "Les solutions acceptables imposent des conditions de continuité. C’est précisément ce qui fait apparaître des niveaux d’énergie discrets dans un puits."
          ],
          "formula": "-\\frac{\\hbar^2}{2m}\\frac{d^2\\varphi}{dx^2} + V(x)\\varphi = E\\varphi",
          "note": "Pense toujours à vérifier la continuité de ψ et de ψ′ aux interfaces, sauf lorsque le potentiel présente un pic de Dirac."
        },
        {
          "id": "puits",
          "kicker": "03 · Le puits",
          "title": "Le puits infini, laboratoire minimal",
          "paragraphs": [
            "Le puits infini est le problème à connaître par cœur. Les modes propres sont des sinus, quantifiés par un entier. L’énergie minimale n’est jamais nulle : c’est le prix de la localisation.",
            "Ce modèle sert de base pour comprendre la quantification des niveaux dans les systèmes plus réalistes. Il ne faut pas le traiter comme une simple formule à réciter."
          ],
          "formula": "E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}, \\qquad \\varphi_n(x)=\\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)",
          "note": "L’énergie de l’état fondamental pour n = 1 n’est pas une offset arbitraire : elle est conséquence des conditions aux limites."
        }
      ],
      "exercise": {
        "prompt": "Une particule traverse une barrière de potentiel de hauteur <span class=\"inline-tex\" data-tex=\"V_0 > E\"></span>. Sans résoudre l’équation, expliquer pourquoi le coefficient de transmission n’est pas strictement nul.",
        "answer": "La fonction d’onde décroît exponentiellement mais reste non nulle de l’autre côté : effet tunnel."
      }
    },
    {
      "id": "thermodynamique",
      "title": "Thermodynamique",
      "tag": "Physique",
      "subject": "Physique",
      "level": "MPSI",
      "color": "peach",
      "coverType": "thermo",
      "coverEq": "dU = \\delta Q + \\delta W",
      "chaptersCount": 13,
      "duration": "4 h 55",
      "students": "1,7k",
      "rating": 4.6,
      "featured": false,
      "description": "Premier et second principe, transformations et machines thermiques : les bilans sans les erreurs de signe.",
      "formula": "dU = \\delta Q + \\delta W",
      "objectives": [
        "Choisir un système et un bilan correctement.",
        "Distinguer une variable d’état d’une grandeur de transfert.",
        "Utiliser l’entropie pour caractériser une évolution."
      ],
      "toc": [
        "Le système thermodynamique",
        "Premier principe",
        "Second principe",
        "Transformations usuelles",
        "Machines thermiques",
        "Changements d’état"
      ],
      "sections": [
        {
          "id": "systeme",
          "kicker": "01 · Le cadre",
          "title": "Un bon bilan commence par un bon système",
          "paragraphs": [
            "Avant toute équation, délimite le système, précise le référentiel, et identifie les échanges. Une erreur de signe est presque toujours une erreur de système ou de convention.",
            "La thermodynamique manipulate des variables d’état et des grandeurs de transfert. Une variation de U s’écrit dU ; une quantité de chaleur reçue s’écrit δQ. Mélanger les deux notations, c’est mélanger deux natures."
          ],
          "formula": "dU = \\delta Q + \\delta W",
          "note": "Convention reçue : δQ et δW sont algébriques. Un transfert entrant est positif, un transfert sortant est négatif. Écris cette convention en tête de copie."
        },
        {
          "id": "entropie",
          "kicker": "02 · L’irréversibilité",
          "title": "L’entropie, juge des transformations",
          "paragraphs": [
            "L’entropie d’un système isolé ne diminue jamais. Pour un système non isolé, on distingue l’entropie échangée, réversible, et l’entropie créée, positive ou nulle.",
            "C’est cette entropie créée qui quantifie l’irréversibilité. Une transformation réversible est une limite idéale, jamais une hypothèse gratuite."
          ],
          "formula": "\\Delta S = S_{\\rm échangée} + S_{\\rm créée}, \\qquad S_{\\rm créée}\\ge 0",
          "note": "Pour un cycle, l’entropie d’un système revient à sa valeur initiale. Ce n’est pas le cas de l’entropie de l’univers, qui ne fait qu’augmenter."
        },
        {
          "id": "machines",
          "kicker": "03 · Les machines",
          "title": "Carnot : le rendement limite",
          "paragraphs": [
            "Une machine thermique convertit de la chaleur en travail. Le moteur de Carnot, entièrement réversible, donne le meilleur rendement possible entre deux sources de températures fixées.",
            "Aucune machine réelle ne peut dépasser ce rendement. Ce résultat n’est pas une recette technologique, mais une conséquence directe du second principe."
          ],
          "formula": "\\eta_{\\rm Carnot} = 1 - \\frac{T_{\\rm froid}}{T_{\\rm chaud}}",
          "note": "Attention aux températures : les rendements thermodynamiques utilisent toujours des kelvins, jamais des degrés Celsius."
        }
      ],
      "exercise": {
        "prompt": "Une mole de gaz parfait subit une détente isotherme réversible de <span class=\"inline-tex\" data-tex=\"V_1\"></span> à <span class=\"inline-tex\" data-tex=\"V_2\"></span>. Calculer le travail reçu par le gaz.",
        "answer": "W = -RT\\ln\\left(\\frac{V_2}{V_1}\\right)"
      }
    },
    {
      "id": "algorithmique-complexite",
      "title": "Algorithmique & complexité",
      "tag": "Informatique",
      "subject": "Informatique",
      "level": "MP",
      "color": "mint",
      "coverType": "code",
      "coverEq": "O(n\\log n)",
      "chaptersCount": 11,
      "duration": "3 h 40",
      "students": "1,2k",
      "rating": 4.8,
      "featured": true,
      "description": "Diviser pour régner, structures de données et preuves de correction : le bagage informatique de l’écrit et de l’oral.",
      "formula": "T(n)=2T(n/2)+O(n)",
      "objectives": [
        "Mesurer une complexité en fonction de la taille d’entrée.",
        "Prouver la correction d’un algorithme par invariant.",
        "Choisir la bonne structure de données selon la complexité visée."
      ],
      "toc": [
        "Complexité asymptotique",
        "Preuves par invariant",
        "Diviser pour régner",
        "Structures de données",
        "Graphes",
        "Algorithmes gloutons"
      ],
      "sections": [
        {
          "id": "complexite",
          "kicker": "01 · Mesurer",
          "title": "La complexité n’est pas un temps d’exécution",
          "paragraphs": [
            "La complexité décrit l’évolution du coût lorsque la taille de l’entrée grandit. Elle demande de choisir une unité : nombre de comparaisons, d’affectations, d’opérations élémentaires. Cette unité doit être annoncée.",
            "On distingue le pire cas, le cas moyen et le meilleur cas. Pour un concours, le pire cas est la convention par défaut, sauf indication contraire de l’énoncé."
          ],
          "formula": "T(n) = 3n^2 + 5n + 7 = O(n^2)",
          "note": "Les constantes disparaissent dans le O, mais elles peuvent compter dans la vraie vie. Ne confonds pas une amélioration asymptotique avec une optimisation pertinente sur toutes les tailles."
        },
        {
          "id": "invariant",
          "kicker": "02 · Prouver",
          "title": "Un invariant pour verrouiller la boucle",
          "paragraphs": [
            "Un invariant de boucle est une propriété vraie avant la boucle, préservée à chaque itération, et utile à la sortie. Il transforme une intuition en preuve.",
            "La terminaison se prouve séparément, avec une quantité positive qui décroît à chaque itération. Correction partielle et terminaison forment deux obligations distinctes."
          ],
          "formula": "\\text{Invariant} \\land \\text{condition d’arrêt} \\Longrightarrow \\text{propriété de sortie}",
          "note": "La majoration avec un variant est un classique de l’oral : décris-le explicitement, puis justifie qu’il est borné inférieurement."
        },
        {
          "id": "divide",
          "kicker": "03 · Découper",
          "title": "Diviser pour régner, sans récursion infinie",
          "paragraphs": [
            "Un algorithme diviser-pour-régner se reconnaît à trois étapes : diviser, résoudre récursivement, recombiner. La complexité émerge de l’équation de récurrence, pas du nombre de lignes de code.",
            "Le tri fusion en est l’exemple canonique : division en deux, tri des moitiés, fusion linéaire. Son coût total est en n log n."
          ],
          "formula": "T(n)=2T\\!\\left(\\frac{n}{2}\\right)+O(n)=\\Theta(n\\log n)",
          "note": "Pour appliquer le master theorem, identifie le coût de recombinaison. Une fusion en O(n) n’est pas la même chose qu’une fusion en O(n²)."
        }
      ],
      "exercise": {
        "prompt": "Soit un tableau trié. Écrire une recherche dichotomique itérative et justifier sa complexité en <span class=\"inline-tex\" data-tex=\"O(\\log n)\"></span>.",
        "answer": "Chaque itération divise par deux la taille de l’intervalle de recherche."
      }
    },
    {
      "id": "python-prepa",
      "title": "Python pour la prépa",
      "tag": "Python",
      "subject": "Informatique",
      "level": "MPSI",
      "color": "sky",
      "coverType": "terminal",
      "coverEq": "\\texttt{def f(x): return x ** 2}",
      "chaptersCount": 9,
      "duration": "3 h 00",
      "students": "1,5k",
      "rating": 4.7,
      "featured": false,
      "description": "Listes, dictionnaires, classes et complexité : écrire du code propre et lisible le jour du concours.",
      "formula": "\\texttt{def f(x): return x ** 2}",
      "objectives": [
        "Choisir la structure Python adaptée.",
        "Écrire une fonction documentée et testable.",
        "Comprendre le coût réel des opérations courantes."
      ],
      "toc": [
        "Syntaxe essentielle",
        "Listes et compréhensions",
        "Dictionnaires",
        "Classes et objets",
        "Récursivité",
        "Bonnes pratiques"
      ],
      "sections": [
        {
          "id": "structures",
          "kicker": "01 · Les bases",
          "title": "Penser en structures, pas en boucles",
          "paragraphs": [
            "Le choix d’une structure de données est souvent plus déterminant que la micro-optimisation d’une boucle. Une liste convient à un parcours ordonné, un dictionnaire à une recherche par clé, un ensemble à un test d’appartenance.",
            "Python ne rend pas impossible le calcul de complexité : il le déplace. Une recherche dans une liste est linéaire, une recherche dans un dictionnaire est en moyenne constante."
          ],
          "formula": "T_{liste}(n)=O(n) \\qquad T_{dict}(n)=O(1) \\text{ en moyenne}",
          "note": "Connais tes coûts : un `in` sur une liste est O(n), un `in` sur un set est O(1) en moyenne. Cette différence suffit souvent à passer un test de performance."
        },
        {
          "id": "propre",
          "kicker": "02 · Écrire",
          "title": "Un code lisible est un code qui rapporte",
          "paragraphs": [
            "Nommer les variables, découper les responsabilités, documenter les hypothèses : ces habitudes font gagner des points à l’oral. Le correcteur doit pouvoir suivre l’intention sans exécuter mentalement tout le programme.",
            "En prépa, on privilégie la clarté. Un code de vingt lignes compréhensible vaut mieux qu’un code de huit lignes illisible, surtout lorsqu’il faut le corriger au tableau."
          ],
          "formula": "\\texttt{def est\\_pair(n):\\n    return n \\% 2 == 0}",
          "note": "Évite les effets de bord dans une fonction de calcul. Une fonction qui modifie son argument doit le dire dans son nom ou sa documentation."
        },
        {
          "id": "recursivite",
          "kicker": "03 · La profondeur",
          "title": "Récursivité : élégante, mais bornée",
          "paragraphs": [
            "Une fonction récursive se lit souvent mieux qu’une boucle. Mais chaque appel consume de la pile d’exécution. Une récursion profonde peut dépasser les limites de Python.",
            "La version itérative n’est pas toujours meilleure, mais elle évite ce risque. À l’écrit, on privilégie la version la plus lisible qui respecte les contraintes de taille."
          ],
          "formula": "\\texttt{sys.getrecursionlimit()} \\approx 1000",
          "note": "Si une récursion peut dépasser la profondeur autorisée, transforme-la en boucle avec une pile explicite, ou utilise la mémoïsation si les sous-problèmes se répètent."
        }
      ],
      "exercise": {
        "prompt": "Écrire une fonction qui renvoie le plus long sous-tableau contigu dont la somme est nulle. Complexité attendue : <span class=\"inline-tex\" data-tex=\"O(n)\"></span>.",
        "answer": "Accumuler les sommes préfixes dans un dictionnaire."
      }
    },
    {
      "id": "topologie-evn",
      "title": "Topologie & espaces vectoriels normés",
      "tag": "Analyse",
      "subject": "Maths",
      "level": "MP",
      "color": "ink",
      "coverType": "norm",
      "coverEq": "\\lVert x+y\\rVert \\le \\lVert x\\rVert + \\lVert y\\rVert",
      "chaptersCount": 15,
      "duration": "6 h 50",
      "students": "840",
      "rating": 4.9,
      "featured": false,
      "description": "Normes, compacité et complétude : le langage qui rend l’analyse en dimension infinie contrôlable.",
      "formula": "\\lVert x+y\\rVert \\le \\lVert x\\rVert + \\lVert y\\rVert",
      "objectives": [
        "Manipuler les normes et les distances sans confusion.",
        "Identifier et utiliser la compacité.",
        "Comprendre la complétude comme une propriété de Cauchy."
      ],
      "toc": [
        "Normes et distances",
        "Ouverts et fermés",
        "Suites et adhérence",
        "Compacité",
        "Complétude",
        "Théorèmes de point fixe"
      ],
      "sections": [
        {
          "id": "normes",
          "kicker": "01 · Mesurer",
          "title": "Toutes les normes ne se valent pas",
          "paragraphs": [
            "En dimension finie, toutes les normes sont équivalentes. En dimension infinie, ce n’est plus vrai, et les phénomènes topologiques deviennent beaucoup plus riches. C’est là que la prépa bascule vers l’analyse fonctionnelle.",
            "Une norme doit satisfaire trois axiomes : positivité définie, homogénéité et inégalité triangulaire. Vérifier ces axiomes est un classique d’oral."
          ],
          "formula": "\\lVert \\lambda x \\rVert = |\\lambda|\\,\\lVert x\\rVert",
          "note": "L’équivalence des normes n’est pas l’égalité des normes. Elle dit seulement que les notions de convergence et de continuité sont les mêmes."
        },
        {
          "id": "compacite",
          "kicker": "02 · Contrôler",
          "title": "Être compact, c’est être borné et complet",
          "paragraphs": [
            "En dimension finie, compact équivaut à fermé borné (Bolzano–Weierstrass). En dimension infinie, cette équivalence tombe : la boule unité fermée d’un espace normé n’est jamais compacte sauf en dimension finie.",
            "La compacité est une arme d’existence : une fonction continue sur un compact atteint ses bornes, une suite d’un compact admet une sous-suite convergente. C’est souvent le chaînon manquant d’une preuve."
          ],
          "formula": "K \\text{ compact},\\ f \\in \\mathcal{C}(K,\\mathbb{R}) \\Longrightarrow f \\text{ est bornée et atteint ses bornes}",
          "note": "Garde en tête le théorème de Riesz : c’est lui qui explique pourquoi la dimension infinie change tout. Un énoncé de compacité doit toujours préciser l’espace ambiant."
        },
        {
          "id": "complete",
          "kicker": "03 · Converger",
          "title": "Complet, ou l’assurance de converger",
          "paragraphs": [
            "Un espace complet garantit que toute suite de Cauchy converge. On peut alors montrer l’existence d’une limite sans deviner sa valeur à l’avance. C’est le cœur des théorèmes de point fixe.",
            "L’incomplétude classique de <span class=\"inline-tex\" data-tex=\"\\mathbb{Q}\"></span> montre que la complétude n’est pas une évidence : elle dépend du corps et de la distance choisis."
          ],
          "formula": "\\text{Toute suite de Cauchy converge} \\iff (E,d) \\text{ est complet}",
          "note": "Pour appliquer Banach, il te faut une application contractante d’un espace complet dans lui-même. L’hypothèse de contraction stricte, avec un coefficient <strong>k &lt; 1</strong>, est indispensable."
        }
      ],
      "exercise": {
        "prompt": "Montrer que dans un espace normé, toute suite convergente est de Cauchy. La réciproque est-elle vraie ?",
        "answer": "Vrai : utiliser l’inégalité triangulaire. Non : Q n’est pas complet."
      }
    },
    {
      "id": "algorithmique-c-mp2i",
      "title": "Algorithmique & C en MP2I",
      "tag": "Algorithmique",
      "subject": "Informatique",
      "level": "MP2I",
      "color": "lilac",
      "coverType": "terminal",
      "coverEq": "T(n)=2T(n/2)+O(n)",
      "chaptersCount": 12,
      "duration": "5 h 40",
      "students": "1,1k",
      "rating": 4.8,
      "progress": 0,
      "featured": true,
      "description": "Pointeurs, récursivité, complexité et structures de données : le socle d’info de MP2I, du premier programme C aux algorithmes de concours.",
      "formula": "T(n)=2T(n/2)+O(n)",
      "objectives": [
        "Lire et écrire un programme C sans confondre valeur, adresse et tableau.",
        "Prouver la correction et la terminaison d’une fonction récursive.",
        "Reconnaître un algorithme diviser pour régner et calculer son coût."
      ],
      "toc": [
        "Pointeurs et mémoire",
        "Tableaux, chaînes et passage de paramètres",
        "Récursivité et pile d’appels",
        "Complexité et notation asymptotique",
        "Diviser pour régner",
        "Structures de données élémentaires"
      ],
      "sections": [
        {
          "id": "pointeurs",
          "kicker": "01 · Mémoire",
          "title": "Un pointeur n’est pas une valeur",
          "paragraphs": [
            "Un pointeur stocke une adresse. En C, <span class=\"inline-tex\" data-tex=\"int *p\"></span> déclare une variable qui contient l’adresse d’un <span class=\"inline-tex\" data-tex=\"int\"></span>. L’étoile a deux rôles : dans une déclaration, elle construit le type pointeur ; dans une expression, elle déréférence.",
            "Le tableau est un cas particulier : <span class=\"inline-tex\" data-tex=\"T[i]\"></span> est défini comme <span class=\"inline-tex\" data-tex=\"*(T+i)\"></span>. Cette équivalence explique pourquoi un tableau passé à une fonction devient un pointeur vers son premier élément, et pourquoi sa taille n’est plus connue dans la fonction."
          ],
          "formula": "*(T+i) \\equiv T[i]",
          "note": "Toujours vérifier la durée de vie : un pointeur vers une variable locale devient invalide dès que la fonction retourne."
        },
        {
          "id": "recursivite",
          "kicker": "02 · Preuve",
          "title": "Récursivité : prouver avant de coder",
          "paragraphs": [
            "Une fonction récursive doit avoir un cas de base et un appel sur un sous-problème strictement plus petit. La correction se prouve par récurrence, la terminaison par une mesure entière positive qui décroît.",
            "La pile d’appels matérialise les appels en attente. Une récursion trop profonde provoque un débordement de pile ; la version itérative n’est pas toujours possible, mais elle est souvent préférable pour les boucles linéaires."
          ],
          "formula": "T(n)=T(n-1)+O(1)\\Rightarrow T(n)=O(n)",
          "note": "Un cas de base mal choisi peut être correct sur les tests et faux sur les bords. Teste toujours n = 0, n = 1 et un cas négatif."
        },
        {
          "id": "diviser",
          "kicker": "03 · Méthode",
          "title": "Diviser pour régner",
          "paragraphs": [
            "Le tri fusion sépare le tableau en deux, trie chaque moitié, puis fusionne en temps linéaire. Le coût obéit à <span class=\"inline-tex\" data-tex=\"T(n)=2T(n/2)+O(n)\"></span>, dont la solution est <span class=\"inline-tex\" data-tex=\"O(n\\log n)\"></span>.",
            "Le théorème maître donne le coût dès que le découpage est régulier. Savoir l’énoncer et l’appliquer évite de refaire l’arbre de récursion à chaque exercice."
          ],
          "formula": "T(n)=aT(n/b)+O(n^d)",
          "note": "La fusion doit être stable si on veut préserver l’ordre des éléments égaux. C’est souvent demandé à l’oral."
        }
      ],
      "exercise": {
        "prompt": "Écrire une fonction C qui fusionne deux tableaux triés en un troisième tableau trié, sans utiliser de tri auxiliaire. Donner sa complexité.",
        "answer": "Fusion en O(n+m) temps et O(n+m) espace."
      }
    },
    {
      "id": "optique-geometrique-mp2i",
      "title": "Optique géométrique : images et instruments",
      "tag": "Optique",
      "subject": "Physique",
      "level": "MP2I",
      "color": "sky",
      "coverType": "wave",
      "coverEq": "\\frac{1}{\\overline{SA'}}-\\frac{1}{\\overline{SA}}=\\frac{1}{f'}",
      "chaptersCount": 9,
      "duration": "4 h 30",
      "students": "860",
      "rating": 4.7,
      "progress": 0,
      "featured": false,
      "description": "Lentilles minces, stigmatisme et instruments : construire une image juste avant de sortir la formule.",
      "formula": "\\frac{1}{\\overline{SA'}}-\\frac{1}{\\overline{SA}}=\\frac{1}{f'}",
      "objectives": [
        "Distinguer foyer objet, foyer image et distance focale.",
        "Construire une image par une lentille mince convergente ou divergente.",
        "Appliquer la relation de conjugaison avec les bonnes conventions de signe."
      ],
      "toc": [
        "Lois de Snell-Descartes",
        "Lentilles minces",
        "Relation de conjugaison",
        "Grandissement",
        "Instruments d’optique",
        "Aberrations et limites du modèle"
      ],
      "sections": [
        {
          "id": "lois",
          "kicker": "01 · Le socle",
          "title": "Les lois de Descartes, sans confusion",
          "paragraphs": [
            "À l’interface entre deux milieux d’indices <span class=\"inline-tex\" data-tex=\"n_1\"></span> et <span class=\"inline-tex\" data-tex=\"n_2\"></span>, le rayon réfracté vérifie <span class=\"inline-tex\" data-tex=\"n_1\\sin i_1=n_2\\sin i_2\"></span>. L’angle est mesuré par rapport à la normale, pas par rapport à la surface.",
            "La réflexion totale n’existe que du milieu le plus réfringent vers le moins réfringent. Chercher l’angle limite avant de conclure évite les discussions interminables."
          ],
          "formula": "n_1\\sin i_1=n_2\\sin i_2",
          "note": "Un schéma avec la normale, l’angle et le sens de propagation vaut mieux qu’une formule récitée."
        },
        {
          "id": "lentilles",
          "kicker": "02 · L’image",
          "title": "Construire avant de calculer",
          "paragraphs": [
            "Pour une lentille mince convergente, trois rayons suffisent : parallèle à l’axe puis passant par le foyer image, passant par le centre optique sans déviation, et passant par le foyer objet puis parallèle à l’axe.",
            "La relation de conjugaison donne la position de l’image, le grandissement donne sa taille et son orientation. Les grandeurs sont algébriques : un signe négatif n’est pas une erreur, c’est une information."
          ],
          "formula": "\\gamma=\\frac{\\overline{A'B'}}{\\overline{AB}}=\\frac{\\overline{SA'}}{\\overline{SA}}",
          "note": "Une image réelle se forme après la lentille et peut être projetée sur un écran ; une image virtuelle se forme avant."
        },
        {
          "id": "instruments",
          "kicker": "03 · Application",
          "title": "Lunette, microscope, grossissement",
          "paragraphs": [
            "Une lunette afocale associe un objectif et un oculaire dont les foyers coïncident. Le grossissement compare les angles sous lesquels on voit l’image et l’objet.",
            "Le microscope travaille avec un objet proche de l’objectif et une image intermédiaire agrandie. Dans les deux cas, le cercle oculaire indique où placer l’œil pour capter toute la lumière."
          ],
          "formula": "G=\\frac{\\alpha'}{\\alpha}=-\\frac{f'_1}{f'_2}",
          "note": "Le grossissement n’est pas un agrandissement : il compare des angles, pas des longueurs."
        }
      ],
      "exercise": {
        "prompt": "Un objet réel est placé à 30 cm d’une lentille convergente de focale 10 cm. Déterminer la position et le grandissement de l’image.",
        "answer": "Image réelle à 15 cm après la lentille, grandissement −1/2."
      }
    },
    {
      "id": "cinetique-chimique-pcsi",
      "title": "Cinétique chimique : ordre et vitesse",
      "tag": "Chimie",
      "subject": "Physique",
      "level": "PCSI",
      "color": "peach",
      "coverType": "thermo",
      "coverEq": "v=k[A]^p[B]^q",
      "chaptersCount": 8,
      "duration": "3 h 50",
      "students": "940",
      "rating": 4.6,
      "progress": 0,
      "featured": false,
      "description": "Loi de vitesse, ordres partiels, temps de demi-réaction et loi d’Arrhenius : la cinétique sans recettes.",
      "formula": "v=k[A]^p[B]^q",
      "objectives": [
        "Définir la vitesse de disparition et la vitesse de réaction.",
        "Déterminer un ordre partiel à partir de données expérimentales.",
        "Utiliser la loi d’Arrhenius pour discuter l’effet de la température."
      ],
      "toc": [
        "Vitesse de réaction",
        "Ordres partiels",
        "Lois de vitesse intégrées",
        "Temps de demi-réaction",
        "Loi d’Arrhenius",
        "Mécanismes et étape cinétiquement déterminante"
      ],
      "sections": [
        {
          "id": "vitesse",
          "kicker": "01 · Définir",
          "title": "Une vitesse, plusieurs écritures",
          "paragraphs": [
            "Pour une réaction <span class=\"inline-tex\" data-tex=\"aA+bB\\to cC+dD\"></span>, la vitesse de réaction s’écrit <span class=\"inline-tex\" data-tex=\"v=-\\frac{1}{a}\\frac{d[A]}{dt}\"></span>. Les vitesses de disparition et de formation sont proportionnelles aux coefficients stœchiométriques.",
            "La vitesse est toujours positive. Le signe moins devant les réactifs compense la décroissance de leur concentration ; il ne se met pas devant les produits."
          ],
          "formula": "v=-\\frac{1}{a}\\frac{d[A]}{dt}=-\\frac{1}{b}\\frac{d[B]}{dt}=\\frac{1}{c}\\frac{d[C]}{dt}",
          "note": "Toujours préciser l’unité : mol·L⁻¹·s⁻¹ pour une vitesse volumique."
        },
        {
          "id": "ordres",
          "kicker": "02 · Mesurer",
          "title": "Les ordres ne se devinent pas",
          "paragraphs": [
            "La loi de vitesse empirique <span class=\"inline-tex\" data-tex=\"v=k[A]^p[B]^q\"></span> définit les ordres partiels p et q. Ils ne sont pas nécessairement égaux aux coefficients stœchiométriques : seul le mécanisme permet de les relier.",
            "On les détermine par la méthode des vitesses initiales, par la méthode intégrale ou par dégénérescence de l’ordre. Chaque méthode a ses hypothèses, qu’il faut énoncer."
          ],
          "formula": "v=k[A]^p[B]^q",
          "note": "Si l’ordre global vaut 1, la concentration suit une exponentielle décroissante ; si l’ordre vaut 2, elle suit une hyperbole."
        },
        {
          "id": "arrhenius",
          "kicker": "03 · Température",
          "title": "Arrhenius et l’énergie d’activation",
          "paragraphs": [
            "La constante de vitesse dépend de la température selon <span class=\"inline-tex\" data-tex=\"k(T)=A e^{-E_a/(RT)}\"></span>. Une énergie d’activation élevée signifie une forte sensibilité à la température.",
            "Le graphe de <span class=\"inline-tex\" data-tex=\"\\ln k\"></span> en fonction de <span class=\"inline-tex\" data-tex=\"1/T\"></span> est une droite de pente <span class=\"inline-tex\" data-tex=\"-E_a/R\"></span>. C’est la manière la plus robuste de vérifier la loi sur des données expérimentales."
          ],
          "formula": "\\ln k=\\ln A-\\frac{E_a}{RT}",
          "note": "Une réaction très exothermique n’est pas forcément rapide : thermodynamique et cinétique sont deux questions différentes."
        }
      ],
      "exercise": {
        "prompt": "On mesure la concentration d’un réactif A au cours du temps et on trouve que le graphe de ln[A] est une droite de pente −0,02 s⁻¹. Déterminer l’ordre de la réaction et le temps de demi-réaction.",
        "answer": "Ordre 1, t₁/₂ = ln2 / 0,02 ≈ 34,7 s."
      }
    },
    {
      "id": "oscillateurs-mecaniques-pcsi",
      "title": "Oscillateurs mécaniques amortis",
      "tag": "Mécanique",
      "subject": "Physique",
      "level": "PCSI",
      "color": "butter",
      "coverType": "wave",
      "coverEq": "\\ddot{x}+2\\lambda\\dot{x}+\\omega_0^2x=0",
      "chaptersCount": 7,
      "duration": "3 h 30",
      "students": "1,2k",
      "rating": 4.7,
      "progress": 0,
      "featured": true,
      "description": "Régime libre, amortissement et résonance : le même second ordre derrière le pendule, le ressort et le circuit RLC.",
      "formula": "\\ddot{x}+2\\lambda\\dot{x}+\\omega_0^2x=0",
      "objectives": [
        "Mettre une équation différentielle sous forme canonique.",
        "Distinguer régimes pseudo-périodique, critique et apériodique.",
        "Interpréter une résonance et son facteur de qualité."
      ],
      "toc": [
        "Oscillateur harmonique",
        "Forme canonique",
        "Amortissement",
        "Régimes transitoires",
        "Résonance",
        "Analogie électrique"
      ],
      "sections": [
        {
          "id": "harmonique",
          "kicker": "01 · Le modèle",
          "title": "Le second ordre, langage commun",
          "paragraphs": [
            "Un oscillateur harmonique non amorti vérifie <span class=\"inline-tex\" data-tex=\"\\ddot{x}+\\omega_0^2x=0\"></span>. Sa solution est une combinaison de cosinus et de sinus de pulsation <span class=\"inline-tex\" data-tex=\"\\omega_0\"></span>.",
            "Dès qu’un frottement fluide intervient, un terme en <span class=\"inline-tex\" data-tex=\"\\dot{x}\"></span> apparaît. La forme canonique <span class=\"inline-tex\" data-tex=\"\\ddot{x}+2\\lambda\\dot{x}+\\omega_0^2x=0\"></span> permet de comparer tous les oscillateurs."
          ],
          "formula": "x(t)=A\\cos(\\omega_0t+\\varphi)",
          "note": "La pulsation propre ne dépend pas de l’amplitude dans le modèle linéaire. C’est une hypothèse à vérifier."
        },
        {
          "id": "amortissement",
          "kicker": "02 · Régimes",
          "title": "Trois régimes, un discriminant",
          "paragraphs": [
            "Le discriminant de l’équation caractéristique sépare trois régimes : pseudo-périodique si <span class=\"inline-tex\" data-tex=\"\\lambda<\\omega_0\"></span>, critique si <span class=\"inline-tex\" data-tex=\"\\lambda=\\omega_0\"></span>, apériodique si <span class=\"inline-tex\" data-tex=\"\\lambda>\\omega_0\"></span>.",
            "Le régime critique est le retour à l’équilibre le plus rapide sans dépassement. C’est pourquoi il est recherché dans de nombreux systèmes mécaniques."
          ],
          "formula": "r^2+2\\lambda r+\\omega_0^2=0",
          "note": "Le facteur de qualité vaut Q = ω₀/(2λ). Plus Q est grand, plus l’oscillateur est peu amorti."
        },
        {
          "id": "resonance",
          "kicker": "03 · Forçage",
          "title": "Résonance et bande passante",
          "paragraphs": [
            "Sous excitation sinusoïdale, l’amplitude de la réponse passe par un maximum à une pulsation voisine de <span class=\"inline-tex\" data-tex=\"\\omega_0\"></span> lorsque l’amortissement est faible. C’est la résonance.",
            "La bande passante à −3 dB mesure la sélectivité. Un facteur de qualité élevé donne un pic étroit, donc un système sélectif mais fragile."
          ],
          "formula": "\\omega_r=\\omega_0\\sqrt{1-2\\left(\\frac{\\lambda}{\\omega_0}\\right)^2}",
          "note": "À la résonance, la réponse n’est pas nécessairement en phase avec l’excitation : le déphasage dépend de la pulsation."
        }
      ],
      "exercise": {
        "prompt": "Un pendule simple de longueur 1 m est lâché sans vitesse initiale avec un angle de 5°. Calculer sa pulsation propre et sa période dans l’approximation des petits angles.",
        "answer": "ω₀ = √(g/L) ≈ 3,13 rad·s⁻¹, T ≈ 2,0 s."
      }
    },
    {
      "id": "graphes-algorithmes-mpi",
      "title": "Graphes & algorithmes",
      "tag": "Graphes",
      "subject": "Informatique",
      "level": "MPI",
      "color": "mint",
      "coverType": "graph",
      "coverEq": "d(s,v)=\\min_{u\\to v}\\left(d(s,u)+w(u,v)\\right)",
      "chaptersCount": 11,
      "duration": "5 h 10",
      "students": "780",
      "rating": 4.9,
      "progress": 0,
      "featured": true,
      "description": "Représentations, parcours, plus courts chemins et arbres couvrants : les graphes de MPI, avec les preuves qui vont avec.",
      "formula": "d(s,v)=\\min_{u\\to v}\\left(d(s,u)+w(u,v)\\right)",
      "objectives": [
        "Choisir entre matrice d’adjacence et listes d’adjacence.",
        "Écrire BFS et DFS sans récursion inutile.",
        "Justifier la correction de Dijkstra et sa complexité."
      ],
      "toc": [
        "Vocabulaire et représentations",
        "Parcours en largeur",
        "Parcours en profondeur",
        "Connexité et composantes",
        "Plus courts chemins",
        "Arbres couvrants"
      ],
      "sections": [
        {
          "id": "representations",
          "kicker": "01 · Modèle",
          "title": "Un graphe, deux structures",
          "paragraphs": [
            "La matrice d’adjacence teste l’existence d’une arête en <span class=\"inline-tex\" data-tex=\"O(1)\"></span> mais occupe <span class=\"inline-tex\" data-tex=\"O(n^2)\"></span>. Les listes d’adjacence occupent <span class=\"inline-tex\" data-tex=\"O(n+m)\"></span> et sont préférées dès que le graphe est creux.",
            "Le choix dépend des opérations dominantes : parcours de voisins, test d’arête, ajout dynamique. Aucune structure n’est optimale partout."
          ],
          "formula": "\\sum_{v\\in V}\\deg(v)=2|E|",
          "note": "Pour un graphe orienté, on distingue les voisins sortants et entrants. La matrice d’adjacence n’est pas symétrique."
        },
        {
          "id": "parcours",
          "kicker": "02 · Explorer",
          "title": "BFS, DFS et l’ordre des découvertes",
          "paragraphs": [
            "Le parcours en largeur explore par niveaux avec une file. Il calcule les distances en nombre d’arêtes dans un graphe non pondéré.",
            "Le parcours en profondeur explore une branche jusqu’au bout avec une pile ou la récursion. Il sert aux composantes connexes, à la détection de cycles et au tri topologique."
          ],
          "formula": "T_{\\text{BFS}}=O(n+m)",
          "note": "Marquer un sommet comme visité à l’entrée de la file, pas à sa sortie, évite les doublons et garde la complexité linéaire."
        },
        {
          "id": "dijkstra",
          "kicker": "03 · Optimiser",
          "title": "Dijkstra et l’hypothèse qui compte",
          "paragraphs": [
            "Dijkstra étend l’ensemble des sommets dont la distance est définitive en choisissant toujours le plus proche. La correction repose sur la positivité des poids.",
            "Avec un tas binaire, la complexité est <span class=\"inline-tex\" data-tex=\"O((n+m)\\log n)\"></span>. Avec des poids négatifs, il faut utiliser Bellman-Ford, qui détecte aussi les cycles de poids négatif."
          ],
          "formula": "d(s,v)=\\min_{u\\to v}\\left(d(s,u)+w(u,v)\\right)",
          "note": "Un poids nul est autorisé ; un poids négatif casse la preuve. C’est le piège classique de l’oral."
        }
      ],
      "exercise": {
        "prompt": "Écrire Dijkstra avec un tas binaire et expliquer pourquoi un poids négatif invalide l’algorithme.",
        "answer": "Complexité O((n+m) log n) ; un poids négatif peut invalider une distance déjà fixée."
      }
    },
    {
      "id": "complexite-np-mpi-etoile",
      "title": "Complexité & NP-complétude",
      "tag": "Complexité",
      "subject": "Informatique",
      "level": "MPI*",
      "color": "ink",
      "coverType": "code",
      "coverEq": "P\\subseteq NP\\subseteq PSPACE",
      "chaptersCount": 10,
      "duration": "5 h 20",
      "students": "520",
      "rating": 4.9,
      "progress": 0,
      "featured": true,
      "description": "Machines, certificats, réductions polynomiales et grandes classes : la théorie qui donne du sens aux problèmes impossibles.",
      "formula": "P\\subseteq NP\\subseteq PSPACE",
      "objectives": [
        "Définir P, NP et NP-complet sans confondre vérification et résolution.",
        "Construire une réduction polynomiale entre deux problèmes.",
        "Reconnaître les problèmes NP-complets classiques."
      ],
      "toc": [
        "Machines de Turing",
        "Classes P et NP",
        "Certificats",
        "Réductions polynomiales",
        "NP-complétude",
        "SAT, 3-SAT et coloriage"
      ],
      "sections": [
        {
          "id": "classes",
          "kicker": "01 · Définir",
          "title": "P, NP et la différence qui compte",
          "paragraphs": [
            "P est l’ensemble des problèmes décidables en temps polynomial. NP est l’ensemble des problèmes dont une solution peut être vérifiée en temps polynomial.",
            "Tout problème de P est dans NP : il suffit d’ignorer le certificat et de résoudre. La question ouverte est l’inclusion inverse."
          ],
          "formula": "P\\subseteq NP",
          "note": "NP ne signifie pas « non polynomial » : c’est le piège de vocabulaire le plus fréquent."
        },
        {
          "id": "reductions",
          "kicker": "02 · Comparer",
          "title": "Réduire, c’est transporter la difficulté",
          "paragraphs": [
            "Une réduction polynomiale de A vers B transforme toute instance de A en une instance de B, de manière à préserver la réponse. Si B est facile, alors A l’est aussi.",
            "Pour montrer qu’un problème est NP-complet, on montre qu’il est dans NP puis on réduit un problème NP-complet connu à lui. Le sens de la réduction est capital."
          ],
          "formula": "A\\le_p B",
          "note": "Réduire 3-SAT vers ton problème prouve que ton problème est difficile ; l’inverse ne prouve rien."
        },
        {
          "id": "sat",
          "kicker": "03 · Le canon",
          "title": "SAT et 3-SAT",
          "paragraphs": [
            "SAT demande si une formule booléenne en forme normale conjonctive est satisfiable. 3-SAT impose trois littéraux par clause et reste NP-complet.",
            "De nombreux problèmes de graphes, de sac à dos ou d’ordonnancement se réduisent depuis 3-SAT. Savoir citer une réduction propre vaut mieux qu’une liste de noms."
          ],
          "formula": "3\\text{-SAT}\\le_p \\text{CLIQUE}",
          "note": "Une réduction doit être calculable en temps polynomial et préserver l’équivalence des réponses, pas seulement l’implication dans un sens."
        }
      ],
      "exercise": {
        "prompt": "Montrer que le problème de la clique est NP-complet en réduisant 3-SAT à CLIQUE.",
        "answer": "Construire un graphe avec un sommet par littéral et relier les littéraux compatibles ; une clique de taille k correspond à une affectation satisfaisante."
      }
    },
    {
      "id": "thermodynamique-chimique-pc",
      "title": "Thermodynamique chimique & équilibres",
      "tag": "Chimie",
      "subject": "Physique",
      "level": "PC",
      "color": "rose",
      "coverType": "thermo",
      "coverEq": "\\Delta_rG=\\Delta_rG^\\circ+RT\\ln Q",
      "chaptersCount": 10,
      "duration": "4 h 50",
      "students": "1,3k",
      "rating": 4.8,
      "progress": 0,
      "featured": true,
      "description": "Enthalpie libre, quotients de réaction et déplacements d’équilibre : la thermodynamique chimique sans formule magique.",
      "formula": "\\Delta_rG=\\Delta_rG^\\circ+RT\\ln Q",
      "objectives": [
        "Relier enthalpie libre, enthalpie et entropie.",
        "Écrire un quotient de réaction sans oublier les activités.",
        "Prévoir le sens d’un déplacement d’équilibre."
      ],
      "toc": [
        "Enthalpie libre",
        "Potentiel chimique",
        "Quotient de réaction",
        "Constante d’équilibre",
        "Déplacement d’équilibre",
        "Couples acide-base et oxydoréduction"
      ],
      "sections": [
        {
          "id": "enthalpie-libre",
          "kicker": "01 · Le critère",
          "title": "L’enthalpie libre comme boussole",
          "paragraphs": [
            "À température et pression constantes, une transformation évolue dans le sens d’une diminution de l’enthalpie libre <span class=\"inline-tex\" data-tex=\"G\"></span>. L’équilibre est atteint lorsque <span class=\"inline-tex\" data-tex=\"dG=0\"></span>.",
            "La relation <span class=\"inline-tex\" data-tex=\"\\Delta_rG=\\Delta_rH-T\\Delta_rS\"></span> montre le compromis entre enthalpie et entropie. Une réaction exothermique peut être défavorisée par une entropie très négative."
          ],
          "formula": "\\Delta_rG=\\Delta_rH-T\\Delta_rS",
          "note": "Le signe de ΔrG° renseigne sur l’équilibre dans les conditions standard, pas sur la vitesse de la réaction."
        },
        {
          "id": "quotient",
          "kicker": "02 · L’équilibre",
          "title": "Le quotient de réaction, sans oubli",
          "paragraphs": [
            "Pour une réaction <span class=\"inline-tex\" data-tex=\"aA+bB\\rightleftharpoons cC+dD\"></span>, le quotient s’écrit avec les activités : <span class=\"inline-tex\" data-tex=\"Q=\\frac{a_C^c a_D^d}{a_A^a a_B^b}\"></span>. Les solides et le solvant ont une activité égale à 1.",
            "À l’équilibre, <span class=\"inline-tex\" data-tex=\"Q=K^\\circ\"></span> et <span class=\"inline-tex\" data-tex=\"\\Delta_rG=0\"></span>. La constante dépend de la température, pas des concentrations initiales."
          ],
          "formula": "Q=\\frac{a_C^c a_D^d}{a_A^a a_B^b}",
          "note": "Les activités des gaz se mesurent en pression partielle rapportée à P°, celles des solutés en concentration rapportée à C°."
        },
        {
          "id": "deplacement",
          "kicker": "03 · Prévoir",
          "title": "Déplacer un équilibre",
          "paragraphs": [
            "Une augmentation de température déplace l’équilibre dans le sens endothermique. Une augmentation de pression favorise le côté avec le moins de moles gazeuses.",
            "L’ajout d’un réactif fait diminuer Q sous K, donc le système évolue vers la droite. La constante, elle, reste inchangée : il consomme une partie de l’ajout."
          ],
          "formula": "\\Delta_rG=\\Delta_rG^\\circ+RT\\ln Q",
          "note": "Un catalyseur ne déplace jamais l’équilibre : il accélère l’approche de l’état final."
        }
      ],
      "exercise": {
        "prompt": "Pour la réaction N₂O₄ ⇌ 2 NO₂, exprimer K° en fonction des pressions partielles et discuter l’effet d’une augmentation de pression à température constante.",
        "answer": "K° = (p(NO₂)/P°)² / (p(N₂O₄)/P°) ; une hausse de pression favorise N₂O₄."
      }
    },
    {
      "id": "ondes-diffusion-pc-etoile",
      "title": "Ondes & diffusion",
      "tag": "Ondes",
      "subject": "Physique",
      "level": "PC*",
      "color": "sky",
      "coverType": "wave",
      "coverEq": "\\frac{\\partial T}{\\partial t}=D\\frac{\\partial^2T}{\\partial x^2}",
      "chaptersCount": 9,
      "duration": "4 h 40",
      "students": "610",
      "rating": 4.8,
      "progress": 0,
      "featured": false,
      "description": "Équation de la chaleur, longueur de diffusion et analogies avec l’électrocinétique : comprendre les transports hors équilibre.",
      "formula": "\\frac{\\partial T}{\\partial t}=D\\frac{\\partial^2T}{\\partial x^2}",
      "objectives": [
        "Établir une équation de diffusion à partir d’un bilan local.",
        "Interpréter la longueur de diffusion et son ordre de grandeur.",
        "Résoudre un problème à une dimension avec conditions aux limites."
      ],
      "toc": [
        "Bilan local",
        "Loi de Fourier",
        "Équation de la chaleur",
        "Longueur de diffusion",
        "Régime stationnaire",
        "Analogie électrique"
      ],
      "sections": [
        {
          "id": "bilan",
          "kicker": "01 · Établir",
          "title": "Un bilan local avant tout",
          "paragraphs": [
            "La diffusion de la chaleur repose sur la loi de Fourier <span class=\"inline-tex\" data-tex=\"\\vec{j}_Q=-\\lambda\\vec{\\nabla}T\"></span>. Le signe moins traduit le transport du chaud vers le froid.",
            "En combinant cette loi avec un bilan d’énergie sur un volume élémentaire, on obtient l’équation de la chaleur. Aucune formule ne doit être apprise sans savoir refaire ce bilan."
          ],
          "formula": "\\rho c_p\\frac{\\partial T}{\\partial t}=\\lambda\\Delta T",
          "note": "La diffusivité thermique D = λ/(ρc_p) s’exprime en m²·s⁻¹. C’est elle qui gouverne la vitesse du transitoire."
        },
        {
          "id": "longueur",
          "kicker": "02 · Ordres de grandeur",
          "title": "La longueur de diffusion",
          "paragraphs": [
            "Pendant un temps t, la chaleur diffuse sur une distance typique <span class=\"inline-tex\" data-tex=\"\\ell\\sim\\sqrt{Dt}\"></span>. Cette estimation permet de comparer rapidement un transitoire à la taille du système.",
            "Si <span class=\"inline-tex\" data-tex=\"\\ell\"></span> est très inférieure à la taille caractéristique, le régime est transitoire ; si elle est très supérieure, le régime stationnaire est atteint."
          ],
          "formula": "\\ell\\sim\\sqrt{Dt}",
          "note": "Une racine carrée de temps est la signature d’un processus diffusif, par opposition à une propagation ondulatoire à vitesse constante."
        },
        {
          "id": "stationnaire",
          "kicker": "03 · Résoudre",
          "title": "Le régime stationnaire",
          "paragraphs": [
            "En régime stationnaire, <span class=\"inline-tex\" data-tex=\"\\partial T/\\partial t=0\"></span> et l’équation devient <span class=\"inline-tex\" data-tex=\"\\Delta T=0\"></span>. En géométrie plane, le profil est affine ; en géométrie cylindrique, il est logarithmique.",
            "La résistance thermique <span class=\"inline-tex\" data-tex=\"R_{th}=\\Delta T/\\Phi\"></span> joue le rôle de la résistance électrique. Les associations en série et en parallèle se transposent directement."
          ],
          "formula": "R_{th}=\\frac{e}{\\lambda S}",
          "note": "En régime stationnaire, le flux thermique se conserve à travers chaque couche : c’est l’analogue de la loi des nœuds."
        }
      ],
      "exercise": {
        "prompt": "Une tige de longueur L est maintenue à T₁ en x=0 et T₂ en x=L. Déterminer le profil stationnaire et le flux thermique.",
        "answer": "T(x)=T₁+(T₂−T₁)x/L ; Φ=λS(T₁−T₂)/L."
      }
    },
    {
      "id": "electronique-asservissements-psi",
      "title": "Électronique & asservissements",
      "tag": "Électronique",
      "subject": "Physique",
      "level": "PSI",
      "color": "lilac",
      "coverType": "field",
      "coverEq": "H(p)=\\frac{K}{1+\\tau p}",
      "chaptersCount": 11,
      "duration": "5 h 00",
      "students": "1,0k",
      "rating": 4.7,
      "progress": 0,
      "featured": true,
      "description": "AOP, fonctions de transfert, diagrammes de Bode et stabilité : la chaîne complète de l’asservissement en PSI.",
      "formula": "H(p)=\\frac{K}{1+\\tau p}",
      "objectives": [
        "Mettre un montage à AOP sous forme de fonction de transfert.",
        "Tracer un diagramme de Bode asymptotique.",
        "Discuter stabilité et marge de phase."
      ],
      "toc": [
        "Amplificateur opérationnel",
        "Fonctions de transfert",
        "Diagrammes de Bode",
        "Systèmes du premier ordre",
        "Systèmes du second ordre",
        "Stabilité et marges"
      ],
      "sections": [
        {
          "id": "aop",
          "kicker": "01 · Le composant",
          "title": "L’AOP idéal et ses limites",
          "paragraphs": [
            "En régime linéaire, un AOP idéal impose <span class=\"inline-tex\" data-tex=\"v^+=v^-\"></span> et des courants d’entrée nuls. Ces hypothèses permettent d’écrire les montages inverseur, non inverseur et intégrateur.",
            "En réalité, la saturation, la bande passante finie et le slew rate limitent le comportement. Un montage linéaire sur le papier peut saturer dès que l’amplitude augmente."
          ],
          "formula": "v^+=v^-\\quad\\text{et}\\quad i^+=i^-=0",
          "note": "Toujours vérifier que la tension de sortie reste dans les rails avant d’utiliser le modèle linéaire."
        },
        {
          "id": "bode",
          "kicker": "02 · Représenter",
          "title": "Bode : voir le système",
          "paragraphs": [
            "Le diagramme de Bode donne le gain en décibels et la phase en fonction de la pulsation. Les asymptotes se construisent à partir des pôles et des zéros.",
            "Un premier ordre coupe à −20 dB/décade après sa pulsation de coupure. Un second ordre coupe à −40 dB/décade, avec un pic de résonance si l’amortissement est faible."
          ],
          "formula": "G_{dB}=20\\log|H(j\\omega)|",
          "note": "L’échelle des pulsations est logarithmique : une décade correspond à un facteur 10, pas à une addition."
        },
        {
          "id": "stabilite",
          "kicker": "03 · Boucler",
          "title": "Stabilité et marges",
          "paragraphs": [
            "Un système bouclé est stable si le point critique −1 n’est pas encerclé par le lieu de Nyquist de la boucle ouverte. Les marges de gain et de phase mesurent la distance à ce point.",
            "Un correcteur proportionnel augmente la rapidité mais réduit la marge de phase. Un correcteur intégral annule l’erreur statique mais peut déstabiliser."
          ],
          "formula": "\\text{MG}>0\\text{ dB}\\quad\\text{et}\\quad\\text{M}\\varphi>0^\\circ",
          "note": "Une marge de phase de 45° est un compromis classique entre rapidité et robustesse."
        }
      ],
      "exercise": {
        "prompt": "Un système du premier ordre H(p)=K/(1+τp) est placé dans une boucle unitaire. Déterminer l’erreur statique pour une entrée échelon.",
        "answer": "Erreur statique = 1/(1+K) pour K gain statique de la boucle ouverte."
      }
    },
    {
      "id": "analyse-fourier-psi-etoile",
      "title": "Analyse de Fourier pour la physique",
      "tag": "Analyse",
      "subject": "Maths",
      "level": "PSI*",
      "color": "lime",
      "coverType": "wave",
      "coverEq": "f(x)=\\sum_{n\\in\\mathbb{Z}}c_ne^{inx}",
      "chaptersCount": 8,
      "duration": "4 h 20",
      "students": "690",
      "rating": 4.9,
      "progress": 0,
      "featured": false,
      "description": "Séries de Fourier, convergence et formule de Parseval : l’outil qui relie signal temporel, spectre et énergie.",
      "formula": "f(x)=\\sum_{n\\in\\mathbb{Z}}c_ne^{inx}",
      "objectives": [
        "Calculer les coefficients de Fourier d’un signal périodique.",
        "Énoncer les théorèmes de convergence avec les bonnes hypothèses.",
        "Utiliser Parseval pour calculer une somme de série."
      ],
      "toc": [
        "Coefficients de Fourier",
        "Séries trigonométriques",
        "Convergence normale",
        "Théorème de Dirichlet",
        "Parseval",
        "Applications aux signaux"
      ],
      "sections": [
        {
          "id": "coefficients",
          "kicker": "01 · Décomposer",
          "title": "Les coefficients, sans erreur de période",
          "paragraphs": [
            "Pour une fonction T-périodique, les coefficients complexes valent <span class=\"inline-tex\" data-tex=\"c_n=\\frac{1}{T}\\int_0^T f(t)e^{-2i\\pi nt/T}dt\"></span>. La période apparaît dans l’exponentielle et dans le facteur de normalisation.",
            "La série de Fourier reconstruit le signal comme somme de sinusoïdes. Les coefficients donnent l’amplitude et la phase de chaque harmonique."
          ],
          "formula": "c_n=\\frac{1}{T}\\int_0^T f(t)e^{-2i\\pi nt/T}dt",
          "note": "Pour une fonction paire, les coefficients sont réels et pairs ; pour une fonction impaire, ils sont imaginaires et impairs."
        },
        {
          "id": "convergence",
          "kicker": "02 · Justifier",
          "title": "Convergence : les hypothèses comptent",
          "paragraphs": [
            "Si f est continue et de classe C¹ par morceaux, sa série de Fourier converge normalement vers f. La convergence normale justifie l’interversion somme-intégrale.",
            "Le théorème de Dirichlet donne la convergence simple vers la moyenne des limites à gauche et à droite aux points de discontinuité."
          ],
          "formula": "f(x)=\\frac{f(x^+)+f(x^-)}{2}",
          "note": "La valeur en un point de discontinuité n’est pas la valeur de la fonction : c’est la moyenne des deux limites."
        },
        {
          "id": "parseval",
          "kicker": "03 · Énergie",
          "title": "Parseval et l’énergie du signal",
          "paragraphs": [
            "La formule de Parseval relie l’énergie du signal à la somme des modules au carré des coefficients. C’est la conservation de l’énergie vue dans le domaine fréquentiel.",
            "Elle permet de calculer des sommes de séries classiques, comme <span class=\"inline-tex\" data-tex=\"\\sum 1/n^2\"></span>, sans passer par une intégrale de contour."
          ],
          "formula": "\\frac{1}{T}\\int_0^T|f(t)|^2dt=\\sum_{n\\in\\mathbb{Z}}|c_n|^2",
          "note": "Parseval est souvent la manière la plus rapide de calculer une somme de série à l’écrit."
        }
      ],
      "exercise": {
        "prompt": "Calculer les coefficients de Fourier de la fonction 2π-périodique valant 1 sur ]0,π[ et −1 sur ]π,2π[.",
        "answer": "c₀=0 ; c_n=0 pour n pair ; c_n=2/(iπn) pour n impair."
      }
    },
    {
      "id": "algebre-bilineaire-mp-etoile",
      "title": "Algèbre bilinéaire & formes quadratiques",
      "tag": "Algèbre",
      "subject": "Maths",
      "level": "MP*",
      "color": "butter",
      "coverType": "matrix",
      "coverEq": "q(x)=\\langle x,Ax\\rangle",
      "chaptersCount": 12,
      "duration": "5 h 30",
      "students": "1,4k",
      "rating": 4.9,
      "progress": 0,
      "featured": true,
      "description": "Formes bilinéaires, orthogonalité, signature et réduction des endomorphismes symétriques : l’algèbre bilinéaire au niveau étoile.",
      "formula": "q(x)=\\langle x,Ax\\rangle",
      "objectives": [
        "Passer d’une forme bilinéaire à sa matrice et inversement.",
        "Calculer un orthogonal et distinguer non-dégénérescence et définie-positivité.",
        "Réduire une forme quadratique par la méthode de Gauss."
      ],
      "toc": [
        "Formes bilinéaires",
        "Matrices et changements de base",
        "Orthogonalité",
        "Formes quadratiques",
        "Signature",
        "Endomorphismes symétriques"
      ],
      "sections": [
        {
          "id": "formes",
          "kicker": "01 · Le cadre",
          "title": "Bilinéaire ne veut pas dire symétrique",
          "paragraphs": [
            "Une forme bilinéaire est linéaire en chaque variable. Sa matrice dans une base B a pour coefficients <span class=\"inline-tex\" data-tex=\"a_{ij}=b(e_i,e_j)\"></span>.",
            "Une forme symétrique vérifie <span class=\"inline-tex\" data-tex=\"b(x,y)=b(y,x)\"></span> ; sa matrice est symétrique. C’est le cadre naturel des produits scalaires et des formes quadratiques."
          ],
          "formula": "b(x,y)=X^TAY",
          "note": "Un changement de base transforme la matrice en A' = PᵀAP. La congruence n’est pas la similitude."
        },
        {
          "id": "orthogonal",
          "kicker": "02 · Géométrie",
          "title": "Orthogonal et noyau",
          "paragraphs": [
            "L’orthogonal d’un sous-espace F est l’ensemble des vecteurs orthogonaux à tous les éléments de F. Sa dimension vaut <span class=\"inline-tex\" data-tex=\"\\dim F^\\perp=\\dim E-\\dim F\"></span> lorsque la forme est non dégénérée.",
            "La non-dégénérescence ne garantit pas que <span class=\"inline-tex\" data-tex=\"E=F\\oplus F^\\perp\"></span>. Il faut que la restriction à F soit non dégénérée."
          ],
          "formula": "\\dim F^\\perp=\\dim E-\\dim F",
          "note": "Sur un corps de caractéristique 2, la symétrie et l’alternance se confondent : les énoncés doivent préciser le corps."
        },
        {
          "id": "gauss",
          "kicker": "03 · Réduire",
          "title": "La méthode de Gauss",
          "paragraphs": [
            "La réduction de Gauss écrit une forme quadratique comme somme de carrés de formes linéaires indépendantes. Elle donne directement la signature.",
            "On regroupe les termes en <span class=\"inline-tex\" data-tex=\"x_i^2\"></span>, puis on complète le carré. S’il n’y a aucun carré, on pose <span class=\"inline-tex\" data-tex=\"x_i=u+v\"></span> et <span class=\"inline-tex\" data-tex=\"x_j=u-v\"></span> pour faire apparaître une différence de carrés."
          ],
          "formula": "q(x)=\\sum_{i=1}^r\\lambda_i\\ell_i(x)^2",
          "note": "La signature est un invariant : elle ne dépend pas de la décomposition choisie."
        }
      ],
      "exercise": {
        "prompt": "Réduire la forme quadratique q(x,y,z)=x²+2xy+2xz+2y²+4yz+3z² et donner sa signature.",
        "answer": "q=(x+y+z)²+(y+z)²+z², signature (3,0)."
      }
    },
    {
      "id": "algebre-lineaire-mpsi",
      "title": "Algèbre linéaire : le socle MPSI",
      "tag": "Algèbre",
      "subject": "Maths",
      "level": "MPSI",
      "color": "lime",
      "coverType": "matrix",
      "coverEq": "\\dim E=\\dim\\ker u+\\dim\\operatorname{Im}u",
      "chaptersCount": 10,
      "duration": "4 h 40",
      "students": "1,7k",
      "rating": 4.8,
      "progress": 0,
      "featured": false,
      "description": "Espaces vectoriels, applications linéaires, dimension et théorème du rang : les fondations à ne jamais perdre.",
      "formula": "\\dim E=\\dim\\ker u+\\dim\\operatorname{Im}u",
      "objectives": [
        "Vérifier qu’une famille est libre, génératrice ou une base.",
        "Calculer le noyau et l’image d’une application linéaire.",
        "Appliquer le théorème du rang sans oublier les hypothèses."
      ],
      "toc": [
        "Espaces vectoriels",
        "Familles et bases",
        "Applications linéaires",
        "Noyau et image",
        "Théorème du rang",
        "Matrices et changements de base"
      ],
      "sections": [
        {
          "id": "espaces",
          "kicker": "01 · Le décor",
          "title": "Sous-espace vectoriel : la vérification rapide",
          "paragraphs": [
            "Un sous-espace vectoriel contient le vecteur nul et est stable par combinaison linéaire. En pratique, on vérifie la stabilité par somme et par multiplication scalaire.",
            "L’intersection de deux sous-espaces vectoriels est un sous-espace vectoriel ; leur réunion ne l’est pas en général. La somme est le plus petit sous-espace contenant les deux."
          ],
          "formula": "F+G=\\{f+g\\mid f\\in F,\\ g\\in G\\}",
          "note": "Pour montrer que F et G sont en somme directe, il suffit de prouver F ∩ G = {0}."
        },
        {
          "id": "rang",
          "kicker": "02 · Le théorème",
          "title": "Le théorème du rang, toujours",
          "paragraphs": [
            "Pour une application linéaire <span class=\"inline-tex\" data-tex=\"u:E\\to F\"></span> avec E de dimension finie, <span class=\"inline-tex\" data-tex=\"\\dim E=\\dim\\ker u+\\operatorname{rg}(u)\"></span>. C’est l’outil le plus rentable du chapitre.",
            "Il permet de déduire l’injectivité de la surjectivité lorsque les dimensions sont égales. En dimension infinie, l’équivalence tombe."
          ],
          "formula": "\\dim E=\\dim\\ker u+\\dim\\operatorname{Im}u",
          "note": "Le rang d’une matrice est le rang de l’application linéaire associée. Il est invariant par changement de base."
        },
        {
          "id": "matrices",
          "kicker": "03 · Calculer",
          "title": "Matrices et changements de base",
          "paragraphs": [
            "La matrice d’une application linéaire dépend des bases. Un changement de base transforme la matrice en <span class=\"inline-tex\" data-tex=\"P^{-1}AP\"></span>, où P est la matrice de passage.",
            "Deux matrices semblables représentent la même application linéaire. Le polynôme caractéristique, la trace et le déterminant sont des invariants de similitude."
          ],
          "formula": "A'=P^{-1}AP",
          "note": "La matrice de passage se lit en colonnes : les colonnes sont les coordonnées des nouveaux vecteurs dans l’ancienne base."
        }
      ],
      "exercise": {
        "prompt": "Soit u:ℝ³→ℝ³ définie par u(x,y,z)=(x+y, y+z, x+2y+z). Déterminer le rang de u et une base de son noyau.",
        "answer": "rg(u)=2 ; ker(u)=Vect{(1,−1,1)}."
      }
    }
  ],
  "exercises": [
    {
      "id": "nilpotente-inversible",
      "title": "Quand nilpotence rime avec inverse",
      "subject": "Maths",
      "tag": "Algèbre",
      "source": "Oral X · 2023",
      "level": "MP*",
      "stars": 4,
      "minutes": 25,
      "equation": "A^3 = 0 \\Rightarrow (I+A)^{-1} = I-A+A^2",
      "teaser": "Un énoncé court, une preuve élégante et une leçon à garder pour la suite.",
      "statement": "Soit <span class=\"inline-tex\" data-tex=\"A \\in \\mathrm{M}_n(\\mathbb{R})\"></span> telle que <span class=\"inline-tex\" data-tex=\"A^3=0\"></span>. Montrer que <span class=\"inline-tex\" data-tex=\"I_n + A\"></span> est inversible et exprimer son inverse comme un polynôme en <span class=\"inline-tex\" data-tex=\"A\"></span>.",
      "hint": "Pense à l’identité remarquable <span class=\"inline-tex\" data-tex=\"(1+x)(1-x+x^2)=1+x^3\"></span>.",
      "solution": [
        {
          "title": "Faire apparaître la relation",
          "text": "On calcule le produit <span class=\"inline-tex\" data-tex=\"(I+A)(I-A+A^2)\"></span>. L’identité remarquable tronquée donne un reste cubique.",
          "equation": "(I+A)(I-A+A^2)=I+A^3=I"
        },
        {
          "title": "Conclure l’inversibilité",
          "text": "Comme <span class=\"inline-tex\" data-tex=\"A^3=0\"></span>, le produit vaut l’identité. De même, dans l’autre sens, le produit vaut l’identité. Ainsi <span class=\"inline-tex\" data-tex=\"I+A\"></span> admet un inverse à gauche et à droite, donc est inversible.",
          "equation": "(I-A+A^2)(I+A)=I+A^3=I"
        },
        {
          "title": "La morale du problème",
          "text": "Toute matrice nilpotente est « proche » d’une matrice invertible : <span class=\"inline-tex\" data-tex=\"I+A\"></span> est toujours inversible. La preuve est un exemple modèle de troncature polynomiale."
        }
      ],
      "answer": "I_n - A + A^2",
      "solves": 1284,
      "verified": true
    },
    {
      "id": "sinus-racine",
      "title": "Un sinus qui joue avec les racines",
      "subject": "Maths",
      "tag": "Analyse",
      "source": "Mines-Ponts · 2022",
      "level": "MP",
      "stars": 5,
      "minutes": 40,
      "equation": "\\sum \\sin\\!\\left(\\pi\\sqrt{n^2+1}\\right)",
      "teaser": "Une série aux allures inoffensives, un développement asymptotique décisif.",
      "statement": "Étudier la nature de la série <span class=\"inline-tex\" data-tex=\"\\sum_{n\\ge 1}\\sin\\!\\left(\\pi\\sqrt{n^2+1}\\right)\"></span>.",
      "hint": "Écris <span class=\"inline-tex\" data-tex=\"\\sqrt{n^2+1}=n+\\frac{1}{2n}+O(n^{-3})\"></span> puis regarde la parité de n.",
      "solution": [
        {
          "title": "Développer la racine",
          "text": "On factorise par n et on développe en puissances de 1/n². Le terme principal permet de comprendre le comportement de l’argument.",
          "equation": "\\sqrt{n^2+1}=n+\\frac1{2n}+O\\!\\left(\\frac1{n^3}\\right)"
        },
        {
          "title": "Séparer selon la parité",
          "text": "Pour n pair, le sinus est proche de π/(2n). Pour n impair, il est proche de −π/(2n). Dans les deux cas, le terme général est équivalent à ±π/(2n). En regroupant par paires, la série se comporte comme une série harmonique alternée.",
          "equation": "\\sin\\!\\left(\\pi\\sqrt{n^2+1}\\right)=(-1)^n\\frac{\\pi}{2n}+O(n^{-2})"
        },
        {
          "title": "Conclure avec précaution",
          "text": "La série brute ne converge pas absolument. Après regroupement par paires, on obtient une série convergente par le critère spécial des séries alternées. On en déduit que la série initiale converge."
        }
      ],
      "answer": "Convergente, mais pas absolument.",
      "solves": 846,
      "verified": true
    },
    {
      "id": "marche-aleatoire",
      "title": "Le retour du marcheur",
      "subject": "Maths",
      "tag": "Probabilités",
      "source": "Épreuve X · 2021",
      "level": "MP",
      "stars": 4,
      "minutes": 35,
      "equation": "\\mathbb{P}(S_{2n}=0)=\\binom{2n}{n}2^{-2n}",
      "teaser": "Une marche aléatoire, un coefficient binomial et un équivalent à retrouver.",
      "statement": "On lance une pièce équilibrée à chaque étape : <span class=\"inline-tex\" data-tex=\"S_n\"></span> est la différence entre le nombre de piles et de faces. Montrer que <span class=\"inline-tex\" data-tex=\"\\mathbb{P}(S_{2n}=0)\\sim \\frac{1}{\\sqrt{\\pi n}}\"></span>.",
      "hint": "Exprime l’événement en termes de coefficients binomiaux, puis utilise la formule de Stirling.",
      "solution": [
        {
          "title": "Compter les chemins",
          "text": "Revenir à zéro en 2n pas signifie avoir exactement n piles et n faces. Le nombre de trajectoires favorables est donc le coefficient binomial central.",
          "equation": "\\mathbb{P}(S_{2n}=0)=\\binom{2n}{n}\\,\\frac{1}{2^{2n}}"
        },
        {
          "title": "Appliquer Stirling",
          "text": "On remplace les factorielles par leur équivalent de Stirling, puis on simplifie les puissances de 2 et de n.",
          "equation": "\\binom{2n}{n}\\frac{1}{2^{2n}}\\sim \\frac{4^n}{\\sqrt{\\pi n}}\\cdot\\frac{1}{2^{2n}}"
        },
        {
          "title": "Conclure",
          "text": "Les puissances se compensent et on obtient l’équivalent attendu. La probabilité de retour tend vers zéro, mais assez lentement pour que la marche soit récurrente en dimension 1."
        }
      ],
      "answer": "\\sim \\frac{1}{\\sqrt{\\pi n}}",
      "solves": 1102,
      "verified": true
    },
    {
      "id": "lunette-astronomique",
      "title": "La lunette, sans faux foyer",
      "subject": "Physique",
      "tag": "Optique",
      "source": "CCINP · 2024",
      "level": "MP",
      "stars": 3,
      "minutes": 30,
      "equation": "\\alpha' = -\\frac{f'_{\\rm obj}}{f'_{\\rm occ}}\\,\\alpha",
      "teaser": "Grossissement, cercle oculaire et condition de vision confortable.",
      "statement": "On considère une lunette astronomique afocale constituée d’un objectif de focale <span class=\"inline-tex\" data-tex=\"f'_1\"></span> et d’un oculaire de focale <span class=\"inline-tex\" data-tex=\"f'_2\"></span>. Déterminer le grossissement et la position du cercle oculaire.",
      "hint": "Le foyer image de l’objectif coïncide avec le foyer objet de l’oculaire.",
      "solution": [
        {
          "title": "Schéma avant calcul",
          "text": "La lunette est afocale : le foyer image de l’objectif et le foyer objet de l’oculaire coïncident. Un rayon parallèle à l’axe émerge parallèle à l’axe."
        },
        {
          "title": "Relier les angles",
          "text": "Pour un objet à l’infini, le grossissement compare les angles sous lesquels on voit l’image et l’objet. La relation de conjugaison pour l’oculaire donne le facteur de rapport des focales.",
          "equation": "G = \\frac{\\alpha'}{\\alpha} = -\\frac{f'_1}{f'_2}"
        },
        {
          "title": "Placer le cercle oculaire",
          "text": "Le cercle oculaire est l’image de l’objectif à travers l’oculaire. Sa position s’obtient par la relation de conjugaison appliquée à l’objectif vu par l’oculaire.",
          "equation": "\\overline{O_2 A'} = \\frac{f'_2(f'_1+f'_2)}{f'_1}"
        }
      ],
      "answer": "G = -f′₁/f′₂ ; cercle oculaire derrière l’oculaire.",
      "solves": 634,
      "verified": true
    },
    {
      "id": "effet-tunnel",
      "title": "Traverser l’interdit",
      "subject": "Physique",
      "tag": "Quantique",
      "source": "Mines-Ponts · 2023",
      "level": "MP",
      "stars": 5,
      "minutes": 45,
      "equation": "T \\approx 16\\frac{E(V_0-E)}{V_0^2}e^{-2\\kappa a}",
      "teaser": "Une barrière, des exponentielles et une probabilité qui ne s’annule jamais.",
      "statement": "Une particule d’énergie <span class=\"inline-tex\" data-tex=\"E&lt;V_0\"></span> rencontre une barrière rectangulaire de hauteur <span class=\"inline-tex\" data-tex=\"V_0\"></span> et de largeur <span class=\"inline-tex\" data-tex=\"a\"></span>. Justifier qualitativement l’effet tunnel et donner l’expression du coefficient de transmission.",
      "hint": "Dans la barrière, la solution est une combinaison d’exponentielles réelles. La continuité impose un recouvrement non nul.",
      "solution": [
        {
          "title": "Écrire l’équation dans les trois zones",
          "text": "À gauche et à droite, les solutions sont des ondes planes. Dans la barrière, l’énergie cinétique est négative : les solutions sont exponentielles.",
          "equation": "\\psi_{\\rm II}(x)=Ae^{\\kappa x}+Be^{-\\kappa x},\\quad \\kappa=\\sqrt{\\frac{2m(V_0-E)}{\\hbar^2}}"
        },
        {
          "title": "Raccorder les solutions",
          "text": "Les conditions de continuité de ψ et de sa dérivée aux deux interfaces donnent quatre équations. Le coefficient de transmission est le rapport des courants de probabilité à droite et à gauche."
        },
        {
          "title": "Lire le résultat",
          "text": "Le coefficient décroît exponentiellement avec la largeur et la hauteur de la barrière. Il n’est jamais strictement nul pour une barrière de largeur finie : c’est l’effet tunnel.",
          "equation": "T\\sim e^{-2\\kappa a}"
        }
      ],
      "answer": "T ≠ 0, décroissance exponentielle avec la largeur.",
      "solves": 488,
      "verified": true
    },
    {
      "id": "sous-tableau-somme-nulle",
      "title": "Le sous-tableau qui s’annule",
      "subject": "Informatique",
      "tag": "Algorithmes",
      "source": "ENS Info · 2024",
      "level": "MP",
      "stars": 4,
      "minutes": 20,
      "equation": "\\text{sommes préfixes} + \\text{dictionnaire}",
      "teaser": "Un problème de tableau qui se résout en un seul passage.",
      "statement": "Étant donné un tableau d’entiers, déterminer s’il existe un sous-tableau contigu non vide dont la somme est nulle. Proposer un algorithme en <span class=\"inline-tex\" data-tex=\"O(n)\"></span> temps.",
      "hint": "Deux sommes préfixes égales signalent un sous-tableau de somme nulle.",
      "solution": [
        {
          "title": "Sommes préfixes",
          "text": "On note <span class=\"inline-tex\" data-tex=\"S_k=\\sum_{i=0}^{k-1}a_i\"></span>. Un sous-tableau de i à j a une somme nulle si et seulement si <span class=\"inline-tex\" data-tex=\"S_i=S_{j+1}\"></span>.",
          "equation": "\\sum_{k=i}^{j} a_k = 0 \\iff S_i = S_{j+1}"
        },
        {
          "title": "Un dictionnaire",
          "text": "On parcourt le tableau en maintenant la somme courante. À chaque étape, on vérifie si cette somme a déjà été rencontrée ; sinon on l’insère dans un ensemble. Initialement, la somme 0 correspond au sous-tableau vide.",
          "equation": "\\texttt{if s in seen: return True; seen.add(s)}"
        },
        {
          "title": "Complexité",
          "text": "Chaque élément est traité une fois et chaque opération de dictionnaire est en moyenne constante. Le temps total est linéaire, l’espace auxiliaire est au pire linéaire."
        }
      ],
      "answer": "Un dictionnaire de sommes préfixes donne O(n).",
      "solves": 972,
      "verified": true
    },
    {
      "id": "matrice-trace",
      "title": "La trace ne ment jamais",
      "subject": "Maths",
      "tag": "Algèbre",
      "source": "Centrale · 2023",
      "level": "MP",
      "stars": 3,
      "minutes": 18,
      "equation": "\\operatorname{tr}(AB)=\\operatorname{tr}(BA)",
      "teaser": "Une preuve courte et un critère d’impossibilité très utile.",
      "statement": "Montrer que si <span class=\"inline-tex\" data-tex=\"A,B\\in\\mathrm{M}_n(\\mathbb{R})\"></span>, alors <span class=\"inline-tex\" data-tex=\"AB-BA=I_n\"></span> est impossible.",
      "hint": "Prends la trace des deux côtés.",
      "solution": [
        {
          "title": "Une égalité de traces",
          "text": "La trace est linéaire et vérifie l’identité de cyclicité. On en déduit que la trace du commutateur <span class=\"inline-tex\" data-tex=\"[A,B]\"></span> est nulle.",
          "equation": "\\operatorname{tr}(AB-BA)=0"
        },
        {
          "title": "Contradiction",
          "text": "La trace de l’identité vaut n, qui est strictement positif. L’égalité demandée impliquerait donc 0 = n, ce qui est absurde.",
          "equation": "0 = \\operatorname{tr}(I_n)=n"
        },
        {
          "title": "Généralisation",
          "text": "Dans un corps de caractéristique non nulle, l’argument tombe. C’est un rappel utile : une preuve dépend toujours de son contexte."
        }
      ],
      "answer": "Impossible car tr([A,B]) = 0 ≠ n.",
      "solves": 1560,
      "verified": true
    },
    {
      "id": "suite-convergence-uniforme",
      "title": "Une limite qui n’aime pas le sup",
      "subject": "Maths",
      "tag": "Analyse",
      "source": "CCINP · 2025",
      "level": "MP",
      "stars": 4,
      "minutes": 30,
      "equation": "f_n(x)=x(1-x)^n",
      "teaser": "Trouver la limite, puis comprendre pourquoi la convergence n’est pas uniforme.",
      "statement": "Pour <span class=\"inline-tex\" data-tex=\"x\\in[0,1]\"></span>, on pose <span class=\"inline-tex\" data-tex=\"f_n(x)=x(1-x)^n\"></span>. Déterminer la limite simple et montrer que la convergence n’est pas uniforme.",
      "hint": "La limite simple est nulle partout. Pour l’uniformité, évalue en <span class=\"inline-tex\" data-tex=\"x=1/n\"></span>.",
      "solution": [
        {
          "title": "Limite simple",
          "text": "Pour x = 0 et x = 1, la suite est nulle. Pour x ∈ ]0,1[, (1−x)^n tend vers 0, donc f_n(x) tend vers 0."
        },
        {
          "title": "Un contretemps",
          "text": "On évalue la suite au point 1/n, dans [0,1]. La valeur ne tend pas vers zéro.",
          "equation": "f_n(1/n)=\\frac{1}{n}\\left(1-\\frac1n\\right)^n\\to \\frac1e \\neq 0"
        },
        {
          "title": "Conclusion",
          "text": "Une suite peut converger en tout point sans que la distance uniforme à sa limite tende vers zéro. C’est exactement le fossé entre convergence simple et uniforme."
        }
      ],
      "answer": "Limite nulle, mais convergence non uniforme.",
      "solves": 745,
      "verified": true
    },
    {
      "id": "gaz-parfait",
      "title": "Le détour par l’entropie",
      "subject": "Physique",
      "tag": "Thermodynamique",
      "source": "Oral Centrale · 2022",
      "level": "MP",
      "stars": 3,
      "minutes": 20,
      "equation": "\\Delta S = nR\\ln\\!\\frac{V_2}{V_1}",
      "teaser": "Un gaz parfait, une détente et un bilan qui repose sur une fonction d’état.",
      "statement": "Une mole de gaz parfait subit une détente isotherme réversible à température <span class=\"inline-tex\" data-tex=\"T\"></span> de <span class=\"inline-tex\" data-tex=\"V_1\"></span> à <span class=\"inline-tex\" data-tex=\"V_2\"></span>. Calculer le travail reçu, la chaleur reçue et la variation d’entropie.",
      "hint": "Pour un gaz parfait, U ne dépend que de T. Utilise l’identité thermodynamique.",
      "solution": [
        {
          "title": "Bilan d’énergie",
          "text": "La transformation est isotherme et le gaz est parfait : ΔU = 0. Le travail reçu vaut donc l’opposé du travail des forces de pression.",
          "equation": "W=-nRT\\ln\\frac{V_2}{V_1}"
        },
        {
          "title": "Chaleur",
          "text": "Par le premier principe, ΔU = Q + W, donc Q = −W. Le gaz reçoit de la chaleur pendant la détente."
        },
        {
          "title": "Entropie",
          "text": "L’entropie est une fonction d’état. Pour un gaz parfait à température constante, l’identité thermodynamique donne le résultat.",
          "equation": "\\Delta S = nR\\ln\\frac{V_2}{V_1}"
        }
      ],
      "answer": "W = −RT ln(V₂/V₁), Q = RT ln(V₂/V₁), ΔS = R ln(V₂/V₁).",
      "solves": 518,
      "verified": true
    },
    {
      "id": "dichotomie",
      "title": "Couper en deux, conquérir",
      "subject": "Informatique",
      "tag": "Algorithmes",
      "source": "Oral X · 2022",
      "level": "MP",
      "stars": 2,
      "minutes": 15,
      "equation": "T(n)=T(n/2)+O(1)",
      "teaser": "La dichotomie, ses invariants et le piège des bornes.",
      "statement": "Écrire une recherche dichotomique itérative qui renvoie l’indice d’une valeur dans un tableau trié, ou −1. Prouver la terminaison et la correction.",
      "hint": "Maintiens un invariant sur l’intervalle [g, d] et réduis strictement sa taille à chaque itération.",
      "solution": [
        {
          "title": "Invariant",
          "text": "On maintient que si la valeur est présente, alors son indice appartient à l’intervalle de recherche. La valeur médiane permet d’éliminer une moitié."
        },
        {
          "title": "Terminaison",
          "text": "La quantité d − g diminue strictement à chaque itération. Elle est minorée par −1, donc la boucle termine.",
          "equation": "T(n)=T(n/2)+O(1)=O(\\log n)"
        },
        {
          "title": "Pièges",
          "text": "Attention aux débordements arithmétiques dans le calcul du milieu et à la mise à jour des bornes. Utilise <span class=\"inline-tex\" data-tex=\"g + (d-g)//2\"></span> plutôt que <span class=\"inline-tex\" data-tex=\"(g+d)//2\"></span> dans les langages à entiers bornés."
        }
      ],
      "answer": "Recherche dichotomique en O(log n), avec invariant et terminaison.",
      "solves": 2034,
      "verified": true
    },
    {
      "id": "developpement-limite-mpsi",
      "title": "Un équivalent qui se cache dans un DL",
      "subject": "Maths",
      "tag": "Analyse",
      "source": "Oral MPSI · 2024",
      "level": "MPSI",
      "stars": 3,
      "minutes": 20,
      "equation": "\\ln(1+x)-x\\sim -\\frac{x^2}{2}",
      "teaser": "Trouver un équivalent sans sortir la règle de l’Hôpital.",
      "statement": "Déterminer un équivalent en 0 de <span class=\"inline-tex\" data-tex=\"f(x)=\\ln(1+x)-x\"></span>, puis étudier le signe de f au voisinage de 0.",
      "hint": "Écris le développement limité de <span class=\"inline-tex\" data-tex=\"\\ln(1+x)\"></span> à l’ordre 2.",
      "solution": [
        {
          "title": "Développer le logarithme",
          "text": "Le développement limité de <span class=\"inline-tex\" data-tex=\"\\ln(1+x)\"></span> à l’ordre 2 est <span class=\"inline-tex\" data-tex=\"x-\\frac{x^2}{2}+o(x^2)\"></span>.",
          "equation": "\\ln(1+x)=x-\\frac{x^2}{2}+o(x^2)"
        },
        {
          "title": "Soustraire x",
          "text": "En retirant x, il reste <span class=\"inline-tex\" data-tex=\"-\\frac{x^2}{2}+o(x^2)\"></span>. Le terme dominant est donc <span class=\"inline-tex\" data-tex=\"-\\frac{x^2}{2}\"></span>.",
          "equation": "f(x)=-\\frac{x^2}{2}+o(x^2)"
        },
        {
          "title": "Conclure le signe",
          "text": "Comme <span class=\"inline-tex\" data-tex=\"-\\frac{x^2}{2}<0\"></span> pour x ≠ 0, f est strictement négative au voisinage de 0, sauf en 0 où elle vaut 0."
        }
      ],
      "answer": "f(x)\\sim -\\frac{x^2}{2} ; f\\le 0 au voisinage de 0.",
      "solves": 980,
      "verified": true
    },
    {
      "id": "invariant-boucle-mp2i",
      "title": "L’invariant qui tient la preuve",
      "subject": "Informatique",
      "tag": "Algorithmes",
      "source": "Oral MP2I · 2025",
      "level": "MP2I",
      "stars": 3,
      "minutes": 25,
      "equation": "S_k=\\sum_{i=0}^{k-1}a_i",
      "teaser": "Prouver une boucle sans la dérouler à la main.",
      "statement": "On considère l’algorithme qui calcule la somme d’un tableau en parcourant ses éléments. Énoncer un invariant de boucle, prouver sa conservation et en déduire la correction.",
      "hint": "Exprime la valeur de la variable accumulateur après k itérations.",
      "solution": [
        {
          "title": "Poser l’invariant",
          "text": "Après k itérations, la variable <span class=\"inline-tex\" data-tex=\"S\"></span> contient la somme des k premiers éléments du tableau.",
          "equation": "S_k=\\sum_{i=0}^{k-1}a_i"
        },
        {
          "title": "Initialisation et conservation",
          "text": "Avant la boucle, k=0 et S=0 : l’invariant est vrai. Si l’invariant est vrai au rang k, l’itération suivante ajoute <span class=\"inline-tex\" data-tex=\"a_k\"></span> à S, donc l’invariant est vrai au rang k+1."
        },
        {
          "title": "Terminaison",
          "text": "La boucle s’arrête lorsque k=n. L’invariant donne alors la somme de tous les éléments du tableau. La correction est prouvée."
        }
      ],
      "answer": "Invariant : S = somme des k premiers éléments ; à k = n, S est la somme totale.",
      "solves": 640,
      "verified": true
    },
    {
      "id": "champ-solenoide-mp2i",
      "title": "Le champ tourne autour du solénoïde",
      "subject": "Physique",
      "tag": "Électromagnétisme",
      "source": "CCINP · 2024",
      "level": "MP2I",
      "stars": 4,
      "minutes": 30,
      "equation": "B=\\mu_0 n I",
      "teaser": "Ampère, symétries et invariance : le trio gagnant.",
      "statement": "Un solénoïde infini de rayon R comporte n spires par unité de longueur et est parcouru par un courant I. Déterminer le champ magnétique à l’intérieur et à l’extérieur.",
      "hint": "Utilise les symétries, l’invariance par translation et le théorème d’Ampère.",
      "solution": [
        {
          "title": "Symétries et invariance",
          "text": "Le champ est axial et ne dépend que de la distance à l’axe. Un contour rectangulaire traversant le solénoïde permet d’appliquer Ampère."
        },
        {
          "title": "Appliquer Ampère",
          "text": "À l’extérieur, le champ est nul pour un solénoïde infini. À l’intérieur, la circulation vaut <span class=\"inline-tex\" data-tex=\"B\\ell\"></span> et l’intensité enlacée vaut <span class=\"inline-tex\" data-tex=\"nI\\ell\"></span>.",
          "equation": "B\\ell=\\mu_0 nI\\ell"
        },
        {
          "title": "Conclure",
          "text": "Le champ intérieur est uniforme, parallèle à l’axe, et vaut <span class=\"inline-tex\" data-tex=\"\\mu_0 nI\"></span>. Le sens est donné par la règle de la main droite."
        }
      ],
      "answer": "B_{\\text{int}}=\\mu_0 nI,\\quad B_{\\text{ext}}=0.",
      "solves": 510,
      "verified": true
    },
    {
      "id": "titrage-acide-base-pcsi",
      "title": "Le titrage qui change de couleur",
      "subject": "Physique",
      "tag": "Chimie",
      "source": "Oral PCSI · 2023",
      "level": "PCSI",
      "stars": 3,
      "minutes": 25,
      "equation": "pH=\\frac{1}{2}(pK_a-\\log C)",
      "teaser": "Un acide faible, une base forte et un indicateur à choisir.",
      "statement": "On titre une solution d’acide acétique de concentration C par une solution de soude. Déterminer le pH à la demi-équivalence et choisir un indicateur coloré adapté.",
      "hint": "À la demi-équivalence, les concentrations de l’acide et de sa base conjuguée sont égales.",
      "solution": [
        {
          "title": "Écrire la réaction",
          "text": "L’acide acétique réagit avec les ions hydroxyde pour former l’ion acétate et l’eau. La réaction est quantitative.",
          "equation": "CH_3COOH+HO^-\\to CH_3COO^-+H_2O"
        },
        {
          "title": "Demi-équivalence",
          "text": "À la demi-équivalence, la moitié de l’acide a été neutralisée : les concentrations de l’acide et de sa base conjuguée sont égales. La relation d’Henderson donne alors pH = pKa.",
          "equation": "pH=pK_a=4{,}76"
        },
        {
          "title": "Choisir l’indicateur",
          "text": "L’équivalence d’un acide faible titré par une base forte se situe en milieu basique. Il faut donc un indicateur dont la zone de virage encadre ce pH, comme la phénolphtaléine."
        }
      ],
      "answer": "pH = pKa ≈ 4,76 à la demi-équivalence ; phénolphtaléine pour l’équivalence basique.",
      "solves": 720,
      "verified": true
    },
    {
      "id": "oscillateur-amorti-pcsi",
      "title": "Retour à l’équilibre, sans dépasser",
      "subject": "Physique",
      "tag": "Mécanique",
      "source": "Mines-Ponts · 2022",
      "level": "PCSI",
      "stars": 4,
      "minutes": 30,
      "equation": "\\ddot{x}+2\\lambda\\dot{x}+\\omega_0^2x=0",
      "teaser": "Trouver le régime critique et comprendre pourquoi on le recherche.",
      "statement": "Un oscillateur mécanique est modélisé par <span class=\"inline-tex\" data-tex=\"\\ddot{x}+2\\lambda\\dot{x}+\\omega_0^2x=0\"></span>. Déterminer la condition sur λ pour obtenir un retour à l’équilibre sans dépassement, et donner l’allure de la solution.",
      "hint": "Étudie le discriminant de l’équation caractéristique.",
      "solution": [
        {
          "title": "Équation caractéristique",
          "text": "On associe l’équation <span class=\"inline-tex\" data-tex=\"r^2+2\\lambda r+\\omega_0^2=0\"></span>. Son discriminant vaut <span class=\"inline-tex\" data-tex=\"4(\\lambda^2-\\omega_0^2)\"></span>.",
          "equation": "\\Delta=4(\\lambda^2-\\omega_0^2)"
        },
        {
          "title": "Régime critique",
          "text": "Le retour sans dépassement correspond à <span class=\"inline-tex\" data-tex=\"\\lambda\\ge\\omega_0\"></span>. Le cas limite <span class=\"inline-tex\" data-tex=\"\\lambda=\\omega_0\"></span> est le régime critique, le plus rapide sans oscillation."
        },
        {
          "title": "Solution",
          "text": "Au régime critique, la solution est de la forme <span class=\"inline-tex\" data-tex=\"(A+Bt)e^{-\\lambda t}\"></span>. Elle tend vers 0 sans changer de signe si les conditions initiales sont bien choisies.",
          "equation": "x(t)=(A+Bt)e^{-\\lambda t}"
        }
      ],
      "answer": "\\lambda\\ge\\omega_0 ; x(t)=(A+Bt)e^{-\\lambda t}.",
      "solves": 460,
      "verified": true
    },
    {
      "id": "weierstrass-mp-etoile",
      "title": "Weierstrass, sans magie",
      "subject": "Maths",
      "tag": "Analyse",
      "source": "X/ENS · 2023",
      "level": "MP*",
      "stars": 5,
      "minutes": 40,
      "equation": "\\left\\|f-P_n\\right\\|_\\infty\\to 0",
      "teaser": "Approcher une fonction continue par des polynômes, avec une preuve constructive.",
      "statement": "Soit f continue sur [0,1]. Montrer qu’il existe une suite de polynômes convergeant uniformément vers f.",
      "hint": "Utilise les polynômes de Bernstein et l’uniforme continuité de f.",
      "solution": [
        {
          "title": "Polynômes de Bernstein",
          "text": "On pose <span class=\"inline-tex\" data-tex=\"B_n(f)(x)=\\sum_{k=0}^n f(k/n)\\binom{n}{k}x^k(1-x)^{n-k}\"></span>. Chaque B_n(f) est un polynôme.",
          "equation": "B_n(f)(x)=\\sum_{k=0}^n f\\!\\left(\\frac{k}{n}\\right)\\binom{n}{k}x^k(1-x)^{n-k}"
        },
        {
          "title": "Contrôler l’écart",
          "text": "Par uniforme continuité, pour ε>0 il existe δ>0 tel que |x−y|<δ implique |f(x)−f(y)|<ε. On sépare les k proches de nx et les autres."
        },
        {
          "title": "Conclure",
          "text": "La loi des grands nombres ou l’inégalité de Bernstein montre que la queue de somme est majorée par un terme en 1/(nδ²). On obtient la convergence uniforme.",
          "equation": "\\left\\|B_n(f)-f\\right\\|_\\infty\\le \\varepsilon+2\\|f\\|_\\infty\\frac{1}{4n\\delta^2}"
        }
      ],
      "answer": "Les polynômes de Bernstein convergent uniformément vers f.",
      "solves": 390,
      "verified": true
    },
    {
      "id": "dijkstra-mpi",
      "title": "Le plus court chemin, proprement",
      "subject": "Informatique",
      "tag": "Graphes",
      "source": "ENS Info · 2025",
      "level": "MPI",
      "stars": 4,
      "minutes": 35,
      "equation": "d(s,v)=\\min_{u\\to v}(d(s,u)+w(u,v))",
      "teaser": "Dijkstra, tas binaire et preuve de correction.",
      "statement": "Écrire l’algorithme de Dijkstra pour un graphe pondéré à poids positifs. Prouver que la distance extraite est définitive et donner la complexité avec un tas binaire.",
      "hint": "Raisonne par l’absurde sur le premier sommet extrait dont la distance n’est pas optimale.",
      "solution": [
        {
          "title": "Initialisation",
          "text": "On initialise <span class=\"inline-tex\" data-tex=\"d(s)=0\"></span>, les autres distances à l’infini, et une file de priorité contenant (0,s)."
        },
        {
          "title": "Extraction et relaxation",
          "text": "À chaque étape, on extrait le sommet de plus petite distance provisoire. Pour chaque voisin, on met à jour sa distance si le détour par le sommet extrait est plus court.",
          "equation": "d(v)\\leftarrow\\min(d(v),d(u)+w(u,v))"
        },
        {
          "title": "Correction et complexité",
          "text": "Si un sommet extrait avait une distance non optimale, le premier sommet du chemin optimal non encore extrait donnerait une distance plus petite, ce qui contredit l’extraction. Avec un tas binaire, chaque arête est relaxée une fois : <span class=\"inline-tex\" data-tex=\"O((n+m)\\log n)\"></span>."
        }
      ],
      "answer": "Dijkstra en O((n+m)\\log n) avec un tas binaire, sous hypothèse de poids positifs.",
      "solves": 830,
      "verified": true
    },
    {
      "id": "union-find-mpi",
      "title": "Presque constant, vraiment",
      "subject": "Informatique",
      "tag": "Structures de données",
      "source": "Oral MPI · 2024",
      "level": "MPI",
      "stars": 4,
      "minutes": 30,
      "equation": "\\alpha(n)\\le 4",
      "teaser": "Union-find, compression de chemin et complexité amortie.",
      "statement": "Décrire une structure union-find avec compression de chemin et union par rang. Quelle est la complexité amortie des opérations ?",
      "hint": "La fonction d’Ackermann inverse intervient dans la borne classique.",
      "solution": [
        {
          "title": "Représentation",
          "text": "Chaque élément pointe vers son parent. La racine représente la classe. On stocke aussi un rang ou une taille pour choisir la racine lors d’une union."
        },
        {
          "title": "Compression de chemin",
          "text": "Lors d’une recherche, on fait pointer chaque nœud visité directement vers la racine. Les recherches suivantes sont accélérées.",
          "equation": "\\text{find}(x):\\quad \\text{parent}[x]=\\text{find}(\\text{parent}[x])"
        },
        {
          "title": "Complexité",
          "text": "Avec union par rang et compression, une séquence de m opérations sur n éléments coûte <span class=\"inline-tex\" data-tex=\"O(m\\alpha(n))\"></span>, où α est l’inverse de la fonction d’Ackermann. En pratique, α(n) ≤ 4."
        }
      ],
      "answer": "O(m\\alpha(n)) amorti, avec \\alpha(n)\\le 4 en pratique.",
      "solves": 570,
      "verified": true
    },
    {
      "id": "reduction-sat-mpi-etoile",
      "title": "Réduire pour prouver",
      "subject": "Informatique",
      "tag": "Complexité",
      "source": "X/ENS Info · 2023",
      "level": "MPI*",
      "stars": 5,
      "minutes": 40,
      "equation": "3\\text{-SAT}\\le_p\\text{CLIQUE}",
      "teaser": "Construire une réduction polynomiale propre, clause par clause.",
      "statement": "Construire une réduction polynomiale de 3-SAT vers le problème de la clique.",
      "hint": "Un sommet par littéral, une arête entre littéraux de clauses différentes et compatibles.",
      "solution": [
        {
          "title": "Construction",
          "text": "Pour chaque clause, on crée un sommet par littéral. On relie deux sommets s’ils appartiennent à des clauses différentes et si leurs littéraux ne sont pas contradictoires."
        },
        {
          "title": "Équivalence",
          "text": "Une affectation satisfaisante choisit au moins un littéral vrai par clause. Ces littéraux forment une clique de taille k, où k est le nombre de clauses."
        },
        {
          "title": "Réciproque",
          "text": "Inversement, une clique de taille k contient exactement un sommet par clause. On affecte les littéraux correspondants à vrai ; l’absence de contradictions rend l’affectation cohérente."
        }
      ],
      "answer": "La réduction est polynomiale et préserve l’équivalence des réponses.",
      "solves": 340,
      "verified": true
    },
    {
      "id": "matrices-hilbert-mpi-etoile",
      "title": "La matrice qui devient méchante",
      "subject": "Maths",
      "tag": "Algèbre",
      "source": "Mines-Ponts · 2024",
      "level": "MPI*",
      "stars": 5,
      "minutes": 35,
      "equation": "H_{ij}=\\frac{1}{i+j-1}",
      "teaser": "Conditionnement, déterminant et pièges numériques.",
      "statement": "Soit H la matrice de Hilbert d’ordre n, définie par <span class=\"inline-tex\" data-tex=\"H_{ij}=1/(i+j-1)\"></span>. Montrer qu’elle est symétrique définie positive.",
      "hint": "Exprime la forme quadratique associée comme une intégrale.",
      "solution": [
        {
          "title": "Symétrie",
          "text": "Le coefficient <span class=\"inline-tex\" data-tex=\"H_{ij}\"></span> ne dépend que de i+j, donc la matrice est symétrique."
        },
        {
          "title": "Forme quadratique",
          "text": "Pour x non nul, <span class=\"inline-tex\" data-tex=\"x^THx=\\sum_{i,j}\\frac{x_ix_j}{i+j-1}\"></span>. On reconnaît l’intégrale <span class=\"inline-tex\" data-tex=\"\\int_0^1\\left(\\sum_i x_it^{i-1}\\right)^2dt\"></span>.",
          "equation": "x^THx=\\int_0^1\\left(\\sum_{i=1}^n x_it^{i-1}\\right)^2dt"
        },
        {
          "title": "Conclusion",
          "text": "L’intégrale est strictement positive car le polynôme n’est pas identiquement nul. H est donc définie positive."
        }
      ],
      "answer": "H est symétrique définie positive.",
      "solves": 280,
      "verified": true
    },
    {
      "id": "equilibre-chimique-pc",
      "title": "Déplacer sans casser",
      "subject": "Physique",
      "tag": "Chimie",
      "source": "Centrale · 2024",
      "level": "PC",
      "stars": 4,
      "minutes": 30,
      "equation": "\\Delta_rG=\\Delta_rG^\\circ+RT\\ln Q",
      "teaser": "Un équilibre, une perturbation, un sens à trouver.",
      "statement": "Pour l’équilibre <span class=\"inline-tex\" data-tex=\"N_2+3H_2\\rightleftharpoons 2NH_3\"></span>, prévoir le sens de déplacement lors d’une augmentation de pression à température constante.",
      "hint": "Compte les moles gazeuses de chaque côté.",
      "solution": [
        {
          "title": "Quotient de réaction",
          "text": "Le quotient s’écrit avec les pressions partielles. Une augmentation de pression augmente toutes les pressions partielles.",
          "equation": "Q=\\frac{(p_{NH_3}/P^\\circ)^2}{(p_{N_2}/P^\\circ)(p_{H_2}/P^\\circ)^3}"
        },
        {
          "title": "Comparer les moles",
          "text": "Le membre de gauche contient 4 moles de gaz, le membre de droite 2. Une hausse de pression favorise le côté qui en contient le moins."
        },
        {
          "title": "Conclure",
          "text": "L’équilibre se déplace vers la formation de NH₃. La constante K° ne change pas : c’est Q qui a augmenté puis le système a réagi."
        }
      ],
      "answer": "Déplacement vers la droite (formation de NH₃).",
      "solves": 610,
      "verified": true
    },
    {
      "id": "diffusion-pc-etoile",
      "title": "La chaleur prend son temps",
      "subject": "Physique",
      "tag": "Ondes",
      "source": "CCINP · 2025",
      "level": "PC*",
      "stars": 4,
      "minutes": 30,
      "equation": "\\ell\\sim\\sqrt{Dt}",
      "teaser": "Estimer une longueur de diffusion avant tout calcul.",
      "statement": "Une tige semi-infinie est portée à une température T₀ en x=0 à partir de t=0. Estimer la distance sur laquelle la température a varié au bout d’un temps t.",
      "hint": "Utilise l’analyse dimensionnelle de l’équation de la chaleur.",
      "solution": [
        {
          "title": "Équation",
          "text": "La température vérifie <span class=\"inline-tex\" data-tex=\"\\partial_tT=D\\partial_{xx}T\"></span>. La diffusivité D a la dimension d’une longueur au carré par un temps.",
          "equation": "[D]=L^2T^{-1}"
        },
        {
          "title": "Analyse dimensionnelle",
          "text": "La seule longueur construite à partir de D et t est <span class=\"inline-tex\" data-tex=\"\\sqrt{Dt}\"></span>. C’est la longueur caractéristique de diffusion."
        },
        {
          "title": "Interprétation",
          "text": "Au-delà de quelques <span class=\"inline-tex\" data-tex=\"\\sqrt{Dt}\"></span>, la température n’a pratiquement pas changé. Le front de diffusion s’élargit comme la racine du temps."
        }
      ],
      "answer": "\\ell\\sim\\sqrt{Dt}.",
      "solves": 450,
      "verified": true
    },
    {
      "id": "laplace-psi",
      "title": "Laplace, sans table",
      "subject": "Maths",
      "tag": "Analyse",
      "source": "Oral PSI · 2024",
      "level": "PSI",
      "stars": 3,
      "minutes": 25,
      "equation": "\\mathcal{L}(f)(p)=\\int_0^\\infty e^{-pt}f(t)dt",
      "teaser": "Calculer une transformée et l’utiliser pour une équation différentielle.",
      "statement": "Calculer la transformée de Laplace de <span class=\"inline-tex\" data-tex=\"f(t)=t\"></span> sur [0,+∞[, puis résoudre <span class=\"inline-tex\" data-tex=\"y'+y=t\"></span> avec y(0)=0.",
      "hint": "Intègre par parties et utilise la transformée de la dérivée.",
      "solution": [
        {
          "title": "Transformée de t",
          "text": "On intègre par parties <span class=\"inline-tex\" data-tex=\"\\int_0^\\infty te^{-pt}dt\"></span>. Le résultat est <span class=\"inline-tex\" data-tex=\"1/p^2\"></span> pour p>0.",
          "equation": "\\mathcal{L}(t)(p)=\\frac{1}{p^2}"
        },
        {
          "title": "Équation transformée",
          "text": "La transformée de y' vaut <span class=\"inline-tex\" data-tex=\"pY(p)-y(0)\"></span>. L’équation devient <span class=\"inline-tex\" data-tex=\"(p+1)Y(p)=1/p^2\"></span>.",
          "equation": "Y(p)=\\frac{1}{p^2(p+1)}"
        },
        {
          "title": "Décomposer",
          "text": "On décompose en éléments simples : <span class=\"inline-tex\" data-tex=\"Y(p)=\\frac{1}{p+1}-\\frac{1}{p}+\\frac{1}{p^2}\"></span>. L’original est <span class=\"inline-tex\" data-tex=\"e^{-t}-1+t\"></span>."
        }
      ],
      "answer": "y(t)=t-1+e^{-t}.",
      "solves": 520,
      "verified": true
    },
    {
      "id": "asservissement-psi",
      "title": "La boucle qui corrige",
      "subject": "Physique",
      "tag": "Électronique",
      "source": "Mines-Ponts · 2023",
      "level": "PSI",
      "stars": 4,
      "minutes": 30,
      "equation": "\\varepsilon=\\frac{1}{1+K}",
      "teaser": "Erreur statique, gain et compromis.",
      "statement": "Un système de fonction de transfert K/(1+τp) est placé dans une boucle à retour unitaire. Calculer l’erreur statique pour un échelon et discuter l’effet du gain K.",
      "hint": "Applique le théorème de la valeur finale.",
      "solution": [
        {
          "title": "Boucle fermée",
          "text": "La fonction de transfert en boucle fermée vaut <span class=\"inline-tex\" data-tex=\"H_{bf}(p)=\\frac{K}{1+\\tau p+K}\"></span>.",
          "equation": "H_{bf}(p)=\\frac{K}{1+K+\\tau p}"
        },
        {
          "title": "Erreur statique",
          "text": "Pour un échelon unité, l’erreur statique vaut <span class=\"inline-tex\" data-tex=\"\\frac{1}{1+K}\"></span>. Elle diminue quand K augmente."
        },
        {
          "title": "Compromis",
          "text": "Augmenter K améliore la précision mais réduit la marge de stabilité et augmente la sensibilité au bruit. Le choix de K est un compromis."
        }
      ],
      "answer": "Erreur statique = 1/(1+K).",
      "solves": 480,
      "verified": true
    },
    {
      "id": "endomorphismes-orthogonaux-psi-etoile",
      "title": "Orthogonal veut dire isométrie",
      "subject": "Maths",
      "tag": "Algèbre",
      "source": "X/ENS · 2024",
      "level": "PSI*",
      "stars": 4,
      "minutes": 30,
      "equation": "\\|u(x)\\|=\\|x\\|",
      "teaser": "Caractériser les endomorphismes orthogonaux sans matrice.",
      "statement": "Soit E un espace euclidien et u un endomorphisme. Montrer que u est orthogonal si et seulement si u conserve la norme.",
      "hint": "Utilise l’identité de polarisation.",
      "solution": [
        {
          "title": "Sens direct",
          "text": "Si u conserve le produit scalaire, alors <span class=\"inline-tex\" data-tex=\"\\|u(x)\\|^2=\\langle u(x),u(x)\\rangle=\\langle x,x\\rangle\"></span>."
        },
        {
          "title": "Réciproque",
          "text": "Si u conserve la norme, l’identité de polarisation donne la conservation du produit scalaire.",
          "equation": "\\langle x,y\\rangle=\\frac{1}{2}\\left(\\|x+y\\|^2-\\|x\\|^2-\\|y\\|^2\\right)"
        },
        {
          "title": "Conclusion",
          "text": "u est donc une isométrie. En dimension finie, cela équivaut à <span class=\"inline-tex\" data-tex=\"u^*u=\\mathrm{Id}\"></span>, donc u est inversible et orthogonal."
        }
      ],
      "answer": "u orthogonal ⇔ u conserve la norme.",
      "solves": 410,
      "verified": true
    },
    {
      "id": "electronique-non-lineaire-psi-etoile",
      "title": "Quand l’AOP sature",
      "subject": "Physique",
      "tag": "Électronique",
      "source": "Centrale · 2023",
      "level": "PSI*",
      "stars": 5,
      "minutes": 35,
      "equation": "V_{sat}=\\pm V_{cc}",
      "teaser": "Un montage linéaire qui bascule : comprendre le comparateur.",
      "statement": "Un AOP est monté en comparateur à hysteresis avec un pont de résistances. Expliquer le basculement et calculer les seuils.",
      "hint": "La sortie ne peut valoir que les tensions de saturation ; la rétroaction positive entretient l’état.",
      "solution": [
        {
          "title": "Deux états",
          "text": "La sortie vaut <span class=\"inline-tex\" data-tex=\"+V_{sat}\"></span> ou <span class=\"inline-tex\" data-tex=\"-V_{sat}\"></span>. La rétroaction positive ramène une fraction de la sortie sur l’entrée non inverseuse."
        },
        {
          "title": "Seuils",
          "text": "Les seuils de basculement dépendent du diviseur de tension et de l’état de sortie. Ils sont différents selon que la sortie est haute ou basse : c’est l’hystérésis.",
          "equation": "V_{seuil}^{\\pm}=\\pm V_{sat}\\frac{R_1}{R_1+R_2}"
        },
        {
          "title": "Conclusion",
          "text": "Le montage ne fonctionne pas en régime linéaire : il compare et bascule. L’hystérésis évite les oscillations autour du seuil."
        }
      ],
      "answer": "Comparateur à hysteresis : deux seuils symétriques, sortie saturée.",
      "solves": 300,
      "verified": true
    }
  ],
  "papers": [
    {
      "id": "x-ens-2025-maths-a",
      "school": "X/ENS",
      "short": "X",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques A",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "lime"
    },
    {
      "id": "x-ens-2025-maths-b",
      "school": "X/ENS",
      "short": "X",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques B",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "3 parties",
      "hot": true,
      "correction": true,
      "color": "lime"
    },
    {
      "id": "x-ens-2024-info-a",
      "school": "X/ENS",
      "short": "X",
      "year": 2024,
      "subject": "Informatique",
      "title": "Épreuve d’informatique A",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "lilac"
    },
    {
      "id": "mines-2024-maths-2",
      "school": "Mines-Ponts",
      "short": "MP",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 2",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "sky"
    },
    {
      "id": "mines-2024-physique-1",
      "school": "Mines-Ponts",
      "short": "MP",
      "year": 2024,
      "subject": "Physique",
      "title": "Épreuve de physique 1",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "3 parties",
      "hot": false,
      "correction": true,
      "color": "sky"
    },
    {
      "id": "centrale-2024-maths-1",
      "school": "Centrale",
      "short": "C",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 1",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "peach"
    },
    {
      "id": "centrale-2023-physique-chimie",
      "school": "Centrale",
      "short": "C",
      "year": 2023,
      "subject": "Physique",
      "title": "Épreuve de physique-chimie",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "3 parties",
      "hot": false,
      "correction": true,
      "color": "peach"
    },
    {
      "id": "ccinp-2025-maths-1",
      "school": "CCINP",
      "short": "CC",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 1",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "3 problèmes",
      "hot": true,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "ccinp-2025-physique",
      "school": "CCINP",
      "short": "CC",
      "year": 2025,
      "subject": "Physique",
      "title": "Épreuve de physique",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "2 parties",
      "hot": false,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "ccinp-2024-info",
      "school": "CCINP",
      "short": "CC",
      "year": 2024,
      "subject": "Informatique",
      "title": "Épreuve d’informatique",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "e3a-2024-maths-a",
      "school": "e3a",
      "short": "e3a",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques A",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 2,
      "parts": "3 exercices",
      "hot": false,
      "correction": false,
      "color": "mint"
    },
    {
      "id": "e3a-2023-physique",
      "school": "e3a",
      "short": "e3a",
      "year": 2023,
      "subject": "Physique",
      "title": "Épreuve de physique",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 2,
      "parts": "3 exercices",
      "hot": false,
      "correction": true,
      "color": "mint"
    },
    {
      "id": "x-ens-2024-maths-a",
      "school": "X/ENS",
      "short": "X",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques A",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "lime"
    },
    {
      "id": "mines-2023-info",
      "school": "Mines-Ponts",
      "short": "MP",
      "year": 2023,
      "subject": "Informatique",
      "title": "Épreuve d’informatique",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "sky"
    },
    {
      "id": "centrale-2025-maths-2",
      "school": "Centrale",
      "short": "C",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 2",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "peach"
    },
    {
      "id": "ccinp-2023-maths-2",
      "school": "CCINP",
      "short": "CC",
      "year": 2023,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 2",
      "track": "MP",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "3 problèmes",
      "hot": false,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "x-ens-2025-maths-a-mp-etoile",
      "school": "X/ENS",
      "short": "X",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques A",
      "track": "MP*",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "lime"
    },
    {
      "id": "mines-2024-maths-2-mp-etoile",
      "school": "Mines-Ponts",
      "short": "MP",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 2",
      "track": "MP*",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "3 parties",
      "hot": false,
      "correction": true,
      "color": "sky"
    },
    {
      "id": "x-ens-2025-info-a-mpi",
      "school": "X/ENS",
      "short": "X",
      "year": 2025,
      "subject": "Informatique",
      "title": "Épreuve d’informatique A",
      "track": "MPI",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "lilac"
    },
    {
      "id": "ccinp-2025-maths-1-mpi",
      "school": "CCINP",
      "short": "CC",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 1",
      "track": "MPI",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "3 problèmes",
      "hot": false,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "x-ens-2024-info-a-mpi-etoile",
      "school": "X/ENS",
      "short": "X",
      "year": 2024,
      "subject": "Informatique",
      "title": "Épreuve d’informatique A",
      "track": "MPI*",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "lilac"
    },
    {
      "id": "centrale-2025-maths-2-mpi-etoile",
      "school": "Centrale",
      "short": "C",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 2",
      "track": "MPI*",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "peach"
    },
    {
      "id": "mines-2024-physique-1-pc",
      "school": "Mines-Ponts",
      "short": "MP",
      "year": 2024,
      "subject": "Physique",
      "title": "Épreuve de physique 1",
      "track": "PC",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "3 parties",
      "hot": true,
      "correction": true,
      "color": "sky"
    },
    {
      "id": "ccinp-2025-physique-pc",
      "school": "CCINP",
      "short": "CC",
      "year": 2025,
      "subject": "Physique",
      "title": "Épreuve de physique",
      "track": "PC",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "2 parties",
      "hot": false,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "centrale-2023-physique-chimie-pc-etoile",
      "school": "Centrale",
      "short": "C",
      "year": 2023,
      "subject": "Physique",
      "title": "Épreuve de physique-chimie",
      "track": "PC*",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "3 parties",
      "hot": true,
      "correction": true,
      "color": "peach"
    },
    {
      "id": "e3a-2024-maths-a-pc-etoile",
      "school": "e3a",
      "short": "e3a",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques A",
      "track": "PC*",
      "duration": "4 h",
      "difficulty": 2,
      "parts": "3 exercices",
      "hot": false,
      "correction": false,
      "color": "mint"
    },
    {
      "id": "centrale-2024-maths-1-psi",
      "school": "Centrale",
      "short": "C",
      "year": 2024,
      "subject": "Maths",
      "title": "Épreuve de mathématiques 1",
      "track": "PSI",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": true,
      "correction": true,
      "color": "peach"
    },
    {
      "id": "ccinp-2024-info-psi",
      "school": "CCINP",
      "short": "CC",
      "year": 2024,
      "subject": "Informatique",
      "title": "Épreuve d’informatique",
      "track": "PSI",
      "duration": "4 h",
      "difficulty": 3,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "butter"
    },
    {
      "id": "x-ens-2025-maths-b-psi-etoile",
      "school": "X/ENS",
      "short": "X",
      "year": 2025,
      "subject": "Maths",
      "title": "Épreuve de mathématiques B",
      "track": "PSI*",
      "duration": "4 h",
      "difficulty": 5,
      "parts": "3 parties",
      "hot": true,
      "correction": true,
      "color": "lime"
    },
    {
      "id": "mines-2023-info-psi-etoile",
      "school": "Mines-Ponts",
      "short": "MP",
      "year": 2023,
      "subject": "Informatique",
      "title": "Épreuve d’informatique",
      "track": "PSI*",
      "duration": "4 h",
      "difficulty": 4,
      "parts": "2 problèmes",
      "hot": false,
      "correction": true,
      "color": "sky"
    }
  ],
  "dailyChallenge": {
    "id": "nilpotente-inversible",
    "eyebrow": "Défi du jour · MP · Algèbre",
    "title": "La nilpotence cache toujours un inverse.",
    "statement": "Soit <span class=\"inline-tex\" data-tex=\"A \\in \\mathrm{M}_n(\\mathbb{R})\"></span> telle que <span class=\"inline-tex\" data-tex=\"A^3 = 0\"></span>. Montrer que <span class=\"inline-tex\" data-tex=\"I_n + A\"></span> est inversible et exprimer son inverse.",
    "equation": "A^3 = 0",
    "participants": 184,
    "xp": 40,
    "steps": [
      "Calcule le produit <span class=\"inline-tex\" data-tex=\"(I+A)(I-A+A^2)\"></span>.",
      "La relation <span class=\"inline-tex\" data-tex=\"A^3=0\"></span> fait disparaître le reste cubique.",
      "Tu obtiens <span class=\"inline-tex\" data-tex=\"I\"></span> à gauche et à droite : l’inverse est <span class=\"inline-tex\" data-tex=\"I-A+A^2\"></span>."
    ]
  },
  "threads": [
    {
      "id": "colles-maths-mp",
      "category": "Méthode",
      "title": "Comment vous gérez vraiment les colles de maths en MP* ?",
      "excerpt": "Je sors de colle avec l’impression de comprendre en salle et de tout perdre au tableau. Vous avez des rituels de préparation qui marchent ?",
      "author": "Lina B.",
      "initials": "LB",
      "avatarColor": "lime",
      "grade": "MP* · Ginette",
      "time": "il y a 2 h",
      "replies": 34,
      "views": "1,2k",
      "upvotes": 86,
      "tags": [
        "khôlle",
        "méthode",
        "oral"
      ],
      "pinned": true,
      "content": "Je sors de colle avec l’impression de comprendre en salle et de tout perdre au tableau. Le prof me demande de rédiger une preuve au tableau et je me mets à sauter des étapes que j’avais pourtant comprises.\n\nVous avez des rituels de préparation qui marchent ? Je parle surtout de l’oral : est-ce que vous récitez le cours à voix haute, vous refaites les démos sans regarder, vous vous enregistrez ? J’aimerais sortir de la logique « je relis mon cours et ça ira ».\n\nMerci d’avance pour les retours concrets !",
      "answers": [
        {
          "id": "r1",
          "author": "Adam K.",
          "initials": "AK",
          "avatarColor": "lilac",
          "grade": "MP* · LLG",
          "time": "il y a 1 h",
          "text": "Ce qui a tout changé pour moi : refaire les démonstrations à voix haute, sans support, en 3 minutes chrono. Au début c’est humiliant, puis tu construis des automatismes. Je note les trous dans un carnet à part.",
          "upvotes": 41
        },
        {
          "id": "r2",
          "author": "Sofia M.",
          "initials": "SM",
          "avatarColor": "peach",
          "grade": "MP · Chaptal",
          "time": "il y a 48 min",
          "text": "Demande à ton colleur de te laisser 30 secondes de réflexion silencieuse avant d’écrire. Ça paraît bête, mais ça m’a évité de partir dans une mauvaise direction devant tout le monde.",
          "upvotes": 27
        },
        {
          "id": "r3",
          "author": "Yanis R.",
          "initials": "YR",
          "avatarColor": "mint",
          "grade": "MP* · Stan",
          "time": "il y a 20 min",
          "text": "Je prépare chaque colle en 2 temps : 20 min de cours actif (je ferme le livre et je résume), puis 20 min d’exercice au tableau. Le plus dur, c’est de tenir la régularité.",
          "upvotes": 18
        }
      ]
    },
    {
      "id": "endomorphismes-qui-commutent",
      "category": "Maths",
      "title": "Une CNS pour que f∘g = g∘f, sans diagonaliser",
      "excerpt": "Je bloque sur un exercice d’oral : on demande une condition nécessaire et suffisante sur les noyaux. Quelqu’un a une piste propre ?",
      "author": "Adam K.",
      "initials": "AK",
      "avatarColor": "lilac",
      "grade": "MP · Louis-le-Grand",
      "time": "il y a 4 h",
      "replies": 18,
      "views": "864",
      "upvotes": 52,
      "tags": [
        "algèbre",
        "oral",
        "endomorphismes"
      ],
      "pinned": false,
      "content": "Je bloque sur un exercice d’oral : on demande une CNS pour que deux endomorphismes diagonalisables commutent, sans passer par une diagonalisation simultanée. J’ai essayé de regarder ce qui se passe sur les noyaux de P(f) et P(g), mais je ne vois pas où utiliser la diagonalisabilité.\n\nUne piste ou un contre-exemple à me donner ?",
      "answers": [
        {
          "id": "r4",
          "author": "Lina B.",
          "initials": "LB",
          "avatarColor": "lime",
          "grade": "MP* · Ginette",
          "time": "il y a 3 h",
          "text": "Pense aux projecteurs spectraux. Si f est diagonalisable, les projecteurs sur ses espaces propres sont des polynômes en f. Commuter avec f revient à stabiliser ces espaces propres.",
          "upvotes": 33
        },
        {
          "id": "r5",
          "author": "Mehdi A.",
          "initials": "MA",
          "avatarColor": "sky",
          "grade": "MP · Hoche",
          "time": "il y a 2 h",
          "text": "Et si tu veux une CNS sans diagonaliser : f et g commutent ssi pour tout polynôme P, ker P(f) est stable par g (quand P(f) = 0 sur le spectre, il faut ajuster). C’est plus élégant à l’oral qu’on ne le pense.",
          "upvotes": 16
        }
      ]
    },
    {
      "id": "banque-ccinp-astuces",
      "category": "Concours",
      "title": "Vos meilleures astuces pour attaquer la banque CCINP",
      "excerpt": "Les sujets sont longs et la gestion du temps me tue. Vous commencez par quoi : les petites questions ou le problème principal ?",
      "author": "Sofia M.",
      "initials": "SM",
      "avatarColor": "peach",
      "grade": "MP · Chaptal",
      "time": "il y a 6 h",
      "replies": 42,
      "views": "2,1k",
      "upvotes": 117,
      "tags": [
        "CCINP",
        "stratégie",
        "annales"
      ],
      "pinned": false,
      "content": "Les sujets CCINP sont longs et la gestion du temps me tue. Vous commencez par quoi : les petites questions ou le problème principal ? Et vous faites vraiment les 3 problèmes dans l’ordre ?\n\nJe prends tous les conseils, même les plus basiques.",
      "answers": [
        {
          "id": "r6",
          "author": "Nour H.",
          "initials": "NH",
          "avatarColor": "butter",
          "grade": "MP* · Pasteur",
          "time": "il y a 5 h",
          "text": "Je survole 5 minutes pour repérer les questions accessibles. Ensuite, je fais les questions courtes de chaque problème avant d’attaquer les gros morceaux. L’objectif est de sécuriser des points tôt, pas de finir un problème entier.",
          "upvotes": 58
        },
        {
          "id": "r7",
          "author": "Yanis R.",
          "initials": "YR",
          "avatarColor": "mint",
          "grade": "MP* · Stan",
          "time": "il y a 4 h",
          "text": "Une règle simple : jamais plus de 10 minutes bloqué sur une question. Je note l’idée en une ligne et je passe. À la fin, je reviens avec un regard neuf. Ça m’a fait gagner au moins 2 points.",
          "upvotes": 36
        }
      ]
    },
    {
      "id": "fiches-electromagnetisme",
      "category": "Physique",
      "title": "Fiches d’électromagnétisme : on mutualise ?",
      "excerpt": "Je commence une fiche de synthèse sur Maxwell et l’induction. Je peux partager mon LaTeX ici, et on corrige à plusieurs ?",
      "author": "Nour H.",
      "initials": "NH",
      "avatarColor": "butter",
      "grade": "MP* · Pasteur",
      "time": "hier",
      "replies": 12,
      "views": "640",
      "upvotes": 73,
      "tags": [
        "LaTeX",
        "électromagnétisme",
        "fiches"
      ],
      "pinned": false,
      "content": "Je commence une fiche de synthèse sur Maxwell et l’induction. Je peux partager mon LaTeX ici, et on corrige à plusieurs ? L’idée serait d’avoir une fiche propre, avec les hypothèses, les pièges et les schémas minimaux.\n\nSi ça vous dit, je mets le fichier en commentaire ce soir et on relit ensemble.",
      "answers": [
        {
          "id": "r8",
          "author": "Lina B.",
          "initials": "LB",
          "avatarColor": "lime",
          "grade": "MP* · Ginette",
          "time": "hier",
          "text": "Partante pour la relecture ! Je peux ajouter la partie induction et les conventions de signe, c’est là que je fais toujours des erreurs.",
          "upvotes": 19
        }
      ]
    },
    {
      "id": "choisir-livre-info",
      "category": "Informatique",
      "title": "Quel livre pour progresser en informatique sans se noyer ?",
      "excerpt": "Le cours de mon lycée est très léger. Je cherche un livre accessible pour consolider les algos et Python avant les concours.",
      "author": "Mehdi A.",
      "initials": "MA",
      "avatarColor": "sky",
      "grade": "MP · Hoche",
      "time": "hier",
      "replies": 9,
      "views": "412",
      "upvotes": 24,
      "tags": [
        "Python",
        "livres",
        "algorithmes"
      ],
      "pinned": false,
      "content": "Le cours de mon lycée est très léger. Je cherche un livre accessible pour consolider les algos et Python avant les concours, sans tomber dans un traité de 900 pages.\n\nVous avez des références qui vous ont vraiment servi ?",
      "answers": [
        {
          "id": "r9",
          "author": "Adam K.",
          "initials": "AK",
          "avatarColor": "lilac",
          "grade": "MP · Louis-le-Grand",
          "time": "hier",
          "text": "Le cours d’info de la prépa + les annales suffisent largement. Si tu veux un supplément, regarde les ressources de France IOI pour les algos, c’est très progressif et gratuit.",
          "upvotes": 14
        }
      ]
    },
    {
      "id": "mp2i-c-par-ou-commencer",
      "category": "Informatique",
      "title": "MP2I : le C, ce n’est pas du Python",
      "excerpt": "J’arrive en MP2I et je découvre les pointeurs, la mémoire et les fuites. Vous avez une méthode pour progresser sans tout casser ?",
      "author": "Inès T.",
      "initials": "IT",
      "avatarColor": "lilac",
      "grade": "MP2I · Hoche",
      "time": "il y a 3 h",
      "replies": 2,
      "views": "740",
      "upvotes": 38,
      "tags": [
        "MP2I",
        "C",
        "pointeurs"
      ],
      "pinned": false,
      "content": "Je viens d’arriver en MP2I et le passage à C est brutal : pointeurs, allocation, chaînes de caractères, tout est manuel. En Python, je pouvais tester une idée en trois lignes ; là, je passe une heure à comprendre pourquoi mon programme segfault.\n\nVous avez des réflexes de débogage ou des exercices qui vous ont vraiment débloqué ?",
      "answers": [
        {
          "id": "r1",
          "author": "Adam K.",
          "initials": "AK",
          "avatarColor": "lime",
          "grade": "MPI* · LLG",
          "time": "il y a 2 h",
          "text": "Commence par dessiner la mémoire sur papier : chaque case, chaque adresse, chaque flèche. Les pointeurs deviennent beaucoup moins abstraits. Et compile avec -Wall -Wextra -g, ça évite une bonne partie des surprises.",
          "upvotes": 24
        },
        {
          "id": "r2",
          "author": "Sofia M.",
          "initials": "SM",
          "avatarColor": "peach",
          "grade": "MP2I · Ginette",
          "time": "il y a 1 h",
          "text": "Le debugger est ton ami. Apprends à poser un point d’arrêt et à afficher les valeurs au lieu de mettre des printf partout. Ça change la vie pour les segfaults.",
          "upvotes": 17
        }
      ]
    },
    {
      "id": "pcsi-choisir-pc-ou-psi",
      "category": "Méthode",
      "title": "PCSI : PC ou PSI, comment choisir sans se tromper ?",
      "excerpt": "Je suis en PCSI et le choix de spé approche. J’aime la chimie mais la SI me tente aussi. Quels critères ont vraiment compté pour vous ?",
      "author": "Mehdi A.",
      "initials": "MA",
      "avatarColor": "sky",
      "grade": "PCSI · Chaptal",
      "time": "il y a 5 h",
      "replies": 2,
      "views": "1,1k",
      "upvotes": 54,
      "tags": [
        "PCSI",
        "PC",
        "PSI",
        "orientation"
      ],
      "pinned": true,
      "content": "Le choix entre PC et PSI approche et je n’arrive pas à trancher. J’aime la chimie, mais j’ai peur de me fermer des portes en allant en PC. La PSI me semble plus large, mais la SI me demande beaucoup de travail.\n\nCeux qui sont passés par là : qu’est-ce qui a vraiment compté dans votre décision ?",
      "answers": [
        {
          "id": "r3",
          "author": "Lina B.",
          "initials": "LB",
          "avatarColor": "lime",
          "grade": "PC* · Ginette",
          "time": "il y a 4 h",
          "text": "Regarde les coefficients des concours que tu vises, pas seulement les matières que tu aimes. En PC, la chimie pèse lourd ; en PSI, la SI et les maths prennent plus de place. C’est le meilleur indicateur objectif.",
          "upvotes": 31
        },
        {
          "id": "r4",
          "author": "Yanis R.",
          "initials": "YR",
          "avatarColor": "mint",
          "grade": "PSI* · Stan",
          "time": "il y a 3 h",
          "text": "La SI n’est pas une matière mystérieuse : c’est de la modélisation avec des schémas-blocs. Si tu aimes comprendre des systèmes et faire des bilans, ça peut très bien se passer. Parle aux profs de SI avant de décider.",
          "upvotes": 22
        }
      ]
    },
    {
      "id": "concours-mpi-mode-emploi",
      "category": "Concours",
      "title": "Les concours MPI, ça ressemble à quoi ?",
      "excerpt": "Je suis en MP2I et je regarde déjà les épreuves MPI. Les maths restent-elles aussi importantes que l’info ?",
      "author": "Nour H.",
      "initials": "NH",
      "avatarColor": "butter",
      "grade": "MP2I · Pasteur",
      "time": "hier",
      "replies": 2,
      "views": "620",
      "upvotes": 29,
      "tags": [
        "MPI",
        "concours",
        "maths",
        "info"
      ],
      "pinned": false,
      "content": "Je regarde les annales MPI et j’ai l’impression que l’informatique prend beaucoup de place, mais que les maths restent le cœur des épreuves. Vous confirmez ? Et comment équilibrer les deux dans les révisions ?",
      "answers": [
        {
          "id": "r5",
          "author": "Adam K.",
          "initials": "AK",
          "avatarColor": "lime",
          "grade": "MPI* · LLG",
          "time": "il y a 20 h",
          "text": "Les maths restent centrales, surtout à l’X et aux Mines. L’info est souvent une épreuve de modélisation : il faut savoir coder, mais aussi justifier et analyser. Ne sacrifie jamais les maths pour l’info.",
          "upvotes": 26
        },
        {
          "id": "r6",
          "author": "Inès T.",
          "initials": "IT",
          "avatarColor": "lilac",
          "grade": "MPI · Hoche",
          "time": "il y a 18 h",
          "text": "Fais des annales en conditions réelles dès la fin de la sup. Tu verras vite où tu perds des points : c’est souvent la rédaction et la gestion du temps, pas la théorie.",
          "upvotes": 14
        }
      ]
    }
  ]
};
