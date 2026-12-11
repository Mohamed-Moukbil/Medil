import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  MATHS_COMMUN_COURSE,
  MATHS_COMMUN_SEMESTERS,
  mathsChapterPath,
} from "@/lib/content/maths-commun-mpsi-mp2i";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

const PATH = MATHS_COMMUN_COURSE.path;

export const metadata: Metadata = buildMetadata({
  title: MATHS_COMMUN_COURSE.title,
  description: MATHS_COMMUN_COURSE.description,
  path: PATH,
  type: "article",
});

export default function MathsMpsiMp2iPage() {
  const firstChapter = MATHS_COMMUN_SEMESTERS[0].chapters[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Maths MPSI / MP2I", path: PATH },
          ]),
          learningResourceJsonLd({
            name: MATHS_COMMUN_COURSE.title,
            description: toPlainText(MATHS_COMMUN_COURSE.description, 300),
            path: PATH,
            resourceType: "Cours",
            subject: "Mathématiques",
            level: "MPSI, MP2I",
            datePublished: "2026-12-08",
          }),
        ]}
      />
      <ReadingProgress />

      <section className="maths-course">
        <div className="container maths-course-shell">
          <Link className="back-link" href="/cours">
            <Icon name="arrowLeft" /> Tous les cours
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">Cours · Mathématiques · MPSI / MP2I</p>
            <h1>
              Mathématiques <span className="serif-italic">MPSI · MP2I.</span>
            </h1>
            <p className="maths-course-lead">{MATHS_COMMUN_COURSE.description}</p>
            <div className="maths-course-facts">
              <span>
                <strong>{MATHS_COMMUN_COURSE.chapterCount}</strong>
                <small>chapitres</small>
              </span>
              <span>
                <strong>2</strong>
                <small>semestres</small>
              </span>
              <span>
                <strong>{MATHS_COMMUN_COURSE.duration}</strong>
                <small>de lecture</small>
              </span>
              <span>
                <strong>Programme commun</strong>
                <small>référence officielle</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <Link className="btn btn--dark" href={mathsChapterPath(firstChapter)}>
                Commencer le cours <Icon name="arrowRight" />
              </Link>
            </div>
          </header>

          <div className="maths-course-intro">
            <p>
              Ce cours suit l’ordre du programme commun de mathématiques MPSI / MP2I. Chaque
              chapitre conserve la même structure : le socle de définitions et d’intuitions, le
              résultat central avec sa démonstration, puis les méthodes, les pièges et les figures.
            </p>
          </div>

          {MATHS_COMMUN_SEMESTERS.map((semester) => (
            <section className="maths-course-semester" key={semester.number}>
              <header className="maths-course-semester-head">
                <div>
                  <p className="maths-course-kicker">{semester.eyebrow}</p>
                  <h2>{semester.title}</h2>
                </div>
                <span>
                  {semester.chapters.length} chapitre{semester.chapters.length === 1 ? "" : "s"}
                </span>
              </header>

              <ol className="maths-course-list">
                {semester.chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <Link className="maths-course-row" href={mathsChapterPath(chapter)}>
                      <span className="maths-course-row-num">
                        {String(chapter.number).padStart(2, "0")}
                      </span>
                      <span className="maths-course-row-body">
                        <span className="maths-course-row-kicker">{chapter.tag}</span>
                        <span className="maths-course-row-title">{chapter.title}</span>
                        {chapter.subtitle ? (
                          <span className="maths-course-row-subtitle">{chapter.subtitle}</span>
                        ) : null}
                      </span>
                      <span className="maths-course-row-meta">
                        {chapter.richContent?.sections.length ?? chapter.sections.length} sections
                      </span>
                      <Icon name="arrowRight" />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <section className="maths-course-sources">
            <div className="maths-course-semester-head">
              <div>
                <p className="maths-course-kicker">Pour aller plus loin</p>
                <h2>Les sources du cours.</h2>
              </div>
            </div>
            <p className="maths-course-intro">
              Le cours Medil est une rédaction originale qui suit le programme officiel. Les liens
              ci-dessous ouvrent les cours et les ressources des auteurs.
            </p>
            <div className="maths-source-grid">
              {MATHS_COMMUN_COURSE.sources.map((source) => (
                <a
                  className="maths-source-card"
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={source.name}
                >
                  <span>{source.name}</span>
                  <small>{source.label}</small>
                  <Icon name="arrowUpRight" />
                </a>
              ))}
            </div>
            <div className="maths-source-links">
              <Link href="/cours">
                <Icon name="book" /> Retour à la bibliothèque
              </Link>
            </div>
          </section>

          <nav className="maths-course-pager" aria-label="Navigation du cours">
            <Link className="maths-course-pager-link" href="/cours">
              <Icon name="arrowLeft" />
              <span>
                <small>Bibliothèque</small>
                Tous les cours
              </span>
            </Link>
            <Link className="maths-course-pager-link maths-course-pager-link--next" href={mathsChapterPath(firstChapter)}>
              <span>
                <small>Commencer</small>
                Chapitre 1
              </span>
              <Icon name="arrowRight" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
