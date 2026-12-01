import { describe, expect, it } from "vitest";
import {
  FILIERE_COUNT,
  FILIERE_PATHS,
  isLevel,
  isSpeLevel,
  isStarLevel,
  isSupLevel,
  LEVELS,
  LEVEL_GROUPS,
  levelFiliere,
  PAPER_TRACKS,
  SPE_LEVELS,
  SUP_LEVELS,
} from "./taxonomy";
import fallback from "./fallback.json";

describe("CPGE taxonomy", () => {
  it("covers the three sup pathways and their spe outcomes", () => {
    expect(SUP_LEVELS).toEqual(["MPSI", "MP2I", "PCSI"]);
    expect(SPE_LEVELS).toEqual(["MP", "MP*", "MPI", "MPI*", "PC", "PC*", "PSI", "PSI*"]);
    expect(LEVELS).toHaveLength(SUP_LEVELS.length + SPE_LEVELS.length);
  });

  it("exposes every level in exactly one group", () => {
    const grouped = LEVEL_GROUPS.flatMap((group) => group.levels);
    expect(grouped).toEqual([...LEVELS]);
  });

  it("validates levels without accepting near misses", () => {
    expect(isLevel("MP2I")).toBe(true);
    expect(isLevel("MPI*")).toBe(true);
    expect(isLevel("MPSI*")).toBe(false);
    expect(isLevel("BCPST")).toBe(false);
    expect(isLevel(null)).toBe(false);

    expect(isSupLevel("PCSI")).toBe(true);
    expect(isSpeLevel("PCSI")).toBe(false);
    expect(isSpeLevel("PSI*")).toBe(true);
  });

  it("normalizes star levels to their parent filière", () => {
    expect(levelFiliere("MP*")).toBe("MP");
    expect(levelFiliere("MPI*")).toBe("MPI");
    expect(levelFiliere("MP2I")).toBe("MP2I");
    expect(isStarLevel("PC*")).toBe(true);
    expect(isStarLevel("PC")).toBe(false);
  });

  it("keeps the pathway cards consistent with the level lists", () => {
    for (const path of FILIERE_PATHS) {
      expect(isSupLevel(path.sup)).toBe(true);
      for (const level of path.spe) {
        expect(isSpeLevel(level)).toBe(true);
        expect(levelFiliere(level)).not.toBe("");
      }
    }

    expect(FILIERE_PATHS.map((path) => path.sup)).toEqual(["MPSI", "MP2I", "PCSI"]);
    expect(FILIERE_COUNT).toBe(7);
  });
});

describe("editorial coverage", () => {
  const courseLevels = new Set(fallback.courses.map((course) => course.level));
  const exerciseLevels = new Set(fallback.exercises.map((exercise) => exercise.level));
  const paperTracks = new Set(fallback.papers.map((paper) => paper.track));

  it("keeps every level and track inside the taxonomy", () => {
    for (const level of courseLevels) expect(isLevel(level)).toBe(true);
    for (const level of exerciseLevels) expect(level === null || isLevel(level)).toBe(true);
    for (const track of paperTracks) expect(isSpeLevel(track)).toBe(true);
  });

  it("gives every CPGE level a course and an exercise", () => {
    for (const level of LEVELS) {
      expect([...courseLevels]).toContain(level);
      expect([...exerciseLevels]).toContain(level);
    }
  });

  it("gives every concours track at least one paper", () => {
    for (const track of PAPER_TRACKS) {
      expect([...paperTracks]).toContain(track);
    }
  });
});
