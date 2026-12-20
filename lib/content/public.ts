import "server-only";

import { unstable_cache } from "next/cache";
import {
  and,
  asc,
  count,
  desc,
  eq,
  getTableColumns,
  gte,
  lte,
  sql,
} from "drizzle-orm";

import {
  courses as coursesTable,
  dailyChallenges,
  exercises as exercisesTable,
  forumReplies,
  forumThreads,
  papers as papersTable,
} from "@/db/schema";
import { getDb } from "@/lib/db";
import { scoreSearchMatch } from "@/lib/search/match";
import { toFts5Query } from "@/lib/search/normalize";
import { getLocalEditorial } from "./local";
import { searchStaticContent } from "./search-index";
import {
  mapCourseRow,
  mapDailyRow,
  mapExerciseRow,
  mapLocalCourse,
  mapLocalDaily,
  mapLocalExercise,
  mapLocalPaper,
  mapLocalReplies,
  mapLocalThread,
  mapPaperRow,
  mapReplyRow,
  mapThreadDb,
  toSnakeRecord,
} from "./mappers";
import type {
  Course,
  CourseRow,
  DailyChallenge,
  DailyChallengeRow,
  Exercise,
  ExerciseRow,
  ForumCategory,
  ForumReply,
  ForumReplyRow,
  ForumThread,
  Level,
  Paper,
  PaperRow,
  SearchResult,
  SiteStats,
  Subject,
} from "./types";

const CACHE_SECONDS = 300;

function logQueryError(label: string, error: unknown) {
  console.error(`[medil] ${label}:`, error);
}

function mapCourse(row: typeof coursesTable.$inferSelect): Course {
  return mapCourseRow(toSnakeRecord(row) as unknown as CourseRow);
}

function mapExercise(row: typeof exercisesTable.$inferSelect): Exercise {
  return mapExerciseRow(toSnakeRecord(row) as unknown as ExerciseRow);
}

function mapPaper(row: typeof papersTable.$inferSelect): Paper {
  return mapPaperRow(toSnakeRecord(row) as unknown as PaperRow);
}

function mapDaily(row: typeof dailyChallenges.$inferSelect): DailyChallenge {
  return mapDailyRow(toSnakeRecord(row) as unknown as DailyChallengeRow);
}

function mapReply(row: typeof forumReplies.$inferSelect): ForumReply {
  return mapReplyRow(toSnakeRecord(row) as unknown as ForumReplyRow);
}

function mapThread(row: typeof forumThreads.$inferSelect, replyCount: number): ForumThread {
  return mapThreadDb(row as unknown as Record<string, unknown>, replyCount);
}

/* -------------------------------------------------------------------------- */
/* Courses                                                                    */
/* -------------------------------------------------------------------------- */

export type CourseFilters = {
  subject?: Subject;
  level?: Level;
  featured?: boolean;
};

async function fetchCourses(filters: CourseFilters = {}): Promise<Course[]> {
  const local = await getLocalEditorial();
  if (local) {
    return local.courses
      .map(mapLocalCourse)
      .filter((course) => !filters.subject || course.subject === filters.subject)
      .filter((course) => !filters.level || course.level === filters.level)
      .filter((course) => filters.featured === undefined || course.featured === filters.featured)
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.title.localeCompare(b.title, "fr");
      });
  }

  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(coursesTable.status, "published")];
  if (filters.subject) conditions.push(eq(coursesTable.subject, filters.subject));
  if (filters.level) conditions.push(eq(coursesTable.level, filters.level));
  if (filters.featured !== undefined) {
    conditions.push(eq(coursesTable.featured, filters.featured));
  }

  try {
    const rows = await db
      .select()
      .from(coursesTable)
      .where(and(...conditions))
      .orderBy(desc(coursesTable.featured), asc(coursesTable.title));
    return rows.map(mapCourse);
  } catch (error) {
    logQueryError("courses", error);
    return [];
  }
}

export const getCourses = unstable_cache(fetchCourses, ["courses"], {
  tags: ["courses"],
  revalidate: CACHE_SECONDS,
});

async function fetchCourse(id: string): Promise<Course | null> {
  const local = await getLocalEditorial();
  if (local) {
    const match = local.courses.find((course) => course.id === id);
    return match ? mapLocalCourse(match) : null;
  }

  const db = await getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select()
      .from(coursesTable)
      .where(and(eq(coursesTable.id, id), eq(coursesTable.status, "published")))
      .limit(1);
    return rows[0] ? mapCourse(rows[0]) : null;
  } catch (error) {
    logQueryError(`course ${id}`, error);
    return null;
  }
}

export const getCourse = unstable_cache(fetchCourse, ["course"], {
  tags: ["courses"],
  revalidate: CACHE_SECONDS,
});

/* -------------------------------------------------------------------------- */
/* Exercises                                                                  */
/* -------------------------------------------------------------------------- */

export type ExerciseFilters = {
  subject?: Subject;
  level?: Level;
  minStars?: number;
};

async function fetchExercises(filters: ExerciseFilters = {}): Promise<Exercise[]> {
  const local = await getLocalEditorial();
  if (local) {
    return local.exercises
      .map(mapLocalExercise)
      .filter((exercise) => !filters.subject || exercise.subject === filters.subject)
      .filter((exercise) => !filters.level || exercise.level === filters.level)
      .filter((exercise) => filters.minStars === undefined || exercise.stars >= filters.minStars)
      .sort((a, b) => b.stars - a.stars || a.title.localeCompare(b.title, "fr"));
  }

  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(exercisesTable.status, "published")];
  if (filters.subject) conditions.push(eq(exercisesTable.subject, filters.subject));
  if (filters.level) conditions.push(eq(exercisesTable.level, filters.level));
  if (filters.minStars !== undefined) {
    conditions.push(gte(exercisesTable.stars, filters.minStars));
  }

  try {
    const rows = await db
      .select()
      .from(exercisesTable)
      .where(and(...conditions))
      .orderBy(desc(exercisesTable.stars), asc(exercisesTable.title));
    return rows.map(mapExercise);
  } catch (error) {
    logQueryError("exercises", error);
    return [];
  }
}

export const getExercises = unstable_cache(fetchExercises, ["exercises"], {
  tags: ["exercises"],
  revalidate: CACHE_SECONDS,
});

async function fetchExercise(id: string): Promise<Exercise | null> {
  const local = await getLocalEditorial();
  if (local) {
    const match = local.exercises.find((exercise) => exercise.id === id);
    return match ? mapLocalExercise(match) : null;
  }

  const db = await getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select()
      .from(exercisesTable)
      .where(and(eq(exercisesTable.id, id), eq(exercisesTable.status, "published")))
      .limit(1);
    return rows[0] ? mapExercise(rows[0]) : null;
  } catch (error) {
    logQueryError(`exercise ${id}`, error);
    return null;
  }
}

export const getExercise = unstable_cache(fetchExercise, ["exercise"], {
  tags: ["exercises"],
  revalidate: CACHE_SECONDS,
});

/* -------------------------------------------------------------------------- */
/* Papers                                                                     */
/* -------------------------------------------------------------------------- */

export type PaperFilters = {
  school?: string;
  subject?: Subject;
  year?: number;
  track?: string;
};

type PaperSchool = typeof papersTable.$inferSelect["school"];

async function fetchPapers(filters: PaperFilters = {}): Promise<Paper[]> {
  const local = await getLocalEditorial();
  if (local) {
    return local.papers
      .map(mapLocalPaper)
      .filter((paper) => !filters.school || paper.school === filters.school)
      .filter((paper) => !filters.subject || paper.subject === filters.subject)
      .filter((paper) => !filters.year || paper.year === filters.year)
      .filter((paper) => !filters.track || paper.track === filters.track)
      .sort((a, b) => b.year - a.year || a.school.localeCompare(b.school, "fr"));
  }

  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(papersTable.status, "published")];
  if (filters.school) conditions.push(eq(papersTable.school, filters.school as PaperSchool));
  if (filters.subject) conditions.push(eq(papersTable.subject, filters.subject));
  if (filters.year) conditions.push(eq(papersTable.year, filters.year));
  if (filters.track) conditions.push(eq(papersTable.track, filters.track));

  try {
    const rows = await db
      .select()
      .from(papersTable)
      .where(and(...conditions))
      .orderBy(desc(papersTable.year), asc(papersTable.school));
    return rows.map(mapPaper);
  } catch (error) {
    logQueryError("papers", error);
    return [];
  }
}

export const getPapers = unstable_cache(fetchPapers, ["papers"], {
  tags: ["papers"],
  revalidate: CACHE_SECONDS,
});

async function fetchPaper(id: string): Promise<Paper | null> {
  const local = await getLocalEditorial();
  if (local) {
    const match = local.papers.find((paper) => paper.id === id);
    return match ? mapLocalPaper(match) : null;
  }

  const db = await getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select()
      .from(papersTable)
      .where(and(eq(papersTable.id, id), eq(papersTable.status, "published")))
      .limit(1);
    return rows[0] ? mapPaper(rows[0]) : null;
  } catch (error) {
    logQueryError(`paper ${id}`, error);
    return null;
  }
}

export const getPaper = unstable_cache(fetchPaper, ["paper"], {
  tags: ["papers"],
  revalidate: CACHE_SECONDS,
});

/* -------------------------------------------------------------------------- */
/* Daily challenge                                                            */
/* -------------------------------------------------------------------------- */

function todayInParis(): string {
  const parts = new Intl.DateTimeFormat("fr-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

async function fetchDailyChallenge(): Promise<DailyChallenge | null> {
  const local = await getLocalEditorial();
  if (local) return mapLocalDaily(local.dailyChallenge);

  const db = await getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select()
      .from(dailyChallenges)
      .where(
        and(
          eq(dailyChallenges.status, "published"),
          lte(dailyChallenges.date, todayInParis()),
        ),
      )
      .orderBy(desc(dailyChallenges.date))
      .limit(1);
    return rows[0] ? mapDaily(rows[0]) : null;
  } catch (error) {
    logQueryError("daily challenge", error);
    return null;
  }
}

export const getDailyChallenge = unstable_cache(fetchDailyChallenge, ["daily-challenge"], {
  tags: ["daily"],
  revalidate: 60,
});

/* -------------------------------------------------------------------------- */
/* Forum                                                                      */
/* -------------------------------------------------------------------------- */

export type ThreadFilters = {
  category?: ForumCategory;
  limit?: number;
};

async function fetchThreads(filters: ThreadFilters = {}): Promise<ForumThread[]> {
  const local = await getLocalEditorial();
  if (local) {
    const threads = local.threads
      .map(mapLocalThread)
      .filter((thread) => !filters.category || thread.category === filters.category)
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });

    return typeof filters.limit === "number" ? threads.slice(0, filters.limit) : threads;
  }

  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(forumThreads.status, "published")];
  if (filters.category) conditions.push(eq(forumThreads.category, filters.category));

  try {
    const query = db
      .select({
        ...getTableColumns(forumThreads),
        replyCount: count(forumReplies.id),
      })
      .from(forumThreads)
      .leftJoin(
        forumReplies,
        and(
          eq(forumReplies.threadId, forumThreads.id),
          eq(forumReplies.status, "published"),
        ),
      )
      .where(and(...conditions))
      .groupBy(forumThreads.id)
      .orderBy(desc(forumThreads.pinned), desc(forumThreads.createdAt));

    const rows = typeof filters.limit === "number" ? await query.limit(filters.limit) : await query;
    return rows.map((row) => mapThread(row, row.replyCount));
  } catch (error) {
    logQueryError("forum threads", error);
    return [];
  }
}

export const getThreads = unstable_cache(fetchThreads, ["forum-threads"], {
  tags: ["forum"],
  revalidate: CACHE_SECONDS,
});

async function fetchThread(id: string): Promise<ForumThread | null> {
  const local = await getLocalEditorial();
  if (local) {
    const match = local.threads.find((thread) => thread.id === id);
    return match ? mapLocalThread(match) : null;
  }

  const db = await getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select({
        ...getTableColumns(forumThreads),
        replyCount: count(forumReplies.id),
      })
      .from(forumThreads)
      .leftJoin(
        forumReplies,
        and(
          eq(forumReplies.threadId, forumThreads.id),
          eq(forumReplies.status, "published"),
        ),
      )
      .where(and(eq(forumThreads.id, id), eq(forumThreads.status, "published")))
      .groupBy(forumThreads.id)
      .limit(1);

    return rows[0] ? mapThread(rows[0], rows[0].replyCount) : null;
  } catch (error) {
    logQueryError(`thread ${id}`, error);
    return null;
  }
}

export const getThread = unstable_cache(fetchThread, ["forum-thread"], {
  tags: ["forum"],
  revalidate: CACHE_SECONDS,
});

export async function incrementThreadViews(id: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db
      .update(forumThreads)
      .set({ views: sql`${forumThreads.views} + 1` })
      .where(eq(forumThreads.id, id));
  } catch (error) {
    logQueryError(`increment views ${id}`, error);
  }
}

export async function getThreadViews(id: string): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const rows = await db
      .select({ views: forumThreads.views })
      .from(forumThreads)
      .where(eq(forumThreads.id, id))
      .limit(1);
    return rows[0]?.views ?? null;
  } catch (error) {
    logQueryError(`thread views ${id}`, error);
    return null;
  }
}

export async function getThreadViewsMap(): Promise<Map<string, number>> {
  const map = new Map<string, number>();
  const db = await getDb();
  if (!db) return map;

  try {
    const rows = await db.select({ id: forumThreads.id, views: forumThreads.views }).from(forumThreads);
    for (const row of rows) map.set(row.id, row.views ?? 0);
  } catch (error) {
    logQueryError("thread views", error);
  }
  return map;
}

async function fetchReplies(threadId: string): Promise<ForumReply[]> {
  const local = await getLocalEditorial();
  if (local) {
    const match = local.threads.find((thread) => thread.id === threadId);
    return match ? mapLocalReplies(match) : [];
  }

  const db = await getDb();
  if (!db) return [];

  try {
    const rows = await db
      .select()
      .from(forumReplies)
      .where(
        and(eq(forumReplies.threadId, threadId), eq(forumReplies.status, "published")),
      )
      .orderBy(asc(forumReplies.createdAt));
    return rows.map(mapReply);
  } catch (error) {
    logQueryError(`replies ${threadId}`, error);
    return [];
  }
}

export const getReplies = unstable_cache(fetchReplies, ["forum-replies"], {
  tags: ["forum"],
  revalidate: CACHE_SECONDS,
});

/* -------------------------------------------------------------------------- */
/* Search                                                                     */
/* -------------------------------------------------------------------------- */

const SEARCH_LIMIT = 60;

type EditorialSearchRowType = "course" | "exercise" | "paper" | "thread";

type SearchRow = {
  result_type: EditorialSearchRowType;
  result_id: string;
  title: string;
  meta: string | null;
  body: string | null;
  rank: number;
};

function mergeSearchResults(results: SearchResult[]): SearchResult[] {
  const best = new Map<string, SearchResult>();

  for (const result of results) {
    const key = `${result.type}:${result.id}`;
    const existing = best.get(key);
    if (!existing || result.score > existing.score) best.set(key, result);
  }

  return [...best.values()]
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.title.localeCompare(b.title, "fr") ||
        a.type.localeCompare(b.type),
    )
    .slice(0, SEARCH_LIMIT);
}

async function fetchSearchResults(query: string): Promise<SearchResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const staticResults = searchStaticContent(trimmed);
  const local = await getLocalEditorial();
  if (local) {
    const results: SearchResult[] = [...staticResults];

    for (const course of local.courses.map(mapLocalCourse)) {
      const meta = [course.subject, course.level, course.tag].filter(Boolean).join(" · ");
      const score = scoreSearchMatch(
        {
          title: course.title,
          meta,
          body: [
            course.description,
            course.formula,
            course.objectives.join(" "),
            course.toc.join(" "),
            course.sections.map((section) => section.title).join(" "),
          ].join(" "),
        },
        trimmed,
      );
      if (score === null) continue;
      results.push({
        type: "course",
        id: course.id,
        title: course.title,
        meta,
        score,
      });
    }

    for (const exercise of local.exercises.map(mapLocalExercise)) {
      const meta = [exercise.subject, exercise.level, exercise.tag]
        .filter(Boolean)
        .join(" · ");
      const score = scoreSearchMatch(
        {
          title: exercise.title,
          meta,
          body: [
            exercise.teaser,
            exercise.statement,
            exercise.hint,
            exercise.answer,
            exercise.source,
            exercise.subject,
            exercise.level,
            exercise.tag,
          ].join(" "),
        },
        trimmed,
      );
      if (score === null) continue;
      results.push({
        type: "exercise",
        id: exercise.id,
        title: exercise.title,
        meta,
        score,
      });
    }

    for (const paper of local.papers.map(mapLocalPaper)) {
      const meta = [paper.school, paper.subject, paper.track, paper.year]
        .filter(Boolean)
        .join(" · ");
      const score = scoreSearchMatch(
        {
          title: paper.title,
          meta,
          body: [
            paper.school,
            paper.short,
            paper.subject,
            paper.track,
            paper.parts,
            paper.year,
            paper.correction ? "corrigé" : "",
          ].join(" "),
        },
        trimmed,
      );
      if (score === null) continue;
      results.push({
        type: "paper",
        id: paper.id,
        title: paper.title,
        meta,
        score,
      });
    }

    for (const thread of local.threads.map(mapLocalThread)) {
      const meta = [thread.category, thread.authorName].filter(Boolean).join(" · ");
      const score = scoreSearchMatch(
        {
          title: thread.title,
          meta,
          body: [
            thread.excerpt,
            thread.body,
            thread.category,
            thread.tags.join(" "),
            thread.authorName,
          ].join(" "),
        },
        trimmed,
      );
      if (score === null) continue;
      results.push({
        type: "thread",
        id: thread.id,
        title: thread.title,
        meta,
        score,
      });
    }

    return mergeSearchResults(results);
  }

  const db = await getDb();
  if (!db) return mergeSearchResults(staticResults);

  const ftsQuery = toFts5Query(trimmed);
  if (!ftsQuery) return mergeSearchResults(staticResults);

  try {
    const rows = await db.all<SearchRow>(sql`
      SELECT
        result_type,
        result_id,
        title,
        coalesce(meta, '') AS meta,
        coalesce(body, '') AS body,
        bm25(search_content, 0, 0, 5.0, 0, 1.0) AS rank
      FROM search_content
      WHERE search_content MATCH ${ftsQuery}
      ORDER BY rank ASC
      LIMIT 80
    `);

    const results: SearchResult[] = rows.map((row) => {
      const meta = row.meta ?? "";
      const score = scoreSearchMatch(
        { title: row.title, meta, body: row.body ?? "" },
        trimmed,
      );

      return {
        type: row.result_type,
        id: row.result_id,
        title: row.title,
        meta,
        score: score ?? 0.4,
      };
    });

    results.push(...staticResults);
    return mergeSearchResults(results);
  } catch (error) {
    logQueryError("search", error);
    return mergeSearchResults(staticResults);
  }
}

export const searchContent = unstable_cache(fetchSearchResults, ["search"], {
  tags: ["search"],
  revalidate: CACHE_SECONDS,
});

/* -------------------------------------------------------------------------- */
/* Site stats                                                                 */
/* -------------------------------------------------------------------------- */

async function fetchSiteStats(): Promise<SiteStats> {
  const local = await getLocalEditorial();
  if (local) {
    return {
      courses: local.courses.length,
      exercises: local.exercises.length,
      papers: local.papers.length,
      threads: local.threads.length,
      schools: new Set(local.papers.map((paper) => String(paper.school ?? ""))).size,
    };
  }

  const db = await getDb();
  if (!db) {
    return { courses: 0, exercises: 0, papers: 0, threads: 0, schools: 0 };
  }

  try {
    const [coursesCount, exercisesCount, papersCount, threadsCount, schools] = await Promise.all([
      db
        .select({ value: count() })
        .from(coursesTable)
        .where(eq(coursesTable.status, "published")),
      db
        .select({ value: count() })
        .from(exercisesTable)
        .where(eq(exercisesTable.status, "published")),
      db
        .select({ value: count() })
        .from(papersTable)
        .where(eq(papersTable.status, "published")),
      db
        .select({ value: count() })
        .from(forumThreads)
        .where(eq(forumThreads.status, "published")),
      db
        .selectDistinct({ school: papersTable.school })
        .from(papersTable)
        .where(eq(papersTable.status, "published")),
    ]);

    return {
      courses: coursesCount[0]?.value ?? 0,
      exercises: exercisesCount[0]?.value ?? 0,
      papers: papersCount[0]?.value ?? 0,
      threads: threadsCount[0]?.value ?? 0,
      schools: new Set(schools.map((row) => row.school)).size,
    };
  } catch (error) {
    logQueryError("site stats", error);
    return { courses: 0, exercises: 0, papers: 0, threads: 0, schools: 0 };
  }
}

export const getSiteStats = unstable_cache(fetchSiteStats, ["site-stats"], {
  tags: ["courses", "exercises", "papers", "forum"],
  revalidate: CACHE_SECONDS,
});
