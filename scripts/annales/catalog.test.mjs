import { describe, expect, it } from "vitest";
import {
  allocateIds,
  classifyLabel,
  dedupeCandidates,
  keyText,
  makeCandidate,
  naturalKey,
  parseYearFilter,
} from "./catalog.mjs";

function candidate(overrides = {}) {
  return makeCandidate({
    school: "ccinp",
    year: 2025,
    track: "MP",
    label: "Mathématiques 1",
    pageUrl: "https://example.test/annales",
    fileUrl: "https://example.test/maths-1.pdf",
    ...overrides,
  });
}

describe("classifyLabel", () => {
  it("normalise les intitulés de mathématiques", () => {
    expect(classifyLabel("Mathématiques 1")).toMatchObject({
      subject: "Maths",
      title: "Épreuve de mathématiques 1",
    });
    expect(classifyLabel("Maths B")).toMatchObject({
      subject: "Maths",
      title: "Épreuve de mathématiques B",
    });
  });

  it("rattache physique, chimie et modélisation à Physique", () => {
    expect(classifyLabel("Physique - Chimie")).toMatchObject({
      subject: "Physique",
      title: "Épreuve de physique-chimie",
    });
    expect(classifyLabel("Modélisation de systèmes physiques ou chimiques")).toMatchObject({
      subject: "Physique",
      title: "Épreuve de modélisation",
    });
    expect(classifyLabel("Chimie A")).toMatchObject({
      subject: "Physique",
      title: "Épreuve de chimie A",
    });
  });

  it("distingue les options informatique", () => {
    expect(classifyLabel("Informatique (avant 2022 inclus)")).toMatchObject({
      subject: "Informatique",
      title: "Épreuve d’informatique",
    });
    expect(classifyLabel("Option informatique")).toMatchObject({
      subject: "Informatique",
      title: "Épreuve d’option informatique",
    });
    expect(classifyLabel("Informatique option MP")).toMatchObject({
      subject: "Informatique",
      title: "Épreuve d’informatique option MP",
    });
  });

  it("conserve les épreuves physique et SI", () => {
    expect(classifyLabel("Physique et SI")).toMatchObject({
      subject: "Physique",
      title: "Épreuve de physique et sciences industrielles",
    });
  });

  it("ignore les matières hors périmètre", () => {
    expect(classifyLabel("Sciences Industrielles")).toBeNull();
    expect(classifyLabel("Français Philosophie")).toBeNull();
    expect(classifyLabel("LVA Anglais")).toBeNull();
  });
});

describe("dedupeCandidates", () => {
  it("fusionne deux liens identiques et conserve les filières distinctes", () => {
    const a = candidate();
    const b = candidate();
    const c = candidate({ track: "PSI" });
    const { candidates, duplicates } = dedupeCandidates([a, b, c]);
    expect(duplicates).toHaveLength(1);
    expect(candidates).toHaveLength(2);
    expect(candidates.map((item) => item.track).sort()).toEqual(["MP", "PSI"]);
  });
});

describe("allocateIds", () => {
  const existing = {
    id: "centrale-2023-physique-chimie",
    school: "Centrale",
    year: 2023,
    track: "MP",
    subject: "Physique",
    title: "Épreuve de physique-chimie",
    pdf_url: null,
    content: null,
  };

  it("complète une fiche générique avec la première épreuve numérotée", () => {
    const first = candidate({
      school: "centrale",
      year: 2023,
      label: "Physique-chimie 1",
      fileUrl: "https://example.test/pc-1.pdf",
    });
    const second = candidate({
      school: "centrale",
      year: 2023,
      label: "Physique-chimie 2",
      fileUrl: "https://example.test/pc-2.pdf",
    });
    const { matched, planned } = allocateIds([first, second], [existing]);
    expect(matched).toHaveLength(1);
    expect(matched[0].id).toBe(existing.id);
    expect(planned).toHaveLength(1);
    expect(planned[0].candidate.title).toBe("Épreuve de physique-chimie 2");
  });

  it("rapproche un titre générique et un titre suffixé", () => {
    const e3a = candidate({
      school: "e3a",
      year: 2024,
      label: "Mathématiques",
      fileUrl: "https://example.test/e3a-maths.pdf",
    });
    const row = {
      id: "e3a-2024-maths-a",
      school: "e3a",
      year: 2024,
      track: "MP",
      subject: "Maths",
      title: "Épreuve de mathématiques A",
      pdf_url: null,
      content: null,
    };
    const { matched, planned } = allocateIds([e3a], [row]);
    expect(matched).toHaveLength(1);
    expect(planned).toHaveLength(0);
  });

  it("ne fusionne pas deux épreuves de lettres différentes", () => {
    const infoB = candidate({
      school: "xens",
      year: 2024,
      label: "Informatique B",
      fileUrl: "https://example.test/info-b.pdf",
    });
    const row = {
      id: "x-ens-2024-info-a",
      school: "X/ENS",
      year: 2024,
      track: "MP",
      subject: "Informatique",
      title: "Épreuve d’informatique A",
      pdf_url: null,
      content: null,
    };
    const { matched, planned } = allocateIds([infoB], [row]);
    expect(matched).toHaveLength(0);
    expect(planned).toHaveLength(1);
  });
});

describe("parseYearFilter", () => {
  it("gère les années simples et les plages", () => {
    const filter = parseYearFilter("2014,2022-2024");
    expect(filter(2014)).toBe(true);
    expect(filter(2015)).toBe(false);
    expect(filter(2023)).toBe(true);
    expect(filter(2025)).toBe(false);
  });
});

describe("naturalKey", () => {
  it("normalise accents, casse et ponctuation", () => {
    expect(keyText("Épreuve d’informatique — Option MP")).toBe("epreuve d informatique option mp");
    expect(naturalKey(candidate())).toBe(naturalKey(candidate()));
  });
});
