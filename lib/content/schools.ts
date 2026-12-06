export const PAPER_SCHOOLS = ["X/ENS", "Mines-Ponts", "Centrale", "CCINP", "e3a"] as const;

export type PaperSchool = (typeof PAPER_SCHOOLS)[number];

export const PAPER_SCHOOL_TONE: Record<PaperSchool, "lime" | "sky" | "peach" | "butter" | "mint"> = {
  "X/ENS": "lime",
  "Mines-Ponts": "sky",
  Centrale: "peach",
  CCINP: "butter",
  e3a: "mint",
};

/** Logos officiels, servis depuis `public/logos`. */
export const PAPER_SCHOOL_LOGO: Record<PaperSchool, string> = {
  "X/ENS": "/logos/x-ens.png",
  "Mines-Ponts": "/logos/mines-ponts.png",
  Centrale: "/logos/centrale.png",
  CCINP: "/logos/ccinp.png",
  e3a: "/logos/e3a.png",
};

export function getPaperSchoolLogo(school: string): string | null {
  return school in PAPER_SCHOOL_LOGO ? PAPER_SCHOOL_LOGO[school as PaperSchool] : null;
}
