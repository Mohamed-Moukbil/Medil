import type { Metadata } from "next";
import type { PaperSchool } from "./schools";
import { buildMetadata } from "@/lib/seo";

export type ConcoursPage = {
  slug: string;
  school: PaperSchool;
  name: string;
  shortName: string;
  tagline: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  focus: Array<{ title: string; text: string }>;
  ecoles: string[];
  faq: Array<{ question: string; answer: string }>;
  related: string[];
};

export const CONCOURS_PAGES: readonly ConcoursPage[] = [
  {
    slug: "x-ens",
    school: "X/ENS",
    name: "Concours X/ENS",
    shortName: "X/ENS",
    tagline: "l’X et les ENS",
    heroDescription:
      "Les épreuves communes de l’École polytechnique et des Écoles normales supérieures, pour les filières MP, MPI, PC et PSI.",
    metaTitle: "Annales X/ENS : sujets et corrigés du concours",
    metaDescription:
      "Les sujets du concours X/ENS en maths, physique et informatique, avec corrigés : École polytechnique et ENS, filières MP, MPI, PC et PSI.",
    intro: [
      "Le concours X/ENS regroupe l’École polytechnique et les Écoles normales supérieures. C’est le concours le plus sélectif des filières scientifiques : les épreuves de mathématiques y sont longues, abstraites et demandent une vraie capacité à prendre des initiatives.",
      "Les sujets publiés ici couvrent les sessions récentes. Les épreuves de maths A et B, d’informatique et de physique permettent de travailler la rédaction, la gestion du temps et les questions d’ouverture, souvent décisives aux yeux du jury.",
    ],
    focus: [
      {
        title: "Des épreuves longues",
        text: "Selon l’épreuve, le temps imparti va de 4 à 6 heures. La gestion du temps et la propreté de la rédaction comptent autant que le résultat final.",
      },
      {
        title: "Un jury exigeant",
        text: "Les correcteurs attendent des raisonnements complets, des hypothèses vérifiées et des conclusions explicites. Un résultat juste mais mal justifié perd des points.",
      },
      {
        title: "Toutes les filières",
        text: "MP, MPI, PC et PSI sont représentées. Comparer les épreuves d’une filière à l’autre aide à comprendre ce que le jury attend vraiment.",
      },
    ],
    ecoles: ["polytechnique", "ens-paris"],
    faq: [
      {
        question: "Quelles écoles recrute le concours X/ENS ?",
        answer:
          "L’École polytechnique et les Écoles normales supérieures. Les épreuves écrites sont communes, puis chaque école organise ses propres oraux et applique ses propres coefficients.",
      },
      {
        question: "Les corrigés sont-ils disponibles ?",
        answer:
          "La majorité des sujets de la banque MEDIL sont accompagnés d’un corrigé détaillé, relu par des professeurs de prépa.",
      },
      {
        question: "Peut-on travailler un sujet d’une autre filière ?",
        answer:
          "Oui, à condition de vérifier le programme. Un sujet MPI contient par exemple de l’informatique qui ne figure pas au programme de MP.",
      },
    ],
    related: ["mines-ponts", "centrale", "ccinp"],
  },
  {
    slug: "mines-ponts",
    school: "Mines-Ponts",
    name: "Concours Mines-Ponts",
    shortName: "Mines-Ponts",
    tagline: "les Mines, les Ponts et les grandes écoles d’ingénieurs",
    heroDescription:
      "Les annales du concours Mines-Ponts : maths, physique et informatique, pour préparer les épreuves écrites des filières MP, MPI, PC et PSI.",
    metaTitle: "Annales Mines-Ponts : sujets et corrigés",
    metaDescription:
      "Les sujets du concours Mines-Ponts en maths, physique et informatique, avec corrigés, pour les filières MP, MPI, PC et PSI.",
    intro: [
      "Le concours Mines-Ponts rassemble les Mines, les Ponts et plusieurs grandes écoles d’ingénieurs. Les épreuves scientifiques y sont réputées plus courtes que celles de l’X, mais très sélectives : la rapidité et la rigueur font la différence.",
      "La banque MEDIL rassemble les sujets de maths, de physique et d’informatique des sessions récentes. Ils servent à s’entraîner dans les conditions du concours et à repérer les questions de cours qui reviennent d’une année à l’autre.",
    ],
    focus: [
      {
        title: "Un rythme soutenu",
        text: "Les épreuves durent souvent 3 à 4 heures. Il faut avancer vite sans sacrifier la justification : les correcteurs sanctionnent les raisonnements incomplets.",
      },
      {
        title: "Des questions de cours",
        text: "Chaque sujet commence par des questions directes sur le programme. Les maîtriser permet de sécuriser des points avant d’attaquer les problèmes.",
      },
      {
        title: "Un concours complet",
        text: "Maths, physique et informatique sont évaluées selon la filière. Les sujets d’une même session partagent souvent des thèmes communs.",
      },
    ],
    ecoles: ["mines-paris", "ponts"],
    faq: [
      {
        question: "Quelles écoles recrute Mines-Ponts ?",
        answer:
          "Les écoles des Mines, l’École des Ponts ParisTech et plusieurs autres grandes écoles d’ingénieurs. La liste exacte et les coefficients varient selon la filière.",
      },
      {
        question: "Les sujets sont-ils corrigés ?",
        answer:
          "La plupart des sujets de la banque MEDIL disposent d’un corrigé détaillé, avec la méthode et les pièges à éviter.",
      },
      {
        question: "Quelle différence avec le concours Centrale ?",
        answer:
          "Les deux concours recrutent des écoles différentes et n’ont pas les mêmes épreuves. Les sujets Mines-Ponts sont généralement plus courts et plus directs.",
      },
    ],
    related: ["centrale", "ccinp", "x-ens"],
  },
  {
    slug: "centrale",
    school: "Centrale",
    name: "Concours Centrale-Supélec",
    shortName: "Centrale",
    tagline: "CentraleSupélec et les écoles Centrale",
    heroDescription:
      "Les annales du concours Centrale-Supélec : maths, physique-chimie et informatique, pour préparer les épreuves écrites des filières MP, MPI, PC et PSI.",
    metaTitle: "Annales Centrale-Supélec : sujets et corrigés",
    metaDescription:
      "Les sujets du concours Centrale-Supélec en maths, physique-chimie et informatique, avec corrigés : CentraleSupélec et écoles Centrale.",
    intro: [
      "Le concours Centrale-Supélec regroupe CentraleSupélec et les écoles Centrale de province. Les épreuves écrites sont exigeantes et portent sur l’ensemble du programme, avec une place importante accordée à la modélisation et au calcul.",
      "Les sujets de la banque MEDIL couvrent les matières scientifiques des filières MP, MPI, PC et PSI. Ils sont utiles pour travailler la vitesse de calcul, la clarté de la rédaction et la capacité à traiter des problèmes longs.",
    ],
    focus: [
      {
        title: "Des problèmes longs",
        text: "Les épreuves de maths et de physique enchaînent souvent plusieurs parties indépendantes. Savoir abandonner une question pour avancer est une compétence à part entière.",
      },
      {
        title: "Le calcul compte",
        text: "Les correcteurs valorisent les calculs justes et bien présentés. Une erreur de signe mal rattrapée peut coûter cher sur toute une partie.",
      },
      {
        title: "Toutes les filières",
        text: "MP, MPI, PC et PSI ont leurs propres épreuves. Les sujets de chimie et de sciences de l’ingénieur complètent le paysage selon la filière.",
      },
    ],
    ecoles: ["centralesupelec", "centrale-lyon"],
    faq: [
      {
        question: "Quelles écoles recrute Centrale-Supélec ?",
        answer:
          "CentraleSupélec et les écoles Centrale de Lyon, Nantes, Lille et Marseille. Chaque école applique ensuite ses propres coefficients et organise ses oraux.",
      },
      {
        question: "Les corrigés sont-ils détaillés ?",
        answer:
          "Oui, les corrigés de la banque MEDIL détaillent la méthode, les calculs intermédiaires et les erreurs fréquentes.",
      },
      {
        question: "Faut-il travailler les sujets d’une autre filière ?",
        answer:
          "C’est utile pour comprendre les attentes du jury, mais il faut vérifier les chapitres au programme de sa propre filière avant de s’y lancer.",
      },
    ],
    related: ["mines-ponts", "ccinp", "e3a"],
  },
  {
    slug: "ccinp",
    school: "CCINP",
    name: "Concours CCINP",
    shortName: "CCINP",
    tagline: "le concours commun des écoles d’ingénieurs publiques",
    heroDescription:
      "Les annales du CCINP, le concours commun des écoles d’ingénieurs publiques, pour les filières MP, MPI, PC et PSI.",
    metaTitle: "Annales CCINP : sujets et corrigés du concours",
    metaDescription:
      "Les sujets du concours CCINP en maths, physique et informatique, avec corrigés, pour les filières MP, MPI, PC et PSI.",
    intro: [
      "Le CCINP est le concours commun d’entrée dans de nombreuses écoles d’ingénieurs publiques. Il attire un grand nombre de candidats et ses épreuves écrites servent souvent de base pour travailler les automatismes et les questions de cours.",
      "Les sujets rassemblés ici couvrent les matières scientifiques des filières MP, MPI, PC et PSI. Ils sont particulièrement adaptés à un entraînement régulier : les énoncés sont progressifs et les corrigés permettent de consolider les méthodes.",
    ],
    focus: [
      {
        title: "Un large programme",
        text: "Le CCINP évalue tout le programme de première et de deuxième année. Réviser régulièrement vaut mieux qu’un bachotage de dernière minute.",
      },
      {
        title: "Des épreuves accessibles",
        text: "Les sujets commencent souvent par des questions de cours. Les sécuriser permet d’aborder les parties plus difficiles avec de l’avance.",
      },
      {
        title: "Une porte d’entrée",
        text: "Le CCINP ouvre les portes de nombreuses écoles publiques. C’est un concours à préparer sérieusement, même quand on vise plus haut.",
      },
    ],
    ecoles: ["ensimag", "enseeiht"],
    faq: [
      {
        question: "Que signifie CCINP ?",
        answer:
          "Concours Commun INP. Il regroupe de nombreuses écoles d’ingénieurs publiques, avec des épreuves écrites communes puis des oraux propres à chaque école.",
      },
      {
        question: "Les sujets CCINP sont-ils faciles ?",
        answer:
          "Ils sont souvent plus accessibles que ceux de l’X ou de Centrale, mais le niveau reste élevé et le barème est exigeant sur la rédaction.",
      },
      {
        question: "Les corrigés sont-ils disponibles ?",
        answer:
          "La majorité des sujets de la banque MEDIL sont accompagnés d’un corrigé détaillé, avec les méthodes et les pièges à éviter.",
      },
    ],
    related: ["centrale", "mines-ponts", "e3a"],
  },
  {
    slug: "e3a",
    school: "e3a",
    name: "Concours e3a",
    shortName: "e3a",
    tagline: "les écoles d’ingénieurs du concours e3a",
    heroDescription:
      "Les annales du concours e3a : maths, physique et informatique, pour préparer les épreuves écrites des écoles d’ingénieurs.",
    metaTitle: "Annales e3a : sujets et corrigés du concours",
    metaDescription:
      "Les sujets du concours e3a en maths, physique et informatique, avec corrigés, pour préparer les épreuves écrites des écoles d’ingénieurs.",
    intro: [
      "Le concours e3a rassemble plusieurs écoles d’ingénieurs autour d’épreuves écrites communes. Il constitue une voie d’accès importante pour les étudiants de prépa scientifique qui visent une école d’ingénieurs généraliste ou spécialisée.",
      "Les sujets de la banque MEDIL permettent de s’entraîner sur des énoncés plus directs que ceux des concours les plus sélectifs, tout en gardant une exigence de rigueur. Ils sont utiles pour consolider les bases et gagner en vitesse.",
    ],
    focus: [
      {
        title: "Des énoncés directs",
        text: "Les sujets e3a vont souvent droit au but. La difficulté vient de la précision des calculs et de la clarté des raisonnements.",
      },
      {
        title: "Un entraînement régulier",
        text: "Travailler un sujet par semaine permet de garder le rythme et de repérer les chapitres encore fragiles.",
      },
      {
        title: "Une vraie chance",
        text: "Le concours e3a offre de belles écoles. Le préparer sérieusement ne dispense pas de viser plus haut, mais sécurise une partie du plan B.",
      },
    ],
    ecoles: ["ece-paris"],
    faq: [
      {
        question: "Quelles écoles recrute e3a ?",
        answer:
          "Plusieurs écoles d’ingénieurs, généralistes ou spécialisées. La liste et les coefficients varient selon la filière et la session.",
      },
      {
        question: "Les sujets sont-ils corrigés ?",
        answer:
          "La plupart des sujets de la banque MEDIL disposent d’un corrigé détaillé, avec la méthode et les calculs intermédiaires.",
      },
      {
        question: "Quel niveau faut-il pour réussir e3a ?",
        answer:
          "Un niveau solide en maths et en physique, avec des bases propres. Les questions de cours et les automatismes font souvent la différence.",
      },
    ],
    related: ["ccinp", "centrale", "mines-ponts"],
  },
];

export function getConcoursPage(slug: string) {
  return CONCOURS_PAGES.find((concours) => concours.slug === slug) ?? null;
}

export function concoursMetadata(slug: string): Metadata {
  const concours = getConcoursPage(slug);
  if (!concours) throw new Error(`Concours inconnu : ${slug}`);

  return buildMetadata({
    title: concours.metaTitle,
    description: concours.metaDescription,
    path: `/concours/${concours.slug}`,
  });
}
