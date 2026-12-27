import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { MathsRichCourse } from "@/components/content/maths-rich-course";
import { ChapterReferenceExercises } from "@/components/content/chapter-reference-exercises";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PHYSIQUE_PSI_CHAPTERS,
  PHYSIQUE_PSI_COURSE,
  getPhysiquePSIChapter,
  getPhysiquePSIChapterNeighbours,
  physiquePSIChapterPath,
} from "@/lib/content/physique-psi";
import { loadPhysiqueRichChapter } from "@/lib/content/physique-rich-chapters";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return PHYSIQUE_PSI_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getPhysiquePSIChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Physique PSI`,
    description: toPlainText(
      chapter.objectives[0] ?? PHYSIQUE_PSI_COURSE.description,
      300,
    ),
    path: physiquePSIChapterPath(chapter),
    type: "article",
  });
}

export default async function PhysiquePSIChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getPhysiquePSIChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getPhysiquePSIChapterNeighbours(chapter.id);
  const richContent = chapter.richContent ?? (await loadPhysiqueRichChapter(chapter.id));
  const sectionCount =
    richContent?.sections.length ?? chapter.richSectionCount ?? chapter.sections.length;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Physique PSI", path: PHYSIQUE_PSI_COURSE.path },
            { name: chapter.title, path: physiquePSIChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: chapter.title,
            description: toPlainText(
              chapter.objectives[0] ?? PHYSIQUE_PSI_COURSE.description,
              300,
            ),
            path: physiquePSIChapterPath(chapter),
            resourceType: "Cours",
            subject: "Physique",
            level: "PSI",
            datePublished: "2026-12-27",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={PHYSIQUE_PSI_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Chapitre {String(chapter.number).padStart(2, "0")} · Thème {chapter.theme} · {chapter.themeTitle} · Semestre {chapter.semester}
            </p>
            <h1>{chapter.title}</h1>
            <p className="maths-course-lead">
              Programme officiel de physique PSI — semestre {chapter.semester}, thème {chapter.theme}.
            </p>
            <div className="maths-course-facts">
              <span>
                <strong>{sectionCount}</strong>
                <small>sections</small>
              </span>
              <span>
                <strong>{chapter.objectives.length}</strong>
                <small>objectifs</small>
              </span>
              <span>
                <strong>Thème {chapter.theme}</strong>
                <small>{chapter.themeTitle}</small>
              </span>
              <span>
                <strong>S{chapter.semester}</strong>
                <small>semestre</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <CourseLibrarySaveButton path={physiquePSIChapterPath(chapter)} />
            </div>
          </header>

          <div className="maths-chapter-objectives">
            <p>
              <Icon name="target" /> Objectifs du chapitre
            </p>
            <ul>
              {chapter.objectives.map((objective) => (
                <li key={objective}>
                  <Icon name="check" /> {objective}
                </li>
              ))}
            </ul>
          </div>

          {richContent ? (
            <MathsRichCourse content={richContent} />
          ) : (
            chapter.sections.map((section) => (
              <section
                className="maths-section-block"
                id={`${chapter.id}-${section.id}`}
                key={section.id}
              >
                <header className="maths-section-side">
                  <span className="maths-section-kicker">{section.kicker}</span>
                  <h2>{section.title}</h2>
                </header>
                <div className="maths-section-main">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <div className="reader-note">
                    <p>{section.note}</p>
                  </div>
                </div>
              </section>
            ))
          )}

          <ChapterReferenceExercises
            chapterId={chapter.id}
            subject="Physique"
            level="PSI"
            courseLabel="Physique PSI"
          />

          <nav className="maths-course-pager" aria-label="Navigation entre les chapitres">
            {previous ? (
              <Link className="maths-course-pager-link" href={physiquePSIChapterPath(previous)}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Chapitre {String(previous.number).padStart(2, "0")}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={PHYSIQUE_PSI_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Physique PSI</small>
                  Tous les chapitres
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={physiquePSIChapterPath(next)}
              >
                <span>
                  <small>Chapitre {String(next.number).padStart(2, "0")}</small>
                  {next.title}
                </span>
                <Icon name="arrowRight" />
              </Link>
            ) : (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={PHYSIQUE_PSI_COURSE.path}
              >
                <span>
                  <small>Fin du cours</small>
                  Tous les chapitres
                </span>
                <Icon name="arrowRight" />
              </Link>
            )}
          </nav>
        </div>
      </article>
    </>
  );
}
