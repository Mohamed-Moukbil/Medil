import rawContent from "./physique-relations-structure-proprietes.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Relations structure des entités – propriétés physiques
 * macroscopiques ».
 *
 * Le JSON éditorial (`physique-relations-structure-proprietes.json`,
 * schéma anglais `pageNumber`/`heading`/`content`) découpe le cours
 * en 15 pages de sections portant texte, `equations`, `keyPoints`,
 * remarques, tableaux de données (`*Table` : lignes d’objets à clés
 * anglaises) ou exercices (`problem`/`solution`). Chaque section
 * devient une sous-partie ; les illustrations SVG inline sont
 * conservées et les animations, sans SVG (code Manim seul), en texte
 * descriptif. Le JSON source contenait trois échappements invalides
 * (`\mu`, `\varepsilon`) : ils ont été réparés dans le JSON copié.
 */

type RawSection = {
  heading?: string;
  content?: string;
  equations?: string[];
  keyPoints?: string[];
  remark?: string;
  problem?: string;
  solution?: string;
  steps?: string[];
  [key: string]: unknown;
};

type RawPage = {
  pageNumber: number;
  title: string;
  subtitle?: string;
  sections?: RawSection[];
  illustrations?: { title?: string; caption?: string; svgCode?: string }[];
  animations?: { title?: string; description?: string }[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const TABLE_HEADERS: Record<string, string> = {
  molecule: "Molécule",
  geometry: "Géométrie",
  polarBonds: "Liaisons polarisées",
  dipoleMoment_D: "Moment dipolaire (D)",
  character: "Caractère",
  species: "Espèce",
  keesom_pct: "Keesom (%)",
  debye_pct: "Debye (%)",
  london_pct: "London (%)",
  isomer: "Isomère",
  shape: "Forme",
  T_eb_C: "Température d’ébullition (°C)",
  T_fus_C: "Température de fusion (°C)",
  solid: "Solide",
  type: "Type",
  cohesion: "Cohésion",
  category: "Catégorie",
  solvent: "Solvant",
  mu_D: "μ (D)",
  eps_r: "εr",
  density: "Densité",
  alcohol: "Alcool",
  solubility_g_L: "Solubilité dans l’eau",
  dominantEffect: "Effet dominant",
  polymer: "Polymère",
  structure: "Structure",
  interactions: "Interactions",
  properties: "Propriétés",
};

const TABLE_TITLES: Record<string, string> = {
  examplesTable: "Exemples de molécules",
  comparisonTable: "Contributions relatives des interactions de Van der Waals",
  isomersTable: "Isomères du pentane",
  solidsTable: "Solides non moléculaires",
  solventsTable: "Classification des solvants usuels",
  alcoholsTable: "Solubilité des alcools primaires dans l’eau",
  polymersTable: "Polymères synthétiques",
};

/**
 * Le rendu riche ne sait pas imbriquer l’italique dans le gras
 * (`**titre (*ortho*)**` laisserait des `**` visibles) : on retire les
 * `*…*` internes aux segments `**…**` des points clés.
 */
function flattenNestedEmphasis(value: string): string {
  return value.replace(/\*\*([\s\S]+?)\*\*/g, (_match, inner: string) =>
    `**${inner.replace(/\*([^*]+)\*/g, "$1")}**`,
  );
}

function tableHeader(key: string): string {
  return (
    TABLE_HEADERS[key] ??
    (normalizeText(key.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2")) ?? "")
  );
}

function tableBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const [key, value] of Object.entries(section)) {
    if (!key.endsWith("Table") || !Array.isArray(value) || value.length === 0) {
      continue;
    }
    const rows = value.filter(
      (entry): entry is Record<string, unknown> =>
        typeof entry === "object" && entry !== null,
    );
    if (rows.length === 0) continue;
    const keys = Object.keys(rows[0]);
    blocks.push({
      type: "truth_table",
      title: TABLE_TITLES[key],
      headers: keys.map(tableHeader),
      rows: rows.map((row) =>
        keys.map((entryKey) => normalizeText(String(row[entryKey] ?? "")) ?? ""),
      ),
    });
  }

  return blocks;
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (section.problem) {
    blocks.push({
      type: "exercise",
      label: "Exercice corrigé",
      title: stripNumbering(section.heading ?? "") || undefined,
      statement: normalizeText(section.problem),
      solution: normalizeText(section.solution),
    });
    return blocks;
  }

  if (section.content) {
    blocks.push({ type: "text", content: normalizeText(section.content) });
  }

  if (section.equations?.length) {
    blocks.push({
      type: "method",
      title: "Équations",
      content: normalizeText(section.equations.map(displayFormula).join("\n\n")),
    });
  }

  blocks.push(...tableBlocks(section));

  if (section.keyPoints?.length) {
    blocks.push({
      type: "text",
      content: normalizeText(
        section.keyPoints.map((item) => `- ${flattenNestedEmphasis(item)}`).join("\n"),
      ),
    });
  }

  if (section.steps?.length) {
    blocks.push({
      type: "method",
      title: "Méthode",
      content: normalizeText(section.steps.join("\n\n")),
    });
  }

  if (section.remark) {
    blocks.push({
      type: "remark",
      content: normalizeText(section.remark),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const subsections = (page.sections ?? []).map((section, index) => ({
    id: `${page.pageNumber}.${index + 1}`,
    title: stripNumbering(section.heading ?? ""),
    blocks: sectionBlocks(section),
  }));

  const tail: MathsRichBlock[] = [];

  for (const illustration of page.illustrations ?? []) {
    if (illustration.svgCode) {
      tail.push({
        type: "illustration",
        title: normalizeText(illustration.title),
        caption: normalizeText(illustration.caption),
        description: illustration.title,
        svg: illustration.svgCode,
      });
    } else if (illustration.title) {
      tail.push(describedMediaBlock(illustration.title, illustration.caption ?? ""));
    }
  }

  for (const animation of page.animations ?? []) {
    if (animation.title) {
      tail.push(describedMediaBlock(animation.title, animation.description ?? ""));
    }
  }

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.pageNumber),
    title: page.title,
    intro: normalizeText(page.subtitle),
    subsections,
  };
});

export const PHYSIQUE_RELATIONS_STRUCTURE_PROPRIETES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
