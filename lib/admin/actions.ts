"use server";

import { z } from "zod";
import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";

import { courses, exercises, forumReplies, forumThreads, papers } from "@/db/schema";
import { requireDb, type Database } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/session";
import { isLevel } from "@/lib/content/taxonomy";
import type { CourseSection, ExerciseStep } from "@/lib/content/types";

const levelSchema = z
  .string()
  .trim()
  .refine(isLevel, { message: "Niveau CPGE inconnu." });

// `papers.track` is free text in the database for backward compatibility. The
// admin select only offers the official spe tracks, but legacy values must
// remain editable.
const trackSchema = z.string().trim().max(30);

type AdminResult =
  | { ok: true; db: Database }
  | { ok: false; error: "auth" | "config" | "forbidden"; message: string };

/**
 * D1 has no row-level security. Every admin action verifies the Better Auth
 * session and the `user.is_admin` flag before touching the database.
 */
async function requireAdmin(): Promise<AdminResult> {
  const user = await getSessionUser();
  if (!user) {
    return { ok: false, error: "auth", message: "Non authentifié." };
  }
  if (!user.isAdmin) {
    return { ok: false, error: "forbidden", message: "Accès refusé." };
  }

  try {
    return { ok: true, db: await requireDb() };
  } catch {
    return { ok: false, error: "config", message: "Base D1 non configurée." };
  }
}

function databaseError(label: string, error: unknown) {
  console.error(`[admin] ${label}:`, error);
  return {
    ok: false as const,
    error: "database" as const,
    message: error instanceof Error ? error.message : "Erreur base de données.",
  };
}

const courseSchema = z.object({
  id: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(200),
  tag: z.string().trim().max(60).optional().or(z.literal("")),
  subject: z.enum(["Maths", "Physique", "Informatique"]),
  level: levelSchema,
  color: z.string().trim().max(30).optional().or(z.literal("")),
  coverType: z.string().trim().max(30).optional().or(z.literal("")),
  coverEq: z.string().trim().max(200).optional().or(z.literal("")),
  chaptersCount: z.coerce.number().int().min(0).default(0),
  duration: z.string().trim().max(30).optional().or(z.literal("")),
  students: z.string().trim().max(30).optional().or(z.literal("")),
  rating: z.coerce.number().min(0).max(5).optional().or(z.nan()),
  featured: z.boolean().optional(),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  formula: z.string().trim().max(200).optional().or(z.literal("")),
  objectives: z.string().trim().optional().or(z.literal("")),
  toc: z.string().trim().optional().or(z.literal("")),
  sections: z.string().trim().optional().or(z.literal("")),
  exercisePrompt: z.string().trim().optional().or(z.literal("")),
  exerciseAnswer: z.string().trim().optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});

export type CourseInput = z.infer<typeof courseSchema>;

export async function upsertCourse(input: unknown) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  const parsed = courseSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: "validation" as const,
      message: "Vérifie les champs du cours.",
      issues: parsed.error.flatten(),
    };
  }

  const v = parsed.data;

  const objectives = v.objectives
    ? v.objectives.split("\n").map((s) => s.trim()).filter(Boolean)
    : [];
  const toc = v.toc ? v.toc.split("\n").map((s) => s.trim()).filter(Boolean) : [];
  let sections: CourseSection[] = [];
  if (v.sections) {
    try {
      sections = JSON.parse(v.sections) as CourseSection[];
    } catch {
      return {
        ok: false as const,
        error: "validation" as const,
        message: "Le JSON des sections est invalide.",
        issues: { fieldErrors: { sections: ["JSON invalide"] } },
      };
    }
  }
  const exercise =
    v.exercisePrompt || v.exerciseAnswer
      ? { prompt: v.exercisePrompt ?? "", answer: v.exerciseAnswer ?? "" }
      : null;

  const row = {
    id: v.id,
    title: v.title,
    tag: v.tag || null,
    subject: v.subject,
    level: v.level,
    color: v.color || null,
    coverType: v.coverType || null,
    coverEq: v.coverEq || null,
    chaptersCount: v.chaptersCount,
    duration: v.duration || null,
    students: v.students || null,
    rating: Number.isNaN(v.rating) ? null : (v.rating ?? null),
    featured: v.featured ?? false,
    description: v.description || null,
    formula: v.formula || null,
    objectives,
    toc,
    sections,
    exercise,
    status: v.status,
    publishedAt: v.status === "published" ? new Date().toISOString() : null,
  };

  try {
    await auth.db
      .insert(courses)
      .values(row)
      .onConflictDoUpdate({ target: courses.id, set: row });
  } catch (error) {
    return databaseError("upsertCourse", error);
  }

  try { revalidatePath("/admin/courses"); } catch {}
  try { revalidatePath("/cours"); } catch {}
  try { revalidatePath(`/cours/${v.id}`); } catch {}
  try { updateTag("courses"); } catch {}
  return { ok: true as const };
}

export async function deleteCourse(id: string) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.delete(courses).where(eq(courses.id, id));
  } catch (error) {
    return databaseError("deleteCourse", error);
  }

  try { revalidatePath("/admin/courses"); } catch {}
  try { revalidatePath("/cours"); } catch {}
  try { updateTag("courses"); } catch {}
  return { ok: true as const };
}

export async function toggleCourseStatus(id: string, status: "draft" | "published" | "archived") {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db
      .update(courses)
      .set({ status, publishedAt: status === "published" ? new Date().toISOString() : null })
      .where(eq(courses.id, id));
  } catch (error) {
    return databaseError("toggleCourseStatus", error);
  }

  try { revalidatePath("/admin/courses"); } catch {}
  try { revalidatePath("/cours"); } catch {}
  try { updateTag("courses"); } catch {}
  return { ok: true as const };
}

// ---------------------------------------------------------------------------
// Exercises
// ---------------------------------------------------------------------------

const exerciseSchema = z.object({
  id: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(200),
  subject: z.enum(["Maths", "Physique", "Informatique"]),
  tag: z.string().trim().max(60).optional().or(z.literal("")),
  source: z.string().trim().max(120).optional().or(z.literal("")),
  level: levelSchema.optional().or(z.literal("")),
  stars: z.coerce.number().int().min(1).max(5).default(1),
  minutes: z.coerce.number().int().min(0).optional().or(z.nan()),
  equation: z.string().trim().max(300).optional().or(z.literal("")),
  teaser: z.string().trim().max(300).optional().or(z.literal("")),
  statement: z.string().trim().optional().or(z.literal("")),
  hint: z.string().trim().optional().or(z.literal("")),
  solution: z.string().trim().optional().or(z.literal("")),
  answer: z.string().trim().optional().or(z.literal("")),
  solves: z.coerce.number().int().min(0).default(0),
  verified: z.boolean().optional(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});

export async function upsertExercise(input: unknown) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  const parsed = exerciseSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: "validation" as const,
      message: "Vérifie les champs de l’exercice.",
      issues: parsed.error.flatten(),
    };
  }

  const v = parsed.data;
  let solution: ExerciseStep[] = [];
  if (v.solution) {
    try {
      solution = JSON.parse(v.solution) as ExerciseStep[];
    } catch {
      return {
        ok: false as const,
        error: "validation" as const,
        message: "Le JSON de la correction est invalide.",
        issues: { fieldErrors: { solution: ["JSON invalide"] } },
      };
    }
  }

  const row = {
    id: v.id,
    title: v.title,
    subject: v.subject,
    tag: v.tag || null,
    source: v.source || null,
    level: v.level || null,
    stars: v.stars,
    minutes: Number.isNaN(v.minutes) ? null : (v.minutes ?? null),
    equation: v.equation || null,
    teaser: v.teaser || null,
    statement: v.statement || null,
    hint: v.hint || null,
    solution,
    answer: v.answer || null,
    solves: v.solves,
    verified: v.verified ?? false,
    status: v.status,
    publishedAt: v.status === "published" ? new Date().toISOString() : null,
  };

  try {
    await auth.db
      .insert(exercises)
      .values(row)
      .onConflictDoUpdate({ target: exercises.id, set: row });
  } catch (error) {
    return databaseError("upsertExercise", error);
  }

  try { revalidatePath("/admin/exercises"); } catch {}
  try { revalidatePath("/exercices"); } catch {}
  try { revalidatePath(`/exercices/${v.id}`); } catch {}
  try { updateTag("exercises"); } catch {}
  return { ok: true as const };
}

export async function deleteExercise(id: string) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.delete(exercises).where(eq(exercises.id, id));
  } catch (error) {
    return databaseError("deleteExercise", error);
  }

  try { revalidatePath("/admin/exercises"); } catch {}
  try { revalidatePath("/exercices"); } catch {}
  try { updateTag("exercises"); } catch {}
  return { ok: true as const };
}

export async function toggleExerciseStatus(id: string, status: "draft" | "published" | "archived") {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db
      .update(exercises)
      .set({ status, publishedAt: status === "published" ? new Date().toISOString() : null })
      .where(eq(exercises.id, id));
  } catch (error) {
    return databaseError("toggleExerciseStatus", error);
  }

  try { revalidatePath("/admin/exercises"); } catch {}
  try { revalidatePath("/exercices"); } catch {}
  try { updateTag("exercises"); } catch {}
  return { ok: true as const };
}

// ---------------------------------------------------------------------------
// Papers
// ---------------------------------------------------------------------------

const paperSchema = z.object({
  id: z.string().trim().min(1).max(120),
  school: z.enum(["X/ENS", "Mines-Ponts", "Centrale", "CCINP", "e3a"]),
  short: z.string().trim().max(10).optional().or(z.literal("")),
  year: z.coerce.number().int().min(1900).max(2100),
  subject: z.enum(["Maths", "Physique", "Informatique"]),
  title: z.string().trim().min(1).max(200),
  track: trackSchema.optional().or(z.literal("")),
  duration: z.string().trim().max(30).optional().or(z.literal("")),
  difficulty: z.coerce.number().int().min(1).max(5).optional().or(z.nan()),
  parts: z.string().trim().max(60).optional().or(z.literal("")),
  hot: z.boolean().optional(),
  correction: z.boolean().optional(),
  color: z.string().trim().max(30).optional().or(z.literal("")),
  pdfUrl: z.string().trim().max(500).optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});

export async function upsertPaper(input: unknown) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  const parsed = paperSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: "validation" as const,
      message: "Vérifie les champs du sujet.",
      issues: parsed.error.flatten(),
    };
  }

  const v = parsed.data;
  const row = {
    id: v.id,
    school: v.school,
    short: v.short || null,
    year: v.year,
    subject: v.subject,
    title: v.title,
    track: v.track || null,
    duration: v.duration || null,
    difficulty: Number.isNaN(v.difficulty) ? null : (v.difficulty ?? null),
    parts: v.parts || null,
    hot: v.hot ?? false,
    correction: v.correction ?? false,
    color: v.color || null,
    pdfUrl: v.pdfUrl || null,
    status: v.status,
    publishedAt: v.status === "published" ? new Date().toISOString() : null,
  };

  try {
    await auth.db
      .insert(papers)
      .values(row)
      .onConflictDoUpdate({ target: papers.id, set: row });
  } catch (error) {
    return databaseError("upsertPaper", error);
  }

  try { revalidatePath("/admin/papers"); } catch {}
  try { revalidatePath("/concours"); } catch {}
  try { revalidatePath(`/concours/${v.id}`); } catch {}
  try { updateTag("papers"); } catch {}
  return { ok: true as const };
}

export async function deletePaper(id: string) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.delete(papers).where(eq(papers.id, id));
  } catch (error) {
    return databaseError("deletePaper", error);
  }

  try { revalidatePath("/admin/papers"); } catch {}
  try { revalidatePath("/concours"); } catch {}
  try { updateTag("papers"); } catch {}
  return { ok: true as const };
}

export async function togglePaperStatus(id: string, status: "draft" | "published" | "archived") {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db
      .update(papers)
      .set({ status, publishedAt: status === "published" ? new Date().toISOString() : null })
      .where(eq(papers.id, id));
  } catch (error) {
    return databaseError("togglePaperStatus", error);
  }

  try { revalidatePath("/admin/papers"); } catch {}
  try { revalidatePath("/concours"); } catch {}
  try { updateTag("papers"); } catch {}
  return { ok: true as const };
}

// ---------------------------------------------------------------------------
// Forum moderation
// ---------------------------------------------------------------------------

export async function setThreadStatus(id: string, status: "published" | "hidden" | "deleted") {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.update(forumThreads).set({ status }).where(eq(forumThreads.id, id));
  } catch (error) {
    return databaseError("setThreadStatus", error);
  }

  try { revalidatePath("/admin/forum"); } catch {}
  try { revalidatePath("/forum"); } catch {}
  try { updateTag("forum"); } catch {}
  return { ok: true as const };
}

export async function deleteThread(id: string) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.delete(forumThreads).where(eq(forumThreads.id, id));
  } catch (error) {
    return databaseError("deleteThread", error);
  }

  try { revalidatePath("/admin/forum"); } catch {}
  try { revalidatePath("/forum"); } catch {}
  try { updateTag("forum"); } catch {}
  return { ok: true as const };
}

export async function setReplyStatus(id: string, status: "published" | "hidden" | "deleted") {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.update(forumReplies).set({ status }).where(eq(forumReplies.id, id));
  } catch (error) {
    return databaseError("setReplyStatus", error);
  }

  try { revalidatePath("/admin/forum"); } catch {}
  try { revalidatePath("/forum"); } catch {}
  try { updateTag("forum"); } catch {}
  return { ok: true as const };
}

export async function deleteReply(id: string) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth;

  try {
    await auth.db.delete(forumReplies).where(eq(forumReplies.id, id));
  } catch (error) {
    return databaseError("deleteReply", error);
  }

  try { revalidatePath("/admin/forum"); } catch {}
  try { revalidatePath("/forum"); } catch {}
  try { updateTag("forum"); } catch {}
  return { ok: true as const };
}
