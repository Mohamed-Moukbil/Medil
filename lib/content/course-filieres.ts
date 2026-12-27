import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import type { CourseLevel } from "./course-filter-state";

export type CourseFiliere = {
  slug: string;
  level: CourseLevel;
  tagline: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  focus: Array<{ title: string; text: string }>;
  related: string[];
  /** Filière de deuxième année utilisée pour filtrer les annales. */
  paperTrack: string | null;
};

export const COURSE_FILIERES: readonly CourseFiliere[] = [
  {
    slug: "mpsi",
    level: "MPSI",
    tagline: "maths, physique et informatique",
    heroDescription:
      "Les cours Medil de maths MPSI / MP2I, de physique-chimie MPSI et d’informatique MPSI / PCSI, avec le programme officiel complet pour construire des fondations solides dès le premier semestre.",
    metaTitle: "Cours MPSI : maths, physique-chimie, informatique et programme officiel",
    metaDescription:
      "Le cours Medil de maths MPSI / MP2I (20 chapitres), le cours de physique-chimie MPSI (35 chapitres), le cours d’informatique MPSI / PCSI (15 chapitres) et le programme officiel MPSI : maths, physique-chimie, informatique et sciences de l’ingénieur.",
    intro: [
      "La MPSI est la voie historique des prépas scientifiques. On y approfondit les mathématiques, la physique-chimie et l’informatique, avec une option informatique ou sciences de l’ingénieur. Le rythme est dense dès septembre : le programme officiel sert de boussole, mais ce sont les exercices et les preuves qui font la différence.",
      "Cette page rassemble les 20 chapitres du cours Medil de mathématiques MPSI / MP2I et les textes officiels de la filière. Tu peux travailler un chapitre isolé, vérifier le programme avant un DS, ou préparer le passage vers MP, MP* ou PSI.",
    ],
    focus: [
      {
        title: "Le programme officiel",
        text: "Maths, physique-chimie, informatique, sciences de l’ingénieur et option informatique : les cinq textes officiels sont réunis dans la bibliothèque.",
      },
      {
        title: "Les cours disponibles",
        text: "20 chapitres de maths, 35 chapitres de physique-chimie et 15 chapitres d’informatique Medil pour la MPSI, à travailler en ligne chapitre par chapitre.",
      },
      {
        title: "La suite",
        text: "La MPSI débouche sur MP, MP* ou PSI/PSI*. Les annales de ces filières sont disponibles dans la banque de concours.",
      },
    ],
    related: ["mp", "psi", "mp2i"],
    paperTrack: null,
  },
  {
    slug: "mp2i",
    level: "MP2I",
    tagline: "maths, informatique et algorithmique",
    heroDescription:
      "Le cours Medil de maths MPSI / MP2I et les programmes officiels, pour maîtriser les maths et l’informatique de la voie MP2I.",
    metaTitle: "Cours MP2I : maths, informatique et programme officiel",
    metaDescription:
      "Le cours Medil de maths MPSI / MP2I (20 chapitres) et le programme officiel MP2I : maths, physique, informatique, algorithmique et sciences de l’ingénieur.",
    intro: [
      "La MP2I est la voie informatique des prépas. Les mathématiques restent centrales, mais l’algorithmique, la programmation en C et l’architecture machine prennent une place importante. C’est une filière exigeante, qui demande de savoir passer d’un raisonnement abstrait à un code correct.",
      "Cette page réunit le cours Medil de mathématiques MPSI / MP2I (20 chapitres), les programmes officiels détaillés et les ressources disponibles. Elle sert aussi de point de départ pour préparer MPI ou MP.",
    ],
    focus: [
      {
        title: "Le programme officiel",
        text: "Maths, physique-chimie, informatique et sciences de l’ingénieur : le programme MP2I complet, avec les objectifs et les volumes horaires.",
      },
      {
        title: "Les cours disponibles",
        text: "20 chapitres de maths Medil pour le programme commun MPSI / MP2I, à travailler en ligne chapitre par chapitre.",
      },
      {
        title: "La suite",
        text: "La MP2I débouche sur MPI/MPI* ou MP/MP*. Le choix dépend de ton goût pour l’informatique et de tes résultats.",
      },
    ],
    related: ["mpi", "mp", "mpsi"],
    paperTrack: null,
  },
  {
    slug: "pcsi",
    level: "PCSI",
    tagline: "physique, chimie et sciences de l’ingénieur",
    heroDescription:
      "Les cours Medil de maths PCSI, de physique-chimie PCSI et d’informatique MPSI / PCSI, avec le programme officiel, pour garder une longueur d’avance en physique, chimie, maths et informatique.",
    metaTitle: "Cours PCSI : maths, physique-chimie, informatique et programme officiel",
    metaDescription:
      "Le cours Medil de maths PCSI (17 chapitres), le cours de physique-chimie PCSI (40 chapitres), le cours d’informatique MPSI / PCSI (15 chapitres) et le programme officiel PCSI : maths, physique, chimie, sciences de l’ingénieur et informatique.",
    intro: [
      "La PCSI met la physique et la chimie au premier plan, avec des mathématiques solides mais orientées vers les outils. Les sciences de l’ingénieur et l’informatique complètent la formation. Le programme est large : mieux vaut identifier tôt les chapitres qui reviennent à chaque DS.",
      "Cette page rassemble les cours Medil de maths PCSI et de physique-chimie PCSI, ainsi que les programmes officiels de la filière, pour cadrer le travail et préparer PC, PC* ou PSI.",
    ],
    focus: [
      {
        title: "Le programme officiel",
        text: "Maths, physique, chimie, sciences de l’ingénieur et informatique : les textes officiels de la filière PCSI.",
      },
      {
        title: "Les cours disponibles",
        text: "17 chapitres de maths, 40 chapitres de physique-chimie et 15 chapitres d’informatique PCSI, accompagnés des textes officiels pour structurer tes révisions.",
      },
      {
        title: "La suite",
        text: "La PCSI débouche sur PC/PC* ou PSI/PSI*. Les deux voies gardent une forte composante expérimentale.",
      },
    ],
    related: ["pc", "psi", "mpsi"],
    paperTrack: null,
  },
  {
    slug: "mp",
    level: "MP",
    tagline: "maths, physique et concours",
    heroDescription:
      "Les cours Medil de maths MP (20 chapitres), de physique MP (18 chapitres) et d’informatique MP (19 chapitres), le programme officiel et les annales, pour préparer les concours sans angles morts.",
    metaTitle: "Cours MP : maths, physique, informatique et annales de concours",
    metaDescription:
      "Le cours Medil de maths MP (20 chapitres), le cours de physique MP (18 chapitres), le cours d’informatique MP (19 chapitres), le programme officiel MP et les annales des concours : CCINP, Centrale, Mines-Ponts, X/ENS.",
    intro: [
      "La MP approfondit les mathématiques et la physique de première année. C’est la filière qui ouvre la plupart des concours les plus sélectifs, de CCINP à X/ENS. La réussite tient moins au volume de cours qu’à la capacité à rédiger une preuve propre et à reconnaître les questions classiques.",
      "Cette page rassemble les 20 chapitres du cours Medil de mathématiques MP, les 18 chapitres du cours de physique MP, le programme officiel et les liens vers les annales. Les chapitres de première année restent utiles pour réviser les fondations avant d’attaquer les sujets de concours.",
    ],
    focus: [
      {
        title: "Les cours de maths, physique et informatique MP",
        text: "20 chapitres de maths, 18 chapitres de physique et 19 chapitres d’informatique Medil couvrant tout le programme de deuxième année : algèbre, réduction, topologie, séries, intégration, probabilités, mécanique, électromagnétisme, ondes, thermodynamique, physique quantique, algorithmique, structures de données, graphes et complexité.",
      },
      {
        title: "Le programme officiel",
        text: "Le programme officiel MP en maths, physique-chimie, informatique, sciences de l’ingénieur et option informatique.",
      },
      {
        title: "Les annales",
        text: "CCINP, Centrale, Mines-Ponts, X/ENS : les sujets MP sont classés par école, matière et session.",
      },
    ],
    related: ["mpsi", "psi", "mpi"],
    paperTrack: "MP",
  },
  {
    slug: "mpi",
    level: "MPI",
    tagline: "maths, physique et informatique",
    heroDescription:
      "Les cours Medil de maths MPI (20 chapitres), de physique MPI (18 chapitres) et d’informatique MPI (20 chapitres), le programme officiel MPI et les ressources, pour relier maths, physique et informatique.",
    metaTitle: "Cours MPI : maths, physique, informatique et programme officiel",
    metaDescription:
      "Les cours Medil de maths MPI (20 chapitres), de physique MPI (18 chapitres) et d’informatique MPI (20 chapitres), le programme officiel MPI : maths, physique et informatique, algorithmique, complexité et annales des concours.",
    intro: [
      "La MPI est la voie maths-physique-informatique de deuxième année. L’informatique y est traitée comme une discipline à part entière : algorithmique, structures de données, complexité, programmation et architecture. Les maths et la physique restent au même niveau d’exigence qu’en MP.",
      "Cette page rassemble les cours Medil de maths MPI (20 chapitres), de physique MPI (18 chapitres) et d’informatique MPI (20 chapitres), le programme officiel MPI et les ressources disponibles. Elle permet de relier les trois matières et de préparer les épreuves des concours.",
    ],
    focus: [
      {
        title: "Les cours de maths, physique et informatique MPI",
        text: "20 chapitres de maths, 18 chapitres de physique et 20 chapitres d’informatique Medil : algèbre, réduction, topologie, séries, intégration, probabilités, calcul différentiel, mécanique, électromagnétisme, ondes, thermodynamique, physique quantique, algorithmique, structures de données, graphes et complexité.",
      },
      {
        title: "Le programme officiel",
        text: "Maths, physique-chimie et informatique : le programme MPI complet, avec l’accent sur l’algorithmique et la complexité.",
      },
      {
        title: "Les annales",
        text: "Les sujets MPI des concours sont disponibles dans la banque, avec les corrigés lorsqu’ils existent.",
      },
    ],
    related: ["mp2i", "mp", "psi"],
    paperTrack: "MPI",
  },
  {
    slug: "pc",
    level: "PC",
    tagline: "physique, chimie et concours",
    heroDescription:
      "Les cours Medil de maths PC (19 chapitres), de physique PC (21 chapitres) et d’informatique PC (18 chapitres), le programme officiel et les annales, pour préparer les concours.",
    metaTitle: "Cours PC : maths, physique, informatique et annales",
    metaDescription:
      "Le cours Medil de maths PC (19 chapitres), le cours de physique PC (21 chapitres), le cours d’informatique PC (18 chapitres), le programme officiel PC : maths, physique et chimie. Annales des concours PC.",
    intro: [
      "La PC combine physique et chimie, avec des mathématiques appliquées et une place importante aux montages et aux raisonnements expérimentaux. Le programme de chimie est particulièrement dense : il faut le découper et le réviser régulièrement.",
      "Cette page rassemble les cours Medil de maths PC, de physique PC et d’informatique PC, le programme officiel et les liens vers les annales. Les cours de première année PCSI restent une bonne base pour reprendre les notions fondamentales.",
    ],
    focus: [
      {
        title: "Les cours disponibles",
        text: "19 chapitres de maths PC, 21 chapitres de physique PC et 18 chapitres d’informatique PC, à travailler en ligne chapitre par chapitre.",
      },
      {
        title: "Les annales",
        text: "Les sujets PC de CCINP, Centrale, Mines-Ponts et X/ENS sont classés par école et par session.",
      },
      {
        title: "La suite",
        text: "La PC ouvre sur les concours physique-chimie. Les montages et les calculs d’incertitude reviennent souvent : entraîne-toi tôt.",
      },
    ],
    related: ["pcsi", "psi", "mp"],
    paperTrack: "PC",
  },
  {
    slug: "psi",
    level: "PSI",
    tagline: "physique, SI et concours",
    heroDescription:
      "Les cours Medil de maths PSI (19 chapitres), de physique PSI (21 chapitres) et d’informatique PSI (18 chapitres), le programme officiel et les annales, pour préparer les concours.",
    metaTitle: "Cours PSI : maths, physique, informatique et annales",
    metaDescription:
      "Le cours Medil de maths PSI (19 chapitres), le cours de physique PSI (21 chapitres), le cours d’informatique PSI (18 chapitres), le programme officiel PSI : maths, physique-chimie, sciences de l’ingénieur et informatique. Annales des concours PSI.",
    intro: [
      "La PSI prolonge la PCSI avec une forte composante de physique et de sciences de l’ingénieur. Les mathématiques y sont des outils au service des autres disciplines. Le programme insiste sur les systèmes, l’automatique et la modélisation.",
      "Cette page rassemble les cours Medil de maths PSI et de physique PSI, le programme officiel et les annales. Elle aide à faire le lien entre le cours, les TP et les épreuves de concours.",
    ],
    focus: [
      {
        title: "Les cours disponibles",
        text: "19 chapitres de maths PSI, 21 chapitres de physique PSI et 18 chapitres d’informatique PSI, à travailler en ligne chapitre par chapitre.",
      },
      {
        title: "Les annales",
        text: "Les sujets PSI des concours sont disponibles, avec les corrigés lorsqu’ils existent.",
      },
      {
        title: "La suite",
        text: "La PSI mène aux concours physique-SI. Le programme d’automatique et de modélisation demande une pratique régulière.",
      },
    ],
    related: ["pcsi", "mpsi", "mp", "pc"],
    paperTrack: "PSI",
  },
];

export function getCourseFiliere(slug: string) {
  return COURSE_FILIERES.find((filiere) => filiere.slug === slug) ?? null;
}

export function filiereMetadata(slug: string): Metadata {
  const filiere = getCourseFiliere(slug);
  if (!filiere) throw new Error(`Filière inconnue : ${slug}`);

  return buildMetadata({
    title: filiere.metaTitle,
    description: filiere.metaDescription,
    path: `/cours/${filiere.slug}`,
  });
}
