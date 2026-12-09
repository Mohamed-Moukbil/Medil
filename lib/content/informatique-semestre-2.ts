import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME_2 = 2;
const THEME_2_TITLE = "Représentation de l’information";
const THEME_3 = 3;
const THEME_3_TITLE = "Données et algorithmes";

export const INFORMATIQUE_SEMESTER_2: ComputerScienceCourseChapter[] = [
  {
    id: "methodes-programmation-analyse",
    number: "2.1",
    semester: 2,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Méthodes de programmation et analyse des algorithmes.",
    objectives: [
      "Structurer un programme en fonctions et en modules.",
      "Prouver la correction d’une boucle par invariant.",
      "Estimer la complexité temporelle et spatiale.",
    ],
    sections: [
      {
        id: "specifier-prouver-tester",
        kicker: "Cours",
        title: "Spécifier, prouver, tester",
        paragraphs: [
          String.raw`Une fonction se définit par sa spécification : préconditions, postcondition et effets. L’invariant de boucle décrit ce qui reste vrai à chaque tour et permet de prouver la correction.`,
          String.raw`Les tests couvrent les cas limites — vide, un élément, doublons, valeurs extrêmes — et les jeux aléatoires ; ils ne remplacent pas la preuve mais la complètent.`,
        ],
        formula: String.raw`\{\text{pré}\}\ \text{programme}\ \{\text{post}\}`,
        note: "Un invariant faux ne prouve rien ; le vérifier à l’initialisation, à chaque tour et à la sortie.",
      },
      {
        id: "complexite",
        kicker: "Méthode",
        title: "Complexité",
        paragraphs: [
          String.raw`La complexité temporelle compte les opérations élémentaires en fonction de la taille de l’entrée ; la complexité spatiale compte la mémoire supplémentaire.`,
          String.raw`On distingue le pire cas, le cas moyen et le meilleur cas. Les notations <span class="inline-tex" data-tex="O"></span>, <span class="inline-tex" data-tex="\Theta"></span> et <span class="inline-tex" data-tex="\Omega"></span> comparent les ordres de grandeur.`,
        ],
        formula: String.raw`T(n)=O(f(n))\iff\exists c>0,\ \exists n_0,\ \forall n\ge n_0,\ T(n)\le c\,f(n)`,
        note: "Deux algorithmes de même complexité peuvent différer par la constante ; mesurer avant d’optimiser.",
      },
    ],
  },
  {
    id: "representation-des-nombres",
    number: "2.2",
    semester: 2,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Représentation des nombres.",
    objectives: [
      "Passer d’une base à une autre.",
      "Comprendre la représentation binaire des entiers.",
      "Expliquer les limites des nombres flottants.",
    ],
    sections: [
      {
        id: "entiers-bases",
        kicker: "Cours",
        title: "Entiers et bases",
        paragraphs: [
          String.raw`En base <span class="inline-tex" data-tex="b"></span>, un entier s’écrit comme une combinaison de puissances de <span class="inline-tex" data-tex="b"></span>. L’ordinateur utilise la base 2 ; l’hexadécimal (base 16) sert de notation compacte.`,
          String.raw`Les entiers signés se représentent en complément à deux : le bit de poids fort porte le signe, ce qui simplifie l’addition.`,
        ],
        formula: String.raw`n=\sum_{k=0}^{p}b_k\,2^k,\qquad -n=\overline{n}+1`,
        note: "La taille d’un entier est finie ; un dépassement de capacité produit un résultat faux ou une erreur selon le langage.",
      },
      {
        id: "nombres-flottants",
        kicker: "Méthode",
        title: "Nombres flottants",
        paragraphs: [
          String.raw`Un flottant est codé par un signe, une mantisse et un exposant : <span class="inline-tex" data-tex="x=(-1)^s\times m\times 2^e"></span>. La précision est relative, pas absolue.`,
          String.raw`Les opérations introduisent des erreurs d’arrondi ; comparer deux flottants avec une tolérance et éviter les soustractions de nombres proches.`,
        ],
        formula: String.raw`x=(-1)^s\,m\,2^{e},\qquad |x-\text{fl}(x)|\le\varepsilon\,|x|`,
        note: "0,1 + 0,2 n’est pas exactement 0,3 en binaire ; utiliser math.isclose plutôt qu’une égalité stricte.",
      },
    ],
  },
  {
    id: "bases-des-graphes",
    number: "2.3",
    semester: 2,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Bases des graphes, plus courts chemins.",
    objectives: [
      "Modéliser un problème par un graphe.",
      "Parcourir un graphe en largeur ou en profondeur.",
      "Calculer un plus court chemin.",
    ],
    sections: [
      {
        id: "representer-parcourir",
        kicker: "Cours",
        title: "Représenter et parcourir",
        paragraphs: [
          String.raw`Un graphe est un ensemble de sommets reliés par des arêtes, orientées ou non, pondérées ou non. On le représente par une matrice d’adjacence ou par des listes d’adjacence.`,
          String.raw`Le parcours en largeur explore par niveaux et donne les distances en nombre d’arêtes ; le parcours en profondeur suit un chemin jusqu’au bout avant de revenir.`,
        ],
        formula: String.raw`G=(V,E),\qquad |V|=n,\ |E|=m`,
        note: "Les listes d’adjacence sont préférables pour les graphes creux ; la matrice convient aux graphes denses ou aux tests d’adjacence en temps constant.",
      },
      {
        id: "plus-courts-chemins",
        kicker: "Méthode",
        title: "Plus courts chemins",
        paragraphs: [
          String.raw`L’algorithme de Dijkstra calcule les plus courts chemins depuis une source dans un graphe à poids positifs : il extrait à chaque étape le sommet non visité de distance minimale, puis relaxe ses voisins.`,
          String.raw`Bellman-Ford gère les poids négatifs et détecte les cycles négatifs. Floyd-Warshall calcule tous les couples de sommets en <span class="inline-tex" data-tex="O(n^3)"></span>.`,
        ],
        formula: String.raw`d(v)\leftarrow\min\bigl(d(v),\,d(u)+w(u,v)\bigr)`,
        note: "Dijkstra ne s’applique pas aux poids négatifs ; vérifier les hypothèses avant de l’utiliser.",
      },
    ],
  },
  {
    id: "bases-de-donnees",
    number: "3.1",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Bases de données.",
    objectives: [
      "Concevoir un schéma relationnel.",
      "Écrire des requêtes SQL.",
      "Comprendre clés, contraintes et jointures.",
    ],
    sections: [
      {
        id: "tables-cles-contraintes",
        kicker: "Cours",
        title: "Tables, clés et contraintes",
        paragraphs: [
          String.raw`Une base relationnelle stocke les données dans des tables ; chaque ligne est un enregistrement, chaque colonne un attribut. La clé primaire identifie une ligne, la clé étrangère référence une autre table.`,
          String.raw`Les contraintes — unicité, non-nullité, intégrité référentielle — garantissent la cohérence ; le schéma se conçoit avant les données.`,
        ],
        formula: String.raw`R(A_1,\dots,A_n),\qquad K\subseteq\{A_1,\dots,A_n\}`,
        note: "Ne pas stocker plusieurs valeurs dans une même colonne : une table bien normalisée évite les anomalies de mise à jour.",
      },
      {
        id: "interroger-sql",
        kicker: "Méthode",
        title: "Interroger avec SQL",
        paragraphs: [
          String.raw`<code>SELECT</code> projette des colonnes, <code>WHERE</code> filtre des lignes, <code>JOIN</code> combine des tables, <code>GROUP BY</code> agrège et <code>ORDER BY</code> trie. Une requête se lit dans cet ordre logique.`,
          String.raw`Les jointures s’écrivent avec une condition explicite ; les agrégats — <code>COUNT</code>, <code>SUM</code>, <code>AVG</code> — se calculent par groupe et se filtrent avec <code>HAVING</code>.`,
        ],
        formula: String.raw`\pi_{A}\bigl(\sigma_{\text{condition}}(R\bowtie S)\bigr)`,
        note: "WHERE filtre avant l’agrégation, HAVING après ; confondre les deux fausse les résultats.",
      },
    ],
  },
  {
    id: "dictionnaires-programmation-dynamique",
    number: "3.2",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Dictionnaires et programmation dynamique.",
    objectives: [
      "Mémoïser des résultats intermédiaires.",
      "Écrire une relation de récurrence.",
      "Résoudre un problème d’optimisation par programmation dynamique.",
    ],
    sections: [
      {
        id: "memoisation",
        kicker: "Cours",
        title: "Mémoïsation",
        paragraphs: [
          String.raw`La programmation dynamique évite de recalculer plusieurs fois le même sous-problème. La mémoïsation stocke les résultats dans un dictionnaire ou dans un tableau.`,
          String.raw`On définit l’état, la transition et le cas de base ; l’ordre de calcul doit garantir que les sous-problèmes sont résolus avant le problème principal.`,
        ],
        formula: String.raw`F(n)=F(n-1)+F(n-2),\qquad F(0)=0,\ F(1)=1`,
        note: "Sans mémoïsation, la suite de Fibonacci est exponentielle ; avec elle, elle devient linéaire.",
      },
      {
        id: "optimisation-dp",
        kicker: "Méthode",
        title: "Optimisation",
        paragraphs: [
          String.raw`Le sac à dos, le rendu de monnaie ou la plus longue sous-séquence commune se résolvent par programmation dynamique : on remplit une table où chaque cellule combine des solutions déjà calculées.`,
          String.raw`La complexité dépend du nombre d’états et du coût d’une transition ; la table peut souvent être réduite à une ligne si les dépendances le permettent.`,
        ],
        formula: String.raw`F(i,c)=\max\bigl(F(i-1,c),\,F(i-1,c-w_i)+v_i\bigr)`,
        note: "Bien identifier l’état : un mauvais découpage conduit à une table inutilement grande ou à une récurrence incorrecte.",
      },
    ],
  },
  {
    id: "algorithmique-ia-jeux",
    number: "3.3",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Algorithmique pour l’intelligence artificielle et l’étude des jeux.",
    objectives: [
      "Modéliser un jeu à deux joueurs.",
      "Appliquer minimax et l’élagage alpha-bêta.",
      "Comprendre le principe de l’apprentissage par renforcement.",
    ],
    sections: [
      {
        id: "jeux-minimax",
        kicker: "Cours",
        title: "Jeux et minimax",
        paragraphs: [
          String.raw`Un jeu à somme nulle se modélise par un arbre : les nœuds sont des positions, les arêtes des coups. Un joueur maximise le score, l’autre le minimise.`,
          String.raw`Minimax évalue récursivement l’arbre jusqu’aux feuilles ; l’élagage alpha-bêta coupe les branches qui ne peuvent pas changer la décision.`,
        ],
        formula: String.raw`V(s)=\max_{a}\min_{s'}\ V(s')`,
        note: "L’arbre de jeu croît exponentiellement ; limiter la profondeur ou utiliser une fonction d’évaluation heuristique.",
      },
      {
        id: "apprendre-experience",
        kicker: "Méthode",
        title: "Apprendre par l’expérience",
        paragraphs: [
          String.raw`L’apprentissage par renforcement fait interagir un agent avec un environnement : il reçoit une récompense et met à jour une valeur d’action.`,
          String.raw`La règle de mise à jour combine la récompense immédiate et la valeur future estimée ; le taux d’apprentissage règle la vitesse de convergence.`,
        ],
        formula: String.raw`Q(s,a)\leftarrow Q(s,a)+\alpha\bigl(r+\gamma\max_{a'}Q(s',a')-Q(s,a)\bigr)`,
        note: "Explorer trop peu conduit à une politique sous-optimale ; le compromis exploration / exploitation est central.",
      },
    ],
  },
];
