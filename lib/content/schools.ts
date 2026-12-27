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

/**
 * Versions monochromes (formes noires sur fond transparent) des logos
 * officiels, utilisées pour les bandeaux et décors où les couleurs
 * concurrenceraient le contenu.
 */
export const PAPER_SCHOOL_MONO_LOGO: Record<PaperSchool, string> = {
  "X/ENS": "/logos/mono/x-ens.png",
  "Mines-Ponts": "/logos/mono/mines-ponts.png",
  Centrale: "/logos/mono/centrale.png",
  CCINP: "/logos/mono/ccinp.png",
  e3a: "/logos/mono/e3a.png",
};

export function getPaperSchoolMonoLogo(school: string): string | null {
  return school in PAPER_SCHOOL_MONO_LOGO
    ? PAPER_SCHOOL_MONO_LOGO[school as PaperSchool]
    : null;
}
