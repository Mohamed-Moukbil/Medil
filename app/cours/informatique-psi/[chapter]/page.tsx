import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { MathsRichCourse } from "@/components/content/maths-rich-course";
import { ChapterReferenceExercises } from "@/components/content/chapter-reference-exercises";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  INFORMATIQUE_PSI_CHAPTERS,
  INFORMATIQUE_PSI_COURSE,
  getInformatiquePSIChapter,
  getInformatiquePSIChapterNeighbours,
  informatiquePSIChapterPath,
} from "@/lib/content/informatique-psi";
import { loadInformatiqueMpPsiRichChapter } from "@/lib/content/informatique-mp-psi-rich-chapters";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return INFORMATIQUE_PSI_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getInformatiquePSIChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Informatique PSI`,
    description: toPlainText(
      chapter.objectives[0] ?? INFORMATIQUE_PSI_COURSE.description,
      300,
    ),
    path: informatiquePSIChapterPath(chapter),
    type: "article",
  });
}

export default async function InformatiquePSIChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getInformatiquePSIChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getInformatiquePSIChapterNeighbours(chapter.id);
  const richContent =
    chapter.richContent ?? (await loadInformatiqueMpPsiRichChapter(chapter.id));
  const sectionCount =
    richContent?.sections.length ?? chapter.richSectionCount ?? chapter.sections.length;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Informatique PSI", path: INFORMATIQUE_PSI_COURSE.path },
            { name: chapter.title, path: informatiquePSIChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: chapter.title,
            description: toPlainText(
              chapter.objectives[0] ?? INFORMATIQUE_PSI_COURSE.description,
              300,
            ),
            path: informatiquePSIChapterPath(chapter),
            resourceType: "Cours",
            subject: "Informatique",
            level: "PSI",
            datePublished: "2026-12-27",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={INFORMATIQUE_PSI_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Chapitre {String(chapter.number).padStart(2, "0")} · Thème {chapter.theme} · {chapter.themeTitle} · Semestre {chapter.semester}
            </p>
            <h1>{chapter.title}</h1>
            <p className="maths-course-lead">
              Programme d’informatique PSI — semestre {chapter.semester}, thème {chapter.theme}.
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
              <CourseLibrarySaveButton path={informatiquePSIChapterPath(chapter)} />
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
            subject="Informatique"
            level="PSI"
            courseLabel="Informatique PSI"
          />

          <nav className="maths-course-pager" aria-label="Navigation entre les chapitres">
            {previous ? (
              <Link className="maths-course-pager-link" href={informatiquePSIChapterPath(previous)}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Chapitre {String(previous.number).padStart(2, "0")}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={INFORMATIQUE_PSI_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Informatique PSI</small>
                  Tous les chapitres
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={informatiquePSIChapterPath(next)}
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
                href={INFORMATIQUE_PSI_COURSE.path}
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
