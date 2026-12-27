import { describe, expect, it } from "vitest";
import {
  EMPTY_RESOURCE_FILTERS,
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_IDS,
  RESOURCE_LEVELS,
  RESOURCE_SUBJECTS,
  computeResourceFacetCounts,
  countActiveResourceFilters,
  matchesResourceFilterItem,
  parseResourceFilters,
  resourceFilterHref,
} from "./resource-filter-state";
import {
  RESOURCES,
  RESOURCE_COUNT,
  countResourcesByCategory,
  getFilteredResources,
  getResourceFilterItems,
  groupResourcesByCategory,
  toResourceFilterItem,
} from "./resource-library";

describe("catalogue de ressources", () => {
  it("contient des ressources dans chaque rayon, dont Liens utiles", () => {
    expect(RESOURCES).toHaveLength(RESOURCE_COUNT);
    expect(RESOURCE_COUNT).toBeGreaterThan(20);

    for (const category of RESOURCE_CATEGORIES) {
      expect(
        RESOURCES.some((resource) => resource.category === category.id),
        `le rayon ${category.id} doit contenir au moins une ressource`,
      ).toBe(true);
    }
    expect(RESOURCE_CATEGORIES.find((category) => category.id === "liens")?.label).toBe(
      "Liens utiles",
    );
  });

  it("couvre chaque matière et chaque filière, y compris les croisements", () => {
    for (const subject of RESOURCE_SUBJECTS) {
      for (const level of RESOURCE_LEVELS) {
        const matching = RESOURCES.filter(
          (resource) => resource.subjects.includes(subject) && resource.levels.includes(level),
        );
        expect(
          matching.length,
          `aucune ressource pour ${subject} · ${level}`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it("ne contient que des entrées valides et des URL uniques", () => {
    const ids = new Set<string>();
    const urls = new Set<string>();

    for (const resource of RESOURCES) {
      expect(resource.id).toMatch(/^[a-z0-9-]+$/);
      expect(ids.has(resource.id), `id dupliqué : ${resource.id}`).toBe(false);
      ids.add(resource.id);

      expect(resource.url, resource.id).toMatch(/^https?:\/\//);
      expect(urls.has(resource.url), `URL dupliquée : ${resource.url}`).toBe(false);
      urls.add(resource.url);

      expect(RESOURCE_CATEGORY_IDS).toContain(resource.category);
      expect(resource.subjects.length).toBeGreaterThan(0);
      expect(resource.levels.length).toBeGreaterThan(0);
      expect(resource.title.trim().length).toBeGreaterThan(0);
      expect(resource.description.trim().length).toBeGreaterThan(0);
      expect(resource.domain.trim().length).toBeGreaterThan(0);
    }
  });

  it("compte et regroupe les rayons dans l’ordre officiel", () => {
    const counts = countResourcesByCategory();
    expect(counts.map((entry) => entry.category.id)).toEqual([...RESOURCE_CATEGORY_IDS]);
    expect(counts.reduce((total, entry) => total + entry.count, 0)).toBe(RESOURCE_COUNT);

    const groups = groupResourcesByCategory(RESOURCES);
    expect(groups.map((group) => group.category.id)).toEqual([...RESOURCE_CATEGORY_IDS]);
    expect(groups.flatMap((group) => group.resources)).toHaveLength(RESOURCE_COUNT);
  });

  it("range les cours de Louis-le-Grand et d’Henri-IV dans les fiches", () => {
    const llg = RESOURCES.find((resource) => resource.id === "louis-le-grand-cours");
    const h4 = RESOURCES.find((resource) => resource.id === "henri-iv-cours");

    expect(llg).toMatchObject({
      category: "fiches",
      subjects: ["Maths"],
      levels: ["MP2I"],
      url: "http://alain.troesch.free.fr/2023/",
      domain: "alain.troesch.free.fr",
    });
    expect(h4).toMatchObject({
      category: "fiches",
      subjects: ["Maths"],
      levels: ["MPSI", "MP2I"],
      url: "https://christophebertault.fr/cours-et-exercices/",
      domain: "christophebertault.fr",
    });
  });

  it("référence les principales pages vérifiées de CPGE Paradise", () => {
    const paradise = RESOURCES.filter((resource) => resource.domain === "cpge-paradise.com");
    const ids = new Set(paradise.map((resource) => resource.id));

    for (const id of [
      "cpge-paradise",
      "cpge-paradise-mpsi2",
      "cpge-paradise-mp4-maths",
      "cpge-paradise-mp4-physique",
      "cpge-paradise-maths-book",
      "cpge-paradise-physique-hx2",
      "cpge-paradise-info-specialite",
      "cpge-paradise-ipt",
      "cpge-paradise-resumes",
      "cpge-paradise-omar-bennouna",
      "cpge-paradise-conseils",
      "cpge-paradise-tipe",
      "cpge-paradise-tipe-exemples",
      "cpge-paradise-concours",
    ]) {
      expect(ids.has(id), `ressource CPGE Paradise manquante : ${id}`).toBe(true);
    }

    expect(new Set(paradise.map((resource) => resource.url)).size).toBe(paradise.length);
    expect(paradise.every((resource) => resource.url.startsWith("https://cpge-paradise.com/"))).toBe(
      true,
    );
  });
});

describe("filtres de ressources", () => {
  it("parse et sérialise les filtres dans un ordre stable", () => {
    const filters = parseResourceFilters({
      category: "liens,fiches",
      subject: "Informatique,Maths",
      level: "PSI*,MP,MPSI*",
    });

    expect(filters).toEqual({
      categories: ["fiches", "liens"],
      subjects: ["Maths", "Informatique"],
      levels: ["MPSI", "MP", "PSI"],
      q: "",
    });
    expect(resourceFilterHref(filters)).toBe(
      "/ressources?category=fiches%2Cliens&subject=Maths%2CInformatique&level=MPSI%2CMP%2CPSI",
    );
    expect(resourceFilterHref(EMPTY_RESOURCE_FILTERS)).toBe("/ressources");
    expect(parseResourceFilters({})).toEqual(EMPTY_RESOURCE_FILTERS);
  });

  it("ignore les valeurs inconnues et replie les classes étoile", () => {
    expect(
      parseResourceFilters({
        category: "inconnu,fiches",
        subject: "Physique,Biologie",
        level: "MP*,PCSI*",
      }),
    ).toEqual({
      categories: ["fiches"],
      subjects: ["Physique"],
      levels: ["PCSI", "MP"],
      q: "",
    });
  });

  it("combine les valeurs d’une facette avec OU et les facettes avec ET", () => {
    expect(getFilteredResources(EMPTY_RESOURCE_FILTERS)).toHaveLength(RESOURCE_COUNT);

    const liens = getFilteredResources({
      categories: ["liens"],
      subjects: [],
      levels: [],
      q: "",
    });
    expect(liens.length).toBeGreaterThan(0);
    expect(liens.every((resource) => resource.category === "liens")).toBe(true);

    const mathsOrInfo = getFilteredResources({
      categories: [],
      subjects: ["Maths", "Informatique"],
      levels: [],
      q: "",
    });
    expect(mathsOrInfo.length).toBeGreaterThan(liens.length);
    expect(
      mathsOrInfo.every(
        (resource) =>
          resource.subjects.includes("Maths") || resource.subjects.includes("Informatique"),
      ),
    ).toBe(true);

    const infoMpsi = getFilteredResources({
      categories: ["fiches", "outils"],
      subjects: ["Informatique"],
      levels: ["MPSI"],
      q: "",
    });
    expect(infoMpsi.length).toBeGreaterThan(0);
    expect(
      infoMpsi.every(
        (resource) =>
          ["fiches", "outils"].includes(resource.category) &&
          resource.subjects.includes("Informatique") &&
          resource.levels.includes("MPSI"),
      ),
    ).toBe(true);

    expect(
      matchesResourceFilterItem(toResourceFilterItem(RESOURCES[0]), {
        categories: ["liens"],
        subjects: [],
        levels: [],
        q: "",
      }),
    ).toBe(false);

    const searched = getFilteredResources({ ...EMPTY_RESOURCE_FILTERS, q: "bibmath" });
    expect(searched.length).toBeGreaterThan(0);
    expect(searched.length).toBeLessThan(RESOURCE_COUNT);
    expect(getFilteredResources({ ...EMPTY_RESOURCE_FILTERS, q: "terme-introuvable-xyz" })).toEqual([]);
  });

  it("calcule les facettes en retirant la facette comptée", () => {
    const items = getResourceFilterItems();
    const filters = {
      categories: ["liens" as const],
      subjects: ["Maths" as const],
      levels: [],
      q: "",
    };
    const counts = computeResourceFacetCounts(items, filters);

    expect(counts.totals.categories).toBe(
      RESOURCES.filter((resource) => resource.subjects.includes("Maths")).length,
    );
    expect(counts.totals.subjects).toBe(
      RESOURCES.filter((resource) => resource.category === "liens").length,
    );
    expect(counts.totals.levels).toBe(
      RESOURCES.filter(
        (resource) => resource.category === "liens" && resource.subjects.includes("Maths"),
      ).length,
    );
    expect(counts.byCategory.map((entry) => entry.category)).toEqual([
      ...RESOURCE_CATEGORY_IDS,
    ]);
    expect(counts.bySubject.map((entry) => entry.subject)).toEqual([...RESOURCE_SUBJECTS]);
    expect(counts.byLevel.map((entry) => entry.level)).toEqual([...RESOURCE_LEVELS]);
  });

  it("compte les filtres actifs sans doublon", () => {
    expect(countActiveResourceFilters(EMPTY_RESOURCE_FILTERS)).toBe(0);
    expect(
      countActiveResourceFilters({
        categories: ["liens", "liens"],
        subjects: ["Maths"],
        levels: ["MPSI", "MP", "MPSI"],
        q: "",
      }),
    ).toBe(4);
  });
});
