import {
  RESOURCE_CATEGORIES,
  RESOURCE_LEVELS,
  type ResourceCategoryId,
  type ResourceCategoryMeta,
  type ResourceFilterItem,
  type ResourceFilters,
  type ResourceLevel,
  type ResourceSubject,
  matchesResourceFilterItem,
} from "./resource-filter-state";

/**
 * Catalogue des ressources externes MEDIL.
 *
 * Chaque entrée pointe vers un site public réel et vérifié. Les ressources
 * sont classées par rayon (`fiches`, `formulaires`, `methodes`, `outils`,
 * `liens`), avec les matières et les filières auxquelles elles s’adressent.
 * Aucun fichier n’est hébergé ici : les liens s’ouvrent sur le site d’origine.
 */

export type Resource = {
  id: string;
  title: string;
  description: string;
  category: ResourceCategoryId;
  subjects: readonly ResourceSubject[];
  levels: readonly ResourceLevel[];
  url: string;
  domain: string;
  tags: readonly string[];
  featured?: boolean;
};

const ALL_LEVELS = RESOURCE_LEVELS;
const ALL_SUBJECTS = ["Maths", "Physique", "Informatique"] as const;
const SUP_LEVELS = ["MPSI", "MP2I", "PCSI"] as const;
const SPE_SCIENCES = ["MP", "MPI", "PC", "PSI"] as const;
const MATH_LEVELS_ALL = ALL_LEVELS;
const PHYSIQUE_LEVELS_ALL = ALL_LEVELS;
const INFO_LEVELS_ALL = ALL_LEVELS;

export const RESOURCES: readonly Resource[] = [
  // ---------------------------------------------------------------------------
  // Fiches & cours
  // ---------------------------------------------------------------------------
  {
    id: "louis-le-grand-cours",
    title: "Louis-le-Grand — Cours de maths MP2I",
    description:
      "Le cours de mathématiques MP2I d’Alain Troesch, professeur au lycée Louis-le-Grand, découpé en cinq grandes parties : fondements, analyse, algèbre, algèbre 2 et probabilités.",
    category: "fiches",
    subjects: ["Maths"],
    levels: ["MP2I"],
    url: "http://alain.troesch.free.fr/2023/",
    domain: "alain.troesch.free.fr",
    tags: ["Louis-le-Grand", "MP2I", "Cours", "Polycopiés"],
    featured: true,
  },
  {
    id: "henri-iv-cours",
    title: "Henri-IV — Cours de maths MPSI / MP2I",
    description:
      "Les trente chapitres du cours de mathématiques commun MPSI / MP2I de Christophe Bertault, professeur au lycée Henri-IV, chapitre par chapitre.",
    category: "fiches",
    subjects: ["Maths"],
    levels: ["MPSI", "MP2I"],
    url: "https://christophebertault.fr/cours-et-exercices/",
    domain: "christophebertault.fr",
    tags: ["Henri-IV", "MPSI / MP2I", "Cours", "Polycopiés"],
    featured: true,
  },
  {
    id: "bibmath-cours",
    title: "Bibliothèque de mathématiques",
    description:
      "Cours, exercices corrigés, annales et formulaires de mathématiques pour les classes préparatoires, du sup à la spé.",
    category: "fiches",
    subjects: ["Maths"],
    levels: MATH_LEVELS_ALL,
    url: "https://www.bibmath.net/",
    domain: "bibmath.net",
    tags: ["Cours", "Exercices", "Annales"],
    featured: true,
  },
  {
    id: "maths-france",
    title: "Maths-France",
    description:
      "Annales de concours, corrigés et fiches de synthèse en mathématiques pour les filières scientifiques de seconde année.",
    category: "fiches",
    subjects: ["Maths"],
    levels: SPE_SCIENCES,
    url: "https://www.maths-france.fr/",
    domain: "maths-france.fr",
    tags: ["Annales", "Corrigés", "Fiches"],
  },
  {
    id: "cpge-dupuydelome",
    title: "CPGE Dupuy de Lôme",
    description:
      "Cours, TD et documents de maths et de physique mis en ligne par les professeurs du lycée Dupuy de Lôme à Lorient.",
    category: "fiches",
    subjects: ["Maths", "Physique"],
    levels: ["MPSI", "PCSI", "MP", "PC", "PSI"],
    url: "https://www.cpgedupuydelome.fr/",
    domain: "cpgedupuydelome.fr",
    tags: ["Cours", "TD", "Polycopiés"],
  },
  {
    id: "touteslesmaths",
    title: "Toutes les Maths",
    description:
      "Cours et ressources de mathématiques pour MPSI-MP2I, PCSI, PTSI et TSI : tout le programme de première année.",
    category: "fiches",
    subjects: ["Maths"],
    levels: SUP_LEVELS,
    url: "https://touteslesmaths.fr/",
    domain: "touteslesmaths.fr",
    tags: ["Cours", "Première année"],
  },
  {
    id: "mathprepa",
    title: "Mathprepa",
    description:
      "Cours, exercices, auto-évaluations et corrigés de mathématiques et d’informatique pour toutes les filières scientifiques.",
    category: "fiches",
    subjects: ["Maths", "Informatique"],
    levels: ALL_LEVELS,
    url: "https://mathprepa.fr/",
    domain: "mathprepa.fr",
    tags: ["Cours", "Exercices", "Auto-évaluation"],
    featured: true,
  },
  {
    id: "prepa-psi-fiches",
    title: "Prépa PSI — fiches et programmes",
    description:
      "Fiches PDF et programmes pour calculatrice TI-Nspire, pensés pour les élèves de PSI et PSI* qui veulent réviser vite.",
    category: "fiches",
    subjects: ["Maths", "Physique"],
    levels: ["PSI"],
    url: "http://prepa.psi.free.fr/",
    domain: "prepa.psi.free.fr",
    tags: ["Fiches", "TI-Nspire", "PSI"],
  },
  {
    id: "phychemia",
    title: "PhyChemia",
    description:
      "Cours complets, fiches de révision et exercices corrigés de physique et de chimie pour la prépa et le supérieur.",
    category: "fiches",
    subjects: ["Physique"],
    levels: PHYSIQUE_LEVELS_ALL,
    url: "https://phychemia.com/",
    domain: "phychemia.com",
    tags: ["Cours", "Fiches", "Exercices corrigés"],
    featured: true,
  },
  {
    id: "tout-pour-cpgerer",
    title: "Tout pour CPGérer",
    description:
      "Fiches de chimie, annales commentées et ressources de physique-chimie pour la prépa, avec un focus sur les oraux de l’X.",
    category: "fiches",
    subjects: ["Physique"],
    levels: ["PCSI", "PC", "PSI"],
    url: "https://tout-pour-cpgerer.com/",
    domain: "tout-pour-cpgerer.com",
    tags: ["Chimie", "Annales", "Fiches"],
  },
  {
    id: "mp2i-info",
    title: "Cours d’informatique en MP2I",
    description:
      "Cours complet d’informatique en MP2I/MPI : OCaml, C, structures linéaires, arbres, graphes, algorithmique et SQL.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MP2I", "MPI"],
    url: "https://mp2i-info.github.io/",
    domain: "mp2i-info.github.io",
    tags: ["OCaml", "C", "Algorithmique", "SQL"],
    featured: true,
  },
  {
    id: "marc-de-falco-info",
    title: "Informatique en CPGE — cours et TP",
    description:
      "Cours, TP et devoirs d’informatique pour MP2I/MPI et l’option informatique MPSI/MP, conservés en archive consultable.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MPSI", "MP2I", "MP", "MPI"],
    url: "https://marcdefalco.github.io/",
    domain: "marcdefalco.github.io",
    tags: ["Cours", "TP", "Option informatique"],
  },
  {
    id: "fabricenativel-info",
    title: "Cours d’informatique en CPGE",
    description:
      "Cours de MP2I et d’ITC, évaluations, colles, programmes et annales pour la filière informatique.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MP2I", "MPI"],
    url: "https://fabricenativel.github.io/cpge-info/",
    domain: "fabricenativel.github.io",
    tags: ["MP2I", "ITC", "Cours"],
  },
  {
    id: "itc1",
    title: "ITC1 — informatique commune 1re année",
    description:
      "Support de cours d’informatique commune de première année en CPGE, à consulter et forker sur GitHub.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MPSI", "PCSI"],
    url: "https://github.com/cpge-itc/itc1",
    domain: "github.com/cpge-itc",
    tags: ["Python", "Algorithmique", "Cours"],
  },
  {
    id: "kxs-info",
    title: "Cours d’informatique — lycée et prépa",
    description:
      "Cours, TP et fiches d’informatique (C, OCaml, Python) pour le lycée, la MP2I et la MP.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MPSI", "MP2I", "MP", "MPI"],
    url: "https://kxs.fr/cours",
    domain: "kxs.fr",
    tags: ["C", "OCaml", "Python"],
  },
  {
    id: "mathprepa-option-info",
    title: "Option informatique MPSI / MP",
    description:
      "Cours d’option informatique en MPSI et MP/MP* conforme aux nouveaux programmes, avec 160 exercices corrigés en OCaml.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MPSI", "MP", "MPI"],
    url: "https://mathprepa.fr/option-informatique-mpsi-mp/",
    domain: "mathprepa.fr",
    tags: ["OCaml", "Option informatique", "Exercices"],
  },
  {
    id: "memento-python-joly",
    title: "Mémento Python",
    description:
      "Mémento Python en PDF : syntaxe, structures de données et bibliothèques usuelles pour coder en prépa.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: INFO_LEVELS_ALL,
    url: "https://joly415.perso.math.cnrs.fr/memento_python.pdf",
    domain: "joly415.perso.math.cnrs.fr",
    tags: ["PDF", "Python", "Mémento"],
  },
  {
    id: "memento-python-pernot",
    title: "Mémento Python — Antoine Pernot",
    description:
      "Un aide-mémoire Python condensé en PDF, pratique pour les TP et les épreuves d’informatique.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: INFO_LEVELS_ALL,
    url: "https://python.antoinepernot.fr/doc/Memento-Python.pdf",
    domain: "python.antoinepernot.fr",
    tags: ["PDF", "Python", "Mémento"],
  },
  {
    id: "sql-sh-cours",
    title: "Cours SQL",
    description:
      "Cours et requêtes SQL expliqués avec des exemples concrets pour le module de bases de données en MP2I/MPI.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MP2I", "MPI"],
    url: "https://sql.sh/cours",
    domain: "sql.sh",
    tags: ["SQL", "Bases de données", "Cours"],
  },
  {
    id: "apprentissage-python-numpy",
    title: "Programmer en Python et NumPy",
    description:
      "Mémentos Python et NumPy, corrigés d’exercices et sujets Project Euler pour progresser en programmation.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ALL_LEVELS,
    url: "https://mathprepa.fr/python-project-euler-mpsi-mp/",
    domain: "mathprepa.fr",
    tags: ["Python", "NumPy", "Project Euler"],
  },
  {
    id: "cpge-paradise-mpsi2",
    title: "Fichiers MPSI2 — Louis-le-Grand",
    description:
      "Cours, TD, DM et DS de MPSI2 du lycée Louis-le-Grand : mathématiques, physique-chimie, informatique et sciences de l’ingénieur.",
    category: "fiches",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ["MPSI"],
    url: "https://cpge-paradise.com/MPSI2.php",
    domain: "cpge-paradise.com",
    tags: ["Louis-le-Grand", "MPSI2", "Cours", "TD", "DM"],
  },
  {
    id: "cpge-paradise-mp4-maths",
    title: "Mathématiques MP*4 — cours et TD",
    description:
      "Cours, fiches, TD et corrigés, DM et DS de mathématiques de la MP*4 du lycée Louis-le-Grand, avec des exercices de niveau X-ENS et Centrale.",
    category: "fiches",
    subjects: ["Maths"],
    levels: ["MP"],
    url: "https://cpge-paradise.com/MP4Math.php",
    domain: "cpge-paradise.com",
    tags: ["Louis-le-Grand", "MP*4", "Cours", "TD", "Corrigés"],
  },
  {
    id: "cpge-paradise-mp4-physique",
    title: "Physique-chimie MP*4 — cours et TD",
    description:
      "Cours, documents de cours, TP, TD, DM et DS de physique-chimie de la MP*4 du lycée Louis-le-Grand, avec corrigés et préparation aux oraux.",
    category: "fiches",
    subjects: ["Physique"],
    levels: ["MP"],
    url: "https://cpge-paradise.com/MP4Phys.php",
    domain: "cpge-paradise.com",
    tags: ["Louis-le-Grand", "MP*4", "Physique-chimie", "TP", "TD"],
  },
  {
    id: "cpge-paradise-maths-book",
    title: "Livre — Mathématiques en MP*4",
    description:
      "Livre de mathématiques de MP* inspiré des notes de cours de MP*4 du lycée Louis-le-Grand, mis à jour le 31 décembre 2023.",
    category: "fiches",
    subjects: ["Maths"],
    levels: ["MP"],
    url: "https://cpge-paradise.com/MP4MathBook.php",
    domain: "cpge-paradise.com",
    tags: ["Livre", "Mathématiques", "MP*4", "Louis-le-Grand"],
  },
  {
    id: "cpge-paradise-physique-hx2",
    title: "Sciences physiques MPSI2 — LLG 2017-2018",
    description:
      "Cours, TD, TP, DM et DS de sciences physiques de la MPSI2 du lycée Louis-le-Grand pour l’année 2017-2018, d’après le site de Julien Cubizolles.",
    category: "fiches",
    subjects: ["Physique"],
    levels: ["MPSI"],
    url: "https://cpge-paradise.com/Physique_HX2.php",
    domain: "cpge-paradise.com",
    tags: ["Louis-le-Grand", "MPSI2", "Physique-chimie", "Cours", "TD"],
  },
  {
    id: "cpge-paradise-info-specialite",
    title: "Info spécialité MPSI2 — cours et TP",
    description:
      "Cours, devoirs, exercices et TP d’info spécialité en sup : OCaml, impératif, listes, récursivité, arbres et diviser pour régner.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MPSI"],
    url: "https://cpge-paradise.com/Docs_info.php",
    domain: "cpge-paradise.com",
    tags: ["OCaml", "Info spécialité", "Cours", "TP", "Exercices"],
  },
  {
    id: "cpge-paradise-ipt",
    title: "IPT MPSI2 — cours et TP",
    description:
      "Cours, TP, DS et fiches mémo d’informatique pour tous en sup : Python, algorithmique, tableaux, chaînes, bases de données et SQL.",
    category: "fiches",
    subjects: ["Informatique"],
    levels: ["MPSI"],
    url: "https://cpge-paradise.com/IPT.php",
    domain: "cpge-paradise.com",
    tags: ["Python", "IPT", "SQL", "TP"],
  },
  {
    id: "cpge-paradise-resumes",
    title: "Résumés de cours de prépa",
    description:
      "Résumés et fiches de cours de mathématiques, physique, informatique et français rédigés par d’anciens élèves de prépa.",
    category: "fiches",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ["MPSI", "MP"],
    url: "https://cpge-paradise.com/Resumes.php",
    domain: "cpge-paradise.com",
    tags: ["Résumés", "Fiches", "Maths", "Physique"],
  },
  {
    id: "cpge-paradise-omar-bennouna",
    title: "Fiches de maths MP — Omar Bennouna",
    description:
      "Fiches de mathématiques de MP d’Omar Bennouna : groupes, topologie, réduction, probabilités, séries et intégrales.",
    category: "fiches",
    subjects: ["Maths"],
    levels: ["MP"],
    url: "https://cpge-paradise.com/OmarBennouna.php",
    domain: "cpge-paradise.com",
    tags: ["Fiches", "Mathématiques", "MP", "Révisions"],
  },

  // ---------------------------------------------------------------------------
  // Formulaires
  // ---------------------------------------------------------------------------
  {
    id: "bibmath-formulaire",
    title: "Formulaire de mathématiques",
    description:
      "Dictionnaire et formulaire de mathématiques : définitions, théorèmes et formules essentielles du sup.",
    category: "formulaires",
    subjects: ["Maths"],
    levels: MATH_LEVELS_ALL,
    url: "https://www.bibmath.net/formulaire/",
    domain: "bibmath.net",
    tags: ["Formulaire", "Dictionnaire", "Théorèmes"],
    featured: true,
  },
  {
    id: "vrohart-formulaires",
    title: "Formulaires de maths CPGE",
    description:
      "Formulaires de prépa : trigonométrie circulaire et hyperbolique, dérivées, primitives, développements limités et sommes usuelles.",
    category: "formulaires",
    subjects: ["Maths"],
    levels: MATH_LEVELS_ALL,
    url: "https://vrohart.e-monsite.com/pages/documents-divers-a-telecharger/formulaires.html",
    domain: "vrohart.e-monsite.com",
    tags: ["Formulaire", "Trigonométrie", "Primitives"],
  },
  {
    id: "mathovore-formulaire",
    title: "Formulaires de maths en PDF",
    description:
      "Formulaires de mathématiques en PDF regroupant formules, propriétés et théorèmes utiles du lycée au post-bac.",
    category: "formulaires",
    subjects: ["Maths"],
    levels: MATH_LEVELS_ALL,
    url: "https://mathovore.fr/maths-formulaire",
    domain: "mathovore.fr",
    tags: ["Formulaire", "PDF", "Révisions"],
  },

  // ---------------------------------------------------------------------------
  // Méthodes & entraînement
  // ---------------------------------------------------------------------------
  {
    id: "bibmath-exercices",
    title: "Banque d’exercices corrigés",
    description:
      "Base d’exercices de mathématiques corrigés, classés par thème et par niveau, pour s’entraîner chapitre par chapitre.",
    category: "methodes",
    subjects: ["Maths"],
    levels: MATH_LEVELS_ALL,
    url: "https://www.bibmath.net/ressources?action=affiche&quoi=bde/index",
    domain: "bibmath.net",
    tags: ["Exercices", "Corrigés", "Banque"],
    featured: true,
  },
  {
    id: "quercia-exercices",
    title: "Exercices de Michel Quercia",
    description:
      "Une base d’exercices de maths Sup et Spé, avec corrigés en PDF et sources LuaTeX, classée par chapitre.",
    category: "methodes",
    subjects: ["Maths"],
    levels: ["MPSI", "PCSI", "MP", "MPI", "PC", "PSI"],
    url: "http://michel.quercia.free.fr/",
    domain: "michel.quercia.free.fr",
    tags: ["Exercices", "PDF", "LuaTeX"],
  },
  {
    id: "kholle",
    title: "Kholles en classe prépa",
    description:
      "Énoncés et corrigés d’exercices donnés en colle dans de grandes prépas (Louis-le-Grand, Condorcet, Charlemagne…).",
    category: "methodes",
    subjects: ["Maths", "Physique"],
    levels: ["PCSI", "MP", "PC"],
    url: "https://kholle.com/",
    domain: "kholle.com",
    tags: ["Colles", "Corrigés", "Énoncés"],
    featured: true,
  },
  {
    id: "bourrigan-pcsi",
    title: "Feuilles de TD de PCSI",
    description:
      "Feuilles de TD de maths de PCSI, classées par chapitre, avec énoncés et indications.",
    category: "methodes",
    subjects: ["Maths"],
    levels: ["PCSI"],
    url: "https://www.bourrigan.fr/hx1.html",
    domain: "bourrigan.fr",
    tags: ["TD", "PCSI", "Indications"],
  },
  {
    id: "france-ioi",
    title: "France-IOI",
    description:
      "Entraînement progressif à l’algorithmique et à la programmation, avec parcours guidés et exercices corrigés automatiquement.",
    category: "methodes",
    subjects: ["Informatique"],
    levels: INFO_LEVELS_ALL,
    url: "https://www.france-ioi.org/",
    domain: "france-ioi.org",
    tags: ["Algorithmique", "Entraînement", "Parcours"],
  },
  {
    id: "prologin",
    title: "Prologin",
    description:
      "Concours national d’informatique et ateliers d’entraînement pour progresser en algorithmique et en programmation.",
    category: "methodes",
    subjects: ["Informatique"],
    levels: INFO_LEVELS_ALL,
    url: "https://prologin.org/",
    domain: "prologin.org",
    tags: ["Concours", "Algorithmique", "Projets"],
  },
  {
    id: "open-kattis",
    title: "Open Kattis",
    description:
      "Une archive de milliers de problèmes de programmation et de concours, à filtrer par difficulté et par langage.",
    category: "methodes",
    subjects: ["Informatique"],
    levels: ["MPSI", "MP2I", "MP", "MPI"],
    url: "https://open.kattis.com/",
    domain: "open.kattis.com",
    tags: ["Problèmes", "Programmation", "Entraînement"],
  },
  {
    id: "cpge-paradise-conseils",
    title: "Conseils et rapports d’oraux",
    description:
      "Conseils et témoignages d’anciens élèves de prépa, rapports des oraux X-ENS, Mines-Ponts et Centrale-Supélec, et retours d’expérience sur la 5/2.",
    category: "methodes",
    subjects: ["Maths", "Physique"],
    levels: SPE_SCIENCES,
    url: "https://cpge-paradise.com/Conseils.php",
    domain: "cpge-paradise.com",
    tags: ["Conseils", "Oraux", "X-ENS", "Mines-Ponts", "5/2"],
  },
  {
    id: "cpge-paradise-tipe",
    title: "TIPE et ADS — conseils et ressources",
    description:
      "Conseils et témoignages pour l’ADS et le TIPE, idées de sujets et bibliographie en physique et en mathématiques, listes d’exemples.",
    category: "methodes",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://cpge-paradise.com/TIPE.php",
    domain: "cpge-paradise.com",
    tags: ["TIPE", "ADS", "Méthodologie", "Bibliographie"],
  },
  {
    id: "cpge-paradise-tipe-exemples",
    title: "Exemples de TIPE",
    description:
      "Près de 100 exemples de TIPE en maths, physique, informatique, chimie et sciences de l’ingénieur, avec présentations, MCOT et rapports ENS.",
    category: "methodes",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://cpge-paradise.com/TIPEex.php",
    domain: "cpge-paradise.com",
    tags: ["TIPE", "Exemples", "MCOT", "Rapport ENS"],
  },

  // ---------------------------------------------------------------------------
  // Outils numériques
  // ---------------------------------------------------------------------------
  {
    id: "overleaf",
    title: "Overleaf",
    description:
      "Éditeur LaTeX collaboratif en ligne, idéal pour rédiger DM, colles et fiches sans rien installer.",
    category: "outils",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ALL_LEVELS,
    url: "https://www.overleaf.com/",
    domain: "overleaf.com",
    tags: ["LaTeX", "Rédaction", "Collaboration"],
    featured: true,
  },
  {
    id: "geogebra",
    title: "GeoGebra",
    description:
      "Géométrie dynamique, calcul formel et simulations pour explorer les maths et la physique.",
    category: "outils",
    subjects: ["Maths", "Physique"],
    levels: ALL_LEVELS,
    url: "https://www.geogebra.org/",
    domain: "geogebra.org",
    tags: ["Géométrie", "Calcul formel", "Simulations"],
  },
  {
    id: "desmos",
    title: "Desmos",
    description:
      "Calculatrice graphique en ligne pour tracer, comparer et conjecturer en un instant.",
    category: "outils",
    subjects: ["Maths"],
    levels: ALL_LEVELS,
    url: "https://www.desmos.com/calculator",
    domain: "desmos.com",
    tags: ["Graphiques", "Calculatrice", "Conjectures"],
  },
  {
    id: "wolframalpha",
    title: "WolframAlpha",
    description:
      "Moteur de calcul symbolique et numérique pour vérifier un résultat, une intégrale ou une équation.",
    category: "outils",
    subjects: ["Maths", "Physique"],
    levels: ALL_LEVELS,
    url: "https://www.wolframalpha.com/",
    domain: "wolframalpha.com",
    tags: ["Calcul", "Vérification", "Symbolique"],
  },
  {
    id: "phet",
    title: "PhET — simulations interactives",
    description:
      "Simulations interactives de physique et de chimie (mécanique, électricité, ondes, optique) à manipuler dans le navigateur.",
    category: "outils",
    subjects: ["Physique"],
    levels: ALL_LEVELS,
    url: "https://phet.colorado.edu/fr/",
    domain: "phet.colorado.edu",
    tags: ["Simulations", "Physique", "Chimie"],
    featured: true,
  },
  {
    id: "ostralo",
    title: "Ostralo",
    description:
      "Animations et simulations de physique-chimie pour visualiser les phénomènes du programme.",
    category: "outils",
    subjects: ["Physique"],
    levels: ALL_LEVELS,
    url: "https://www.ostralo.net/",
    domain: "ostralo.net",
    tags: ["Animations", "Simulations", "Physique"],
  },
  {
    id: "falstad-circuit",
    title: "Simulateur de circuits Falstad",
    description:
      "Simulateur de circuits électriques en ligne pour tester un montage et comprendre les régimes transitoires.",
    category: "outils",
    subjects: ["Physique"],
    levels: ALL_LEVELS,
    url: "https://www.falstad.com/circuit/",
    domain: "falstad.com",
    tags: ["Électricité", "Circuits", "Simulateur"],
  },
  {
    id: "anki",
    title: "Anki",
    description:
      "Répétition espacée pour mémoriser formules, définitions et réflexes de khôlle sur la durée.",
    category: "outils",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ALL_LEVELS,
    url: "https://www.ankiweb.net/",
    domain: "ankiweb.net",
    tags: ["Mémorisation", "Flashcards", "Révisions"],
  },
  {
    id: "sumatrapdf",
    title: "SumatraPDF",
    description:
      "Lecteur léger pour Windows qui ouvre les PDF et les DjVu de la bibliothèque, dont l’ouvrage d’algèbre des oraux de l’ENS.",
    category: "outils",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ALL_LEVELS,
    url: "https://www.sumatrapdfreader.org/",
    domain: "sumatrapdfreader.org",
    tags: ["Lecteur", "DjVu", "PDF"],
  },
  {
    id: "try-ocaml",
    title: "Try OCaml",
    description:
      "Environnement OCaml en ligne pour tester un programme sans installer d’outil sur sa machine.",
    category: "outils",
    subjects: ["Informatique"],
    levels: ["MPSI", "MP2I", "MP", "MPI"],
    url: "https://try.ocamlpro.com/",
    domain: "try.ocamlpro.com",
    tags: ["OCaml", "Bac à sable", "Programmation"],
  },
  {
    id: "thonny",
    title: "Thonny",
    description:
      "IDE Python léger et lisible, pratique pour débuter et déboguer ses scripts en prépa.",
    category: "outils",
    subjects: ["Informatique"],
    levels: INFO_LEVELS_ALL,
    url: "https://thonny.org/",
    domain: "thonny.org",
    tags: ["Python", "IDE", "Débogage"],
  },
  {
    id: "git-book",
    title: "Pro Git — en français",
    description:
      "Le livre de référence Git en français, pour versionner ses TP et ses projets proprement.",
    category: "outils",
    subjects: ["Informatique"],
    levels: INFO_LEVELS_ALL,
    url: "https://git-scm.com/book/fr/v2",
    domain: "git-scm.com",
    tags: ["Git", "Versionnement", "Livre"],
  },
  {
    id: "xournalpp",
    title: "Xournal++",
    description:
      "Prise de notes manuscrite et annotation de PDF pour les tableaux blancs et les polycopiés.",
    category: "outils",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ALL_LEVELS,
    url: "https://xournalpp.github.io/",
    domain: "xournalpp.github.io",
    tags: ["Notes", "Annotation", "PDF"],
  },
  {
    id: "zotero",
    title: "Zotero",
    description:
      "Gestionnaire de références et de PDF pour organiser ses sources, ses annales et ses fiches.",
    category: "outils",
    subjects: ["Maths", "Physique", "Informatique"],
    levels: ALL_LEVELS,
    url: "https://www.zotero.org/",
    domain: "zotero.org",
    tags: ["Bibliographie", "Organisation", "PDF"],
  },

  // ---------------------------------------------------------------------------
  // Liens utiles
  // ---------------------------------------------------------------------------
  {
    id: "scei-concours",
    title: "SCEI — concours",
    description:
      "Portail officiel d’inscription aux concours des grandes écoles scientifiques : Mines-Ponts, Centrale, CCINP, X/ENS…",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://www.scei-concours.fr/",
    domain: "scei-concours.fr",
    tags: ["Concours", "Inscriptions", "Officiel"],
    featured: true,
  },
  {
    id: "concours-mines-ponts",
    title: "Concours Mines-Ponts",
    description:
      "Site officiel du concours Mines-Ponts : modalités, épreuves, calendrier et informations aux candidats.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://www.concoursminesponts.fr/",
    domain: "concoursminesponts.fr",
    tags: ["Concours", "Mines-Ponts", "Officiel"],
  },
  {
    id: "concours-centrale-supelec",
    title: "Concours Centrale-Supélec",
    description:
      "Site officiel du concours Centrale-Supélec : inscriptions, épreuves et informations pratiques.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://www.concours-centrale-supelec.fr/",
    domain: "concours-centrale-supelec.fr",
    tags: ["Concours", "Centrale-Supélec", "Officiel"],
  },
  {
    id: "ccinp",
    title: "Concours CCINP",
    description:
      "Site officiel du concours commun INP (CCINP) : inscriptions, épreuves et résultats.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://www.ccinp.org/",
    domain: "ccinp.org",
    tags: ["Concours", "CCINP", "Officiel"],
  },
  {
    id: "e3a-polytech",
    title: "Concours e3a-Polytech",
    description:
      "Site officiel du concours e3a-Polytech pour les filières scientifiques.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://www.e3a-polytech.fr/",
    domain: "e3a-polytech.fr",
    tags: ["Concours", "e3a-Polytech", "Officiel"],
  },
  {
    id: "prepas-org",
    title: "Prepas.org",
    description:
      "Portail historique des classes préparatoires : cours, exercices, TD, colles et liens utiles.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.prepas.org/",
    domain: "prepas.org",
    tags: ["Portail", "Cours", "TD"],
  },
  {
    id: "cahier-de-prepa",
    title: "Cahier de prépa",
    description:
      "Plateforme utilisée par de nombreux lycées pour diffuser polycopiés, plannings et informations aux élèves.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.cahier-de-prepa.fr/",
    domain: "cahier-de-prepa.fr",
    tags: ["Lycées", "Polycopiés", "Organisation"],
  },
  {
    id: "ups-cpge",
    title: "UPS — professeurs de CPGE scientifiques",
    description:
      "L’actualité des classes préparatoires scientifiques, les programmes et les ressources de l’union des professeurs.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://ups-cpge.fr/",
    domain: "ups-cpge.fr",
    tags: ["Institution", "Programmes", "Actualité"],
  },
  {
    id: "cpge-paradise",
    title: "CPGE Paradise — sites et documents",
    description:
      "Sélection de sites et de documents utiles partagée par des anciens et actuels taupins, dont des ressources de Louis-le-Grand.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ["MPSI", "PCSI", "MP", "PC", "PSI"],
    url: "https://cpge-paradise.com/sites.php",
    domain: "cpge-paradise.com",
    tags: ["Documents", "Sites", "Entraide"],
  },
  {
    id: "cpge-paradise-concours",
    title: "Sujets de concours — CPGE Paradise",
    description:
      "Sujets des concours d’écoles d’ingénieurs françaises de 2019 à 2026, toutes filières scientifiques, et sujets des concours CNC.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://cpge-paradise.com/Concours2020.php",
    domain: "cpge-paradise.com",
    tags: ["Annales", "Concours", "Sujets", "CNC"],
  },
  {
    id: "doc-solus",
    title: "Doc Solus",
    description:
      "Énoncés, rapports et corrigés des concours e3a, CCINP, Centrale-Supélec, Mines-Ponts et X-ENS.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://www.doc-solus.fr/",
    domain: "doc-solus.fr",
    tags: ["Annales", "Corrigés", "Rapports"],
  },
  {
    id: "egpc",
    title: "EGPC — annales et corrigés",
    description:
      "Sujets et corrigés des concours de prépa (CCINP, Mines-Ponts, Centrale, X-ENS), classés par filière et par chapitre.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://egpc.fr/",
    domain: "egpc.fr",
    tags: ["Annales", "Corrigés", "Concours"],
  },
  {
    id: "wikiprepa",
    title: "WikiPrépa",
    description:
      "Annales corrigées des concours, livrets d’exercices, classements des prépas et des écoles.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SPE_SCIENCES,
    url: "https://wikiprepa.fr/",
    domain: "wikiprepa.fr",
    tags: ["Annales", "Classements", "Exercices"],
  },
  {
    id: "onisep",
    title: "Onisep",
    description:
      "Découvrir les métiers, les écoles d’ingénieurs et les parcours possibles après la prépa.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.onisep.fr/",
    domain: "onisep.fr",
    tags: ["Orientation", "Métiers", "Écoles"],
  },
  {
    id: "etudiant-gouv",
    title: "Étudiant.gouv",
    description:
      "Le portail officiel de la vie étudiante : bourses, logement, santé et démarches.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.etudiant.gouv.fr/",
    domain: "etudiant.gouv.fr",
    tags: ["Vie étudiante", "Bourses", "Démarches"],
  },
  {
    id: "parcoursup",
    title: "Parcoursup",
    description:
      "La plateforme nationale d’admission pour choisir sa prépa et formuler ses vœux.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: SUP_LEVELS,
    url: "https://www.parcoursup.gouv.fr/",
    domain: "parcoursup.gouv.fr",
    tags: ["Orientation", "Admission", "Prépa"],
  },
  {
    id: "ministere-education",
    title: "Ministère de l’Éducation nationale",
    description:
      "Programmes officiels, textes réglementaires et informations sur les classes préparatoires.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.education.gouv.fr/",
    domain: "education.gouv.fr",
    tags: ["Programmes", "Officiel", "Textes"],
  },
  {
    id: "crous-paris",
    title: "CROUS Paris",
    description:
      "Logement, restauration et aides pour les étudiants à Paris.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.crous-paris.fr/",
    domain: "crous-paris.fr",
    tags: ["Logement", "Restauration", "Paris"],
  },
  {
    id: "trouver-logement-crous",
    title: "Trouver un logement CROUS",
    description:
      "Rechercher un logement étudiant CROUS partout en France.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://trouverunlogement.lescrous.fr/",
    domain: "trouverunlogement.lescrous.fr",
    tags: ["Logement", "CROUS", "Étudiants"],
  },
  {
    id: "messervices-etudiant",
    title: "Mes services étudiant",
    description:
      "Démarches en ligne pour la bourse, le logement et la vie étudiante.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.messervices.etudiant.gouv.fr/",
    domain: "messervices.etudiant.gouv.fr",
    tags: ["Bourses", "Logement", "Démarches"],
  },
  {
    id: "unisciel",
    title: "Unisciel",
    description:
      "L’université numérique des sciences : cours, exercices et ressources en ligne pour les sciences fondamentales.",
    category: "liens",
    subjects: ALL_SUBJECTS,
    levels: ALL_LEVELS,
    url: "https://www.unisciel.fr/",
    domain: "unisciel.fr",
    tags: ["Université", "Sciences", "Ressources"],
  },
  {
    id: "phymain",
    title: "Physique à Main Levée",
    description:
      "Plus de 300 expériences de physique commentées et validées, à refaire chez soi ou à explorer en ligne.",
    category: "liens",
    subjects: ["Physique"],
    levels: ALL_LEVELS,
    url: "https://phymain.unisciel.fr/",
    domain: "phymain.unisciel.fr",
    tags: ["Expériences", "Physique", "Unisciel"],
  },
  {
    id: "kezako-unisciel",
    title: "Kezako — Unisciel",
    description:
      "De courtes vidéos et réponses scientifiques pour comprendre les phénomènes du quotidien.",
    category: "liens",
    subjects: ["Physique"],
    levels: ALL_LEVELS,
    url: "https://kezako.unisciel.fr/",
    domain: "kezako.unisciel.fr",
    tags: ["Vidéos", "Vulgarisation", "Sciences"],
  },
  {
    id: "interstices",
    title: "Interstices",
    description:
      "Articles de vulgarisation sur l’informatique et les sciences du numérique.",
    category: "liens",
    subjects: ["Informatique"],
    levels: ALL_LEVELS,
    url: "https://interstices.info/",
    domain: "interstices.info",
    tags: ["Informatique", "Vulgarisation", "Articles"],
  },
];

export const RESOURCE_COUNT = RESOURCES.length;

export function toResourceFilterItem(resource: Resource): ResourceFilterItem {
  return {
    category: resource.category,
    subjects: resource.subjects,
    levels: resource.levels,
    search: [
      resource.title,
      resource.description,
      resource.domain,
      resource.url,
      ...resource.tags,
      ...resource.subjects,
      ...resource.levels,
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""),
  };
}

export function getResourceFilterItems() {
  return RESOURCES.map(toResourceFilterItem);
}

export function getFilteredResources(filters: ResourceFilters) {
  return RESOURCES.filter((resource) =>
    matchesResourceFilterItem(toResourceFilterItem(resource), filters),
  );
}

export type ResourceGroup = {
  category: ResourceCategoryMeta;
  resources: Resource[];
};

/** Regroupe des ressources filtrées par rayon, dans l’ordre du catalogue. */
export function groupResourcesByCategory(resources: readonly Resource[]): ResourceGroup[] {
  return RESOURCE_CATEGORIES.map((category) => ({
    category,
    resources: resources.filter((resource) => resource.category === category.id),
  })).filter((group) => group.resources.length > 0);
}

export function countResourcesByCategory() {
  const counts = new Map<ResourceCategoryId, number>();
  for (const resource of RESOURCES) {
    counts.set(resource.category, (counts.get(resource.category) ?? 0) + 1);
  }
  return RESOURCE_CATEGORIES.map((category) => ({
    category,
    count: counts.get(category.id) ?? 0,
  }));
}
