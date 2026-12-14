import rawContent from "./physique-lois-de-newton.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  objectivesIntro,
  textBlock,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Lois de Newton ».
 *
 * Le JSON éditorial (`physique-lois-de-newton.json`) découpe le cours en
 * 15 pages au format fixe : `contenu_cours` en texte continu, une
 * illustration SVG par page, une animation décrite par ses paramètres,
 * équations pilotes et étapes clés, et une application MPSI corrigée.
 * Chaque page devient une partie à deux sous-parties (« Cours » et
 * « Application MPSI ») ; les animations sans SVG sont conservées en
 * texte descriptif avec leurs équations en formules libres.
 */

type RawParametre = {
  nom?: string;
  symbole?: string;
  unite?: string;
  plage?: (number | string)[];
};

type RawPage = {
  page: number | string;
  chapitre?: string;
  titre: string;
  objectif_pedagogique?: string;
  contenu_cours?: string;
  illustration?: { titre?: string; description?: string; svg?: string };
  animation?: {
    titre?: string;
    description?: string;
    parametres?: RawParametre[];
    equations_pilotes?: string[];
    etapes_cles?: string[];
  };
  application_mpsi?: { enonce?: string; resolution_latex?: string };
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function animationBlock(page: RawPage): MathsRichBlock | null {
  const animation = page.animation;
  if (!animation?.titre) return null;

  const parts: string[] = [];
  if (animation.description) parts.push(animation.description);

  if (animation.equations_pilotes?.length) {
    parts.push(
      `**Équations pilotes.**\n\n${animation.equations_pilotes.map(displayFormula).join("\n\n")}`,
    );
  }

  if (animation.parametres?.length) {
    const lignes = animation.parametres.map((parametre) => {
      const symbole = parametre.symbole ? ` ($${parametre.symbole}$)` : "";
      const plage = parametre.plage?.length
        ? ` : ${parametre.plage.join(" – ")}${parametre.unite ? ` ${parametre.unite}` : ""}`
        : parametre.unite
          ? ` (${parametre.unite})`
          : "";
      return `- ${parametre.nom ?? ""}${symbole}${plage}`;
    });
    parts.push(`**Paramètres.**\n${lignes.join("\n")}`);
  }

  if (animation.etapes_cles?.length) {
    parts.push(
      `**Étapes clés.**\n${animation.etapes_cles.map((etape) => `- ${etape}`).join("\n")}`,
    );
  }

  return describedMediaBlock(animation.titre, ...parts);
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const pageNumber = Number(page.page);

  const coursBlocks: MathsRichBlock[] = [];
  if (page.contenu_cours) coursBlocks.push(textBlock(page.contenu_cours));

  if (page.illustration?.svg) {
    coursBlocks.push({
      type: "illustration",
      title: normalizeText(page.illustration.titre),
      caption: normalizeText(page.illustration.description),
      description: page.illustration.titre,
      svg: page.illustration.svg,
    });
  } else if (page.illustration?.titre) {
    coursBlocks.push(
      describedMediaBlock(page.illustration.titre, page.illustration.description ?? ""),
    );
  }

  const animation = animationBlock(page);
  if (animation) coursBlocks.push(animation);

  const subsections = [
    {
      id: `${pageNumber}.1`,
      title: "Cours",
      blocks: coursBlocks,
    },
  ];

  if (page.application_mpsi?.enonce) {
    subsections.push({
      id: `${pageNumber}.2`,
      title: "Application MPSI",
      blocks: [
        {
          type: "exercise" as const,
          label: "Application MPSI",
          statement: normalizeText(page.application_mpsi.enonce),
          solution: normalizeText(page.application_mpsi.resolution_latex),
        },
      ],
    });
  }

  return {
    id: String(pageNumber),
    title: page.titre,
    intro: objectivesIntro(
      page.objectif_pedagogique ? [page.objectif_pedagogique] : undefined,
      page.chapitre,
    ),
    subsections,
  };
});

export const PHYSIQUE_LOIS_DE_NEWTON_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
