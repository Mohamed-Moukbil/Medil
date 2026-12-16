import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderCourseText } from "./course-rich-text";
import { PHYSIQUE_FORMATION_DES_IMAGES_CONTENT } from "./physique-formation-des-images";
import { PHYSIQUE_SIGNAUX_ARQS_CONTENT } from "./physique-signaux-arqs";
import { PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT } from "./physique-circuits-premier-ordre";
import { PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT } from "./physique-description-mouvement";
import { PHYSIQUE_OSCILLATEURS_CONTENT } from "./physique-oscillateurs";
import { PHYSIQUE_FILTRAGE_CONTENT } from "./physique-filtrage";
import { PHYSIQUE_PROPAGATION_SIGNAL_CONTENT } from "./physique-propagation-signal";
import { PHYSIQUE_LOIS_DE_NEWTON_CONTENT } from "./physique-lois-de-newton";
import { PHYSIQUE_APPROCHE_ENERGETIQUE_CONTENT } from "./physique-approche-energetique";
import { PHYSIQUE_PARTICULES_CHARGEES_CONTENT } from "./physique-particules-chargees";
import { PHYSIQUE_TRANSFORMATIONS_MATIERE_CONTENT } from "./physique-transformations-matiere";
import { PHYSIQUE_DESCRIPTION_SYSTEME_CONTENT } from "./physique-description-systeme";
import { PHYSIQUE_EVOLUTION_TEMPORELLE_CHIMIQUE_CONTENT } from "./physique-evolution-temporelle-chimique";
import { PHYSIQUE_STRUCTURE_ENTITES_CHIMIQUES_CONTENT } from "./physique-structure-entites-chimiques";
import { PHYSIQUE_RELATIONS_STRUCTURE_PROPRIETES_CONTENT } from "./physique-relations-structure-proprietes";
import { PHYSIQUE_MOMENT_CINETIQUE_CONTENT } from "./physique-moment-cinetique";
import { PHYSIQUE_CHAMP_CENTRAL_CONSERVATIF_CONTENT } from "./physique-champ-central-conservatif";
import { PHYSIQUE_MOUVEMENT_SOLIDE_CONTENT } from "./physique-mouvement-solide";
import { PHYSIQUE_SYSTEME_EQUILIBRE_CONTENT } from "./physique-systeme-equilibre";
import {
  PHYSIQUE_ENERGIE_ECHANGEE_CONTENT,
  PHYSIQUE_PREMIER_PRINCIPE_CONTENT,
} from "./physique-energie-echangee";
import { PHYSIQUE_DEUXIEME_PRINCIPE_CONTENT } from "./physique-deuxieme-principe";
import { PHYSIQUE_MACHINES_THERMIQUES_CONTENT } from "./physique-machines-thermiques";
import { PHYSIQUE_INDUCTION_FORCES_LAPLACE_CONTENT } from "./physique-induction-forces-laplace";
import {
  PHYSIQUE_CHAMP_MAGNETIQUE_CONTENT,
  PHYSIQUE_ACTIONS_CHAMP_MAGNETIQUE_CONTENT,
} from "./physique-champ-magnetique";
import {
  PHYSIQUE_LOIS_INDUCTION_CONTENT,
  PHYSIQUE_CIRCUIT_FIXE_CONTENT,
} from "./physique-lois-induction";
import { PHYSIQUE_CIRCUIT_MOBILE_CONTENT } from "./physique-circuit-mobile-magnetique";
import { PHYSIQUE_INTRODUCTION_QUANTIQUE_CONTENT } from "./physique-introduction-quantique";
import { PHYSIQUE_STRUCTURE_PROPRIETES_SOLIDES_CONTENT } from "./physique-structure-proprietes-solides";
import { PHYSIQUE_TRANSFORMATIONS_SOLUTION_AQUEUSE_CONTENT } from "./physique-transformations-solution-aqueuse";
import { PHYSIQUE_ACIDE_BASE_PRECIPITATION_CONTENT } from "./physique-acide-base-precipitation";
import { PHYSIQUE_OXYDOREDUCTION_CONTENT } from "./physique-oxydoreduction";
import { PHYSIQUE_STRUCTURE_PROPRIETES_MACROSCOPIQUES_CONTENT } from "./physique-structure-proprietes-macroscopiques";
import { PHYSIQUE_REGIME_SINUSOIDAL_FORCE_CONTENT } from "./physique-regime-sinusoidal-force";
import { PHYSIQUE_TRANSITIONS_DE_PHASES_CONTENT } from "./physique-transitions-de-phases";
import { PHYSIQUE_PROTECTION_SYNTHESE_CONTENT } from "./physique-protection-synthese";
import { PHYSIQUE_ACTIVATION_GROUPES_CONTENT } from "./physique-activation-groupes";
import { PHYSIQUE_OXYDO_REDUCTION_ORGANIQUE_CONTENT } from "./physique-oxydo-reduction-organique";
import { PHYSIQUE_SPECTROSCOPIE_CARACTERISATION_CONTENT } from "./physique-spectroscopie-caracterisation";
import { PHYSIQUE_MECANISME_REACTIONNEL_CONTENT } from "./physique-mecanisme-reactionnel";
import { PHYSIQUE_STATIQUE_DES_FLUIDES_CONTENT } from "./physique-statique-des-fluides";
import { PHYSIQUE_REACTIVITE_ORGANIQUE_CONTENT } from "./physique-reactivite-organique";
import { loadPhysiqueRichChapter } from "./physique-rich-chapters";
import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import { PHYSIQUE_CHIMIE_PCSI_CHAPTERS } from "./physique-chimie-pcsi";
import { PHYSIQUE_CHIMIE_MP2I_CHAPTERS } from "./physique-chimie-mp2i";
import type { MathsRichBlock } from "./maths-rich-types";

const KNOWN_BLOCK_TYPES: MathsRichBlock["type"][] = [
  "definition",
  "examples",
  "truth_table",
  "warning",
  "writing_tip",
  "proposition",
  "corollary",
  "proof",
  "remark",
  "method",
  "text",
  "example",
  "exercise",
  "theorem",
  "illustration",
  "animation",
  "counterexample",
];

function allBlocks(): MathsRichBlock[] {
  return PHYSIQUE_FORMATION_DES_IMAGES_CONTENT.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.blocks),
  );
}

function collectText(value: unknown, key = ""): string[] {
  if (typeof value === "string") {
    return key === "svg" || key === "gif" ? [] : [value];
  }
  if (Array.isArray(value)) return value.flatMap((item) => collectText(item, key));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([entryKey, entryValue]) =>
      collectText(entryValue, entryKey),
    );
  }
  return [];
}

describe("chapitre riche « Formation des images » (physique)", () => {
  it("remplace les sections compactes dans les trois filières", async () => {
    for (const chapters of [
      PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
      PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
    ]) {
      const chapter = chapters.find((entry) => entry.id === "formation-des-images");
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(15);
    }

    await expect(loadPhysiqueRichChapter("formation-des-images")).resolves.toBe(
      PHYSIQUE_FORMATION_DES_IMAGES_CONTENT,
    );
    await expect(loadPhysiqueRichChapter("moment-cinetique")).resolves.toBe(
      PHYSIQUE_MOMENT_CINETIQUE_CONTENT,
    );
  });

  it("conserve les 15 parties et les 40 sous-sections du JSON", () => {
    const sections = PHYSIQUE_FORMATION_DES_IMAGES_CONTENT.sections;
    const subsections = sections.flatMap((section) => section.subsections);

    expect(sections).toHaveLength(15);
    expect(sections.map((section) => section.id)).toEqual(
      Array.from({ length: 15 }, (_, index) => String(index + 1)),
    );
    expect(subsections).toHaveLength(40);
    expect(subsections[0].id).toBe("1.1");
    expect(subsections[0].title).toBe(
      "Modèle du rayon lumineux et approximation de l'optique géométrique",
    );
    expect(sections[14].subsections[1].id).toBe("15.2");
    for (const section of sections) {
      expect(section.intro).toContain("**Objectifs de cette partie**");
    }
  });

  it("ne contient que des blocs connus et garde formules, preuve, remarques et exemples", () => {
    const blocks = allBlocks();

    expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
    expect(blocks.filter((block) => block.type === "method")).toHaveLength(39);
    expect(blocks.filter((block) => block.title === "Formules").every((block) =>
      block.content?.startsWith("$$"),
    )).toBe(true);
    expect(blocks.filter((block) => block.type === "proof")).toHaveLength(1);
    expect(blocks.filter((block) => block.type === "remark")).toHaveLength(5);

    const examples = blocks.filter((block) => block.type === "example");
    expect(examples).toHaveLength(4);
    expect(examples.every((block) => Boolean(block.statement && block.solution))).toBe(true);
  });

  it("conserve les illustrations SVG, les animations SMIL et les GIF", () => {
    const blocks = allBlocks();
    const illustrations = blocks.filter((block) => block.type === "illustration");
    const animations = blocks.filter((block) => block.type === "animation");
    const smilAnimations = animations.filter((block) => Boolean(block.svg));
    const gifAnimations = animations.filter((block) => Boolean(block.gif));

    expect(illustrations).toHaveLength(15);
    expect(illustrations.every((block) => Boolean(block.svg && block.caption))).toBe(true);

    expect(smilAnimations).toHaveLength(3);
    expect(smilAnimations.every((block) => block.svg?.includes("<animate"))).toBe(true);
    expect(smilAnimations.every((block) => (block.items?.length ?? 0) > 0)).toBe(true);

    expect(gifAnimations).toHaveLength(4);
    expect(
      gifAnimations.every((block) =>
        /^\/cours\/physique\/formation-des-images\/gif_0\d_[a-z_]+\.gif$/.test(block.gif ?? ""),
      ),
    ).toBe(true);
    expect(gifAnimations.every((block) => Boolean(block.caption))).toBe(true);
    expect(gifAnimations.map((block) => [block.width, block.height])).toEqual([
      [480, 260],
      [500, 260],
      [480, 240],
      [500, 240],
    ]);
  });

  it("ne laisse aucune syntaxe brute dans les textes éditoriaux", () => {
    const texts = collectText({
      sections: PHYSIQUE_FORMATION_DES_IMAGES_CONTENT.sections,
    });

    for (const text of texts) {
      const output = renderCourseText(text);
      expect(output).not.toContain("$");
      expect(output).not.toContain("**");
    }
  });
});

function blocksOf(content: typeof PHYSIQUE_SIGNAUX_ARQS_CONTENT): MathsRichBlock[] {
  return content.sections.flatMap((section) =>
    section.subsections.flatMap((subsection) => subsection.blocks),
  );
}

function subsectionsOf(content: typeof PHYSIQUE_SIGNAUX_ARQS_CONTENT) {
  return content.sections.flatMap((section) => section.subsections);
}

const RICH_PHYSIQUE_CHAPTERS = [
  {
    id: "signaux-electriques-arqs",
    content: PHYSIQUE_SIGNAUX_ARQS_CONTENT,
    subsections: 50,
  },
  {
    id: "circuit-lineaire-premier-ordre",
    content: PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT,
    subsections: 38,
  },
  {
    id: "oscillateurs-libres-forces",
    content: PHYSIQUE_OSCILLATEURS_CONTENT,
    subsections: 32,
  },
  {
    id: "filtrage-lineaire",
    content: PHYSIQUE_FILTRAGE_CONTENT,
    subsections: 57,
  },
  {
    id: "description-mouvement-point",
    content: PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT,
    subsections: 55,
  },
] as const;

describe("chapitres riches de physique (ARQS, circuits, oscillateurs, filtrage, cinématique)", () => {
  it("remplacent les sections compactes dans MPSI et PCSI, et leurs équivalents MP2I", async () => {
    for (const { id, content } of RICH_PHYSIQUE_CHAPTERS) {
      for (const chapters of [PHYSIQUE_CHIMIE_MPSI_CHAPTERS, PHYSIQUE_CHIMIE_PCSI_CHAPTERS]) {
        const chapter = chapters.find((entry) => entry.id === id);
        expect(chapter?.sections).toEqual([]);
        expect(chapter?.richSectionCount).toBe(15);
      }
      await expect(loadPhysiqueRichChapter(id)).resolves.toBe(content);
    }

    const mp2iSignaux = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "signaux-electriques-arqs",
    );
    expect(mp2iSignaux?.sections).toEqual([]);
    expect(mp2iSignaux?.richSectionCount).toBe(15);
    expect(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === "filtrage-lineaire")
        ?.richSectionCount,
    ).toBe(15);
    expect(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === "description-mouvement-point")
        ?.richSectionCount,
    ).toBe(15);
  });

  it("conservent les 15 parties et le nombre de sous-parties des JSON", () => {
    for (const { content, subsections } of RICH_PHYSIQUE_CHAPTERS) {
      expect(content.sections).toHaveLength(15);
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: 15 }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
    }
  });

  it("conservent les illustrations SVG binaires des JSON", () => {
    const svgOf = (content: typeof PHYSIQUE_SIGNAUX_ARQS_CONTENT) =>
      blocksOf(content).filter((block) => block.type === "illustration" && block.svg);

    expect(svgOf(PHYSIQUE_SIGNAUX_ARQS_CONTENT)).toHaveLength(2);
    expect(svgOf(PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT)).toHaveLength(7);
    expect(svgOf(PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT)).toHaveLength(8);
    expect(svgOf(PHYSIQUE_OSCILLATEURS_CONTENT)).toHaveLength(0);
    expect(svgOf(PHYSIQUE_FILTRAGE_CONTENT)).toHaveLength(0);
  });

  it("servent le GIF binaire du cours ARQS depuis public/", () => {
    const gifs = blocksOf(PHYSIQUE_SIGNAUX_ARQS_CONTENT).filter((block) => block.gif);

    expect(gifs).toHaveLength(1);
    expect(gifs[0]?.gif).toBe(
      "/cours/physique/signaux-electriques-arqs/gif_01_rlc_arqs.gif",
    );
    expect([gifs[0]?.width, gifs[0]?.height]).toEqual([640, 360]);
    expect(gifs[0]?.type).toBe("animation");
  });

  it("gardent formules clés, pièges classiques, tableaux et exercice du filtrage", () => {
    const circuits = blocksOf(PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT);
    expect(
      circuits.filter((block) => block.type === "method" && block.title === "Formules clés"),
    ).toHaveLength(15);
    expect(circuits.filter((block) => block.type === "truth_table")).toHaveLength(1);

    const cinématique = blocksOf(PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT);
    expect(
      cinématique.filter((block) => block.type === "warning" && block.title === "Pièges classiques"),
    ).toHaveLength(15);

    const filtrage = blocksOf(PHYSIQUE_FILTRAGE_CONTENT);
    expect(filtrage.filter((block) => block.type === "exercise")).toHaveLength(1);

    const oscillateurs = blocksOf(PHYSIQUE_OSCILLATEURS_CONTENT);
    expect(
      oscillateurs.some((block) => block.content?.includes("Analogie entre oscillateur")),
    ).toBe(true);
  });

  it("composent le chapitre MP2I « deux ordres » et chargent le régime sinusoïdal forcé riche", async () => {
    const content = await loadPhysiqueRichChapter("circuit-lineaire-deux-ordres");
    expect(content?.sections).toHaveLength(16);
    expect(content?.sections[15]?.id).toBe("16");
    expect(content?.sections[15]?.title).toContain("amorti");
    expect(content?.sections[15]?.subsections).toHaveLength(5);

    const mp2iDeuxOrdres = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "circuit-lineaire-deux-ordres",
    );
    expect(mp2iDeuxOrdres?.sections).toEqual([]);
    expect(mp2iDeuxOrdres?.richSectionCount).toBe(16);

    const regimeSinusoidal = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "regime-sinusoidal-force",
    );
    expect(regimeSinusoidal?.sections).toEqual([]);
    expect(regimeSinusoidal?.richSectionCount).toBe(15);
    await expect(
      loadPhysiqueRichChapter("regime-sinusoidal-force"),
    ).resolves.toBe(PHYSIQUE_REGIME_SINUSOIDAL_FORCE_CONTENT);
  });

  it("ne laisse aucune syntaxe brute dans les textes des nouveaux chapitres", () => {
    for (const { content } of RICH_PHYSIQUE_CHAPTERS) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});

const RICH_PHYSIQUE_CHAPTERS_2 = [
  {
    id: "propagation-d-un-signal",
    content: PHYSIQUE_PROPAGATION_SIGNAL_CONTENT,
    sections: 15,
    subsections: 44,
  },
  {
    id: "lois-de-newton",
    content: PHYSIQUE_LOIS_DE_NEWTON_CONTENT,
    sections: 15,
    subsections: 30,
  },
  {
    id: "approche-energetique-mouvement",
    content: PHYSIQUE_APPROCHE_ENERGETIQUE_CONTENT,
    sections: 5,
    subsections: 15,
  },
  {
    id: "particules-chargees-champs",
    content: PHYSIQUE_PARTICULES_CHARGEES_CONTENT,
    sections: 7,
    subsections: 20,
  },
  {
    id: "transformations-de-la-matiere",
    content: PHYSIQUE_TRANSFORMATIONS_MATIERE_CONTENT,
    sections: 7,
    subsections: 16,
  },
  {
    id: "description-systeme-etat-final",
    content: PHYSIQUE_DESCRIPTION_SYSTEME_CONTENT,
    sections: 7,
    subsections: 20,
  },
  {
    id: "evolution-temporelle-systeme-chimique",
    content: PHYSIQUE_EVOLUTION_TEMPORELLE_CHIMIQUE_CONTENT,
    sections: 15,
    subsections: 38,
  },
  {
    id: "structure-entites-chimiques",
    content: PHYSIQUE_STRUCTURE_ENTITES_CHIMIQUES_CONTENT,
    sections: 15,
    subsections: 42,
  },
  {
    id: "relations-structure-proprietes",
    content: PHYSIQUE_RELATIONS_STRUCTURE_PROPRIETES_CONTENT,
    sections: 15,
    subsections: 37,
  },
] as const;

describe("chapitres riches de physique-chimie MPSI (propagation, Newton, énergétique, particules, chimie)", () => {
  it("remplacent les sections compactes en MPSI et leurs réutilisations PCSI/MP2I", async () => {
    for (const { id, content, sections } of RICH_PHYSIQUE_CHAPTERS_2) {
      const chapter = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadPhysiqueRichChapter(id)).resolves.toBe(content);
    }

    for (const { id } of RICH_PHYSIQUE_CHAPTERS_2) {
      if (id === "transformations-de-la-matiere") continue;
      const pcsi = PHYSIQUE_CHIMIE_PCSI_CHAPTERS.find((entry) => entry.id === id);
      expect(pcsi?.sections).toEqual([]);
    }

    for (const { id } of RICH_PHYSIQUE_CHAPTERS_2) {
      const mp2i = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === id);
      expect(mp2i?.sections).toEqual([]);
    }
  });

  it("conservent les parties et sous-parties des neuf JSON", () => {
    for (const { content, sections, subsections } of RICH_PHYSIQUE_CHAPTERS_2) {
      expect(content.sections).toHaveLength(sections);
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: sections }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
      for (const subsection of subsectionsOf(content)) {
        expect(subsection.blocks.length).toBeGreaterThan(0);
      }
    }
  });

  it("conservent les illustrations et animations SVG binaires des JSON", () => {
    expect(
      blocksOf(PHYSIQUE_PROPAGATION_SIGNAL_CONTENT).filter(
        (block) => block.type === "illustration" && block.svg,
      ),
    ).toHaveLength(15);
    expect(
      blocksOf(PHYSIQUE_PROPAGATION_SIGNAL_CONTENT).filter(
        (block) => block.type === "animation" && block.svg,
      ),
    ).toHaveLength(15);
    expect(
      blocksOf(PHYSIQUE_LOIS_DE_NEWTON_CONTENT).filter(
        (block) => block.type === "illustration" && block.svg,
      ),
    ).toHaveLength(15);
    expect(blocksOf(PHYSIQUE_APPROCHE_ENERGETIQUE_CONTENT).filter((block) => block.svg)).toHaveLength(
      7,
    );
    expect(
      blocksOf(PHYSIQUE_PARTICULES_CHARGEES_CONTENT).filter(
        (block) => block.type === "illustration" && block.svg,
      ),
    ).toHaveLength(6);
    expect(
      blocksOf(PHYSIQUE_PARTICULES_CHARGEES_CONTENT).filter(
        (block) => block.type === "animation" && block.svg,
      ),
    ).toHaveLength(3);
    expect(blocksOf(PHYSIQUE_TRANSFORMATIONS_MATIERE_CONTENT).filter((block) => block.svg)).toHaveLength(
      12,
    );
    expect(blocksOf(PHYSIQUE_DESCRIPTION_SYSTEME_CONTENT).filter((block) => block.svg)).toHaveLength(
      10,
    );
    expect(
      blocksOf(PHYSIQUE_EVOLUTION_TEMPORELLE_CHIMIQUE_CONTENT).filter(
        (block) => block.type === "illustration" && block.svg,
      ),
    ).toHaveLength(10);
    expect(
      blocksOf(PHYSIQUE_STRUCTURE_ENTITES_CHIMIQUES_CONTENT).filter((block) => block.svg),
    ).toHaveLength(15);
    expect(
      blocksOf(PHYSIQUE_RELATIONS_STRUCTURE_PROPRIETES_CONTENT).filter(
        (block) => block.type === "illustration" && block.svg,
      ),
    ).toHaveLength(15);
  });

  it("gardent tableaux, exercices et formules clés des nouveaux chapitres", () => {
    const propagation = blocksOf(PHYSIQUE_PROPAGATION_SIGNAL_CONTENT);
    expect(propagation.filter((block) => block.type === "exercise")).toHaveLength(3);
    expect(propagation.filter((block) => block.type === "proof")).toHaveLength(7);

    const newton = blocksOf(PHYSIQUE_LOIS_DE_NEWTON_CONTENT);
    expect(newton.filter((block) => block.type === "exercise")).toHaveLength(15);

    const energetique = blocksOf(PHYSIQUE_APPROCHE_ENERGETIQUE_CONTENT);
    expect(energetique.filter((block) => block.type === "exercise")).toHaveLength(2);
    expect(energetique.filter((block) => block.type === "theorem")).toHaveLength(6);

    const particules = blocksOf(PHYSIQUE_PARTICULES_CHARGEES_CONTENT);
    expect(particules.filter((block) => block.type === "truth_table")).toHaveLength(1);
    expect(particules.filter((block) => block.type === "exercise")).toHaveLength(3);

    const transformations = blocksOf(PHYSIQUE_TRANSFORMATIONS_MATIERE_CONTENT);
    expect(transformations.filter((block) => block.type === "warning")).toHaveLength(2);
    expect(transformations.filter((block) => block.type === "example")).toHaveLength(3);

    const description = blocksOf(PHYSIQUE_DESCRIPTION_SYSTEME_CONTENT);
    expect(description.filter((block) => block.type === "truth_table")).toHaveLength(3);
    expect(description.filter((block) => block.type === "exercise")).toHaveLength(4);
    expect(description.filter((block) => block.type === "warning")).toHaveLength(6);

    const evolution = blocksOf(PHYSIQUE_EVOLUTION_TEMPORELLE_CHIMIQUE_CONTENT);
    expect(
      evolution.filter((block) => block.type === "method" && block.title === "Formules clés"),
    ).toHaveLength(31);

    const structure = blocksOf(PHYSIQUE_STRUCTURE_ENTITES_CHIMIQUES_CONTENT);
    expect(structure.filter((block) => block.type === "example")).toHaveLength(4);
    expect(
      structure.filter((block) => block.type === "warning" && block.title === "Pièges classiques"),
    ).toHaveLength(5);

    const relations = blocksOf(PHYSIQUE_RELATIONS_STRUCTURE_PROPRIETES_CONTENT);
    expect(relations.filter((block) => block.type === "truth_table")).toHaveLength(7);
    expect(relations.filter((block) => block.type === "exercise")).toHaveLength(3);
  });

  it("ne laisse aucune syntaxe brute dans les textes des neuf nouveaux chapitres", () => {
    for (const { content } of RICH_PHYSIQUE_CHAPTERS_2) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});

const RICH_PHYSIQUE_CHAPTERS_3 = [
  { id: "moment-cinetique", content: PHYSIQUE_MOMENT_CINETIQUE_CONTENT, sections: 15, subsections: 46, illustrations: 15, animations: 5 },
  { id: "champ-force-centrale-conservatif", content: PHYSIQUE_CHAMP_CENTRAL_CONSERVATIF_CONTENT, sections: 8, subsections: 17, illustrations: 5, animations: 3 },
  { id: "mouvement-d-un-solide", content: PHYSIQUE_MOUVEMENT_SOLIDE_CONTENT, sections: 15, subsections: 48, illustrations: 15, animations: 15 },
  { id: "descriptions-systeme-equilibre", content: PHYSIQUE_SYSTEME_EQUILIBRE_CONTENT, sections: 6, subsections: 24, illustrations: 5, animations: 4 },
  { id: "energie-echangee-transformation", content: PHYSIQUE_ENERGIE_ECHANGEE_CONTENT, sections: 8, subsections: 16, illustrations: 8, animations: 8 },
  { id: "premier-principe-bilans-energie", content: PHYSIQUE_PREMIER_PRINCIPE_CONTENT, sections: 7, subsections: 14, illustrations: 7, animations: 7 },
  { id: "deuxieme-principe-bilans-entropie", content: PHYSIQUE_DEUXIEME_PRINCIPE_CONTENT, sections: 15, subsections: 44, illustrations: 6, animations: 3 },
  { id: "machines-thermiques", content: PHYSIQUE_MACHINES_THERMIQUES_CONTENT, sections: 15, subsections: 38, illustrations: 15, animations: 15 },
  { id: "induction-forces-laplace", content: PHYSIQUE_INDUCTION_FORCES_LAPLACE_CONTENT, sections: 3, subsections: 6, illustrations: 6, animations: 4 },
  { id: "champ-magnetique", content: PHYSIQUE_CHAMP_MAGNETIQUE_CONTENT, sections: 9, subsections: 22, illustrations: 9, animations: 9 },
  { id: "actions-champ-magnetique", content: PHYSIQUE_ACTIONS_CHAMP_MAGNETIQUE_CONTENT, sections: 6, subsections: 13, illustrations: 6, animations: 6 },
  { id: "lois-de-l-induction", content: PHYSIQUE_LOIS_INDUCTION_CONTENT, sections: 6, subsections: 17, illustrations: 6, animations: 6 },
  { id: "circuit-fixe-champ-variable", content: PHYSIQUE_CIRCUIT_FIXE_CONTENT, sections: 4, subsections: 13, illustrations: 4, animations: 4 },
  { id: "circuit-mobile-champ-stationnaire", content: PHYSIQUE_CIRCUIT_MOBILE_CONTENT, sections: 15, subsections: 48, illustrations: 15, animations: 15 },
  { id: "introduction-physique-quantique", content: PHYSIQUE_INTRODUCTION_QUANTIQUE_CONTENT, sections: 15, subsections: 60, illustrations: 14, animations: 6 },
  { id: "structure-proprietes-solides", content: PHYSIQUE_STRUCTURE_PROPRIETES_SOLIDES_CONTENT, sections: 7, subsections: 16, illustrations: 10, animations: 5 },
  { id: "transformations-chimiques-solution-aqueuse", content: PHYSIQUE_TRANSFORMATIONS_SOLUTION_AQUEUSE_CONTENT, sections: 7, subsections: 15, illustrations: 7, animations: 7 },
  { id: "reactions-acide-base-precipitation", content: PHYSIQUE_ACIDE_BASE_PRECIPITATION_CONTENT, sections: 15, subsections: 39, illustrations: 15, animations: 15 },
  { id: "reactions-oxydo-reduction", content: PHYSIQUE_OXYDOREDUCTION_CONTENT, sections: 15, subsections: 36, illustrations: 5, animations: 4 },
] as const;

describe("chapitres riches de physique-chimie MPSI — deuxième semestre (19 chapitres)", () => {
  it("remplacent les sections compactes en MPSI et PCSI, chargés à la demande", async () => {
    for (const { id, content, sections } of RICH_PHYSIQUE_CHAPTERS_3) {
      const chapter = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadPhysiqueRichChapter(id)).resolves.toBe(content);

      const pcsi = PHYSIQUE_CHIMIE_PCSI_CHAPTERS.find((entry) => entry.id === id);
      expect(pcsi?.sections).toEqual([]);
      expect(pcsi?.richSectionCount).toBe(sections);
    }
  });

  it("conservent les parties et sous-parties des 16 JSON (découpages sans doublon)", () => {
    for (const { content, sections, subsections } of RICH_PHYSIQUE_CHAPTERS_3) {
      expect(content.sections).toHaveLength(sections);
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: sections }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
      for (const subsection of subsectionsOf(content)) {
        expect(subsection.blocks.length).toBeGreaterThan(0);
      }
    }

    // Découpages : énergie (8 + 7), champ magnétique (9 + 6),
    // lois de l’induction (6 + 4, pages 9–13 écartées comme doublon de 1.7.5).
    expect(PHYSIQUE_ENERGIE_ECHANGEE_CONTENT.sections).toHaveLength(8);
    expect(PHYSIQUE_PREMIER_PRINCIPE_CONTENT.sections).toHaveLength(7);
    expect(PHYSIQUE_LOIS_INDUCTION_CONTENT.sections[0]?.title).toContain("Introduction historique");
    expect(PHYSIQUE_CIRCUIT_MOBILE_CONTENT.sections).toHaveLength(15);
  });

  it("conservent illustrations SVG et animations SMIL (sources ou générées)", () => {
    for (const { content, illustrations, animations } of RICH_PHYSIQUE_CHAPTERS_3) {
      const blocks = blocksOf(content);
      const ills = blocks.filter((block) => block.type === "illustration");
      const anims = blocks.filter((block) => block.type === "animation");
      expect(ills).toHaveLength(illustrations);
      expect(anims).toHaveLength(animations);
      expect(ills.every((block) => Boolean(block.svg))).toBe(true);
      expect(
        anims.every(
          (block) =>
            Boolean(block.svg) &&
            block.svg?.startsWith("<svg") &&
            block.svg.includes("<animate"),
        ),
      ).toBe(true);
    }
  });

  it("gardent blocs connus, tableaux, exercices et parents 1.7 / 4.4", () => {
    for (const { content } of RICH_PHYSIQUE_CHAPTERS_3) {
      expect(
        blocksOf(content).every((block) => KNOWN_BLOCK_TYPES.includes(block.type)),
      ).toBe(true);
    }

    const parentInduction = blocksOf(PHYSIQUE_INDUCTION_FORCES_LAPLACE_CONTENT);
    expect(
      parentInduction.some(
        (block) => block.type === "exercise" && block.title?.includes("Traversée"),
      ),
    ).toBe(true);
    expect(
      PHYSIQUE_INDUCTION_FORCES_LAPLACE_CONTENT.sections[2]?.title,
    ).toContain("Planche");

    const parentChimie = blocksOf(PHYSIQUE_TRANSFORMATIONS_SOLUTION_AQUEUSE_CONTENT);
    expect(
      parentChimie.filter((block) => block.type === "truth_table").length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      PHYSIQUE_TRANSFORMATIONS_SOLUTION_AQUEUSE_CONTENT.sections.map(
        (section) => section.title,
      ),
    ).toEqual(
      expect.arrayContaining([
        expect.stringContaining("complexation"),
        expect.stringContaining("potentiel-pH"),
        expect.stringContaining("titrage"),
      ]),
    );

    const quantique = blocksOf(PHYSIQUE_INTRODUCTION_QUANTIQUE_CONTENT);
    expect(quantique.filter((block) => block.type === "truth_table").length).toBeGreaterThanOrEqual(2);
    expect(quantique.filter((block) => block.type === "exercise").length).toBeGreaterThanOrEqual(5);
  });

  it("composent les variantes MP2I équilibre (phase condensée) et bilan d’énergie", async () => {
    const equilibre = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "descriptions-systeme-equilibre-mp2i",
    );
    expect(equilibre?.sections).toEqual([]);
    expect(equilibre?.richSectionCount).toBe(7);

    const equilibreContent = await loadPhysiqueRichChapter(
      "descriptions-systeme-equilibre-mp2i",
    );
    expect(equilibreContent?.sections).toHaveLength(7);
    expect(equilibreContent?.sections[6]?.title).toContain("phase condensée");

    const bilan = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
      (entry) => entry.id === "bilan-energie-systeme-thermodynamique",
    );
    expect(bilan?.sections).toEqual([]);
    expect(bilan?.richSectionCount).toBe(9);

    const bilanContent = await loadPhysiqueRichChapter(
      "bilan-energie-systeme-thermodynamique",
    );
    expect(bilanContent?.sections).toHaveLength(9);
    expect(bilanContent?.sections[8]?.id).toBe("9");
    expect(bilanContent?.sections[8]?.title).toBe(
      PHYSIQUE_PREMIER_PRINCIPE_CONTENT.sections[0]?.title,
    );

    for (const id of ["moment-cinetique", "machines-thermiques", "champ-magnetique"]) {
      const mp2i = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === id);
      expect(mp2i?.sections).toEqual([]);
    }
  });

  it("ne laisse aucune syntaxe brute dans les textes des 19 chapitres ni des variantes MP2I", async () => {
    const contents = [
      ...RICH_PHYSIQUE_CHAPTERS_3.map(({ content }) => content),
      await loadPhysiqueRichChapter("descriptions-systeme-equilibre-mp2i"),
      await loadPhysiqueRichChapter("bilan-energie-systeme-thermodynamique"),
    ];
    for (const content of contents) {
      if (!content) throw new Error("Contenu riche introuvable");
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});

const RICH_PHYSIQUE_CHAPTERS_4 = [
  { id: "structure-proprietes-macroscopiques", content: PHYSIQUE_STRUCTURE_PROPRIETES_MACROSCOPIQUES_CONTENT, sections: 15, subsections: 30, illustrations: 15, animations: 15 },
  { id: "regime-sinusoidal-force", content: PHYSIQUE_REGIME_SINUSOIDAL_FORCE_CONTENT, sections: 15, subsections: 44, illustrations: 9, animations: 7 },
  { id: "transitions-de-phases", content: PHYSIQUE_TRANSITIONS_DE_PHASES_CONTENT, sections: 16, subsections: 46, illustrations: 15, animations: 15 },
] as const;

describe("chapitres riches ajoutés : structure macroscopique MPSI, régime sinusoïdal forcé et transitions de phases MP2I", () => {
  it("remplacent les sections compactes en MPSI/MP2I, chargés à la demande", async () => {
    const parent = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find(
      (entry) => entry.id === "structure-proprietes-macroscopiques",
    );
    expect(parent?.sections).toEqual([]);
    expect(parent?.richContent).toBeUndefined();
    expect(parent?.richSectionCount).toBe(15);
    expect(parent?.parts).toEqual([
      "structure-entites-chimiques",
      "relations-structure-proprietes",
    ]);

    for (const { id, content, sections } of RICH_PHYSIQUE_CHAPTERS_4) {
      await expect(loadPhysiqueRichChapter(id)).resolves.toBe(content);
      expect(content.sections).toHaveLength(sections);
    }

    for (const id of [
      "structure-proprietes-macroscopiques",
      "regime-sinusoidal-force",
      "transitions-de-phases",
    ]) {
      const mp2i = PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find((entry) => entry.id === id);
      expect(mp2i?.sections).toEqual([]);
    }
    expect(
      PHYSIQUE_CHIMIE_MP2I_CHAPTERS.find(
        (entry) => entry.id === "transitions-de-phases",
      )?.richSectionCount,
    ).toBe(16);
  });

  it("conservent parties, sous-parties, illustrations et animations SMIL", () => {
    for (const { content, sections, subsections, illustrations, animations } of RICH_PHYSIQUE_CHAPTERS_4) {
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: sections }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
      for (const subsection of subsectionsOf(content)) {
        expect(subsection.blocks.length).toBeGreaterThan(0);
      }

      const blocks = blocksOf(content);
      expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
      const ills = blocks.filter((block) => block.type === "illustration");
      const anims = blocks.filter((block) => block.type === "animation");
      expect(ills).toHaveLength(illustrations);
      expect(anims).toHaveLength(animations);
      expect(ills.every((block) => Boolean(block.svg))).toBe(true);
      expect(
        anims.every(
          (block) =>
            Boolean(block.svg) &&
            block.svg?.startsWith("<svg") &&
            block.svg.includes("<animate"),
        ),
      ).toBe(true);
    }

    const structure = blocksOf(PHYSIQUE_STRUCTURE_PROPRIETES_MACROSCOPIQUES_CONTENT);
    expect(structure.filter((block) => block.type === "truth_table")).toHaveLength(15);
    expect(structure.filter((block) => block.type === "example")).toHaveLength(15);

    const transitions = blocksOf(PHYSIQUE_TRANSITIONS_DE_PHASES_CONTENT);
    expect(
      transitions.filter((block) => block.type === "remark" && block.title === "Points clés à retenir"),
    ).toHaveLength(15);
    expect(transitions.filter((block) => block.type === "exercise")).toHaveLength(4);

    const regime = blocksOf(PHYSIQUE_REGIME_SINUSOIDAL_FORCE_CONTENT);
    expect(regime.filter((block) => block.type === "exercise")).toHaveLength(3);
  });

  it("ne laisse aucune syntaxe brute dans les textes des trois nouveaux chapitres", () => {
    for (const { content } of RICH_PHYSIQUE_CHAPTERS_4) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});

const RICH_PHYSIQUE_CHAPTERS_5 = [
  { id: "statique-des-fluides", content: PHYSIQUE_STATIQUE_DES_FLUIDES_CONTENT, sections: 15, subsections: 46, illustrations: 15, animations: 15 },
  { id: "reactivite-especes-organiques", content: PHYSIQUE_REACTIVITE_ORGANIQUE_CONTENT, sections: 15, subsections: 15, illustrations: 15, animations: 15 },
  { id: "mecanisme-reactionnel", content: PHYSIQUE_MECANISME_REACTIONNEL_CONTENT, sections: 15, subsections: 31, illustrations: 15, animations: 15 },
  { id: "spectroscopie-caracterisation", content: PHYSIQUE_SPECTROSCOPIE_CARACTERISATION_CONTENT, sections: 6, subsections: 19, illustrations: 8, animations: 6 },
  { id: "oxydo-reduction-organique", content: PHYSIQUE_OXYDO_REDUCTION_ORGANIQUE_CONTENT, sections: 16, subsections: 32, illustrations: 15, animations: 15 },
  { id: "activation-groupes-caracteristiques", content: PHYSIQUE_ACTIVATION_GROUPES_CONTENT, sections: 15, subsections: 31, illustrations: 15, animations: 15 },
  { id: "protection-strategie-synthese", content: PHYSIQUE_PROTECTION_SYNTHESE_CONTENT, sections: 15, subsections: 41, illustrations: 15, animations: 15 },
] as const;

describe("chapitres riches PCSI ajoutés (statique des fluides, chimie organique et spectroscopies)", () => {
  it("remplacent les sections compactes PCSI, chargés à la demande", async () => {
    for (const { id, content, sections } of RICH_PHYSIQUE_CHAPTERS_5) {
      const chapter = PHYSIQUE_CHIMIE_PCSI_CHAPTERS.find((entry) => entry.id === id);
      expect(chapter?.sections).toEqual([]);
      expect(chapter?.richContent).toBeUndefined();
      expect(chapter?.richSectionCount).toBe(sections);
      await expect(loadPhysiqueRichChapter(id)).resolves.toBe(content);
    }

    // La filière PCSI est désormais entièrement au format riche.
    for (const chapter of PHYSIQUE_CHIMIE_PCSI_CHAPTERS) {
      expect(chapter.sections).toEqual([]);
    }
  });

  it("conservent parties, sous-parties, illustrations et animations SMIL", () => {
    for (const { content, sections, subsections, illustrations, animations } of RICH_PHYSIQUE_CHAPTERS_5) {
      expect(content.sections).toHaveLength(sections);
      expect(content.sections.map((section) => section.id)).toEqual(
        Array.from({ length: sections }, (_, index) => String(index + 1)),
      );
      expect(subsectionsOf(content)).toHaveLength(subsections);
      for (const subsection of subsectionsOf(content)) {
        expect(subsection.blocks.length).toBeGreaterThan(0);
        expect(subsection.title.length).toBeGreaterThan(0);
      }

      const blocks = blocksOf(content);
      expect(blocks.every((block) => KNOWN_BLOCK_TYPES.includes(block.type))).toBe(true);
      const ills = blocks.filter((block) => block.type === "illustration");
      const anims = blocks.filter((block) => block.type === "animation");
      expect(ills).toHaveLength(illustrations);
      expect(anims).toHaveLength(animations);
      expect(ills.every((block) => Boolean(block.svg))).toBe(true);
      expect(
        anims.every(
          (block) =>
            Boolean(block.svg) &&
            block.svg?.startsWith("<svg") &&
            block.svg.includes("<animate"),
        ),
      ).toBe(true);
    }

    const protection = blocksOf(PHYSIQUE_PROTECTION_SYNTHESE_CONTENT);
    expect(protection.filter((block) => block.type === "example")).toHaveLength(15);

    const activation = blocksOf(PHYSIQUE_ACTIVATION_GROUPES_CONTENT);
    expect(activation.filter((block) => block.type === "exercise")).toHaveLength(3);
    expect(activation.filter((block) => block.type === "truth_table")).toHaveLength(1);

    expect(
      blocksOf(PHYSIQUE_OXYDO_REDUCTION_ORGANIQUE_CONTENT).filter(
        (block) => block.type === "truth_table",
      ),
    ).toHaveLength(1);

    const spectro = blocksOf(PHYSIQUE_SPECTROSCOPIE_CARACTERISATION_CONTENT);
    expect(spectro.filter((block) => block.type === "truth_table")).toHaveLength(5);
    expect(spectro.filter((block) => block.type === "exercise")).toHaveLength(5);

    const mecanisme = blocksOf(PHYSIQUE_MECANISME_REACTIONNEL_CONTENT);
    expect(mecanisme.filter((block) => block.type === "warning")).toHaveLength(11);
    expect(mecanisme.filter((block) => block.type === "proof")).toHaveLength(8);
    expect(mecanisme.filter((block) => block.type === "example")).toHaveLength(15);

    expect(
      blocksOf(PHYSIQUE_REACTIVITE_ORGANIQUE_CONTENT).filter(
        (block) => block.type === "example",
      ),
    ).toHaveLength(23);
    expect(
      blocksOf(PHYSIQUE_REACTIVITE_ORGANIQUE_CONTENT).filter(
        (block) => block.type === "remark" && block.title === "Point méthode concours",
      ),
    ).toHaveLength(15);
  });

  it("ne laisse aucune syntaxe brute dans les textes des sept chapitres PCSI", () => {
    for (const { content } of RICH_PHYSIQUE_CHAPTERS_5) {
      for (const text of collectText({ sections: content.sections })) {
        const output = renderCourseText(text);
        expect(output).not.toContain("$");
        expect(output).not.toContain("**");
      }
    }
  });
});
