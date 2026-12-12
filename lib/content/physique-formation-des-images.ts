import rawContent from "./physique-formation-des-images.json";
import { normalizeRichText } from "./maths-editorial-normalize";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Formation des images » (physique MPSI/PCSI/MP2I).
 *
 * Le JSON éditorial (`physique-formation-des-images.json`, 15 pages →
 * sections numérotées avec `theorie`/`formules_latex`, illustrations SVG,
 * animations SMIL et GIF) est normalisé vers `MathsRichChapterContent`,
 * comme les chapitres de maths riches : chaque page devient une partie
 * (introduction + objectifs en tête), chaque section numérotée une
 * sous-partie, et les médias de la page sont rattachés à sa dernière
 * sous-partie. Les GIF sont servis depuis `public/` (les `data_uri_base64`
 * du JSON source ont été retirés au profit des fichiers `.gif`).
 */

type RawExample = { enonce: string; resolution: string };

type RawSection = {
  titre: string;
  theorie: string;
  formules_latex?: string[];
  demonstrations?: string[];
  remarques_methodologiques?: string[];
  exemples_corriges?: RawExample[];
};

type RawIllustration = {
  titre: string;
  legende?: string;
  svg_code: string;
};

type RawAnimation = {
  titre: string;
  description?: string;
  svg_anime_code: string;
  images_cles?: Record<string, string | number | null>[];
};

type RawGif = {
  titre: string;
  description?: string;
  fichier: string;
  dimensions?: string;
};

type RawPage = {
  numero_page: number;
  titre: string;
  objectifs_pedagogiques?: string[];
  contenu: {
    introduction: string;
    sections: RawSection[];
  };
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  gifs?: RawGif[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const GIF_BASE_URL = "/cours/physique/formation-des-images";

const KEY_FRAME_LABELS: Record<string, string> = {
  t: "t",
  i1_deg: "i₁",
  i2_deg: "i₂",
  regime: "Régime",
  e: "e",
  Delta: "Δ",
  nature: "Nature",
  observateur: "Observateur",
  O1O2_mm: "O₁O₂",
};

function formatKeyFrame(frame: Record<string, string | number | null>): string {
  return Object.entries(frame)
    .map(([key, value]) => {
      const label = KEY_FRAME_LABELS[key] ?? key;
      const rendered =
        value === null ? "—" : key.endsWith("_deg") ? `${value} °` : String(value);
      return `${label} : ${rendered}`;
    })
    .join(" · ");
}

function sectionBlocks(section: RawSection, subsectionTitle: string): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normalizeRichText(section.theorie) },
  ];

  if (section.formules_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: normalizeRichText(section.formules_latex.map((f) => `$$${f}$$`).join("\n\n")),
    });
  }

  for (const demonstration of section.demonstrations ?? []) {
    blocks.push({
      type: "proof",
      target: subsectionTitle,
      content: normalizeRichText(demonstration),
    });
  }

  if (section.remarques_methodologiques?.length) {
    blocks.push({
      type: "remark",
      title: "Remarques méthodologiques",
      content: normalizeRichText(
        section.remarques_methodologiques.map((item) => `- ${item}`).join("\n"),
      ),
    });
  }

  for (const example of section.exemples_corriges ?? []) {
    blocks.push({
      type: "example",
      statement: normalizeRichText(example.enonce),
      solution: normalizeRichText(example.resolution),
    });
  }

  return blocks;
}

function mediaBlocks(page: RawPage): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const illustration of page.illustrations ?? []) {
    blocks.push({
      type: "illustration",
      title: normalizeRichText(illustration.titre),
      caption: normalizeRichText(illustration.legende),
      description: illustration.titre,
      svg: illustration.svg_code,
    });
  }

  for (const animation of page.animations ?? []) {
    blocks.push({
      type: "animation",
      title: normalizeRichText(animation.titre),
      caption: normalizeRichText(animation.description),
      description: animation.titre,
      svg: animation.svg_anime_code,
      items: (animation.images_cles ?? []).map(formatKeyFrame),
    });
  }

  for (const gif of page.gifs ?? []) {
    const size = gif.dimensions?.match(/^(\d+)x(\d+)$/);
    blocks.push({
      type: "animation",
      title: normalizeRichText(gif.titre),
      caption: normalizeRichText(gif.description),
      description: gif.titre,
      gif: `${GIF_BASE_URL}/${gif.fichier}`,
      width: size ? Number(size[1]) : undefined,
      height: size ? Number(size[2]) : undefined,
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const introParts = [normalizeRichText(page.contenu.introduction) ?? ""];
  if (page.objectifs_pedagogiques?.length) {
    introParts.push(
      `**Objectifs de cette partie**\n${page.objectifs_pedagogiques
        .map((objective) => `- ${objective}`)
        .join("\n")}`,
    );
  }

  const subsections = page.contenu.sections.map((section, index) => {
    const id = `${page.numero_page}.${index + 1}`;
    const title = section.titre.startsWith(`${id} `)
      ? section.titre.slice(id.length + 1)
      : section.titre;
    return { id, title, blocks: sectionBlocks(section, title) };
  });

  const media = mediaBlocks(page);
  if (media.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...media);
  }

  return {
    id: String(page.numero_page),
    title: page.titre,
    intro: introParts.filter(Boolean).join("\n\n"),
    subsections,
  };
});

export const PHYSIQUE_FORMATION_DES_IMAGES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
