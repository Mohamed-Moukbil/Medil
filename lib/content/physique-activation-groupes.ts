import rawContent from "./physique-activation-groupes.json";
import {
  displayFormula,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import {
  animationBlock,
  exerciseBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre PCSI « Activation de groupes caractéristiques ».
 *
 * Le JSON éditorial (`physique-activation-groupes.json`, source
 * `Activation de groupes caractéristiques pcsi.json`) découpe le cours en
 * 15 pages de sections (`titre`, `contenu`, `equations_latex?`,
 * `points_cles?`, `tableau_recapitulatif?`, `pieges_concours?`, et
 * `enonce`/`correction` sur la page d’exercices), chacune avec une
 * illustration SVG et une animation décrite par étapes sans SVG. Chaque
 * page devient une partie et chaque section une sous-partie ; les
 * animations sans binaire sont remplacées par des SVG/SMIL générés à
 * partir de leurs étapes clés.
 */

type RawSection = {
  titre?: string;
  contenu?: string;
  enonce?: string;
  correction?: string;
  equations_latex?: string[];
  points_cles?: string[];
  pieges_concours?: string[];
  tableau_recapitulatif?: Record<string, unknown>[];
};
type RawIllustration = {
  titre?: string;
  legende?: string;
  code_svg?: string;
  svg?: string;
};
type RawAnimation = {
  titre?: string;
  title?: string;
  etapes_cles?: { t?: string; action?: string }[];
};
type RawPage = {
  numero_page: number;
  titre_page: string;
  sous_titre?: string;
  sections?: RawSection[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const TABLE_HEADER_LABELS: Record<string, string> = {
  groupe_initial: "Groupe initial",
  reactif_activation: "Réactif d’activation",
  espece_activee: "Espèce activée",
  groupe_partant: "Groupe partant",
  applications_stereochimie: "Applications / stéréochimie",
};

function bullets(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  if (section.enonce || section.correction) {
    return [
      exerciseBlock(
        section.titre,
        section.enonce,
        section.correction,
        "Exercice corrigé",
      ),
    ];
  }

  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.contenu) },
  ];

  if (section.equations_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: norm(
        section.equations_latex.map(displayFormula).join("\n\n"),
      ),
    });
  }

  if (section.points_cles?.length) {
    blocks.push({
      type: "remark",
      title: "Points clés",
      content: norm(bullets(section.points_cles)),
    });
  }

  if (section.tableau_recapitulatif?.length) {
    const rows = section.tableau_recapitulatif;
    const keys = Object.keys(rows[0]);
    blocks.push({
      type: "truth_table",
      title: "Tableau récapitulatif des activations",
      headers: keys.map(
        (key) =>
          TABLE_HEADER_LABELS[key] ??
          key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
      ),
      rows: rows.map((row) =>
        keys.map((key) => norm(String(row[key] ?? "")) ?? ""),
      ),
    });
  }

  if (section.pieges_concours?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges classiques",
      content: norm(bullets(section.pieges_concours)),
    });
  }

  return blocks;
}

function animationCaption(animation: RawAnimation): string | undefined {
  const actions = (animation.etapes_cles ?? [])
    .map((etape) => etape.action)
    .filter((action): action is string => Boolean(action));
  if (!actions.length) return undefined;
  const caption = actions.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.sections ?? []).map((section, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(section.titre ?? ""),
      blocks: sectionBlocks(section),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? [])
        .filter((media) => media.code_svg ?? media.svg)
        .map((media) =>
          illustrationBlock(
            media.titre,
            media.legende,
            media.code_svg ?? media.svg,
          ),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(
          media.titre ?? media.title,
          animationCaption(media),
        ),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre_page,
      intro: objectivesIntro(undefined, page.sous_titre),
      subsections,
    };
  },
);

export const PHYSIQUE_ACTIVATION_GROUPES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
