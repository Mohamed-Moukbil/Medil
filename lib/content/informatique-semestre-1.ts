import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME = 1;
const THEME_TITLE = "Algorithmique et programmation";

export const INFORMATIQUE_SEMESTER_1: ComputerScienceCourseChapter[] = [
  {
    id: "recherche-sequentielle-dictionnaire",
    number: "1.1",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Recherche séquentielle dans un tableau. Dictionnaire.",
    objectives: [
      "Parcourir un tableau pour y chercher une valeur.",
      "Distinguer recherche séquentielle et accès par clé dans un dictionnaire.",
      "Choisir la structure adaptée au problème.",
    ],
    sections: [
      {
        id: "recherche-sequentielle",
        kicker: "Cours",
        title: "La recherche séquentielle",
        paragraphs: [
          String.raw`On parcourt les éléments du tableau de l’indice <span class="inline-tex" data-tex="0"></span> à <span class="inline-tex" data-tex="n-1"></span> jusqu’à trouver la valeur cherchée. Si on atteint la fin, la valeur est absente. Le coût est linéaire, en <span class="inline-tex" data-tex="O(n)"></span>, et le pire cas correspond à une valeur absente ou placée en dernier.`,
          String.raw`Le parcours doit rester borné : on distingue l’indice de boucle et la valeur cherchée, et on traite le cas du tableau vide avant d’entrer dans la boucle.`,
        ],
        formula: String.raw`T(n)=O(n),\qquad T_{\min}(n)=O(1)`,
        note: "La recherche séquentielle ne suppose aucun ordre du tableau : c’est sa force et sa limite.",
      },
      {
        id: "dictionnaire",
        kicker: "Structure",
        title: "Le dictionnaire",
        paragraphs: [
          String.raw`Un dictionnaire associe une clé à une valeur ; il permet d’accéder à une valeur par sa clé sans parcourir toutes les entrées. En Python, un <span class="inline-tex" data-tex="\texttt{dict}"></span> réalise une table de hachage.`,
          String.raw`L’opération <span class="inline-tex" data-tex="d[k]"></span> est en moyenne en <span class="inline-tex" data-tex="O(1)"></span>, mais le pire cas reste en <span class="inline-tex" data-tex="O(n)"></span>. L’ordre d’itération n’est pas garanti et une clé absente lève une exception : utiliser <span class="inline-tex" data-tex="\texttt{get}"></span> pour un accès prudent.`,
        ],
        formula: String.raw`\text{clé}\mapsto\text{valeur},\qquad T_{\text{moyen}}=O(1)`,
        note: "On choisit un dictionnaire dès que le problème est un comptage ou une association clé → valeur, et un tableau quand l’ordre et l’indice importent.",
      },
    ],
  },
  {
    id: "manipulations-tableau",
    number: "1.2",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Manipulations élémentaires d’un tableau unidimensionnel.",
    objectives: [
      "Créer, parcourir et modifier un tableau.",
      "Calculer une somme, une moyenne, un minimum ou un maximum.",
      "Éviter les erreurs d’indice et les alias.",
    ],
    sections: [
      {
        id: "parcourir-agreger",
        kicker: "Cours",
        title: "Parcourir et agréger",
        paragraphs: [
          String.raw`Un tableau est une suite finie d’éléments indicés de <span class="inline-tex" data-tex="0"></span> à <span class="inline-tex" data-tex="n-1"></span>, stockés de façon contiguë. Le parcours par indice permet de lire et d’écrire ; le parcours par valeur ne convient qu’à la lecture.`,
          String.raw`Les agrégats classiques — somme, moyenne, minimum, maximum — s’écrivent en une seule passe avec un accumulateur correctement initialisé : <span class="inline-tex" data-tex="0"></span> pour une somme, premier élément pour un extremum.`,
        ],
        formula: String.raw`\sum_{k=0}^{n-1}t[k],\qquad \bar t=\frac1n\sum_{k=0}^{n-1}t[k]`,
        note: "Pour un extremum, ne jamais initialiser à 0 : un tableau de nombres tous négatifs donnerait un résultat faux.",
      },
      {
        id: "modifier-sans-casser",
        kicker: "Méthode",
        title: "Modifier sans casser",
        paragraphs: [
          String.raw`Une affectation <span class="inline-tex" data-tex="t[i]=x"></span> modifie le tableau en place ; une affectation de tableau <span class="inline-tex" data-tex="u=t"></span> crée un alias, pas une copie. Pour copier, on utilise <span class="inline-tex" data-tex="\texttt{t.copy()}"></span> ou une compréhension de liste.`,
          String.raw`L’insertion ou la suppression au milieu décale les éléments et coûte <span class="inline-tex" data-tex="O(n)"></span> ; l’ajout en fin de tableau est amorti en <span class="inline-tex" data-tex="O(1)"></span>.`,
        ],
        formula: String.raw`\text{insertion au milieu}:O(n),\qquad \text{ajout final}:O(1)`,
        note: "En Python, les indices négatifs partent de la fin ; une boucle doit rester dans l’intervalle 0…n−1.",
      },
    ],
  },
  {
    id: "boucles-imbriquees",
    number: "1.3",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Algorithmes opérant sur une structure séquentielle par boucles imbriquées.",
    objectives: [
      "Reconnaître les problèmes à double parcours.",
      "Écrire des boucles imbriquées correctes.",
      "Estimer une complexité quadratique.",
    ],
    sections: [
      {
        id: "deux-indices",
        kicker: "Cours",
        title: "Deux indices, deux parcours",
        paragraphs: [
          String.raw`De nombreux algorithmes comparent chaque élément à tous les autres : recherche de doublons, de couples vérifiant une propriété, calcul de distances, tri par insertion ou par sélection.`,
          String.raw`La boucle externe fixe un premier indice <span class="inline-tex" data-tex="i"></span> ; la boucle interne parcourt les indices <span class="inline-tex" data-tex="j"></span> utiles, souvent <span class="inline-tex" data-tex="j&gt;i"></span> pour éviter de traiter deux fois le même couple.`,
        ],
        formula: String.raw`\sum_{i=0}^{n-1}\sum_{j=i+1}^{n-1}1=\frac{n(n-1)}2=O(n^2)`,
        note: "Écrire la borne de la boucle interne en fonction de i évite les répétitions et divise le travail par deux.",
      },
      {
        id: "compter-accumuler",
        kicker: "Méthode",
        title: "Compter et accumuler",
        paragraphs: [
          String.raw`Les boucles imbriquées servent aussi à compter des occurrences ou à construire une table : pour chaque <span class="inline-tex" data-tex="i"></span>, on met à jour un compteur ou une cellule <span class="inline-tex" data-tex="\texttt{res}[i][j]"></span>.`,
          String.raw`Avant d’écrire le code, formaliser ce que représentent <span class="inline-tex" data-tex="i"></span>, <span class="inline-tex" data-tex="j"></span> et l’accumulateur ; la complexité est le produit des tailles des deux boucles.`,
        ],
        formula: String.raw`T(n)=O(n^2),\qquad \text{mémoire}=O(1)\ \text{ou}\ O(n^2)`,
        note: "Si une boucle imbriquée dépasse quelques millions d’itérations, chercher une structure plus efficace : dictionnaire, tri ou deux pointeurs.",
      },
    ],
  },
  {
    id: "modules-bibliotheques",
    number: "1.4",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Utilisation de modules, de bibliothèques.",
    objectives: [
      "Importer et utiliser un module de la bibliothèque standard.",
      "Écrire un module réutilisable.",
      "Choisir une bibliothèque sans réinventer la roue.",
    ],
    sections: [
      {
        id: "importer-qualifier",
        kicker: "Cours",
        title: "Importer et qualifier",
        paragraphs: [
          String.raw`Un module regroupe des fonctions, des constantes et des classes dans un espace de noms. <span class="inline-tex" data-tex="\texttt{import math}"></span> qualifie les appels (<span class="inline-tex" data-tex="\texttt{math.sqrt}"></span>), tandis que <span class="inline-tex" data-tex="\texttt{from math import sqrt}"></span> importe le nom directement.`,
          String.raw`La bibliothèque standard couvre les mathématiques, les fichiers, le hasard, les dates et les structures de données ; une bibliothèque tierce s’installe puis s’importe de la même façon.`,
        ],
        formula: String.raw`\texttt{import math}\quad\text{puis}\quad\texttt{math.sqrt(x)}`,
        note: "Éviter <code>from module import *</code> : les noms importés deviennent ambigus et peuvent masquer des variables locales.",
      },
      {
        id: "concevoir-module",
        kicker: "Méthode",
        title: "Concevoir un module",
        paragraphs: [
          String.raw`Un module se compose de fonctions courtes, d’une docstring et d’un bloc <span class="inline-tex" data-tex="\texttt{if \_\_name\_\_ == '\_\_main\_\_':}"></span> pour les tests manuels. Il ne doit pas exécuter de code au simple import.`,
          String.raw`Regrouper par responsabilité : un module pour les entrées-sorties, un pour les calculs, un pour l’affichage. Les dépendances restent explicites et testables.`,
        ],
        formula: String.raw`\text{module}:\ \text{fonctions}+\text{constantes}`,
        note: "Un bon module expose peu de noms et documente ses fonctions ; les détails restent privés.",
      },
    ],
  },
  {
    id: "algorithmes-dichotomiques",
    number: "1.5",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Algorithmes dichotomiques.",
    objectives: [
      "Appliquer la dichotomie sur un tableau trié.",
      "Écrire une recherche bornée sans erreur d’indice.",
      "Reconnaître les problèmes à seuil monotone.",
    ],
    sections: [
      {
        id: "recherche-dichotomique",
        kicker: "Cours",
        title: "Recherche dichotomique",
        paragraphs: [
          String.raw`Dans un tableau trié, on compare la valeur cherchée à l’élément médian et on élimine la moitié qui ne peut pas la contenir. Chaque comparaison divise l’intervalle de recherche par deux.`,
          String.raw`L’intervalle est maintenu par deux bornes, <span class="inline-tex" data-tex="\texttt{gauche}"></span> et <span class="inline-tex" data-tex="\texttt{droite}"></span> ; la boucle s’arrête quand l’intervalle est vide, et l’indice médian se calcule sans dépassement.`,
        ],
        formula: String.raw`T(n)=T(n/2)+O(1)=O(\log_2 n)`,
        note: "La dichotomie exige un tableau trié ; sur un tableau quelconque, il faut d’abord trier, ce qui coûte O(n log n).",
      },
      {
        id: "dichotomie-seuil",
        kicker: "Méthode",
        title: "Dichotomie sur un seuil",
        paragraphs: [
          String.raw`Plus généralement, si une propriété monotone passe de faux à vrai, la dichotomie trouve la première valeur qui la vérifie. On écrit un prédicat <span class="inline-tex" data-tex="\texttt{ok(x)}"></span> et on réduit l’intervalle de recherche.`,
          String.raw`Il faut choisir précisément l’intervalle initial, le sens de déplacement et la condition d’arrêt ; un invariant bien formulé évite les boucles infinies.`,
        ],
        formula: String.raw`\text{ok}(x)\ \text{monotone}\Longrightarrow\text{recherche en}\ O(\log n)`,
        note: "Tester systématiquement les cas limites : valeur absente, tableau de taille 1, bornes incluses ou exclues.",
      },
    ],
  },
  {
    id: "fonctions-recursives",
    number: "1.6",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Fonctions récursives.",
    objectives: [
      "Écrire une fonction récursive avec une condition d’arrêt.",
      "Comprendre la pile d’appels.",
      "Transformer une récursion simple en itération.",
    ],
    sections: [
      {
        id: "cas-de-base",
        kicker: "Cours",
        title: "Cas de base et récurrence",
        paragraphs: [
          String.raw`Une fonction récursive s’appelle elle-même sur un problème plus petit. Elle doit posséder au moins un cas de base et une étape qui rapproche du cas de base.`,
          String.raw`La factorielle, la somme d’un tableau ou le parcours d’une liste chaînée se prêtent bien à la récursion ; chaque appel empile un contexte.`,
        ],
        formula: String.raw`n!=n\times(n-1)!,\qquad 0!=1`,
        note: "Sans cas de base ou avec une mauvaise réduction, la récursion ne termine pas et provoque une erreur de profondeur maximale.",
      },
      {
        id: "pile-appels",
        kicker: "Méthode",
        title: "Pile d’appels et coût",
        paragraphs: [
          String.raw`La pile d’appels stocke les paramètres et les variables locales de chaque appel ; sa profondeur est donc la complexité mémoire de la récursion.`,
          String.raw`Une récursion terminale peut se réécrire en boucle, ce qui supprime le coût de la pile. Pour les cas non terminaux, le schéma divise-pour-régner conduit à des complexités logarithmiques.`,
        ],
        formula: String.raw`T(n)=T(n-1)+O(1)=O(n),\qquad \text{pile}=O(n)`,
        note: "En Python, la profondeur de récursion est limitée (environ 1000) ; pour de grandes entrées, préférer une version itérative.",
      },
    ],
  },
  {
    id: "algorithmes-gloutons",
    number: "1.7",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Algorithmes gloutons.",
    objectives: [
      "Construire une solution par choix local.",
      "Justifier qu’un choix glouton est optimal.",
      "Reconnaître les cas où le glouton échoue.",
    ],
    sections: [
      {
        id: "principe-glouton",
        kicker: "Cours",
        title: "Principe du glouton",
        paragraphs: [
          String.raw`Un algorithme glouton construit une solution pas à pas en faisant à chaque étape le choix qui paraît localement le meilleur, sans revenir en arrière.`,
          String.raw`Il est rapide et simple, mais il n’est optimal que si le problème possède une structure adaptée : choix glouton et sous-structure optimale.`,
        ],
        formula: String.raw`\text{solution}=\bigcup_{\text{étapes}}\text{meilleur choix local}`,
        note: "Le rendu de monnaie est optimal avec le système européen, mais pas avec un système arbitraire : un glouton n’est pas une preuve.",
      },
      {
        id: "prouver-refuter",
        kicker: "Méthode",
        title: "Prouver ou réfuter",
        paragraphs: [
          String.raw`Pour prouver l’optimalité, on montre qu’un échange remplace un choix d’une solution optimale par le choix glouton sans dégrader le coût.`,
          String.raw`Pour réfuter, un contre-exemple suffit. Toujours tester de petites instances à la main avant de faire confiance à l’algorithme.`,
        ],
        formula: String.raw`\text{coût}(G)\le\text{coût}(O)\ \text{après échange}`,
        note: "Les problèmes d’ordonnancement, de sac à dos ou de plus court chemin ont des variantes gloutonnes ; vérifier les hypothèses avant d’appliquer.",
      },
    ],
  },
  {
    id: "matrices-pixels-images",
    number: "1.8",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Matrices de pixels et images.",
    objectives: [
      "Représenter une image par une matrice de pixels.",
      "Parcourir une image en deux dimensions.",
      "Appliquer des transformations simples.",
    ],
    sections: [
      {
        id: "image-matrice",
        kicker: "Cours",
        title: "Une image est une matrice",
        paragraphs: [
          String.raw`Une image numérique se représente par une matrice où chaque cellule est un pixel ; en niveaux de gris, la valeur va de 0 (noir) à 255 (blanc), en couleur on stocke trois canaux.`,
          String.raw`Les lignes correspondent à la hauteur, les colonnes à la largeur ; un parcours double permet de traiter tous les pixels.`,
        ],
        formula: String.raw`I\in\mathcal M_{h\times w}(\{0,\dots,255\})`,
        note: "En Python, les images se manipulent souvent avec des listes de listes ou des tableaux NumPy ; attention à l’ordre (ligne, colonne).",
      },
      {
        id: "filtres-voisinage",
        kicker: "Méthode",
        title: "Filtres et voisinage",
        paragraphs: [
          String.raw`Un filtre linéaire combine chaque pixel avec ses voisins pondérés par un noyau : moyenne, flou, détection de contours. Les bords demandent un traitement particulier.`,
          String.raw`Le coût d’un filtre est proportionnel au nombre de pixels fois la taille du noyau ; il est souvent parallélisable.`,
        ],
        formula: String.raw`I'(i,j)=\sum_{u,v}K(u,v)\,I(i-u,j-v)`,
        note: "Travailler sur une copie pour ne pas mélanger les pixels déjà modifiés et les pixels d’origine.",
      },
    ],
  },
  {
    id: "tris",
    number: "1.9",
    semester: 1,
    theme: THEME,
    themeTitle: THEME_TITLE,
    title: "Tris.",
    objectives: [
      "Comparer les principaux algorithmes de tri.",
      "Choisir un tri adapté aux données.",
      "Mesurer la complexité et la stabilité.",
    ],
    sections: [
      {
        id: "tris-quadratiques",
        kicker: "Cours",
        title: "Tris quadratiques",
        paragraphs: [
          String.raw`Le tri par sélection cherche le minimum et le place en tête ; le tri par insertion insère chaque élément à sa place dans la partie déjà triée ; le tri à bulles échange les voisins mal ordonnés.`,
          String.raw`Ces tris coûtent <span class="inline-tex" data-tex="O(n^2)"></span> en moyenne et en pire cas, mais le tri par insertion est très efficace sur des données presque triées.`,
        ],
        formula: String.raw`T_{\text{sélection}}(n)=O(n^2),\qquad T_{\text{insertion}}^{\text{quasi trié}}(n)=O(n)`,
        note: "Le tri par sélection n’est pas stable ; le tri par insertion l’est. La stabilité importe quand on trie selon plusieurs critères.",
      },
      {
        id: "tris-efficaces",
        kicker: "Méthode",
        title: "Tris efficaces",
        paragraphs: [
          String.raw`Le tri fusion divise le tableau, trie les moitiés et les fusionne ; le tri rapide partitionne autour d’un pivot. Tous deux atteignent <span class="inline-tex" data-tex="O(n\log n)"></span> en moyenne.`,
          String.raw`Le tri fusion est stable et garantit <span class="inline-tex" data-tex="O(n\log n)"></span> mais utilise de la mémoire auxiliaire ; le tri rapide est en place mais dégénère en <span class="inline-tex" data-tex="O(n^2)"></span> sur un mauvais pivot.`,
        ],
        formula: String.raw`T_{\text{fusion}}(n)=2T(n/2)+O(n)=O(n\log n)`,
        note: "En pratique, sorted de Python utilise Timsort, stable et adaptatif ; ne réécrire un tri que si le problème l’exige.",
      },
    ],
  },
];
