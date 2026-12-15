import rawContent from "./physique-lois-induction-mpsi.json";
import { stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitres « Lois de l’induction » (MPSI 1.7.3, pages 1–4 puis 14–15) et
 * « Circuit fixe dans un champ magnétique qui dépend du temps »
 * (MPSI 1.7.4, pages 5–8).
 *
 * Le JSON éditorial (`physique-lois-induction-mpsi.json`) découpe le cours
 * en 15 pages de blocs `contenu` typés (`texte` en `paragraphe`,
 * `definition`, `formule` avec `latex` et `unites`, `propriete`, `loi`,
 * `theoreme`, `demonstration`, `exemple`, `liste`, `convention`), chacune
 * avec une illustration SVG et une animation SMIL réelles. Les pages 9–13
 * recoupent le chapitre 1.7.5 (JSON « circuit mobile ») et la page 12
 * (Foucault) y est déjà traitée : elles ne sont pas reprises ici, pour
 * éviter les doublons. La page découpée en deux sous-chapitres officiels
 * donne deux exports renumérotés.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  description?: string;
  legende?: string;
  caption?: string;
  svg?: string;
  svg_smil?: string;
};
type RawPage = {
  page_number?: number;
  page?: number;
  titre?: string;
  title?: string;
  contenu?: RawBlock[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function subsectionTitle(block: RawBlock, pageTitle: string): string {
  const titre = block.titre ?? block.title ?? block.heading;
  if (typeof titre === "string" && titre.trim()) return stripNumbering(titre);
  return stripNumbering(pageTitle);
}

function buildSections(pages: RawPage[]): MathsRichChapterContent["sections"] {
  return pages.map((page, pageIndex) => {
    const pageTitle =
      page.titre ??
      page.title ??
      `Page ${page.page_number ?? page.page ?? pageIndex + 1}`;
    const subsections = (page.contenu ?? []).map((block, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: subsectionTitle(block, pageTitle),
      blocks: typedBlocks(block),
    }));

    const tail: MathsRichBlock[] = [
      ...(page.illustrations ?? []).map((media) =>
        illustrationBlock(
          media.titre ?? media.title,
          media.legende ?? media.caption,
          media.svg,
        ),
      ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(media.titre ?? media.title, media.description, media.svg_smil),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: pageTitle,
      subsections,
    };
  });
}

export const PHYSIQUE_LOIS_INDUCTION_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: buildSections([
    source.pages[0],
    source.pages[1],
    source.pages[2],
    source.pages[3],
    source.pages[13],
    source.pages[14],
  ]),
};

export const PHYSIQUE_CIRCUIT_FIXE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: buildSections(source.pages.slice(4, 8)),
};
