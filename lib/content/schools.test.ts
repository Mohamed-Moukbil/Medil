import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PAPER_SCHOOLS, getPaperSchoolLogo, getPaperSchoolMonoLogo } from "./schools";

describe("paper school logos", () => {
  it("maps every concours to an existing local logo", () => {
    for (const school of PAPER_SCHOOLS) {
      const logo = getPaperSchoolLogo(school);
      expect(logo, school).toMatch(/^\/logos\/[a-z0-9-]+\.png$/);
      expect(existsSync(path.join(process.cwd(), "public", logo!)), logo!).toBe(true);
    }
  });

  it("maps every concours to an existing local monochrome logo", () => {
    for (const school of PAPER_SCHOOLS) {
      const logo = getPaperSchoolMonoLogo(school);
      expect(logo, school).toMatch(/^\/logos\/mono\/[a-z0-9-]+\.png$/);
      expect(existsSync(path.join(process.cwd(), "public", logo!)), logo!).toBe(true);
    }
  });

  it("returns null for an unknown school", () => {
    expect(getPaperSchoolLogo("Polytechnique")).toBeNull();
    expect(getPaperSchoolMonoLogo("Polytechnique")).toBeNull();
  });
});
