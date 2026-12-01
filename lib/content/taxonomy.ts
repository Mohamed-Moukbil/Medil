/**
 * MEDIL — CPGE taxonomy.
 *
 * Single source of truth for subjects, levels and filière pathways. The
 * database check constraints in `supabase/migrations/0009_expand_filieres.sql`
 * must stay in sync with `LEVELS` below.
 */

export const SUBJECTS = ["Maths", "Physique", "Informatique"] as const;
export type Subject = (typeof SUBJECTS)[number];

/** First year (sup). */
export const SUP_LEVELS = ["MPSI", "MP2I", "PCSI"] as const;
export type SupLevel = (typeof SUP_LEVELS)[number];

/** Second year (spé), including the classes étoile. */
export const SPE_LEVELS = ["MP", "MP*", "MPI", "MPI*", "PC", "PC*", "PSI", "PSI*"] as const;
export type SpeLevel = (typeof SPE_LEVELS)[number];

export const LEVELS = [...SUP_LEVELS, ...SPE_LEVELS] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_GROUPS = [
  { label: "Sup", levels: SUP_LEVELS },
  { label: "Spé", levels: SPE_LEVELS },
] as const;

/**
 * Concours papers are written for seconde année. The `track` column stays a
 * free text column in Postgres for backward compatibility, but the admin form
 * and the public filter only expose these values.
 */
export const PAPER_TRACKS = SPE_LEVELS;

export type FilierePath = {
  id: string;
  sup: SupLevel;
  spe: readonly SpeLevel[];
  label: string;
  description: string;
};

/**
 * The three entry paths covered by MEDIL. Keep the order: MPSI, MP2I, PCSI.
 */
export const FILIERE_PATHS: readonly FilierePath[] = [
  {
    id: "mpsi",
    sup: "MPSI",
    spe: ["MP", "MP*", "PSI", "PSI*"],
    label: "MPSI → MP / PSI",
    description:
      "La voie historique : maths et physique renforcées, puis MP, MP*, PSI ou PSI* selon ton profil.",
  },
  {
    id: "mp2i",
    sup: "MP2I",
    spe: ["MPI", "MPI*"],
    label: "MP2I → MPI",
    description:
      "Maths, physique et informatique dès la première année, puis MPI ou MPI* pour les concours info.",
  },
  {
    id: "pcsi",
    sup: "PCSI",
    spe: ["PC", "PC*", "PSI", "PSI*"],
    label: "PCSI → PC / PSI",
    description:
      "Physique, chimie et maths : la filière qui ouvre vers PC, PC*, PSI ou PSI* en seconde année.",
  },
];

export const STAR_LEVELS = SPE_LEVELS.filter((level) => level.endsWith("*"));

export function isLevel(value: unknown): value is Level {
  return typeof value === "string" && (LEVELS as readonly string[]).includes(value);
}

export function isSupLevel(value: unknown): value is SupLevel {
  return typeof value === "string" && (SUP_LEVELS as readonly string[]).includes(value);
}

export function isSpeLevel(value: unknown): value is SpeLevel {
  return typeof value === "string" && (SPE_LEVELS as readonly string[]).includes(value);
}

export function isStarLevel(level: Level): boolean {
  return level.endsWith("*");
}

/** "MP*" -> "MP", "MP2I" -> "MP2I". */
export function levelFiliere(level: Level): string {
  return level.replace(/\*$/, "");
}

/** Number of distinct filières (stars included in their parent filière). */
export const FILIERE_COUNT = new Set(LEVELS.map(levelFiliere)).size;
