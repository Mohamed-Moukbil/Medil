import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  INFORMATIQUE_MPSI_PCSI_CHAPTERS,
  INFORMATIQUE_MPSI_PCSI_COURSE,
  getInformatiqueChapter,
  getInformatiqueChapterNeighbours,
  informatiqueChapterPath,
} from "@/lib/content/informatique-mpsi-pcsi";
import { MathsRichCourse } from "@/components/content/maths-rich-course";
import { ChapterReferenceExercises } from "@/components/content/chapter-reference-exercises";
import { loadInformatiqueRichChapter } from "@/lib/content/informatique-rich-chapters";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return INFORMATIQUE_MPSI_PCSI_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getInformatiqueChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Informatique MPSI / PCSI`,
    description: toPlainText(
      `Section ${chapter.number} du programme d’informatique pour tous MPSI / PCSI, thème ${chapter.theme} : ${chapter.themeTitle}.`,
      300,
    ),
    path: informatiqueChapterPath(chapter),
    type: "article",
  });
}

export default async function InformatiqueChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getInformatiqueChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getInformatiqueChapterNeighbours(chapter.id);
  const richContent =
    chapter.richContent ?? (await loadInformatiqueRichChapter(chapter.id));
  const sectionCount =
    richContent?.sections.length ?? chapter.richSectionCount ?? chapter.sections.length;
  const programmeUrl = INFORMATIQUE_MPSI_PCSI_COURSE.sources[0]?.url;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Informatique MPSI / PCSI", path: INFORMATIQUE_MPSI_PCSI_COURSE.path },
            { name: chapter.title, path: informatiqueChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: `${chapter.title} — Informatique MPSI / PCSI`,
            description: toPlainText(
              `Section ${chapter.number} du programme d’informatique pour tous MPSI / PCSI, thème ${chapter.theme}.`,
              300,
            ),
            path: informatiqueChapterPath(chapter),
            resourceType: "Cours",
            subject: "Informatique",
            level: "MPSI / PCSI",
            datePublished: "2026-12-09",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={INFORMATIQUE_MPSI_PCSI_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Section {chapter.number} · Thème {chapter.theme} · {chapter.themeTitle}
            </p>
            <h1>{chapter.title}</h1>
            <p className="maths-course-lead">
              Programme d’informatique pour tous — semestre {chapter.semester}, thème {chapter.theme}.
            </p>
            <div className="maths-course-facts">
              <span>
                <strong>{sectionCount}</strong>
                <small>section{sectionCount === 1 ? "" : "s"}</small>
              </span>
              <span>
                <strong>{chapter.number}</strong>
                <small>programme</small>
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
              <CourseLibrarySaveButton path={informatiqueChapterPath(chapter)} />
              {programmeUrl ? (
                <a
                  className="btn btn--outline"
                  href={programmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Programme officiel <Icon name="arrowUpRight" />
                </a>
              ) : null}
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
                {section.formula ? (
                  <div className="reader-formula">
                    <Tex expression={section.formula} display />
                  </div>
                ) : null}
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
            subject="Informatique"
            level="MPSI"
            courseLabel="Informatique MPSI / PCSI"
          />

          <nav className="maths-course-pager" aria-label="Navigation entre les chapitres">
            {previous ? (
              <Link className="maths-course-pager-link" href={informatiqueChapterPath(previous)}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Section {previous.number}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={INFORMATIQUE_MPSI_PCSI_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Informatique MPSI / PCSI</small>
                  Tous les chapitres
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={informatiqueChapterPath(next)}
              >
                <span>
                  <small>Section {next.number}</small>
                  {next.title}
                </span>
                <Icon name="arrowRight" />
              </Link>
            ) : (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={INFORMATIQUE_MPSI_PCSI_COURSE.path}
              >
                <span>
                  <small>Fin du programme</small>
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
