import {
  normalizeSearchDocument,
  scoreNormalizedSearchDocument,
  type NormalizedSearchDocument,
} from "@/lib/search/match";
import { BOOKS } from "./book-library";
import { formatBookLevels, getBookKind } from "./book-filter-state";
import { CONCOURS_PAGES } from "./concours-pages";
import { ECOLE_PAGES } from "./ecoles";
import { INFORMATIQUE_MP2I_CHAPTERS, INFORMATIQUE_MP2I_COURSE } from "./informatique-mp2i";
import {
  INFORMATIQUE_MPSI_PCSI_CHAPTERS,
  INFORMATIQUE_MPSI_PCSI_COURSE,
} from "./informatique-mpsi-pcsi";
import { INFORMATIQUE_MP_CHAPTERS } from "./informatique-mp";
import { INFORMATIQUE_PSI_CHAPTERS } from "./informatique-psi";
import { INFORMATIQUE_MPI_CHAPTERS } from "./informatique-mpi";
import { INFORMATIQUE_PC_CHAPTERS } from "./informatique-pc";
import { MATHS_LIBRARY_CHAPTERS } from "./maths-commun-library";
import {
  MATHS_MP_COURSE_PATH,
  MATHS_MP_LIBRARY_CHAPTERS,
} from "./maths-mp-library";
import {
  MATHS_PCSI_COURSE_PATH,
  MATHS_PCSI_LIBRARY_CHAPTERS,
} from "./maths-pcsi-library";
import {
  MATHS_PSI_COURSE_PATH,
  MATHS_PSI_LIBRARY_CHAPTERS,
} from "./maths-psi-library";
import {
  MATHS_MPI_COURSE_PATH,
  MATHS_MPI_LIBRARY_CHAPTERS,
} from "./maths-mpi-library";
import {
  MATHS_PC_COURSE_PATH,
  MATHS_PC_LIBRARY_CHAPTERS,
} from "./maths-pc-library";
import { PHYSIQUE_MP_CHAPTERS } from "./physique-mp";
import { PHYSIQUE_PSI_CHAPTERS } from "./physique-psi";
import { PHYSIQUE_MPI_CHAPTERS } from "./physique-mpi";
import { PHYSIQUE_PC_CHAPTERS } from "./physique-pc";
import {
  PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
  PHYSIQUE_CHIMIE_MP2I_COURSE,
} from "./physique-chimie-mp2i";
import {
  PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
  PHYSIQUE_CHIMIE_MPSI_COURSE,
} from "./physique-chimie-mpsi";
import {
  PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
  PHYSIQUE_CHIMIE_PCSI_COURSE,
} from "./physique-chimie-pcsi";
import { RESOURCES } from "./resource-library";
import { formatLevelLabel, getResourceCategory } from "./resource-filter-state";
import {
  TROESCH_PROBLEMS,
  formatProblemDuration,
} from "./troesch-problems";
import type { SearchResult, SearchResultType } from "./types";
import type { ComputerScienceCourseChapter } from "./informatique-types";
import type { PhysicsCourseChapter } from "./physique-chimie-types";

/**
 * Index de recherche du contenu statique.
 *
 * Les cours, exercices, sujets et discussions éditoriaux vivent en base (D1
 * ou fallback local) et sont cherchés par `lib/content/public.ts`. Tout le
 * reste du site — livres, ressources, problèmes d’Alain Troesch, pages
 * concours et écoles, chapitres de cours — est versionné dans le code : cet
 * index le rend cherchable sans dupliquer ces données en base.
 *
 * Les documents sont normalisés une seule fois au chargement du module, puis
 * comparés avec le même barème que les résultats éditoriaux.
 */

export type StaticSearchResultType = Extract<
  SearchResultType,
  "course" | "chapter" | "book" | "resource" | "problem" | "concours" | "ecole"
>;

type RawStaticSearchEntry = {
  type: StaticSearchResultType;
  id: string;
  title: string;
  meta: string;
  body: string;
};

export type StaticSearchEntry = RawStaticSearchEntry & {
  document: NormalizedSearchDocument;
};

const MATHS_COMMUN_PATH = "/cours/maths-mpsi-mp2i";

function clean(value: string | null | undefined) {
  return value?.replace(/\s+/g, " ").trim() ?? "";
}

function joinText(...parts: Array<string | null | undefined>) {
  return parts.map(clean).filter(Boolean).join(" ");
}

function joinMeta(...parts: Array<string | null | undefined>) {
  return parts.map(clean).filter(Boolean).join(" · ");
}

function courseIdFromPath(path: string) {
  return path.replace(/^\/cours\//, "");
}

function collectBooks(entries: RawStaticSearchEntry[]) {
  for (const book of BOOKS) {
    const kind = getBookKind(book.kind);
    entries.push({
      type: "book",
      id: book.slug,
      title: book.title,
      meta: joinMeta(
        book.author,
        book.subject,
        kind?.shortLabel ?? book.kind,
        formatBookLevels(book.levels),
      ),
      body: joinText(
        book.subtitle,
        book.description,
        book.topics?.join(" "),
        book.provider === "local"
          ? joinText(book.publisher, book.year ? String(book.year) : "", `Livre local ${book.format}`)
          : "CPGEistes Google Drive",
      ),
    });
  }
}

function collectResources(entries: RawStaticSearchEntry[]) {
  for (const resource of RESOURCES) {
    const category = getResourceCategory(resource.category);
    entries.push({
      type: "resource",
      id: resource.id,
      title: resource.title,
      meta: joinMeta(
        category?.label ?? resource.category,
        resource.subjects.join(", "),
        formatLevelLabel(resource.levels),
      ),
      body: joinText(
        resource.description,
        resource.tags.join(" "),
        resource.domain,
        resource.url,
      ),
    });
  }
}

function collectProblems(entries: RawStaticSearchEntry[]) {
  for (const problem of TROESCH_PROBLEMS) {
    entries.push({
      type: "problem",
      id: problem.id,
      title: `Problème ${problem.number} — ${problem.title}`,
      meta: joinMeta(
        problem.theme,
        formatProblemDuration(problem.duration),
        `Difficulté ${problem.difficulty}`,
      ),
      body: joinText(
        problem.pdfTitle,
        problem.pdfTitle !== problem.title ? "Titre du PDF" : "",
        problem.source,
        problem.hasCorrection ? "Corrigé correction" : "",
        `Problème ${problem.number}`,
        "Sélection Alain Troesch MPSI MP2I",
      ),
    });
  }
}

function collectConcoursPages(entries: RawStaticSearchEntry[]) {
  for (const concours of CONCOURS_PAGES) {
    const ecoleNames = concours.ecoles.map(
      (slug) => ECOLE_PAGES.find((ecole) => ecole.slug === slug)?.name ?? slug,
    );
    entries.push({
      type: "concours",
      id: concours.slug,
      title: concours.name,
      meta: joinMeta(concours.school, concours.tagline),
      body: joinText(
        concours.metaTitle,
        concours.metaDescription,
        concours.heroDescription,
        concours.intro.join(" "),
        concours.focus.map((item) => `${item.title} ${item.text}`).join(" "),
        concours.faq.map((item) => `${item.question} ${item.answer}`).join(" "),
        ecoleNames.join(" "),
      ),
    });
  }
}

function collectEcolePages(entries: RawStaticSearchEntry[]) {
  for (const ecole of ECOLE_PAGES) {
    entries.push({
      type: "ecole",
      id: ecole.slug,
      title: ecole.name,
      meta: joinMeta(ecole.concoursName, ecole.city),
      body: joinText(
        ecole.shortName,
        ecole.metaTitle,
        ecole.metaDescription,
        ecole.tagline,
        ecole.heroDescription,
        ecole.intro.join(" "),
        ecole.focus.map((item) => `${item.title} ${item.text}`).join(" "),
      ),
    });
  }
}

function addChapterEntry(
  entries: RawStaticSearchEntry[],
  input: {
    courseSlug: string;
    courseLabel: string;
    chapterId: string;
    title: string;
    number: number | string;
    body: string;
  },
) {
  entries.push({
    type: "chapter",
    id: `${input.courseSlug}/${input.chapterId}`,
    title: input.title,
    meta: joinMeta(input.courseLabel, `Chapitre ${input.number}`),
    body: input.body,
  });
}

function physicsChapterBody(chapter: PhysicsCourseChapter) {
  return joinText(
    chapter.themeTitle,
    chapter.subject,
    chapter.option,
    `Semestre ${chapter.semester}`,
    chapter.objectives.join(" "),
    chapter.sections.map((section) => `${section.kicker} ${section.title}`).join(" "),
  );
}

function addPhysicsChapters(
  entries: RawStaticSearchEntry[],
  chapters: readonly PhysicsCourseChapter[],
  coursePath: string,
  courseLabel: string,
) {
  const courseSlug = courseIdFromPath(coursePath);
  for (const chapter of chapters) {
    addChapterEntry(entries, {
      courseSlug,
      courseLabel,
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.themeTitle, physicsChapterBody(chapter)),
    });
  }
}

function infoChapterBody(chapter: ComputerScienceCourseChapter) {
  return joinText(
    chapter.themeTitle,
    `Semestre ${chapter.semester}`,
    chapter.objectives.join(" "),
    chapter.sections.map((section) => `${section.kicker} ${section.title}`).join(" "),
  );
}

function addInfoChapters(
  entries: RawStaticSearchEntry[],
  chapters: readonly ComputerScienceCourseChapter[],
  coursePath: string,
  courseLabel: string,
) {
  const courseSlug = courseIdFromPath(coursePath);
  for (const chapter of chapters) {
    addChapterEntry(entries, {
      courseSlug,
      courseLabel,
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.themeTitle, infoChapterBody(chapter)),
    });
  }
}

function collectChapters(entries: RawStaticSearchEntry[]) {
  const mathsCommunSlug = courseIdFromPath(MATHS_COMMUN_PATH);
  for (const chapter of MATHS_LIBRARY_CHAPTERS) {
    addChapterEntry(entries, {
      courseSlug: mathsCommunSlug,
      courseLabel: "Maths MPSI / MP2I",
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.subtitle, `Semestre ${chapter.semester}`),
    });
  }

  const mathsPcsiSlug = courseIdFromPath(MATHS_PCSI_COURSE_PATH);
  for (const chapter of MATHS_PCSI_LIBRARY_CHAPTERS) {
    addChapterEntry(entries, {
      courseSlug: mathsPcsiSlug,
      courseLabel: "Maths PCSI",
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.subtitle, `Semestre ${chapter.semester}`),
    });
  }

  const mathsMpSlug = courseIdFromPath(MATHS_MP_COURSE_PATH);
  for (const chapter of MATHS_MP_LIBRARY_CHAPTERS) {
    addChapterEntry(entries, {
      courseSlug: mathsMpSlug,
      courseLabel: "Maths MP",
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.subtitle, `Semestre ${chapter.semester}`),
    });
  }

  const mathsPsiSlug = courseIdFromPath(MATHS_PSI_COURSE_PATH);
  for (const chapter of MATHS_PSI_LIBRARY_CHAPTERS) {
    addChapterEntry(entries, {
      courseSlug: mathsPsiSlug,
      courseLabel: "Maths PSI",
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.subtitle, `Semestre ${chapter.semester}`),
    });
  }

  const mathsMpiSlug = courseIdFromPath(MATHS_MPI_COURSE_PATH);
  for (const chapter of MATHS_MPI_LIBRARY_CHAPTERS) {
    addChapterEntry(entries, {
      courseSlug: mathsMpiSlug,
      courseLabel: "Maths MPI",
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.subtitle, `Semestre ${chapter.semester}`),
    });
  }

  const mathsPcSlug = courseIdFromPath(MATHS_PC_COURSE_PATH);
  for (const chapter of MATHS_PC_LIBRARY_CHAPTERS) {
    addChapterEntry(entries, {
      courseSlug: mathsPcSlug,
      courseLabel: "Maths PC",
      chapterId: chapter.id,
      title: chapter.title,
      number: chapter.number,
      body: joinText(chapter.subtitle, `Semestre ${chapter.semester}`),
    });
  }

  addPhysicsChapters(entries, PHYSIQUE_MP_CHAPTERS, "/cours/physique-mp", "Physique MP");
  addPhysicsChapters(entries, PHYSIQUE_PSI_CHAPTERS, "/cours/physique-psi", "Physique PSI");
  addPhysicsChapters(entries, PHYSIQUE_MPI_CHAPTERS, "/cours/physique-mpi", "Physique MPI");
  addPhysicsChapters(entries, PHYSIQUE_PC_CHAPTERS, "/cours/physique-pc", "Physique PC");

  addPhysicsChapters(
    entries,
    PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
    PHYSIQUE_CHIMIE_MPSI_COURSE.path,
    "Physique-chimie MPSI",
  );
  addPhysicsChapters(
    entries,
    PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
    PHYSIQUE_CHIMIE_PCSI_COURSE.path,
    "Physique-chimie PCSI",
  );
  addPhysicsChapters(
    entries,
    PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
    PHYSIQUE_CHIMIE_MP2I_COURSE.path,
    "Physique-chimie MP2I",
  );
  addInfoChapters(
    entries,
    INFORMATIQUE_MPSI_PCSI_CHAPTERS,
    INFORMATIQUE_MPSI_PCSI_COURSE.path,
    "Informatique MPSI / PCSI",
  );
  addInfoChapters(
    entries,
    INFORMATIQUE_MP2I_CHAPTERS,
    INFORMATIQUE_MP2I_COURSE.path,
    "Informatique MP2I",
  );
  addInfoChapters(entries, INFORMATIQUE_MP_CHAPTERS, "/cours/informatique-mp", "Informatique MP");
  addInfoChapters(
    entries,
    INFORMATIQUE_PSI_CHAPTERS,
    "/cours/informatique-psi",
    "Informatique PSI",
  );
  addInfoChapters(
    entries,
    INFORMATIQUE_MPI_CHAPTERS,
    "/cours/informatique-mpi",
    "Informatique MPI",
  );
  addInfoChapters(entries, INFORMATIQUE_PC_CHAPTERS, "/cours/informatique-pc", "Informatique PC");
}

function buildStaticEntries(): StaticSearchEntry[] {
  const entries: RawStaticSearchEntry[] = [];
  collectBooks(entries);
  collectResources(entries);
  collectProblems(entries);
  collectConcoursPages(entries);
  collectEcolePages(entries);
  collectChapters(entries);

  return entries.map((entry) => ({
    ...entry,
    document: normalizeSearchDocument(entry),
  }));
}

export const STATIC_SEARCH_ENTRIES: readonly StaticSearchEntry[] = buildStaticEntries();

export const STATIC_SEARCH_COUNTS: Record<StaticSearchResultType, number> = STATIC_SEARCH_ENTRIES.reduce(
  (counts, entry) => {
    counts[entry.type] += 1;
    return counts;
  },
  {
    course: 0,
    chapter: 0,
    book: 0,
    resource: 0,
    problem: 0,
    concours: 0,
    ecole: 0,
  } satisfies Record<StaticSearchResultType, number>,
);

/** Cherche dans tout le contenu statique et renvoie les résultats classés. */
export function searchStaticContent(query: string, limit = Number.POSITIVE_INFINITY): SearchResult[] {
  const term = query.trim();
  if (term.length < 2) return [];

  const results: SearchResult[] = [];
  for (const entry of STATIC_SEARCH_ENTRIES) {
    const score = scoreNormalizedSearchDocument(entry.document, term);
    if (score === null) continue;
    results.push({
      type: entry.type,
      id: entry.id,
      title: entry.title,
      meta: entry.meta,
      score,
    });
  }

  results.sort(
    (a, b) =>
      b.score - a.score ||
      a.title.localeCompare(b.title, "fr") ||
      a.type.localeCompare(b.type),
  );

  return Number.isFinite(limit) ? results.slice(0, limit) : results;
}
