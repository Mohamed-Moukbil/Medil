"use server";

import { getCourses, getExercises, getPapers, getThreads, searchContent } from "@/lib/content/public";
import { STATIC_SEARCH_COUNTS } from "@/lib/content/search-index";

export async function searchAction(query: string) {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  return searchContent(trimmed);
}

export async function getSearchMeta() {
  const [courses, exercises, papers, threads] = await Promise.all([
    getCourses(),
    getExercises(),
    getPapers(),
    getThreads(),
  ]);
  return {
    courses: courses.length,
    exercises: exercises.length,
    papers: papers.length,
    threads: threads.length,
    chapters: STATIC_SEARCH_COUNTS.chapter,
    books: STATIC_SEARCH_COUNTS.book,
    resources: STATIC_SEARCH_COUNTS.resource,
    problems: STATIC_SEARCH_COUNTS.problem,
    concours: STATIC_SEARCH_COUNTS.concours,
    ecoles: STATIC_SEARCH_COUNTS.ecole,
  };
}
