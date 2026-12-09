import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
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

      <section className="reader-hero maths-hero">
        <div className="reader-hero-glow" aria-hidden="true" />
        <div className="container">
          <Link className="back-link" href="/cours">
            <Icon name="arrowLeft" /> Tous les cours
          </Link>
          <div className="reader-hero-grid">
            <div className="reader-hero-copy">
              <div className="reader-badges">
                <span className="reader-badge reader-badge--lime">Maths</span>
                <span className="reader-badge">MPSI · MP2I</span>
                <span className="reader-badge">Programme commun</span>
              </div>
              <h1>
                Mathématiques
                <br />
                <span className="serif-italic">MPSI · MP2I.</span>
              </h1>
              <p>{MATHS_COMMUN_COURSE.description}</p>
              <div className="reader-meta">
                <span>
                  <Icon name="layers" /> {MATHS_COMMUN_COURSE.chapterCount} chapitres
                </span>
                <span>
                  <Icon name="clock" /> {MATHS_COMMUN_COURSE.duration} de lecture
                </span>
                <span>
                  <Icon name="book" /> 2 semestres
                </span>
              </div>
              <div className="reader-hero-actions">
                <Link className="btn btn--lime" href={mathsChapterPath(firstChapter)}>
                  <Icon name="arrowRight" /> Commencer le cours
                </Link>
              </div>
            </div>

            <div className="reader-cover cover--lime">
              <span className="reader-cover-label">MEDIL COURS · ÉDITION 2026</span>
              <div className="reader-cover-equation">
                <Tex expression={MATHS_COMMUN_COURSE.formula} display />
              </div>
              <span className="reader-cover-footer">MPSI · MP2I · 20 CHAPITRES</span>
            </div>
          </div>
        </div>
      </section>

      <section className="maths-section">
        <div className="container">
          <div className="reader-paper maths-paper">
            <div className="reader-paper-head">
              <span className="reader-paper-brand">
                <span className="study-brand-mark">M</span> MEDIL COURS
              </span>
              <span>Maths · MPSI / MP2I · Programme commun</span>
            </div>

            <div className="reader-intro maths-intro">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Le cours complet
              </p>
              <h2>Deux semestres, vingt chapitres, une seule progression.</h2>
              <p>
                Ce cours suit l’ordre du programme commun de mathématiques MPSI / MP2I. Chaque
                chapitre conserve la même structure : le socle de définitions et d’intuitions, le
                résultat central avec sa démonstration, puis les méthodes, les pièges et les
                figures. Les figures servent à fixer les objets avant les calculs.
              </p>
              <p>
                Le programme officiel reste la référence. Les cours complémentaires des auteurs et
                les banques d’exercices sont proposés en fin de parcours pour aller plus loin.
              </p>

              <div className="maths-programme-grid">
                <div className="maths-programme-card">
                  <span className="maths-programme-index">01</span>
                  <strong>{MATHS_COMMUN_COURSE.chapterCount} chapitres</strong>
                  <p>Le programme officiel découpé dans l’ordre, du raisonnement aux fonctions de deux variables.</p>
                </div>
                <div className="maths-programme-card">
                  <span className="maths-programme-index">02</span>
                  <strong>60 sections</strong>
                  <p>Trois sections par chapitre : socle, résultat central, méthode et vigilance.</p>
                </div>
                <div className="maths-programme-card">
                  <span className="maths-programme-index">03</span>
                  <strong>12 figures</strong>
                  <p>Des schémas commentés pour les ensembles, le plan complexe, les suites, les matrices et les surfaces.</p>
                </div>
              </div>
            </div>

            {MATHS_COMMUN_SEMESTERS.map((semester) => (
              <section
                className="maths-semester"
                key={semester.number}
                aria-labelledby={`semestre-${semester.number}`}
              >
                <header className="maths-semester-head">
                  <span className="maths-semester-index" aria-hidden="true">
                    {String(semester.number).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-dot" />
                      {semester.eyebrow}
                    </p>
                    <h2 id={`semestre-${semester.number}`}>{semester.title}</h2>
                  </div>
                  <span className="maths-semester-count">{semester.chapters.length} chapitres</span>
                </header>

                <div className="maths-chapter-grid">
                  {semester.chapters.map((chapter) => (
                    <Link className="maths-chapter-card" href={mathsChapterPath(chapter)} key={chapter.id}>
                      <span className="maths-chapter-card-top">
                        <span className="maths-chapter-card-index">
                          {String(chapter.number).padStart(2, "0")}
                        </span>
                        <span className="maths-chapter-tag">{chapter.tag}</span>
                      </span>
                      <span className="maths-chapter-card-title">{chapter.title}</span>
                      {chapter.subtitle ? (
                        <span className="maths-chapter-card-subtitle">{chapter.subtitle}</span>
                      ) : null}
                      <span className="maths-chapter-card-foot">
                        {chapter.objectives.length} objectifs · {chapter.sections.length} sections
                        <Icon name="arrowRight" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}

            <div className="maths-sources">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Pour aller plus loin
              </p>
              <h2>Les sources du cours.</h2>
              <p>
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
            </div>

            <div className="reader-pager">
              <Link className="reader-pager-link" href="/cours">
                <Icon name="arrowLeft" />
                <span>
                  <small>Bibliothèque</small>
                  Tous les cours
                </span>
              </Link>
              <Link className="reader-pager-link reader-pager-link--next" href={mathsChapterPath(firstChapter)}>
                <Icon name="arrowRight" />
                <span>
                  <small>Commencer</small>
                  Chapitre 1
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
