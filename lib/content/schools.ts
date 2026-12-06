export const PAPER_SCHOOLS = ["X/ENS", "Mines-Ponts", "Centrale", "CCINP", "e3a"] as const;

export type PaperSchool = (typeof PAPER_SCHOOLS)[number];

export const PAPER_SCHOOL_TONE: Record<PaperSchool, "lime" | "sky" | "peach" | "butter" | "mint"> = {
  "X/ENS": "lime",
  "Mines-Ponts": "sky",
  Centrale: "peach",
  CCINP: "butter",
  e3a: "mint",
};
