import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME_3 = 3;
const THEME_3_TITLE = "Structures de données";
const THEME_4 = 4;
const THEME_4_TITLE = "Algorithmique";
const THEME_6 = 6;
const THEME_6_TITLE = "Logique";
const THEME_7 = 7;
const THEME_7_TITLE = "Bases de données";

export const INFORMATIQUE_MP2I_SEMESTER_2: ComputerScienceCourseChapter[] = [
  {
    id: "structures-hierarchiques",
    number: "3.3",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Structures de données hiérarchiques.",
    objectives: [
      "Représenter arbres et arbres binaires.",
      "Parcourir un arbre dans différents ordres.",
      "Estimer les coûts des opérations.",
    ],
    sections: [
      {
        id: "arbres-parcours",
        kicker: "Cours",
        title: "Arbres et parcours",
        paragraphs: [
          String.raw`Un arbre est un nœud racine et des sous-arbres ; un arbre binaire limite à deux enfants. La hauteur mesure le plus long chemin de la racine à une feuille.`,
          String.raw`Les parcours préfixe, infixe et suffixe visitent la racine avant, entre ou après les sous-arbres ; le parcours en largeur utilise une file.`,
        ],
        formula: String.raw`\text{taille}(A)=1+\text{taille}(G)+\text{taille}(D)`,
        note: "Un arbre binaire de recherche stocke les clés ordonnées : l’infixe donne l’ordre croissant, mais un arbre déséquilibré dégénère en liste.",
      },
      {
        id: "arbres-equilibres",
        kicker: "Méthode",
        title: "Arbres équilibrés",
        paragraphs: [
          String.raw`Les arbres AVL et rouges-noirs maintiennent une hauteur logarithmique par rotations ; les opérations restent en <span class="inline-tex" data-tex="O(\log n)"></span>.`,
          String.raw`Un tas binaire est un arbre presque complet stocké dans un tableau ; il donne accès au minimum en <span class="inline-tex" data-tex="O(1)"></span> et aux insertions en <span class="inline-tex" data-tex="O(\log n)"></span>.`,
        ],
        formula: String.raw`h=\Theta(\log n)\ \text{si équilibré}`,
        note: "Le choix de l’arbre dépend des opérations : recherche ordonnée, priorité ou simple hiérarchie.",
      },
    ],
  },
  {
    id: "structures-relationnelles",
    number: "3.4",
    semester: 2,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Structures de données relationnelles.",
    objectives: [
      "Représenter des relations sous forme de tables.",
      "Comprendre clés et dépendances fonctionnelles.",
      "Passer d’un modèle entité-association à un schéma relationnel.",
    ],
    sections: [
      {
        id: "relations-cles",
        kicker: "Cours",
        title: "Relations et clés",
        paragraphs: [
          String.raw`Une relation est un ensemble de tuples sur des attributs ; une clé identifie un tuple. Les dépendances fonctionnelles expriment qu’un attribut en détermine un autre.`,
          String.raw`La normalisation — première, deuxième et troisième forme normale — élimine les redondances et les anomalies de mise à jour.`,
        ],
        formula: String.raw`R(A,B,C),\qquad A\to B`,
        note: "Une table sans clé primaire n’est pas une relation bien formée : rien n’empêche alors les doublons.",
      },
      {
        id: "modele-schema",
        kicker: "Méthode",
        title: "Du modèle au schéma",
        paragraphs: [
          String.raw`Un modèle entité-association se traduit en tables : chaque entité devient une relation, chaque association plusieurs-à-plusieurs devient une relation avec les clés des entités.`,
          String.raw`Les clés étrangères matérialisent les liens et garantissent l’intégrité référentielle ; les contraintes se déclarent dans le schéma.`,
        ],
        formula: String.raw`\text{association}\to\text{table de jointure}`,
        note: "Une association un-à-plusieurs se traduit par une clé étrangère du côté « plusieurs », pas par une table supplémentaire.",
      },
    ],
  },
  {
    id: "exploration-exhaustive",
    number: "4.2",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Exploration exhaustive.",
    objectives: [
      "Explorer systématiquement un espace de solutions.",
      "Écrire un algorithme de backtracking.",
      "Évaluer le coût de l’exploration.",
    ],
    sections: [
      {
        id: "backtracking",
        kicker: "Cours",
        title: "Backtracking",
        paragraphs: [
          String.raw`L’exploration exhaustive parcourt toutes les combinaisons possibles ; le backtracking construit une solution partielle, l’étend, puis revient sur ses choix.`,
          String.raw`On élague dès qu’une solution partielle viole une contrainte ; le coût reste exponentiel dans le pire cas.`,
        ],
        formula: String.raw`T(n)=b^n\ \text{sans élagage}`,
        note: "Un backtracking correct doit restaurer l’état avant chaque retour ; oublier une annulation fausse toutes les branches suivantes.",
      },
      {
        id: "enumeration-contraintes",
        kicker: "Méthode",
        title: "Énumération et contraintes",
        paragraphs: [
          String.raw`Les problèmes de permutations, de combinaisons ou de sac à dos se prêtent à l’exploration exhaustive avec contraintes.`,
          String.raw`Le choix de l’ordre des branches influence fortement le temps pratique, même si la complexité asymptotique reste la même.`,
        ],
        formula: String.raw`\binom{n}{k}=\frac{n!}{k!\,(n-k)!}`,
        note: "Toujours estimer la taille de l’espace avant d’écrire le programme : 2^n devient vite inutilisable.",
      },
    ],
  },
  {
    id: "decomposition-sous-problemes",
    number: "4.3",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Décomposition d’un problème en sous-problèmes.",
    objectives: [
      "Reconnaître une structure récursive.",
      "Écrire un algorithme divise-pour-régner.",
      "Choisir entre mémoïsation et programmation dynamique.",
    ],
    sections: [
      {
        id: "diviser-regner",
        kicker: "Cours",
        title: "Diviser pour régner",
        paragraphs: [
          String.raw`On découpe le problème en sous-problèmes indépendants de même nature, on les résout récursivement, puis on combine les résultats.`,
          String.raw`Le tri fusion et la recherche dichotomique en sont les exemples canoniques ; la complexité se lit dans la relation de récurrence.`,
        ],
        formula: String.raw`T(n)=aT(n/b)+f(n)`,
        note: "Le découpage doit produire des sous-problèmes strictement plus petits, sinon la récursion ne termine pas.",
      },
      {
        id: "memoisation-dp",
        kicker: "Méthode",
        title: "Mémoïsation et programmation dynamique",
        paragraphs: [
          String.raw`Quand les sous-problèmes se répètent, on stocke leurs résultats dans une table ; on passe d’une complexité exponentielle à une complexité polynomiale.`,
          String.raw`La programmation dynamique remplit la table dans un ordre qui garantit la disponibilité des dépendances ; on peut souvent réduire la mémoire.`,
        ],
        formula: String.raw`T(n)=T(n-1)+T(n-2)\ \Rightarrow\ O(n)\ \text{avec mémoïsation}`,
        note: "Identifier l’état est l’étape décisive : deux états équivalents doivent être fusionnés, deux états différents ne doivent pas l’être.",
      },
    ],
  },
  {
    id: "algorithmique-textes",
    number: "4.4",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Algorithmique des textes.",
    objectives: [
      "Rechercher un motif dans un texte.",
      "Comprendre les automates et les expressions régulières.",
      "Comparer les algorithmes naïf et linéaire.",
    ],
    sections: [
      {
        id: "recherche-motif",
        kicker: "Cours",
        title: "Recherche de motif",
        paragraphs: [
          String.raw`La recherche naïve compare le motif à chaque position du texte, en <span class="inline-tex" data-tex="O(nm)"></span> dans le pire cas. L’algorithme de Knuth-Morris-Pratt calcule un tableau de préfixes pour éviter les comparaisons redondantes.`,
          String.raw`Les algorithmes de Boyer-Moore et Rabin-Karp exploitent respectivement les sauts et le hachage ; le choix dépend de la taille du motif et de l’alphabet.`,
        ],
        formula: String.raw`T_{\text{naïf}}(n,m)=O(nm),\qquad T_{\text{KMP}}=O(n+m)`,
        note: "Un motif vide ou plus long que le texte doit être traité explicitement pour éviter les accès hors bornes.",
      },
      {
        id: "automates-expressions",
        kicker: "Méthode",
        title: "Automates et expressions",
        paragraphs: [
          String.raw`Une expression régulière décrit un ensemble de mots ; on peut la compiler en automate fini déterministe qui reconnaît le langage en temps linéaire.`,
          String.raw`Les automates se manipulent par états et transitions ; le produit d’automates permet l’intersection et le complément.`,
        ],
        formula: String.raw`\text{regex}\to\text{NFA}\to\text{DFA}`,
        note: "Les expressions régulières ne comptent pas les parenthèses imbriquées ; pour cela, il faut un automate à pile ou une grammaire.",
      },
    ],
  },
  {
    id: "algorithmique-graphes",
    number: "4.5",
    semester: 2,
    theme: THEME_4,
    themeTitle: THEME_4_TITLE,
    title: "Algorithmique des graphes.",
    objectives: [
      "Représenter un graphe efficacement.",
      "Parcourir un graphe.",
      "Calculer des chemins et des composantes.",
    ],
    sections: [
      {
        id: "parcours-composantes",
        kicker: "Cours",
        title: "Parcours et composantes",
        paragraphs: [
          String.raw`Le parcours en largeur donne les distances en nombre d’arêtes ; le parcours en profondeur révèle les cycles, les composantes connexes et les ordres topologiques.`,
          String.raw`Les deux parcours sont en <span class="inline-tex" data-tex="O(V+E)"></span> avec des listes d’adjacence ; la matrice d’adjacence coûte <span class="inline-tex" data-tex="O(V^2)"></span> en mémoire.`,
        ],
        formula: String.raw`T=O(V+E)`,
        note: "Marquer un sommet dès son empilement, pas à son dépilement, évite les doublons dans la file.",
      },
      {
        id: "chemins-arbres-couvrants",
        kicker: "Méthode",
        title: "Chemins et arbres couvrants",
        paragraphs: [
          String.raw`Dijkstra calcule les plus courts chemins à poids positifs ; Bellman-Ford gère les poids négatifs ; Floyd-Warshall calcule tous les couples.`,
          String.raw`Kruskal et Prim construisent un arbre couvrant de poids minimal ; Kruskal trie les arêtes et utilise une structure union-find.`,
        ],
        formula: String.raw`d(v)\leftarrow\min\bigl(d(v),\,d(u)+w(u,v)\bigr)`,
        note: "Un graphe non connexe n’a pas d’arbre couvrant ; il faut alors parler de forêt couvrante.",
      },
    ],
  },
  {
    id: "syntaxe-formules-logiques",
    number: "6.1",
    semester: 2,
    theme: THEME_6,
    themeTitle: THEME_6_TITLE,
    title: "Syntaxe des formules logiques.",
    objectives: [
      "Définir la syntaxe du calcul propositionnel.",
      "Distinguer formule, variable et connecteur.",
      "Construire et représenter des arbres syntaxiques.",
    ],
    sections: [
      {
        id: "alphabet-formules",
        kicker: "Cours",
        title: "Alphabet et formules",
        paragraphs: [
          String.raw`Une formule propositionnelle se construit à partir de variables, des connecteurs <span class="inline-tex" data-tex="\neg"></span>, <span class="inline-tex" data-tex="\wedge"></span>, <span class="inline-tex" data-tex="\vee"></span>, <span class="inline-tex" data-tex="\to"></span>, <span class="inline-tex" data-tex="\leftrightarrow"></span> et de parenthèses. La définition est inductive.`,
          String.raw`L’arbre syntaxique rend la structure explicite ; la priorité des connecteurs permet d’omettre certaines parenthèses.`,
        ],
        formula: String.raw`F::=p\mid\neg F\mid F\wedge F\mid F\vee F\mid F\to F`,
        note: "Une formule n’est pas une suite de caractères arbitraire : les parenthèses et l’arité des connecteurs doivent être respectées.",
      },
      {
        id: "substitution-occurrences",
        kicker: "Méthode",
        title: "Substitution et occurrences",
        paragraphs: [
          String.raw`Une substitution remplace une variable par une formule ; elle doit être appliquée à toutes les occurrences et éviter les captures.`,
          String.raw`Les notions d’occurrence libre et liée préparent la logique du premier ordre, où les quantificateurs introduisent des variables liées.`,
        ],
        formula: String.raw`F[p:=\varphi]`,
        note: "Deux formules syntaxiquement différentes peuvent avoir la même sémantique ; la syntaxe précède l’interprétation.",
      },
    ],
  },
  {
    id: "semantique-verite",
    number: "6.2",
    semester: 2,
    theme: THEME_6,
    themeTitle: THEME_6_TITLE,
    title: "Sémantique de vérité du calcul propositionnel.",
    objectives: [
      "Évaluer une formule dans une valuation.",
      "Construire une table de vérité.",
      "Reconnaître tautologies, contradictions et équivalences.",
    ],
    sections: [
      {
        id: "valuations-tables",
        kicker: "Cours",
        title: "Valuations et tables de vérité",
        paragraphs: [
          String.raw`Une valuation associe à chaque variable une valeur vrai ou faux ; elle s’étend aux formules par les tables de vérité des connecteurs.`,
          String.raw`La table de vérité énumère les <span class="inline-tex" data-tex="2^n"></span> valuations possibles ; elle permet de vérifier une tautologie ou une équivalence.`,
        ],
        formula: String.raw`\llbracket F\rrbracket_\nu\in\{\text{vrai},\text{faux}\}`,
        note: "Une formule avec n variables demande 2^n lignes ; au-delà de quelques variables, préférer une méthode symbolique.",
      },
      {
        id: "equivalences-formes-normales",
        kicker: "Méthode",
        title: "Équivalences et formes normales",
        paragraphs: [
          String.raw`Deux formules sont équivalentes si elles ont la même valeur pour toute valuation. Les lois de De Morgan, la distributivité et l’implication matérielle permettent de transformer les formules.`,
          String.raw`Toute formule se met en forme normale conjonctive ou disjonctive ; ces formes servent aux preuves et à la satisfaisabilité.`,
        ],
        formula: String.raw`\neg(p\wedge q)\equiv\neg p\vee\neg q`,
        note: "L’équivalence logique n’est pas l’égalité syntaxique ; on la prouve par table de vérité ou par transformations valides.",
      },
    ],
  },
  {
    id: "bases-de-donnees",
    number: "7",
    semester: 2,
    theme: THEME_7,
    themeTitle: THEME_7_TITLE,
    title: "Bases de données.",
    objectives: [
      "Concevoir une base relationnelle.",
      "Écrire des requêtes SQL.",
      "Comprendre contraintes et jointures.",
    ],
    sections: [
      {
        id: "schema-contraintes",
        kicker: "Cours",
        title: "Schéma et contraintes",
        paragraphs: [
          String.raw`Une base relationnelle organise les données en tables ; la clé primaire identifie une ligne, la clé étrangère référence une autre table.`,
          String.raw`Les contraintes d’unicité, de non-nullité et d’intégrité référentielle garantissent la cohérence ; le schéma précède les données.`,
        ],
        formula: String.raw`R(A_1,\dots,A_n),\qquad K\subseteq\{A_1,\dots,A_n\}`,
        note: "Une colonne ne doit contenir qu’une valeur atomique ; la répétition de groupes viole la première forme normale.",
      },
      {
        id: "sql-algebre",
        kicker: "Méthode",
        title: "SQL et algèbre relationnelle",
        paragraphs: [
          String.raw`<code>SELECT</code> projette, <code>WHERE</code> filtre, <code>JOIN</code> combine, <code>GROUP BY</code> agrège et <code>ORDER BY</code> trie. Une requête correspond à une expression d’algèbre relationnelle.`,
          String.raw`Les agrégats se filtrent avec <code>HAVING</code> après regroupement ; les jointures externes conservent les lignes sans correspondance.`,
        ],
        formula: String.raw`\pi_{A}\bigl(\sigma_{\text{cond}}(R\bowtie S)\bigr)`,
        note: "WHERE s’applique avant l’agrégation, HAVING après ; les confondre change le résultat.",
      },
    ],
  },
];
