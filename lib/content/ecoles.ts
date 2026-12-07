import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import type { PaperSchool } from "./schools";

export type EcolePage = {
  slug: string;
  name: string;
  shortName: string;
  concoursSlug: string;
  concoursName: string;
  school: PaperSchool;
  city: string;
  tagline: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  focus: Array<{ title: string; text: string }>;
  related: string[];
};

export const ECOLE_PAGES: readonly EcolePage[] = [
  {
    slug: "polytechnique",
    name: "École polytechnique",
    shortName: "l’X",
    concoursSlug: "x-ens",
    concoursName: "X/ENS",
    school: "X/ENS",
    city: "Palaiseau",
    tagline: "l’X, via le concours X/ENS",
    heroDescription:
      "L’École polytechnique recrute les élèves de CPGE scientifiques par le concours X/ENS. Voici comment préparer ses épreuves.",
    metaTitle: "École polytechnique : annales et concours X/ENS",
    metaDescription:
      "Préparer l’École polytechnique avec les annales du concours X/ENS : maths, physique et informatique, sujets et corrigés pour les filières MP, MPI, PC et PSI.",
    intro: [
      "L’École polytechnique, souvent appelée l’X, est l’une des écoles d’ingénieurs les plus sélectives de France. Les élèves de CPGE scientifiques y entrent par le concours X/ENS, qui partage une partie de ses épreuves écrites avec les Écoles normales supérieures.",
      "La préparation repose sur une maîtrise profonde du programme et sur la capacité à rédiger des raisonnements complets. Les annales du concours X/ENS sont donc l’outil central : elles montrent le niveau attendu et les types de questions qui reviennent.",
    ],
    focus: [
      {
        title: "Un concours exigeant",
        text: "Les épreuves de maths de l’X sont réputées pour leur longueur et leur difficulté. Il faut savoir avancer vite sans sacrifier la justification.",
      },
      {
        title: "Des oraux décisifs",
        text: "Après l’écrit, les oraux de l’X évaluent la réactivité, la clarté et la capacité à interagir avec le jury. Les annales écrites restent la meilleure base.",
      },
      {
        title: "Toutes les filières",
        text: "MP, MPI, PC et PSI peuvent présenter le concours. Les épreuves et les coefficients varient selon la filière.",
      },
    ],
    related: ["ens-paris", "centralesupelec", "mines-paris"],
  },
  {
    slug: "ens-paris",
    name: "ENS – PSL (Ulm)",
    shortName: "ENS Ulm",
    concoursSlug: "x-ens",
    concoursName: "X/ENS",
    school: "X/ENS",
    city: "Paris",
    tagline: "l’École normale supérieure, via X/ENS",
    heroDescription:
      "L’ENS – PSL recrute par le concours X/ENS. Les annales permettent de préparer les épreuves écrites et de comprendre les attentes du jury.",
    metaTitle: "ENS Paris : annales et concours X/ENS",
    metaDescription:
      "Préparer l’ENS – PSL (Ulm) avec les annales du concours X/ENS : maths, physique et informatique, sujets et corrigés pour les filières scientifiques.",
    intro: [
      "L’École normale supérieure – PSL, installée rue d’Ulm à Paris, forme des normaliens destinés à la recherche et à l’enseignement. Elle recrute les élèves de CPGE scientifiques par le concours X/ENS.",
      "Le concours privilégie la profondeur du raisonnement et la culture scientifique. Les épreuves écrites de maths et de physique demandent une vraie capacité d’abstraction, et les oraux testent la clarté de l’exposé autant que le résultat.",
    ],
    focus: [
      {
        title: "Un recrutement sur concours",
        text: "L’ENS recrute principalement par le concours X/ENS pour les filières scientifiques. Le classement et les épreuves orales déterminent l’admission.",
      },
      {
        title: "Une culture scientifique",
        text: "Le jury attend des candidats curieux, capables de relier les notions entre elles et de prendre du recul sur un énoncé.",
      },
      {
        title: "La recherche et l’enseignement",
        text: "La formation de normalien ouvre vers la recherche, l’enseignement et les grandes écoles. Le concours reste la voie d’entrée principale.",
      },
    ],
    related: ["polytechnique", "mines-paris", "centralesupelec"],
  },
  {
    slug: "centralesupelec",
    name: "CentraleSupélec",
    shortName: "CentraleSupélec",
    concoursSlug: "centrale",
    concoursName: "Centrale-Supélec",
    school: "Centrale",
    city: "Gif-sur-Yvette",
    tagline: "CentraleSupélec, via le concours Centrale",
    heroDescription:
      "CentraleSupélec recrute par le concours Centrale-Supélec. Les annales du concours permettent de préparer les épreuves écrites et les oraux.",
    metaTitle: "CentraleSupélec : annales du concours Centrale",
    metaDescription:
      "Préparer CentraleSupélec avec les annales du concours Centrale-Supélec : maths, physique-chimie et informatique, sujets et corrigés.",
    intro: [
      "CentraleSupélec est née du rapprochement de Centrale Paris et de Supélec. L’école recrute les élèves de CPGE scientifiques par le concours Centrale-Supélec, l’un des grands concours d’ingénieurs français.",
      "Les épreuves écrites couvrent l’ensemble du programme avec une forte composante de modélisation. Les annales aident à travailler les problèmes longs, la vitesse de calcul et la qualité de la rédaction.",
    ],
    focus: [
      {
        title: "Un concours de haut niveau",
        text: "CentraleSupélec fait partie des écoles les plus demandées. Le niveau attendu à l’écrit est élevé, surtout en maths et en physique.",
      },
      {
        title: "Des épreuves variées",
        text: "Selon la filière, les épreuves portent sur les maths, la physique-chimie, l’informatique et les sciences de l’ingénieur.",
      },
      {
        title: "Une école généraliste",
        text: "La formation couvre l’ingénierie, l’énergie, le numérique et les sciences des données. Le concours reste la voie d’entrée principale pour les taupins.",
      },
    ],
    related: ["centrale-lyon", "mines-paris", "polytechnique"],
  },
  {
    slug: "centrale-lyon",
    name: "Centrale Lyon",
    shortName: "Centrale Lyon",
    concoursSlug: "centrale",
    concoursName: "Centrale-Supélec",
    school: "Centrale",
    city: "Écully",
    tagline: "Centrale Lyon, via le concours Centrale",
    heroDescription:
      "Centrale Lyon recrute par le concours Centrale-Supélec. Les annales du concours sont la meilleure base pour préparer les épreuves écrites.",
    metaTitle: "Centrale Lyon : annales du concours Centrale",
    metaDescription:
      "Préparer Centrale Lyon avec les annales du concours Centrale-Supélec : maths, physique-chimie et informatique, sujets et corrigés.",
    intro: [
      "Centrale Lyon est l’une des écoles du groupe Centrale. Elle recrute les élèves de CPGE scientifiques par le concours Centrale-Supélec, avec les mêmes épreuves écrites que CentraleSupélec.",
      "Les annales du concours sont donc directement utiles : elles permettent de s’entraîner sur les sujets communs et de comparer les exigences des différentes écoles du groupe.",
    ],
    focus: [
      {
        title: "Le même concours",
        text: "Centrale Lyon partage les épreuves écrites du concours Centrale-Supélec avec les autres écoles Centrale.",
      },
      {
        title: "Une école généraliste",
        text: "La formation couvre l’ingénierie, l’énergie, les transports et le numérique, avec une forte culture scientifique.",
      },
      {
        title: "Des oraux propres",
        text: "Après l’écrit, chaque école organise ses oraux. La préparation orale doit commencer dès les résultats d’admissibilité.",
      },
    ],
    related: ["centralesupelec", "mines-paris", "ensimag"],
  },
  {
    slug: "mines-paris",
    name: "Mines Paris – PSL",
    shortName: "Mines Paris",
    concoursSlug: "mines-ponts",
    concoursName: "Mines-Ponts",
    school: "Mines-Ponts",
    city: "Paris",
    tagline: "Mines Paris, via le concours Mines-Ponts",
    heroDescription:
      "Mines Paris – PSL recrute par le concours Mines-Ponts. Les annales du concours permettent de préparer les épreuves écrites et les oraux.",
    metaTitle: "Mines Paris : annales du concours Mines-Ponts",
    metaDescription:
      "Préparer Mines Paris – PSL avec les annales du concours Mines-Ponts : maths, physique et informatique, sujets et corrigés pour les filières scientifiques.",
    intro: [
      "Mines Paris – PSL est l’une des écoles les plus anciennes et les plus sélectives du paysage français. Elle recrute les élèves de CPGE scientifiques par le concours Mines-Ponts.",
      "Les épreuves écrites sont réputées plus courtes que celles de l’X, mais elles exigent une grande précision. Les annales aident à travailler la rapidité, les questions de cours et la clarté des raisonnements.",
    ],
    focus: [
      {
        title: "Un concours sélectif",
        text: "Mines Paris fait partie des écoles les plus demandées du concours. Le niveau attendu reste élevé dans toutes les matières.",
      },
      {
        title: "Des épreuves courtes",
        text: "Les sujets durent souvent 3 à 4 heures. Il faut aller à l’essentiel sans négliger la justification.",
      },
      {
        title: "Une école de référence",
        text: "La formation couvre l’ingénierie, l’énergie, les matériaux et le numérique, avec une forte dimension scientifique.",
      },
    ],
    related: ["ponts", "centralesupelec", "polytechnique"],
  },
  {
    slug: "ponts",
    name: "École des Ponts ParisTech",
    shortName: "Ponts",
    concoursSlug: "mines-ponts",
    concoursName: "Mines-Ponts",
    school: "Mines-Ponts",
    city: "Champs-sur-Marne",
    tagline: "Ponts ParisTech, via le concours Mines-Ponts",
    heroDescription:
      "L’École des Ponts ParisTech recrute par le concours Mines-Ponts. Les annales du concours sont la base de la préparation écrite.",
    metaTitle: "Ponts ParisTech : annales du concours Mines-Ponts",
    metaDescription:
      "Préparer l’École des Ponts ParisTech avec les annales du concours Mines-Ponts : maths, physique et informatique, sujets et corrigés.",
    intro: [
      "L’École des Ponts ParisTech est une grande école d’ingénieurs spécialisée dans les infrastructures, l’aménagement et l’environnement. Elle recrute les élèves de CPGE scientifiques par le concours Mines-Ponts.",
      "Les épreuves du concours sont communes avec les Mines. Les annales permettent de s’entraîner sur des sujets représentatifs et de comprendre les attentes d’un jury exigeant sur la rigueur.",
    ],
    focus: [
      {
        title: "Un concours commun",
        text: "Ponts partage les épreuves écrites du concours Mines-Ponts avec les écoles des Mines et d’autres grandes écoles.",
      },
      {
        title: "Une spécialité reconnue",
        text: "L’école est réputée pour le génie civil, les transports, l’énergie et l’environnement.",
      },
      {
        title: "Des oraux spécifiques",
        text: "Après l’admissibilité, les oraux permettent au jury d’évaluer la motivation et la capacité à résoudre des problèmes concrets.",
      },
    ],
    related: ["mines-paris", "centralesupelec", "enseeiht"],
  },
  {
    slug: "ensimag",
    name: "Grenoble INP – Ensimag",
    shortName: "Ensimag",
    concoursSlug: "ccinp",
    concoursName: "CCINP",
    school: "CCINP",
    city: "Grenoble",
    tagline: "l’Ensimag, via le concours CCINP",
    heroDescription:
      "Grenoble INP – Ensimag recrute par le concours CCINP. Les annales du concours permettent de préparer les épreuves écrites et les oraux.",
    metaTitle: "Ensimag : annales du concours CCINP",
    metaDescription:
      "Préparer Grenoble INP – Ensimag avec les annales du concours CCINP : maths, physique et informatique, sujets et corrigés pour les filières scientifiques.",
    intro: [
      "Grenoble INP – Ensimag est l’école d’ingénieurs en informatique et en mathématiques appliquées de Grenoble INP. Elle recrute les élèves de CPGE scientifiques par le concours CCINP.",
      "Les épreuves du CCINP sont un bon terrain d’entraînement : elles couvrent tout le programme et valorisent les automatismes. Les annales aident à sécuriser les questions de cours et à gagner en vitesse.",
    ],
    focus: [
      {
        title: "Informatique et maths appliquées",
        text: "L’Ensimag est une référence pour l’informatique, les mathématiques appliquées et la science des données.",
      },
      {
        title: "Le concours CCINP",
        text: "L’école recrute via le concours commun INP, avec des épreuves écrites communes à de nombreuses écoles publiques.",
      },
      {
        title: "Des oraux exigeants",
        text: "Les oraux portent sur les maths, l’informatique et la physique selon la filière. La clarté de l’exposé compte beaucoup.",
      },
    ],
    related: ["enseeiht", "centralesupelec", "mines-paris"],
  },
  {
    slug: "enseeiht",
    name: "Toulouse INP – ENSEEIHT",
    shortName: "ENSEEIHT",
    concoursSlug: "ccinp",
    concoursName: "CCINP",
    school: "CCINP",
    city: "Toulouse",
    tagline: "l’ENSEEIHT, via le concours CCINP",
    heroDescription:
      "Toulouse INP – ENSEEIHT recrute par le concours CCINP. Les annales du concours sont la meilleure base pour préparer les épreuves écrites.",
    metaTitle: "ENSEEIHT : annales du concours CCINP",
    metaDescription:
      "Préparer Toulouse INP – ENSEEIHT avec les annales du concours CCINP : maths, physique et informatique, sujets et corrigés.",
    intro: [
      "Toulouse INP – ENSEEIHT est une école d’ingénieurs spécialisée dans le numérique, l’électronique, l’énergie et l’hydraulique. Elle recrute les élèves de CPGE scientifiques par le concours CCINP.",
      "Les annales du CCINP permettent de travailler les épreuves écrites communes et de se préparer aux oraux de l’école. Elles sont particulièrement utiles pour réviser les questions de cours et les méthodes classiques.",
    ],
    focus: [
      {
        title: "Une école du numérique",
        text: "L’ENSEEIHT est réputée pour l’informatique, l’électronique et les télécommunications, ainsi que pour l’énergie et l’hydraulique.",
      },
      {
        title: "Le concours CCINP",
        text: "L’école recrute via le concours commun INP. Les épreuves écrites sont communes à de nombreuses écoles publiques.",
      },
      {
        title: "Des oraux propres",
        text: "Après l’admissibilité, l’école organise ses propres oraux. La préparation doit inclure des passages à l’oral réguliers.",
      },
    ],
    related: ["ensimag", "centralesupelec", "mines-paris"],
  },
  {
    slug: "ece-paris",
    name: "ECE Paris",
    shortName: "ECE",
    concoursSlug: "e3a",
    concoursName: "e3a",
    school: "e3a",
    city: "Paris",
    tagline: "l’ECE, via le concours e3a",
    heroDescription:
      "ECE Paris recrute par le concours e3a. Les annales du concours permettent de préparer les épreuves écrites et les oraux.",
    metaTitle: "ECE Paris : annales du concours e3a",
    metaDescription:
      "Préparer ECE Paris avec les annales du concours e3a : maths, physique et informatique, sujets et corrigés pour les filières scientifiques.",
    intro: [
      "ECE Paris est une école d’ingénieurs spécialisée dans le numérique, l’électronique et l’énergie. Elle recrute les élèves de CPGE scientifiques par le concours e3a.",
      "Les épreuves du concours e3a sont plus directes que celles des grands concours, mais elles restent exigeantes sur la précision. Les annales permettent de consolider les bases et de gagner en vitesse.",
    ],
    focus: [
      {
        title: "Une école du numérique",
        text: "L’ECE forme des ingénieurs en informatique, électronique, énergie et objets connectés.",
      },
      {
        title: "Le concours e3a",
        text: "L’école recrute via le concours e3a, qui regroupe plusieurs écoles d’ingénieurs autour d’épreuves écrites communes.",
      },
      {
        title: "Un entraînement accessible",
        text: "Les sujets e3a sont un bon terrain d’entraînement pour travailler les automatismes et la rédaction.",
      },
    ],
    related: ["ensimag", "enseeiht", "centrale-lyon"],
  },
];

export function getEcolePage(slug: string) {
  return ECOLE_PAGES.find((ecole) => ecole.slug === slug) ?? null;
}

export function ecoleMetadata(slug: string): Metadata {
  const ecole = getEcolePage(slug);
  if (!ecole) throw new Error(`École inconnue : ${slug}`);

  return buildMetadata({
    title: ecole.metaTitle,
    description: ecole.metaDescription,
    path: `/ecoles/${ecole.slug}`,
  });
}
