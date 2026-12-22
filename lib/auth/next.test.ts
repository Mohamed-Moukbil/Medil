import { describe, expect, it } from "vitest";

import { safeNextPath } from "./next";

describe("safeNextPath", () => {
  it("defaults empty or external targets to /profil", () => {
    expect(safeNextPath(null)).toBe("/profil");
    expect(safeNextPath("")).toBe("/profil");
    expect(safeNextPath("https://evil.example/profil")).toBe("/profil");
    expect(safeNextPath("//evil.example/profil")).toBe("/profil");
    expect(safeNextPath("/\\evil.example")).toBe("/profil");
  });

  it("avoids bouncing between auth pages", () => {
    expect(safeNextPath("/connexion")).toBe("/profil");
    expect(safeNextPath("/connexion?next=/cours")).toBe("/profil");
    expect(safeNextPath("/inscription")).toBe("/profil");
  });

  it("keeps in-app destinations with query strings and hashes", () => {
    expect(safeNextPath("/profil")).toBe("/profil");
    expect(safeNextPath("/forum?category=Maths#top")).toBe("/forum?category=Maths#top");
  });
});
