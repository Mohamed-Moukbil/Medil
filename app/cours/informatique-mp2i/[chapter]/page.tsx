import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  INFORMATIQUE_MP2I_CHAPTERS,
  INFORMATIQUE_MP2I_COURSE,
  getInformatiqueMp2iChapter,
  getInformatiqueMp2iChapterNeighbours,
  informatiqueMp2iChapterPath,
} from "@/lib/content/informatique-mp2i";
import { MathsRichCourse } from "@/components/content/maths-rich-course";
import { ChapterReferenceExercises } from "@/components/content/chapter-reference-exercises";
import { loadInformatiqueMp2iRichChapter } from "@/lib/content/informatique-mp2i-rich-chapters";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return INFORMATIQUE_MP2I_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getInformatiqueMp2iChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Informatique MP2I`,
    description: toPlainText(
      `Section ${chapter.number} du programme d’informatique MP2I, thème ${chapter.theme} : ${chapter.themeTitle}.`,
      300,
    ),
    path: informatiqueMp2iChapterPath(chapter),
    type: "article",
  });
}

export default async function InformatiqueMp2iChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getInformatiqueMp2iChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getInformatiqueMp2iChapterNeighbours(chapter.id);
  const richContent =
    chapter.richContent ?? (await loadInformatiqueMp2iRichChapter(chapter.id));
  const sectionCount =
    richContent?.sections.length ?? chapter.richSectionCount ?? chapter.sections.length;
  const programmeUrl = INFORMATIQUE_MP2I_COURSE.sources[0]?.url;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Informatique MP2I", path: INFORMATIQUE_MP2I_COURSE.path },
            { name: chapter.title, path: informatiqueMp2iChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: `${chapter.title} — Informatique MP2I`,
            description: toPlainText(
              `Section ${chapter.number} du programme d’informatique MP2I, thème ${chapter.theme}.`,
              300,
            ),
            path: informatiqueMp2iChapterPath(chapter),
            resourceType: "Cours",
            subject: "Informatique",
            level: "MP2I",
            datePublished: "2026-12-09",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={INFORMATIQUE_MP2I_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Section {chapter.number} · Thème {chapter.theme} · {chapter.themeTitle}
            </p>
            <h1>{chapter.title}</h1>
            <p className="maths-course-lead">
              Programme d’informatique MP2I — semestre {chapter.semester}, thème {chapter.theme}.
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
              <CourseLibrarySaveButton path={informatiqueMp2iChapterPath(chapter)} />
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
            level="MP2I"
            courseLabel="Informatique MP2I"
          />

          <nav className="maths-course-pager" aria-label="Navigation entre les chapitres">
            {previous ? (
              <Link
                className="maths-course-pager-link"
                href={informatiqueMp2iChapterPath(previous)}
              >
                <Icon name="arrowLeft" />
                <span>
                  <small>Section {previous.number}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={INFORMATIQUE_MP2I_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Informatique MP2I</small>
                  Tous les chapitres
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={informatiqueMp2iChapterPath(next)}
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
                href={INFORMATIQUE_MP2I_COURSE.path}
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
