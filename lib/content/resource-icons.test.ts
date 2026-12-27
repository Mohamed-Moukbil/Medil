import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PRACTICE_SOURCES } from "./practice-types";
import { getResourceIcon, resourceIconSlug } from "./resource-icons";
import { RESOURCES } from "./resource-library";

const publicDir = path.resolve(process.cwd(), "public");

function publicFileExists(publicPath: string) {
  return fs.existsSync(path.join(publicDir, publicPath.replace(/^\//, "")));
}

describe("icônes des ressources et des sources", () => {
  it("normalise les domaines en noms de fichiers locaux", () => {
    expect(resourceIconSlug("bibmath.net")).toBe("bibmath.net");
    expect(resourceIconSlug(" github.com/cpge-itc ")).toBe("github.com-cpge-itc");
    expect(resourceIconSlug("Alain.Troesch.Free.FR")).toBe("alain.troesch.free.fr");
  });

  it("sert une icône locale pour les domaines couverts et retombe sinon", () => {
    expect(getResourceIcon("bibmath.net")).toBe("/resources/icons/bibmath.net.png");
    expect(getResourceIcon("github.com/cpge-itc")).toBe(
      "/resources/icons/github.com-cpge-itc.png",
    );
    expect(getResourceIcon("bourrigan.fr")).toBeNull();
    expect(getResourceIcon("cpgedupuydelome.fr")).toBeNull();
    expect(getResourceIcon("domaine-inconnu.test")).toBeNull();
  });

  it("référence uniquement des fichiers d’icônes existants", () => {
    for (const resource of RESOURCES) {
      const icon = getResourceIcon(resource.domain);
      if (icon) {
        expect(publicFileExists(icon), `icône manquante pour ${resource.domain}`).toBe(true);
      }
    }

    for (const source of PRACTICE_SOURCES) {
      if (source.icon) {
        expect(publicFileExists(source.icon), `icône manquante pour ${source.id}`).toBe(true);
      }
    }

    expect(sourceIcon("medil")).toBe("/brand/medil-bimi.svg");
    expect(sourceIcon("henri-iv")).toBe("/resources/icons/christophebertault.fr.png");
    expect(sourceIcon("cpge-dupuydelome")).toBeNull();
  });
});

function sourceIcon(id: string) {
  return PRACTICE_SOURCES.find((source) => source.id === id)?.icon ?? null;
}
