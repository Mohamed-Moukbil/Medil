import type { ComputerScienceCourseChapter } from "./informatique-types";

const THEME_1 = 1;
const THEME_1_TITLE = "Méthodes de programmation";
const THEME_2 = 2;
const THEME_2_TITLE = "Récursivité et induction";
const THEME_3 = 3;
const THEME_3_TITLE = "Structures de données";
const THEME_5 = 5;
const THEME_5_TITLE = "Gestion des ressources de la machine";

export const INFORMATIQUE_MP2I_SEMESTER_1: ComputerScienceCourseChapter[] = [
  {
    id: "algorithmes-programmes",
    number: "1.1",
    semester: 1,
    theme: THEME_1,
    themeTitle: THEME_1_TITLE,
    title: "Algorithmes et programmes.",
    objectives: [
      "Distinguer spécification, algorithme et programme.",
      "Décrire un algorithme en pseudo-code.",
      "Passer d’une idée à une implémentation correcte.",
    ],
    sections: [
      {
        id: "enonce-programme",
        kicker: "Cours",
        title: "De l’énoncé au programme",
        paragraphs: [
          String.raw`Un algorithme est une suite finie d’instructions non ambiguës qui transforme une entrée en sortie ; un programme est son implémentation dans un langage donné, ici C ou OCaml.`,
          String.raw`La démarche part de la spécification — ce que l’on veut —, puis de l’algorithme — comment, indépendamment du langage —, puis du programme. Tester sur des exemples ne remplace pas la spécification.`,
        ],
        formula: String.raw`\text{spécification}\to\text{algorithme}\to\text{programme}`,
        note: "Deux programmes peuvent implémenter le même algorithme ; la correction se juge par rapport à la spécification, pas au code.",
      },
      {
        id: "pseudo-code-invariants",
        kicker: "Méthode",
        title: "Pseudo-code et invariants",
        paragraphs: [
          String.raw`Le pseudo-code décrit les affectations, les boucles, les conditions et les appels de fonctions sans se soucier de la syntaxe. Il sert de support à la preuve et à la discussion.`,
          String.raw`Chaque boucle s’accompagne d’un invariant qui exprime ce qui est vrai avant et après chaque tour ; on vérifie l’initialisation, la conservation et la terminaison.`,
        ],
        formula: String.raw`\{I\}\ \text{while}\ C\ \text{do}\ S\ \{I\wedge\neg C\}`,
        note: "Un invariant doit être utile : il doit permettre de conclure la postcondition à la sortie.",
      },
    ],
  },
  {
    id: "discipline-programmation",
    number: "1.2",
    semester: 1,
    theme: THEME_1,
    themeTitle: THEME_1_TITLE,
    title: "Discipline de programmation.",
    objectives: [
      "Écrire un code lisible et défensif.",
      "Nommer variables et fonctions sans ambiguïté.",
      "Gérer les erreurs au lieu de les ignorer.",
    ],
    sections: [
      {
        id: "lisible-defensif",
        kicker: "Cours",
        title: "Lisible et défensif",
        paragraphs: [
          String.raw`Une fonction courte, un nom explicite et une responsabilité unique rendent le code lisible. Les commentaires expliquent le pourquoi, pas le comment évident.`,
          String.raw`La programmation défensive vérifie les préconditions — pointeur non nul, indice valide, entrée dans le domaine — et échoue tôt avec un message clair.`,
        ],
        formula: String.raw`\text{précondition}\Rightarrow\text{comportement défini}`,
        note: "En C, un pointeur non initialisé ou un débordement de tableau produit un comportement indéfini ; la discipline n’est pas optionnelle.",
      },
      {
        id: "styles-c-ocaml",
        kicker: "Méthode",
        title: "Styles C et OCaml",
        paragraphs: [
          String.raw`En C, on contrôle les types, la portée et la libération mémoire ; en OCaml, on privilégie les fonctions pures, le filtrage par motifs et l’absence d’effets de bord.`,
          String.raw`Les deux langages imposent une compilation stricte : les avertissements se traitent, ils ne se désactivent pas. Un code qui compile avec des avertissements douteux cache souvent un bug.`,
        ],
        formula: String.raw`\text{C}:\ \text{impératif},\qquad \text{OCaml}:\ \text{fonctionnel}`,
        note: "Ne jamais mélanger allocation et logique métier dans la même fonction ; isoler les effets de bord facilite les tests.",
      },
    ],
  },
  {
    id: "validation-test",
    number: "1.3",
    semester: 1,
    theme: THEME_1,
    themeTitle: THEME_1_TITLE,
    title: "Validation, test.",
    objectives: [
      "Concevoir des jeux de tests pertinents.",
      "Distinguer test unitaire, test d’intégration et test de non-régression.",
      "Utiliser assertions et outils de débogage.",
    ],
    sections: [
      {
        id: "tester-ce-qui-compte",
        kicker: "Cours",
        title: "Tester ce qui compte",
        paragraphs: [
          String.raw`Un test compare le résultat observé à un résultat attendu. Les cas limites — vide, un élément, borne, valeur invalide — révèlent la plupart des erreurs.`,
          String.raw`Les tests unitaires isolent une fonction ; les tests d’intégration vérifient les interactions ; les tests de non-régression figent les bugs corrigés.`,
        ],
        formula: String.raw`\text{couverture}\neq\text{correction}`,
        note: "Un jeu de tests qui ne teste que le cas nominal donne une fausse impression de sécurité.",
      },
      {
        id: "assertions-debogage",
        kicker: "Méthode",
        title: "Assertions et débogage",
        paragraphs: [
          String.raw`Une assertion documente une hypothèse et arrête le programme si elle est fausse. Elle se place aux endroits où une erreur silencieuse serait coûteuse.`,
          String.raw`Le débogage procède par réduction : reproduire, isoler, instrumenter, corriger, puis ajouter un test de non-régression.`,
        ],
        formula: String.raw`\texttt{assert(condition)}`,
        note: "En production, les assertions peuvent être désactivées ; ne pas les utiliser pour valider une entrée utilisateur.",
      },
    ],
  },
  {
    id: "recursivite-induction",
    number: "2",
    semester: 1,
    theme: THEME_2,
    themeTitle: THEME_2_TITLE,
    title: "Récursivité et induction.",
    objectives: [
      "Écrire une fonction récursive correcte.",
      "Prouver sa terminaison et sa correction par induction.",
      "Choisir entre récursion et itération.",
    ],
    sections: [
      {
        id: "recursion-structurelle",
        kicker: "Cours",
        title: "Récursion structurelle",
        paragraphs: [
          String.raw`Une fonction récursive se définit sur la structure de la donnée : cas de base pour la liste vide ou l’arbre vide, cas récursif sur la queue ou les sous-arbres.`,
          String.raw`En OCaml, le filtrage par motifs rend cette décomposition explicite ; en C, on manipule des pointeurs et on doit vérifier le cas nul.`,
        ],
        formula: String.raw`\text{liste}=\square\mid x::\text{liste}`,
        note: "La récursion structurelle termine toujours si chaque appel porte sur une sous-structure strictement plus petite.",
      },
      {
        id: "preuve-induction",
        kicker: "Méthode",
        title: "Preuve par induction",
        paragraphs: [
          String.raw`L’induction suit la structure : on prouve le cas de base, puis on suppose la propriété vraie pour la sous-structure et on la prouve pour la structure complète.`,
          String.raw`Pour une récursion sur un entier, on vérifie la décroissance du paramètre ; pour une récursion non structurelle, la terminaison demande un variant.`,
        ],
        formula: String.raw`P(\square)\ \text{et}\ \bigl(P(t)\Rightarrow P(x::t)\bigr)\Longrightarrow\forall t,\ P(t)`,
        note: "Une fonction qui s’appelle sur un paramètre qui ne décroît pas peut boucler ; le variant doit être positif et strictement décroissant.",
      },
    ],
  },
  {
    id: "types-abstraction",
    number: "3.1",
    semester: 1,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Types et abstraction.",
    objectives: [
      "Distinguer type concret et interface abstraite.",
      "Utiliser le typage pour prévenir les erreurs.",
      "Définir une structure de données derrière une interface.",
    ],
    sections: [
      {
        id: "types-surete",
        kicker: "Cours",
        title: "Types et sûreté",
        paragraphs: [
          String.raw`Un type fixe l’ensemble des valeurs et les opérations autorisées. Le typage statique détecte à la compilation des erreurs qui apparaîtraient à l’exécution dans un langage peu typé.`,
          String.raw`En OCaml, les types algébriques et le polymorphisme paramétrique expriment des structures sans sacrifice de sûreté ; en C, les <code>typedef</code> et <code>struct</code> documentent l’intention.`,
        ],
        formula: String.raw`\text{type}=\text{valeurs}+\text{opérations}`,
        note: "Un cast explicite ne crée pas de la sûreté : il déplace la vérification vers le programmeur.",
      },
      {
        id: "abstraction-interface",
        kicker: "Méthode",
        title: "Abstraction et interface",
        paragraphs: [
          String.raw`Une abstraction cache la représentation interne derrière une interface : le client ne dépend que des opérations, pas des champs. On peut alors changer l’implémentation sans casser le code.`,
          String.raw`En C, on expose un type opaque et des fonctions <code>creer</code>, <code>detruire</code>, <code>ajouter</code> ; en OCaml, on utilise un module avec une signature qui masque le type concret.`,
        ],
        formula: String.raw`\text{module}:\ \text{signature}\triangleright\text{implémentation}`,
        note: "Si l’interface expose la représentation, l’abstraction est illusoire et toute évolution devient un changement d’API.",
      },
    ],
  },
  {
    id: "structures-sequentielles",
    number: "3.2",
    semester: 1,
    theme: THEME_3,
    themeTitle: THEME_3_TITLE,
    title: "Structures de données séquentielles.",
    objectives: [
      "Comparer tableaux, listes et files.",
      "Choisir la structure selon les opérations dominantes.",
      "Estimer les coûts des opérations.",
    ],
    sections: [
      {
        id: "tableaux-listes",
        kicker: "Cours",
        title: "Tableaux et listes",
        paragraphs: [
          String.raw`Un tableau offre un accès indexé en <span class="inline-tex" data-tex="O(1)"></span> mais une insertion au milieu en <span class="inline-tex" data-tex="O(n)"></span> ; une liste chaînée offre une insertion en tête en <span class="inline-tex" data-tex="O(1)"></span> mais un accès en <span class="inline-tex" data-tex="O(n)"></span>.`,
          String.raw`En OCaml, les listes sont immuables et partagent leur queue ; en C, on gère explicitement les maillons et la libération.`,
        ],
        formula: String.raw`\text{tableau}:O(1)\ \text{accès},\qquad \text{liste}:O(1)\ \text{tête}`,
        note: "Le choix dépend du profil d’utilisation : beaucoup d’accès aléatoires → tableau ; beaucoup d’insertions en tête → liste.",
      },
      {
        id: "piles-files",
        kicker: "Méthode",
        title: "Piles et files",
        paragraphs: [
          String.raw`Une pile est une structure LIFO — dernier entré, premier sorti ; une file est FIFO — premier entré, premier sorti. Toutes deux s’implémentent par tableau circulaire ou liste.`,
          String.raw`Les opérations <code>push</code>/<code>pop</code> et <code>enqueue</code>/<code>dequeue</code> doivent être en <span class="inline-tex" data-tex="O(1)"></span> amorti ; une file implémentée naïvement par un tableau avec décalage coûte <span class="inline-tex" data-tex="O(n)"></span>.`,
        ],
        formula: String.raw`\text{pile}:LIFO,\qquad \text{file}:FIFO`,
        note: "Une file circulaire réutilise les cases libérées et évite les décalages ; attention aux indices modulo la capacité.",
      },
    ],
  },
  {
    id: "gestion-memoire",
    number: "5.1",
    semester: 1,
    theme: THEME_5,
    themeTitle: THEME_5_TITLE,
    title: "Gestion de la mémoire d’un programme.",
    objectives: [
      "Distinguer pile, tas et segment statique.",
      "Comprendre allocation et libération.",
      "Éviter fuites et accès invalides.",
    ],
    sections: [
      {
        id: "pile-tas-statique",
        kicker: "Cours",
        title: "Pile, tas, statique",
        paragraphs: [
          String.raw`Les variables locales vivent sur la pile, les objets alloués dynamiquement sur le tas, les globales et constantes dans un segment statique. La durée de vie diffère.`,
          String.raw`En C, <code>malloc</code> réserve sur le tas et <code>free</code> libère ; en OCaml, le ramasse-miettes récupère automatiquement les blocs inaccessibles.`,
        ],
        formula: String.raw`\text{pile}\ \text{(LIFO)},\quad \text{tas}\ \text{(allocation dynamique)}`,
        note: "Retourner l’adresse d’une variable locale est une erreur : la pile est détruite au retour de la fonction.",
      },
      {
        id: "fuites-corruption",
        kicker: "Méthode",
        title: "Fuites et corruption",
        paragraphs: [
          String.raw`Une fuite mémoire survient quand un bloc alloué n’est plus référencé mais jamais libéré ; un double <code>free</code> ou un accès après libération corrompt le tas.`,
          String.raw`Les outils d’analyse — valgrind, sanitizers — détectent ces erreurs ; les tests doivent inclure des scénarios de longue durée.`,
        ],
        formula: String.raw`\texttt{malloc}\leftrightarrow\texttt{free}`,
        note: "La règle est simple : chaque allocation réussie doit avoir exactement une libération, sur le même pointeur.",
      },
    ],
  },
  {
    id: "gestion-fichiers",
    number: "5.2",
    semester: 1,
    theme: THEME_5,
    themeTitle: THEME_5_TITLE,
    title: "Gestion des fichiers et entrées-sorties.",
    objectives: [
      "Ouvrir, lire, écrire et fermer un fichier.",
      "Gérer les erreurs d’entrée-sortie.",
      "Distinguer texte et binaire.",
    ],
    sections: [
      {
        id: "flux-fichiers",
        kicker: "Cours",
        title: "Flux et fichiers",
        paragraphs: [
          String.raw`Un fichier est une suite d’octets identifiée par un nom ; on l’ouvre en lecture, en écriture ou en ajout, et on le ferme pour libérer les ressources.`,
          String.raw`Les entrées-sorties passent par des tampons ; un <code>fclose</code> ou <code>close</code> vide le tampon et signale les erreurs en attente.`,
        ],
        formula: String.raw`\texttt{fopen}\to\texttt{fread}/\texttt{fwrite}\to\texttt{fclose}`,
        note: "Toujours tester le retour de fopen : un fichier absent ou un droit refusé doit être traité, pas ignoré.",
      },
      {
        id: "texte-binaire",
        kicker: "Méthode",
        title: "Texte, binaire et robustesse",
        paragraphs: [
          String.raw`En mode texte, les caractères sont traduits selon l’encodage ; en mode binaire, les octets sont lus tels quels. Les formats binaires sont plus compacts mais non lisibles.`,
          String.raw`Les entrées utilisateur ne sont jamais fiables : valider le format, borner les lectures et gérer les lignes trop longues.`,
        ],
        formula: String.raw`\text{octets}\leftrightarrow\text{encodage}\leftrightarrow\text{caractères}`,
        note: "Ne jamais utiliser <code>gets</code> ; préférer une lecture bornée et vérifier la troncature.",
      },
    ],
  },
];
