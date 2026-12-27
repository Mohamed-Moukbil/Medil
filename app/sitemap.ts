import type { MetadataRoute } from "next";
import { getCourses, getExercises, getPapers, getThreads } from "@/lib/content/public";
import { COURSE_FILIERES } from "@/lib/content/course-filieres";
import {
  INFORMATIQUE_MP2I_CHAPTERS,
  INFORMATIQUE_MP2I_COURSE,
  informatiqueMp2iChapterPath,
} from "@/lib/content/informatique-mp2i";
import {
  INFORMATIQUE_MPSI_PCSI_CHAPTERS,
  INFORMATIQUE_MPSI_PCSI_COURSE,
  informatiqueChapterPath,
} from "@/lib/content/informatique-mpsi-pcsi";
import {
  INFORMATIQUE_MP_CHAPTERS,
  INFORMATIQUE_MP_COURSE,
  informatiqueMPChapterPath,
} from "@/lib/content/informatique-mp";
import {
  INFORMATIQUE_PSI_CHAPTERS,
  INFORMATIQUE_PSI_COURSE,
  informatiquePSIChapterPath,
} from "@/lib/content/informatique-psi";
import {
  INFORMATIQUE_MPI_CHAPTERS,
  INFORMATIQUE_MPI_COURSE,
  informatiqueMPIChapterPath,
} from "@/lib/content/informatique-mpi";
import {
  INFORMATIQUE_PC_CHAPTERS,
  INFORMATIQUE_PC_COURSE,
  informatiquePCChapterPath,
} from "@/lib/content/informatique-pc";
import { MATHS_LIBRARY_CHAPTERS } from "@/lib/content/maths-commun-library";
import {
  MATHS_MP_COURSE_PATH,
  MATHS_MP_LIBRARY_CHAPTERS,
} from "@/lib/content/maths-mp-library";
import {
  MATHS_PCSI_COURSE_PATH,
  MATHS_PCSI_LIBRARY_CHAPTERS,
} from "@/lib/content/maths-pcsi-library";
import {
  MATHS_PSI_COURSE_PATH,
  MATHS_PSI_LIBRARY_CHAPTERS,
} from "@/lib/content/maths-psi-library";
import {
  MATHS_MPI_COURSE_PATH,
  MATHS_MPI_LIBRARY_CHAPTERS,
} from "@/lib/content/maths-mpi-library";
import {
  MATHS_PC_COURSE_PATH,
  MATHS_PC_LIBRARY_CHAPTERS,
} from "@/lib/content/maths-pc-library";
import {
  PHYSIQUE_MP_CHAPTERS,
  PHYSIQUE_MP_COURSE,
  physiqueMPChapterPath,
} from "@/lib/content/physique-mp";
import {
  PHYSIQUE_PSI_CHAPTERS,
  PHYSIQUE_PSI_COURSE,
  physiquePSIChapterPath,
} from "@/lib/content/physique-psi";
import {
  PHYSIQUE_MPI_CHAPTERS,
  PHYSIQUE_MPI_COURSE,
  physiqueMPIChapterPath,
} from "@/lib/content/physique-mpi";
import {
  PHYSIQUE_PC_CHAPTERS,
  PHYSIQUE_PC_COURSE,
  physiquePCChapterPath,
} from "@/lib/content/physique-pc";
import {
  PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
  physiqueChimieChapterPath,
} from "@/lib/content/physique-chimie-mpsi";
import {
  PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
  PHYSIQUE_CHIMIE_PCSI_COURSE,
  physiqueChimiePcsiChapterPath,
} from "@/lib/content/physique-chimie-pcsi";
import {
  PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
  PHYSIQUE_CHIMIE_MP2I_COURSE,
  physiqueChimieMp2iChapterPath,
} from "@/lib/content/physique-chimie-mp2i";
import { CONCOURS_PAGES } from "@/lib/content/concours-pages";
import { ECOLE_PAGES } from "@/lib/content/ecoles";
import { TROESCH_PROBLEMS } from "@/lib/content/troesch-problems";
import { PRACTICE_EXERCISES } from "@/lib/content/practice-exercises";
import { PRACTICE_PROBLEMS } from "@/lib/content/practice-problems";
import { getSiteUrl } from "@/lib/site-url";

/**
 * Le sitemap est régénéré au plus une fois par heure. Les données publiques
 * sont elles-mêmes mises en cache par `lib/content/public`, ce qui évite de
 * solliciter Supabase à chaque passage d’un crawler.
 */
export const revalidate = 3600;

type SitemapEntry = MetadataRoute.Sitemap[number];

function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function newestDate(dates: Array<Date | null>): Date | undefined {
  const timestamps = dates
    .filter((date): date is Date => date !== null)
    .map((date) => date.getTime());

  if (timestamps.length === 0) return undefined;
  return new Date(Math.max(...timestamps));
}

function page(
  url: string,
  options: {
    lastModified?: Date;
    changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>;
    priority: number;
  },
): SitemapEntry {
  return {
    url,
    ...(options.lastModified ? { lastModified: options.lastModified } : {}),
    changeFrequency: options.changeFrequency,
    priority: options.priority,
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, exercises, papers, threads] = await Promise.all([
    getCourses(),
    getExercises(),
    getPapers(),
    getThreads(),
  ]);

  const baseUrl = getSiteUrl();
  const courseDates = courses.map((course) => parseDate(course.publishedAt));
  const exerciseDates = exercises.map((exercise) => parseDate(exercise.publishedAt));
  const paperDates = papers.map((paper) => parseDate(paper.publishedAt));
  const threadDates = threads.map((thread) => parseDate(thread.updatedAt));

  const latestContentDate = newestDate([
    ...courseDates,
    ...exerciseDates,
    ...paperDates,
    ...threadDates,
  ]);

  const entries: MetadataRoute.Sitemap = [
    page(baseUrl, {
      lastModified: latestContentDate,
      changeFrequency: "daily",
      priority: 1,
    }),
    page(`${baseUrl}/cours`, {
      lastModified: newestDate(courseDates),
      changeFrequency: "weekly",
      priority: 0.9,
    }),
    page(`${baseUrl}/cours/maths-mpsi-mp2i`, {
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...MATHS_LIBRARY_CHAPTERS.map((chapter) =>
      page(`${baseUrl}/cours/maths-mpsi-mp2i/${chapter.id}`, {
        lastModified: new Date("2026-12-08"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}/cours/maths-pcsi`, {
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...MATHS_PCSI_LIBRARY_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${MATHS_PCSI_COURSE_PATH}/${chapter.id}`, {
        lastModified: new Date("2026-12-10"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${MATHS_MP_COURSE_PATH}`, {
      lastModified: new Date("2026-12-26"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...MATHS_MP_LIBRARY_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${MATHS_MP_COURSE_PATH}/${chapter.id}`, {
        lastModified: new Date("2026-12-26"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${MATHS_PSI_COURSE_PATH}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...MATHS_PSI_LIBRARY_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${MATHS_PSI_COURSE_PATH}/${chapter.id}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${PHYSIQUE_MP_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_MP_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiqueMPChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${PHYSIQUE_PSI_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_PSI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiquePSIChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${MATHS_MPI_COURSE_PATH}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...MATHS_MPI_LIBRARY_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${MATHS_MPI_COURSE_PATH}/${chapter.id}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${PHYSIQUE_MPI_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_MPI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiqueMPIChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${INFORMATIQUE_MPI_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...INFORMATIQUE_MPI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${informatiqueMPIChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${MATHS_PC_COURSE_PATH}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...MATHS_PC_LIBRARY_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${MATHS_PC_COURSE_PATH}/${chapter.id}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${PHYSIQUE_PC_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_PC_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiquePCChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${INFORMATIQUE_PC_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...INFORMATIQUE_PC_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${informatiquePCChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}/cours/physique-chimie-mpsi`, {
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_CHIMIE_MPSI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiqueChimieChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-09"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${PHYSIQUE_CHIMIE_PCSI_COURSE.path}`, {
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_CHIMIE_PCSI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiqueChimiePcsiChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-10"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${PHYSIQUE_CHIMIE_MP2I_COURSE.path}`, {
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...PHYSIQUE_CHIMIE_MP2I_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${physiqueChimieMp2iChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-10"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${INFORMATIQUE_MPSI_PCSI_COURSE.path}`, {
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...INFORMATIQUE_MPSI_PCSI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${informatiqueChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-09"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${INFORMATIQUE_MP2I_COURSE.path}`, {
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...INFORMATIQUE_MP2I_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${informatiqueMp2iChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-09"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${INFORMATIQUE_MP_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...INFORMATIQUE_MP_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${informatiqueMPChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    page(`${baseUrl}${INFORMATIQUE_PSI_COURSE.path}`, {
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...INFORMATIQUE_PSI_CHAPTERS.map((chapter) =>
      page(`${baseUrl}${informatiquePSIChapterPath(chapter)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    ...COURSE_FILIERES.map((filiere) =>
      page(`${baseUrl}/cours/${filiere.slug}`, {
        lastModified: newestDate(courseDates),
        changeFrequency: "weekly",
        priority: 0.85,
      }),
    ),
    page(`${baseUrl}/concours`, {
      lastModified: newestDate(paperDates),
      changeFrequency: "weekly",
      priority: 0.9,
    }),
    ...CONCOURS_PAGES.map((concours) =>
      page(`${baseUrl}/concours/${concours.slug}`, {
        lastModified: newestDate(paperDates),
        changeFrequency: "weekly",
        priority: 0.85,
      }),
    ),
    page(`${baseUrl}/ecoles`, {
      lastModified: newestDate(paperDates),
      changeFrequency: "monthly",
      priority: 0.8,
    }),
    ...ECOLE_PAGES.map((ecole) =>
      page(`${baseUrl}/ecoles/${ecole.slug}`, {
        lastModified: newestDate(paperDates),
        changeFrequency: "monthly",
        priority: 0.75,
      }),
    ),
    page(`${baseUrl}/exercices`, {
      lastModified: new Date("2026-12-11"),
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    page(`${baseUrl}/problemes`, {
      changeFrequency: "monthly",
      priority: 0.6,
    }),
    page(`${baseUrl}/ressources`, {
      lastModified: new Date("2026-12-22"),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    page(`${baseUrl}/bibliotheque`, {
      lastModified: new Date("2026-12-20"),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    page(`${baseUrl}/forum`, {
      lastModified: newestDate(threadDates),
      changeFrequency: "daily",
      priority: 0.8,
    }),
    page(`${baseUrl}/terms`, {
      changeFrequency: "yearly",
      priority: 0.3,
    }),
    page(`${baseUrl}/privacy`, {
      changeFrequency: "yearly",
      priority: 0.3,
    }),
  ];

  for (const course of courses) {
    entries.push(
      page(`${baseUrl}/cours/${encodeURIComponent(course.id)}`, {
        lastModified: parseDate(course.publishedAt) ?? undefined,
        changeFrequency: "monthly",
        priority: 0.6,
      }),
    );
  }

  for (const exercise of exercises) {
    entries.push(
      page(`${baseUrl}/exercices/${encodeURIComponent(exercise.id)}`, {
        lastModified: parseDate(exercise.publishedAt) ?? undefined,
        changeFrequency: "monthly",
        priority: 0.6,
      }),
    );
  }

  for (const paper of papers) {
    entries.push(
      page(`${baseUrl}/concours/${encodeURIComponent(paper.id)}`, {
        lastModified: parseDate(paper.publishedAt) ?? undefined,
        changeFrequency: "monthly",
        priority: 0.6,
      }),
    );
  }

  for (const problem of TROESCH_PROBLEMS) {
    entries.push(
      page(`${baseUrl}/problemes/${encodeURIComponent(problem.id)}`, {
        changeFrequency: "yearly",
        priority: 0.5,
      }),
    );
  }

  for (const exercise of PRACTICE_EXERCISES) {
    entries.push(
      page(`${baseUrl}/exercices/${encodeURIComponent(exercise.id)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.55,
      }),
    );
  }

  for (const problem of PRACTICE_PROBLEMS) {
    if (problem.source === "troesch") continue;
    entries.push(
      page(`${baseUrl}/problemes/${encodeURIComponent(problem.id)}`, {
        lastModified: new Date("2026-12-27"),
        changeFrequency: "monthly",
        priority: 0.55,
      }),
    );
  }

  for (const thread of threads) {
    entries.push(
      page(`${baseUrl}/forum/${encodeURIComponent(thread.id)}`, {
        lastModified: parseDate(thread.updatedAt) ?? undefined,
        changeFrequency: "weekly",
        priority: 0.5,
      }),
    );
  }

  return entries;
}
