import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  INFORMATIQUE_MPSI_PCSI_CHAPTERS,
  INFORMATIQUE_MPSI_PCSI_COURSE,
  INFORMATIQUE_MPSI_PCSI_SEMESTERS,
  informatiqueChapterPath,
} from "@/lib/content/informatique-mpsi-pcsi";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

const PATH = INFORMATIQUE_MPSI_PCSI_COURSE.path;

export const metadata: Metadata = buildMetadata({
  title: INFORMATIQUE_MPSI_PCSI_COURSE.title,
  description: INFORMATIQUE_MPSI_PCSI_COURSE.description,
  path: PATH,
  type: "article",
});

export default function InformatiqueMpsiPcsiPage() {
  const firstChapter = INFORMATIQUE_MPSI_PCSI_CHAPTERS[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Informatique MPSI / PCSI", path: PATH },
          ]),
          learningResourceJsonLd({
            name: INFORMATIQUE_MPSI_PCSI_COURSE.title,
            description: toPlainText(INFORMATIQUE_MPSI_PCSI_COURSE.description, 300),
            path: PATH,
            resourceType: "Cours",
            subject: "Informatique",
            level: "MPSI / PCSI",
            datePublished: "2026-12-09",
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
            <p className="maths-course-kicker">Cours · Informatique · MPSI / PCSI</p>
            <h1>
              Informatique <span className="serif-italic">tronc commun.</span>
            </h1>
            <p className="maths-course-lead">{INFORMATIQUE_MPSI_PCSI_COURSE.description}</p>
            <div className="maths-course-facts">
              <span>
                <strong>{INFORMATIQUE_MPSI_PCSI_COURSE.chapterCount}</strong>
                <small>chapitres</small>
              </span>
              <span>
                <strong>2</strong>
                <small>semestres</small>
              </span>
              <span>
                <strong>{INFORMATIQUE_MPSI_PCSI_COURSE.themeCount}</strong>
                <small>thèmes</small>
              </span>
              <span>
                <strong>MPSI · PCSI</strong>
                <small>tronc commun</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <Link className="btn btn--dark" href={informatiqueChapterPath(firstChapter)}>
                Commencer le programme <Icon name="arrowRight" />
              </Link>
            </div>
          </header>

          <div className="maths-course-intro">
            <p>
              Ce parcours suit les trois thèmes du programme d’informatique pour tous. Chaque
              section numérotée a son chapitre : algorithmique et programmation au premier
              semestre, représentation de l’information, graphes, bases de données et jeux au
              second.
            </p>
          </div>

          {INFORMATIQUE_MPSI_PCSI_SEMESTERS.map((semester) => (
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
                    <Link className="maths-course-row" href={informatiqueChapterPath(chapter)}>
                      <span className="maths-course-row-num">
                        {String(
                          INFORMATIQUE_MPSI_PCSI_CHAPTERS.indexOf(chapter) + 1,
                        ).padStart(2, "0")}
                      </span>
                      <span className="maths-course-row-body">
                        <span className="maths-course-row-kicker">
                          Section {chapter.number} · Thème {chapter.theme} · {chapter.themeTitle}
                        </span>
                        <span className="maths-course-row-title">{chapter.title}</span>
                      </span>
                      <span className="maths-course-row-meta">
                        {chapter.sections.length} partie{chapter.sections.length === 1 ? "" : "s"}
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
                <h2>Les sources du programme.</h2>
              </div>
            </div>
            <p className="maths-course-intro">
              Les intitulés reprennent le programme officiel d’informatique pour tous. Les liens
              ci-dessous ouvrent le texte de référence et des parcours d’entraînement.
            </p>
            <div className="maths-source-grid">
              {INFORMATIQUE_MPSI_PCSI_COURSE.sources.map((source) => (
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

          <nav className="maths-course-pager" aria-label="Navigation du programme">
            <Link className="maths-course-pager-link" href="/cours">
              <Icon name="arrowLeft" />
              <span>
                <small>Bibliothèque</small>
                Tous les cours
              </span>
            </Link>
            <Link
              className="maths-course-pager-link maths-course-pager-link--next"
              href={informatiqueChapterPath(firstChapter)}
            >
              <span>
                <small>Commencer</small>
                {firstChapter.title}
              </span>
              <Icon name="arrowRight" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
