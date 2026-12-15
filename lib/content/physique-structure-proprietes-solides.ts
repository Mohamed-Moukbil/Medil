import rawContent from "./physique-structure-proprietes-solides.json";
import { stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Structure et propriétés physiques des solides » (MPSI 4.3).
 *
 * Le JSON éditorial (`physique-structure-proprietes-solides.json`) découpe
 * le cours en 6 chapitres de 15 sections à blocs typés (`paragraph`,
 * `definition` en `term`, `theorem`, `proof`, `remark`, `method_box`,
 * `formula_box`, `comparison_table`, `worked_example`), avec
 * 10 illustrations SVG et 5 animations Manim rattachées à leur section.
 * Les animations Manim sont remplacées par des SVG/SMIL générés ; la
 * `summary_sheet` (formules clés et pièges) forme la partie annexe finale.
 */

type RawBlock = Record<string, unknown>;
type RawIllustration = {
  illustration_id?: string;
  title?: string;
  caption?: string;
  svg_code?: string;
};
type RawAnimation = {
  animation_id?: string;
  title?: string;
  description?: string;
};
type RawSection = {
  section_id?: string;
  title: string;
  content_blocks?: RawBlock[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
};
type RawChapterPart = {
  chapter_id?: string;
  number?: number;
  title: string;
  sections?: RawSection[];
};
type RawSummaryRow = Record<string, unknown>;
type RawChapter = {
  chapters: RawChapterPart[];
  summary_sheet?: {
    title?: string;
    key_formulas_table?: RawSummaryRow[];
    exam_traps?: string[];
  };
};

const source = rawContent as unknown as RawChapter;

const SUMMARY_HEADER_LABELS: Record<string, string> = {
  structure: "Structure",
  Z: "Z",
  coordinence: "Coordinence",
  tangence: "Tangence",
  compacite: "Compacité",
  masse_volumique: "Masse volumique",
};

const sections: MathsRichChapterContent["sections"] = source.chapters.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: chapitre.title,
    subsections: (chapitre.sections ?? []).map((section, index) => {
      const blocks: MathsRichBlock[] = (section.content_blocks ?? []).flatMap(
        (block) => typedBlocks(block),
      );
      for (const media of section.illustrations ?? []) {
        if (media.svg_code) {
          blocks.push(
            illustrationBlock(media.title, media.caption, media.svg_code),
          );
        }
      }
      for (const media of section.animations ?? []) {
        blocks.push(animationBlock(media.title, media.description));
      }
      return {
        id: `${chapitreIndex + 1}.${index + 1}`,
        title: stripNumbering(section.title),
        blocks,
      };
    }),
  }),
);

if (source.summary_sheet?.key_formulas_table?.length) {
  const rows = source.summary_sheet.key_formulas_table;
  const keys = Object.keys(rows[0]);
  const partIndex = sections.length + 1;
  const summaryBlocks: MathsRichBlock[] = [
    {
      type: "truth_table",
      title: "Formules clés par structure",
      headers: keys.map((key) => SUMMARY_HEADER_LABELS[key] ?? key),
      rows: rows.map((row) =>
        keys.map((key) => norm(String(row[key] ?? "")) ?? ""),
      ),
    },
  ];
  if (source.summary_sheet.exam_traps?.length) {
    summaryBlocks.push({
      type: "warning",
      title: "Pièges classiques",
      content: norm(
        source.summary_sheet.exam_traps
          .map((trap) => `- ${trap}`)
          .join("\n"),
      ),
    });
  }
  sections.push({
    id: String(partIndex),
    title: source.summary_sheet.title ?? "Synthèse",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: source.summary_sheet.title ?? "Synthèse",
        blocks: summaryBlocks,
      },
    ],
  });
}

export const PHYSIQUE_STRUCTURE_PROPRIETES_SOLIDES_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
