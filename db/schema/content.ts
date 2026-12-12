import { sql } from "drizzle-orm";
import { check, index, integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { LEVELS, SUBJECTS } from "../../lib/content/taxonomy";
import type { CourseExercise, CourseSection, ExerciseStep, PaperSource } from "../../lib/content/types";
import { user } from "./auth";
import { createdAtColumn, updatedAtColumn, uuidDefault } from "./columns";

const SUBJECT_VALUES = SUBJECTS.map((value) => `'${value}'`).join(", ");
const LEVEL_VALUES = LEVELS.map((value) => `'${value}'`).join(", ");
const CONTENT_STATUS_VALUES = "'draft', 'published', 'archived'";
const JSON_ARRAY_DEFAULT = sql`'[]'`;

/**
 * D1 caps a row at 2 MB. JSON payloads are kept below a safety margin so the
 * remaining columns (and SQLite page overhead) cannot push a row over the
 * hard limit. The import/validation script applies the same budget.
 */
const D1_ROW_BUDGET_BYTES = 1_900_000;
const D1_ROW_BUDGET = sql.raw(String(D1_ROW_BUDGET_BYTES));

export const courses = sqliteTable(
  "courses",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    tag: text("tag"),
    subject: text("subject", { enum: [...SUBJECTS] }).notNull(),
    level: text("level", { enum: [...LEVELS] }).notNull(),
    color: text("color"),
    coverType: text("cover_type"),
    coverEq: text("cover_eq"),
    chaptersCount: integer("chapters_count").notNull().default(0),
    duration: text("duration"),
    students: text("students"),
    rating: real("rating"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    description: text("description"),
    formula: text("formula"),
    objectives: text("objectives", { mode: "json" }).$type<string[]>().notNull().default(JSON_ARRAY_DEFAULT),
    toc: text("toc", { mode: "json" }).$type<string[]>().notNull().default(JSON_ARRAY_DEFAULT),
    sections: text("sections", { mode: "json" }).$type<CourseSection[]>().notNull().default(JSON_ARRAY_DEFAULT),
    exercise: text("exercise", { mode: "json" }).$type<CourseExercise | null>(),
    status: text("status", { enum: ["draft", "published", "archived"] }).notNull().default("published"),
    publishedAt: text("published_at"),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: createdAtColumn(),
    updatedAt: updatedAtColumn(),
  },
  (table) => [
    index("courses_subject_idx").on(table.subject),
    index("courses_level_idx").on(table.level),
    index("courses_status_idx").on(table.status),
    index("courses_featured_idx").on(table.featured).where(sql`${table.featured} = 1`),
    index("courses_created_by_idx").on(table.createdBy),
    check("courses_subject_check", sql`${table.subject} in (${sql.raw(SUBJECT_VALUES)})`),
    check("courses_level_check", sql`${table.level} in (${sql.raw(LEVEL_VALUES)})`),
    check("courses_status_check", sql`${table.status} in (${sql.raw(CONTENT_STATUS_VALUES)})`),
    check("courses_chapters_count_check", sql`${table.chaptersCount} >= 0`),
    check("courses_rating_check", sql`${table.rating} is null or (${table.rating} >= 0 and ${table.rating} <= 5)`),
    check(
      "courses_sections_size_check",
      sql`length(cast(${table.sections} as blob)) < ${D1_ROW_BUDGET}`,
    ),
  ],
);

export const exercises = sqliteTable(
  "exercises",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    subject: text("subject", { enum: [...SUBJECTS] }).notNull(),
    tag: text("tag"),
    source: text("source"),
    level: text("level", { enum: [...LEVELS] }),
    stars: integer("stars").notNull().default(1),
    minutes: integer("minutes"),
    equation: text("equation"),
    teaser: text("teaser"),
    statement: text("statement"),
    hint: text("hint"),
    solution: text("solution", { mode: "json" }).$type<ExerciseStep[]>().notNull().default(JSON_ARRAY_DEFAULT),
    answer: text("answer"),
    solves: integer("solves").notNull().default(0),
    verified: integer("verified", { mode: "boolean" }).notNull().default(false),
    status: text("status", { enum: ["draft", "published", "archived"] }).notNull().default("published"),
    publishedAt: text("published_at"),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: createdAtColumn(),
    updatedAt: updatedAtColumn(),
  },
  (table) => [
    index("exercises_subject_idx").on(table.subject),
    index("exercises_level_idx").on(table.level),
    index("exercises_stars_idx").on(table.stars),
    index("exercises_status_idx").on(table.status),
    index("exercises_created_by_idx").on(table.createdBy),
    check("exercises_subject_check", sql`${table.subject} in (${sql.raw(SUBJECT_VALUES)})`),
    check("exercises_level_check", sql`${table.level} is null or ${table.level} in (${sql.raw(LEVEL_VALUES)})`),
    check("exercises_status_check", sql`${table.status} in (${sql.raw(CONTENT_STATUS_VALUES)})`),
    check("exercises_stars_check", sql`${table.stars} between 1 and 5`),
    check("exercises_minutes_check", sql`${table.minutes} is null or ${table.minutes} >= 0`),
    check("exercises_solves_check", sql`${table.solves} >= 0`),
  ],
);

export const papers = sqliteTable(
  "papers",
  {
    id: text("id").primaryKey(),
    school: text("school", { enum: ["X/ENS", "Mines-Ponts", "Centrale", "CCINP", "e3a"] }).notNull(),
    short: text("short"),
    year: integer("year").notNull(),
    subject: text("subject", { enum: [...SUBJECTS] }).notNull(),
    title: text("title").notNull(),
    track: text("track"),
    duration: text("duration"),
    difficulty: integer("difficulty"),
    parts: text("parts"),
    hot: integer("hot", { mode: "boolean" }).notNull().default(false),
    correction: integer("correction", { mode: "boolean" }).notNull().default(false),
    color: text("color"),
    pdfUrl: text("pdf_url"),
    content: text("content", { mode: "json" }).$type<PaperSource & Record<string, unknown>>(),
    correctionContent: text("correction_content", { mode: "json" }).$type<unknown>(),
    status: text("status", { enum: ["draft", "published", "archived"] }).notNull().default("published"),
    publishedAt: text("published_at"),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: createdAtColumn(),
    updatedAt: updatedAtColumn(),
  },
  (table) => [
    index("papers_school_idx").on(table.school),
    index("papers_subject_idx").on(table.subject),
    index("papers_year_idx").on(table.year),
    index("papers_status_idx").on(table.status),
    index("papers_track_idx").on(table.track),
    index("papers_created_by_idx").on(table.createdBy),
    check("papers_school_check", sql`${table.school} in ('X/ENS', 'Mines-Ponts', 'Centrale', 'CCINP', 'e3a')`),
    check("papers_subject_check", sql`${table.subject} in (${sql.raw(SUBJECT_VALUES)})`),
    check("papers_status_check", sql`${table.status} in (${sql.raw(CONTENT_STATUS_VALUES)})`),
    check("papers_year_check", sql`${table.year} between 1900 and 2100`),
    check(
      "papers_difficulty_check",
      sql`${table.difficulty} is null or ${table.difficulty} between 1 and 5`,
    ),
    check(
      "papers_content_size_check",
      sql`${table.content} is null or length(cast(${table.content} as blob)) < ${D1_ROW_BUDGET}`,
    ),
    check(
      "papers_correction_content_size_check",
      sql`${table.correctionContent} is null or length(cast(${table.correctionContent} as blob)) < ${D1_ROW_BUDGET}`,
    ),
  ],
);

export const dailyChallenges = sqliteTable(
  "daily_challenges",
  {
    id: text("id").primaryKey().default(uuidDefault),
    date: text("date").notNull().unique(),
    exerciseId: text("exercise_id").references(() => exercises.id, { onDelete: "set null" }),
    eyebrow: text("eyebrow"),
    title: text("title").notNull(),
    statement: text("statement"),
    equation: text("equation"),
    participants: integer("participants").notNull().default(0),
    xp: integer("xp").notNull().default(0),
    steps: text("steps", { mode: "json" }).$type<string[]>().notNull().default(JSON_ARRAY_DEFAULT),
    status: text("status", { enum: ["draft", "published", "archived"] }).notNull().default("published"),
    publishedAt: text("published_at"),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: createdAtColumn(),
    updatedAt: updatedAtColumn(),
  },
  (table) => [
    index("daily_challenges_status_idx").on(table.status),
    index("daily_challenges_exercise_idx").on(table.exerciseId),
    index("daily_challenges_created_by_idx").on(table.createdBy),
    check("daily_challenges_status_check", sql`${table.status} in (${sql.raw(CONTENT_STATUS_VALUES)})`),
    check("daily_challenges_participants_check", sql`${table.participants} >= 0`),
    check("daily_challenges_xp_check", sql`${table.xp} >= 0`),
  ],
);
