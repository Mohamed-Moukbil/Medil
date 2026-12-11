import { MATHS_SEMESTER_1 } from "./maths-commun-semestre-1";
import { MATHS_SEMESTER_2 } from "./maths-commun-semestre-2";
import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme de mathématiques PCSI.
 *
 * Le tronc commun PCSI recoupe largement le programme MPSI, mais avec une
 * progression et des intitulés propres : huit chapitres au premier semestre,
 * neuf au second. Les chapitres communs réutilisent le contenu du cours
 * MPSI / MP2I ; les chapitres spécifiques (fonctions sans convexité, matrices
 * et déterminants réunis, séries numériques) sont redéfinis ici.
 */
function findChapter(chapters: MathsCourseChapter[], id: string): MathsCourseChapter {
  const chapter = chapters.find((entry) => entry.id === id);
  if (!chapter) throw new Error(`Chapitre de maths introuvable : ${id}`);
  return chapter;
}

const raisonnement = findChapter(MATHS_SEMESTER_1, "raisonnement-vocabulaire-ensembliste");
const calculAlgebrique = findChapter(MATHS_SEMESTER_1, "calcul-algebrique-trigonometrie");
const nombresComplexes = findChapter(MATHS_SEMESTER_1, "nombres-complexes");
const calculDifferentiel = findChapter(MATHS_SEMESTER_1, "calcul-differentiel-integral");
const nombresReelsSuites = findChapter(MATHS_SEMESTER_1, "nombres-reels-suites");
const fonctions = findChapter(
  MATHS_SEMESTER_1,
  "fonctions-limites-continuite-derivabilite-convexite",
);
const calculMatriciel = findChapter(MATHS_SEMESTER_1, "calcul-matriciel-systemes-lineaires");
const polynomes = findChapter(MATHS_SEMESTER_1, "polynomes-fractions-rationnelles");

const analyseAsymptotique = findChapter(MATHS_SEMESTER_2, "analyse-asymptotique");
const espacesVectoriels = findChapter(
  MATHS_SEMESTER_2,
  "espaces-vectoriels-applications-lineaires",
);
const matrices = findChapter(MATHS_SEMESTER_2, "matrices-applications-lineaires");
const determinants = findChapter(MATHS_SEMESTER_2, "groupe-symetrique-determinants");
const integration = findChapter(MATHS_SEMESTER_2, "integration");
const denombrement = findChapter(MATHS_SEMESTER_2, "denombrement");
const probabilites = findChapter(MATHS_SEMESTER_2, "probabilites-univers-fini");
const espacesPrehilbertiens = findChapter(MATHS_SEMESTER_2, "espaces-prehilbertiens-reels");
const fonctionsDeuxVariables = findChapter(MATHS_SEMESTER_2, "fonctions-deux-variables");

const fonctionsPcsi: MathsCourseChapter = {
  ...fonctions,
  id: "fonctions-limites-continuite-derivabilite",
  number: 6,
  richSectionCount: 3,
  title: "Fonctions d’une variable réelle : limites et continuité, dérivabilité",
  subtitle: "A – Limites et continuité · B – Dérivabilité",
  objectives: [
    "Utiliser le théorème des valeurs intermédiaires et ses variantes.",
    "Appliquer Rolle et les accroissements finis avec les bonnes hypothèses.",
    "Étudier les variations d’une fonction et tracer son allure.",
  ],
  sections: fonctions.sections.filter((section) => section.id !== "convexite"),
};

const polynomesPcsi: MathsCourseChapter = {
  ...polynomes,
  id: "polynomes",
  number: 8,
  title: "Polynômes",
  objectives: [
    "Diviser deux polynômes et exploiter les racines avec multiplicité.",
    "Utiliser les relations coefficients-racines et factoriser sur R ou C.",
    "Décomposer une fraction rationnelle en éléments simples.",
  ],
};

const espacesVectorielsPcsi: MathsCourseChapter = {
  ...espacesVectoriels,
  number: 10,
  subtitle:
    "A – Espaces vectoriels · B – Espaces de dimension finie · C – Applications linéaires",
  objectives: [
    "Reconnaître un sous-espace vectoriel et une somme directe.",
    "Utiliser les notions de famille libre, génératrice et de base.",
    "Appliquer le théorème du rang et caractériser injectivité et surjectivité.",
  ],
  sections: [
    espacesVectoriels.sections[0],
    espacesVectoriels.sections[1],
    {
      id: "applications-lineaires",
      kicker: "C · En pratique",
      title: "Applications linéaires et théorème du rang",
      paragraphs: [
        String.raw`Une application <span class="inline-tex" data-tex="u:E\to F"></span> est linéaire si <span class="inline-tex" data-tex="u(\lambda x+\mu y)=\lambda u(x)+\mu u(y)"></span>. Son noyau <span class="inline-tex" data-tex="\ker u"></span> et son image <span class="inline-tex" data-tex="\operatorname{Im}u"></span> sont des sous-espaces ; <span class="inline-tex" data-tex="u"></span> est injective si et seulement si <span class="inline-tex" data-tex="\ker u=\{0\}"></span>.`,
        String.raw`<strong>Théorème du rang.</strong> Si <span class="inline-tex" data-tex="E"></span> est de dimension finie, alors <span class="inline-tex" data-tex="\dim E=\dim\ker u+\operatorname{rg}(u)"></span>. La démonstration choisit un supplémentaire <span class="inline-tex" data-tex="S"></span> de <span class="inline-tex" data-tex="\ker u"></span> : la restriction de <span class="inline-tex" data-tex="u"></span> à <span class="inline-tex" data-tex="S"></span> est un isomorphisme sur <span class="inline-tex" data-tex="\operatorname{Im}u"></span>.`,
        String.raw`<strong>Exemple.</strong> La projection <span class="inline-tex" data-tex="p(x,y,z)=(x,y,0)"></span> a pour noyau l’axe <span class="inline-tex" data-tex="(0,0,z)"></span> et pour image le plan <span class="inline-tex" data-tex="z=0"></span> : <span class="inline-tex" data-tex="1+2=3"></span>. Entre deux espaces de même dimension finie, une application linéaire est bijective si et seulement si elle est injective, ou si et seulement si elle est surjective.`,
      ],
      formula: String.raw`\dim E=\dim\ker u+\operatorname{rg}(u)`,
      note: String.raw`Le théorème du rang exige que <span class="inline-tex" data-tex="E"></span> soit de dimension finie. En dimension infinie, il faut remplacer l’égalité par une relation adaptée à la dimension de l’image.`,
    },
  ],
};

const matricesDeterminants: MathsCourseChapter = {
  id: "matrices-determinants",
  number: 11,
  semester: 2,
  title: "Matrices et déterminants",
  subtitle: "A – Matrices et applications linéaires · B – Déterminants",
  tag: "Algèbre",
  objectives: [
    "Écrire la matrice d’une application linéaire et effectuer un changement de base.",
    "Calculer un déterminant et l’utiliser comme critère d’inversibilité.",
    "Relier matrices, applications linéaires et déterminants.",
  ],
  sections: [
    { ...matrices.sections[0], kicker: "A · Le socle" },
    { ...matrices.sections[1], kicker: "A · La transformation" },
    { ...determinants.sections[1], kicker: "B · Le déterminant" },
    { ...determinants.sections[2], kicker: "B · En pratique" },
  ],
};

const seriesNumeriques: MathsCourseChapter = {
  id: "series-numeriques",
  number: 16,
  semester: 2,
  title: "Séries numériques",
  tag: "Analyse",
  objectives: [
    "Étudier la convergence d’une série à termes positifs.",
    "Choisir entre comparaison, équivalent, intégrale et d’Alembert.",
    "Traiter les séries alternées et la convergence absolue.",
  ],
  sections: [
    {
      id: "convergence-series",
      kicker: "01 · Le socle",
      title: "Convergence et séries de référence",
      paragraphs: [
        String.raw`Une série est la suite des sommes partielles <span class="inline-tex" data-tex="S_n=\sum_{k=0}^{n}u_k"></span>. Elle converge lorsque cette suite converge ; le reste <span class="inline-tex" data-tex="R_n=\sum_{k=n+1}^{+\infty}u_k"></span> mesure l’erreur après troncature.`,
        String.raw`Les séries géométriques convergent si et seulement si <span class="inline-tex" data-tex="|q|&lt;1"></span>. Les séries de Riemann convergent si et seulement si <span class="inline-tex" data-tex="\alpha&gt;1"></span> ; ce sont les deux étalons à reconnaître en premier.`,
      ],
      formula: String.raw`\sum_{n\ge0}q^n=\frac1{1-q}\ (|q|<1),\qquad \sum_{n\ge1}\frac1{n^\alpha}\ \text{converge}\iff\alpha>1`,
      note: String.raw`La convergence d’une série ne dépend pas de ses premiers termes, mais sa somme, si. Le terme général d’une série convergente tend toujours vers <span class="inline-tex" data-tex="0"></span> ; la réciproque est fausse.`,
    },
    {
      id: "series-termes-positifs",
      kicker: "02 · Les critères",
      title: "Séries à termes positifs",
      paragraphs: [
        String.raw`Pour une série à termes positifs, la suite des sommes partielles est croissante : elle converge si et seulement si elle est majorée. Les critères de comparaison, d’équivalence et de négligeabilité s’appliquent alors sans discussion de signe.`,
        String.raw`Le critère de d’Alembert compare <span class="inline-tex" data-tex="u_{n+1}/u_n"></span> à <span class="inline-tex" data-tex="1"></span> ; le critère intégral compare la série à une intégrale lorsque <span class="inline-tex" data-tex="u_n=f(n)"></span> avec <span class="inline-tex" data-tex="f"></span> positive, continue et décroissante.`,
      ],
      formula: String.raw`u_n\sim v_n,\ v_n\ge0\ \Rightarrow\ \sum u_n\ \text{et}\ \sum v_n\ \text{de même nature}`,
      note: String.raw`Un équivalent ne se comporte bien que pour des séries de signe constant. Sur une série quelconque, il faut d’abord étudier la convergence absolue.`,
    },
    {
      id: "series-alternees-absolue",
      kicker: "03 · En pratique",
      title: "Séries alternées et convergence absolue",
      paragraphs: [
        String.raw`Le critère spécial des séries alternées s’applique lorsque <span class="inline-tex" data-tex="(u_n)"></span> décroît vers <span class="inline-tex" data-tex="0"></span> : la série <span class="inline-tex" data-tex="\sum(-1)^n u_n"></span> converge et le reste est majoré par le premier terme négligé.`,
        String.raw`La convergence absolue, c’est-à-dire la convergence de <span class="inline-tex" data-tex="\sum|u_n|"></span>, implique la convergence. La réciproque est fausse : la série harmonique alternée converge, mais pas la série harmonique.`,
      ],
      formula: String.raw`\sum|u_n|\ \text{converge}\ \Rightarrow\ \sum u_n\ \text{converge}`,
      note: String.raw`Pour une série alternée, vérifie toujours la décroissance avant d’appliquer le critère. Une suite qui tend vers <span class="inline-tex" data-tex="0"></span> sans être monotone peut donner une série divergente.`,
    },
  ],
};

export const MATHS_PCSI_SEMESTER_1: MathsCourseChapter[] = [
  raisonnement,
  calculAlgebrique,
  nombresComplexes,
  calculDifferentiel,
  nombresReelsSuites,
  fonctionsPcsi,
  { ...calculMatriciel, number: 7 },
  polynomesPcsi,
];

export const MATHS_PCSI_SEMESTER_2: MathsCourseChapter[] = [
  { ...analyseAsymptotique, number: 9 },
  espacesVectorielsPcsi,
  matricesDeterminants,
  { ...integration, number: 12 },
  { ...denombrement, number: 13 },
  { ...probabilites, number: 14 },
  { ...espacesPrehilbertiens, number: 15 },
  seriesNumeriques,
  { ...fonctionsDeuxVariables, number: 17 },
];

export const MATHS_PCSI_CHAPTERS: MathsCourseChapter[] = [
  ...MATHS_PCSI_SEMESTER_1,
  ...MATHS_PCSI_SEMESTER_2,
];

export const MATHS_PCSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 8",
    chapters: MATHS_PCSI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 9 à 17",
    chapters: MATHS_PCSI_SEMESTER_2,
  },
];

export const MATHS_PCSI_COURSE = {
  title: "Mathématiques — programme PCSI",
  shortTitle: "Maths PCSI",
  description:
    "Le cours complet de mathématiques du programme PCSI : dix-sept chapitres détaillés, des définitions aux preuves, avec les méthodes, les pièges et les figures.",
  path: "/cours/maths-pcsi",
  levelLabel: "PCSI",
  chapterCount: MATHS_PCSI_CHAPTERS.length,
  duration: "4 h",
  formula: "\\sum_{n\\ge1}\\frac1{n^\\alpha}\\ \\text{converge}\\iff\\alpha>1",
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de mathématiques PCSI",
      url: "https://prepas.org/ups.php?document=14",
    },
    {
      name: "Exo7",
      label: "Cours de mathématiques",
      url: "https://exo7.emath.fr/",
    },
    {
      name: "Bibmath",
      label: "Ressources de mathématiques",
      url: "https://www.bibmath.net/",
    },
  ],
};

export function getMathsPcsiChapter(id: string) {
  return MATHS_PCSI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getMathsPcsiChapterNeighbours(id: string) {
  const index = MATHS_PCSI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? MATHS_PCSI_CHAPTERS[index - 1] : null,
    next: index < MATHS_PCSI_CHAPTERS.length - 1 ? MATHS_PCSI_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function mathsPcsiChapterPath(chapter: { id: string }) {
  return `${MATHS_PCSI_COURSE.path}/${chapter.id}`;
}
