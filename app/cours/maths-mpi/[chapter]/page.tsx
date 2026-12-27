import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { MathsFigure } from "@/components/content/maths-figures";
import { MathsRichCourse } from "@/components/content/maths-rich-course";
import { ChapterReferenceExercises } from "@/components/content/chapter-reference-exercises";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  MATHS_MPI_CHAPTERS,
  MATHS_MPI_COURSE,
  getMathsMpiChapter,
  getMathsMpiChapterNeighbours,
  mathsMpiChapterPath,
} from "@/lib/content/maths-mpi";
import { loadMathsRichChapter } from "@/lib/content/maths-rich-chapters";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return MATHS_MPI_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getMathsMpiChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Maths MPI`,
    description: toPlainText(
      chapter.subtitle ?? chapter.objectives[0] ?? MATHS_MPI_COURSE.description,
    ),
    path: mathsMpiChapterPath(chapter),
    type: "article",
  });
}

export default async function MathsMpiChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getMathsMpiChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getMathsMpiChapterNeighbours(chapter.id);
  const richContent = chapter.richContent ?? (await loadMathsRichChapter(chapter.id));
  const sectionCount =
    richContent?.sections.length ?? chapter.richSectionCount ?? chapter.sections.length;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Maths MPI", path: MATHS_MPI_COURSE.path },
            { name: chapter.title, path: mathsMpiChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: chapter.title,
            description: toPlainText(
              chapter.subtitle ?? chapter.objectives[0] ?? MATHS_MPI_COURSE.description,
              300,
            ),
            path: mathsMpiChapterPath(chapter),
            resourceType: "Cours",
            subject: "Mathématiques",
            level: "MPI",
            datePublished: "2026-12-27",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={MATHS_MPI_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Chapitre {String(chapter.number).padStart(2, "0")} · {chapter.tag} · Semestre{" "}
              {chapter.semester}
            </p>
            <h1>{chapter.title}</h1>
            {chapter.subtitle ? <p className="maths-course-lead">{chapter.subtitle}</p> : null}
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
                <strong>{chapter.tag}</strong>
                <small>thème</small>
              </span>
              <span>
                <strong>S{chapter.semester}</strong>
                <small>semestre</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <CourseLibrarySaveButton path={mathsMpiChapterPath(chapter)} />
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
                    <p key={index} dangerouslySetInnerHTML={{ __html: renderRichText(paragraph) }} />
                  ))}
                  {section.figure ? <MathsFigure kind={section.figure} /> : null}
                  <div className="reader-formula">
                    <Tex expression={section.formula} display />
                  </div>
                  <div className="reader-note">
                    <span className="reader-note-icon">
                      <Icon name="lightbulb" />
                    </span>
                    <p>
                      <strong>À retenir.</strong>{" "}
                      <span dangerouslySetInnerHTML={{ __html: renderRichText(section.note) }} />
                    </p>
                  </div>
                </div>
              </section>
            ))
          )}

          <ChapterReferenceExercises
            chapterId={chapter.id}
            subject="Maths"
            level="MPI"
            courseLabel="Maths MPI"
          />

          <nav className="maths-course-pager" aria-label="Navigation entre les chapitres">
            {previous ? (
              <Link className="maths-course-pager-link" href={mathsMpiChapterPath(previous)}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Chapitre {String(previous.number).padStart(2, "0")}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={MATHS_MPI_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Maths MPI</small>
                  Tous les chapitres
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={mathsMpiChapterPath(next)}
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
                href={MATHS_MPI_COURSE.path}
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
