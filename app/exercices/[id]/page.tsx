import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { StarRow } from "@/components/content/stars";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PracticeAlignedCourse,
  PracticeDifficultyBadge,
  PracticeLevelChips,
  PracticeSourceBadge,
} from "@/components/content/practice-badges";
import { PracticeExerciseCard } from "@/components/content/practice-exercise-card";
import { getExercise } from "@/lib/content/public";
import {
  getPracticeExercise,
  getRelatedPracticeExercises,
} from "@/lib/content/practice-exercises";
import {
  difficultyLabel,
  getPracticeSource,
  type PracticeExercise,
} from "@/lib/content/practice-types";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const practice = getPracticeExercise(id);
  if (practice) {
    return buildMetadata({
      title: `${practice.title} — Exercice ${practice.subject} ${practice.levels.join(" / ")}`,
      description: toPlainText(practice.teaser, 300),
      path: `/exercices/${encodeURIComponent(id)}`,
      type: "article",
    });
  }

  const exercise = await getExercise(id);
  if (!exercise) return {};

  return buildMetadata({
    title: `${exercise.title} — Exercice ${exercise.subject}${
      exercise.level ? ` ${exercise.level}` : ""
    }`,
    description: toPlainText(
      exercise.teaser ??
        exercise.statement ??
        `Exercice de ${exercise.subject} corrigé pas à pas, avec méthode et rédaction.`,
    ),
    path: `/exercices/${encodeURIComponent(id)}`,
    type: "article",
  });
}

function PracticeExerciseDetail({ exercise }: { exercise: PracticeExercise }) {
  const source = getPracticeSource(exercise.source);
  const related = getRelatedPracticeExercises(exercise, 4);
  const isSheet = exercise.kind === "sheet";
  const sourceUrl = exercise.url ?? (source.url.startsWith("http") ? source.url : null);
  const pdfUrl = exercise.pdfUrl;
  const indicationsUrl = exercise.indicationsUrl;

  return (
    <>
      <section className="page-hero practice-detail-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link className="back-link" href="/exercices">
              <Icon name="arrowLeft" /> Tous les exercices
            </Link>
            <div className="practice-detail-badges">
              <PracticeSourceBadge sourceId={exercise.source} />
              <PracticeDifficultyBadge difficulty={exercise.difficulty} />
              <span className="reader-badge">{exercise.subject}</span>
              <PracticeLevelChips levels={exercise.levels} />
            </div>
            <h1>{exercise.title}</h1>
            <p className="page-hero-description">{exercise.teaser}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="target" /> Difficulté {exercise.difficulty}/5 ·{" "}
                {difficultyLabel(exercise.difficulty)}
              </span>
              <span className="hero-meta-pill">
                <Icon name={isSheet ? "file" : "clock"} />{" "}
                {isSheet ? "Fiche PDF + indications" : `${exercise.minutes} min`}
              </span>
              {exercise.origin ? (
                <span className="hero-meta-pill">
                  <Icon name="user" /> {exercise.origin}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section practice-detail-section">
        <div className="container">
          <div className="practice-detail-layout">
            <div className="practice-detail-main">
              <div className="practice-detail-card">
                <div className="practice-detail-statement">
                  <p className="eyebrow">
                    <span className="eyebrow-dot" /> Énoncé
                  </p>
                  <div
                    className="exercise-statement"
                    dangerouslySetInnerHTML={{ __html: renderRichText(exercise.statement) }}
                  />
                  {exercise.equation ? (
                    <div className="exercise-hero-equation">
                      <Tex expression={exercise.equation} display />
                    </div>
                  ) : null}
                  {exercise.hint ? (
                    <details className="practice-hint">
                      <summary>
                        <Icon name="lightbulb" /> Indice (à ouvrir après avoir cherché)
                      </summary>
                      <p dangerouslySetInnerHTML={{ __html: renderRichText(exercise.hint) }} />
                    </details>
                  ) : null}
                  {isSheet && pdfUrl ? (
                    <div className="practice-sheet-actions">
                      <a
                        className="btn btn--dark"
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon name="file" /> Énoncés PDF
                      </a>
                      {indicationsUrl ? (
                        <a
                          className="btn btn--outline"
                          href={indicationsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon name="lightbulb" /> Indications PDF
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {exercise.solution.length > 0 ? (
                  <div className="solution-panel practice-solution">
                    <p className="eyebrow">
                      <span className="eyebrow-dot" /> Correction guidée
                    </p>
                    <div className="full-solution">
                      {exercise.solution.map((step, index) => (
                        <div className="full-solution-step" key={index}>
                          <span className="solution-step-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3>{step.title}</h3>
                            <p dangerouslySetInnerHTML={{ __html: renderRichText(step.text) }} />
                            {step.equation ? (
                              <div className="solution-equation">
                                <Tex expression={step.equation} display />
                              </div>
                            ) : null}
                          </div>
                        </div>
                      ))}
                      {exercise.answer ? (
                        <div className="final-answer">
                          <span>
                            <Icon name="checkCircle" /> Réponse finale
                          </span>
                          <div>
                            <Tex expression={exercise.answer} display />
                          </div>
                        </div>
                      ) : null}
                      <div className="solution-verified">
                        <Icon name="checkCircle" /> Relu et vérifié par l’équipe Medil
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="practice-sheet-note">
                    <Icon name="book" />
                    <div>
                      <strong>Fiche d’exercices officielle.</strong>
                      <p>
                        Les énoncés et les indications sont fournis dans les PDF de l’auteur. Cette
                        fiche est rattachée aux chapitres Medil qu’elle traite pour t’éviter de
                        chercher le bon document.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <aside className="practice-detail-aside">
              <div className="practice-fact-card">
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> Fiche de l’exercice
                </p>
                <h2>Repères</h2>
                <dl className="practice-facts">
                  <div>
                    <dt>Matière</dt>
                    <dd>{exercise.subject}</dd>
                  </div>
                  <div>
                    <dt>Filières</dt>
                    <dd>{exercise.levels.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Difficulté</dt>
                    <dd>
                      {exercise.difficulty}/5 · {difficultyLabel(exercise.difficulty)}
                    </dd>
                  </div>
                  <div>
                    <dt>Durée conseillée</dt>
                    <dd>{isSheet ? "45 min" : `${exercise.minutes} min`}</dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>{source.name}</dd>
                  </div>
                  {exercise.origin ? (
                    <div className="practice-facts-wide">
                      <dt>Origine</dt>
                      <dd>{exercise.origin}</dd>
                    </div>
                  ) : null}
                </dl>

                <PracticeAlignedCourse
                  subject={exercise.subject}
                  levels={exercise.levels}
                  chapters={exercise.chapters}
                />

                {sourceUrl ? (
                  <a
                    className="btn btn--outline btn--full"
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="link" /> Voir la source
                  </a>
                ) : null}
                <Link className="btn btn--dark btn--full" href="/exercices">
                  Toute la banque d’exercices <Icon name="arrowRight" />
                </Link>
              </div>
            </aside>
          </div>

          {related.length > 0 ? (
            <section className="practice-related" aria-labelledby="practice-related-title">
              <div className="practice-related-head">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" /> Même chapitre
                  </p>
                  <h2 id="practice-related-title">À enchaîner après celui-ci.</h2>
                </div>
                <Link className="text-link text-link--dark" href="/exercices">
                  Tous les exercices <Icon name="arrowRight" />
                </Link>
              </div>
              <div className="practice-grid">
                {related.map((item, index) => (
                  <PracticeExerciseCard key={item.id} exercise={item} index={index} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </>
  );
}

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const practice = getPracticeExercise(id);
  if (practice) {
    return (
      <>
        <JsonLd
          data={[
            breadcrumbJsonLd([
              { name: "Accueil", path: "/" },
              { name: "Exercices", path: "/exercices" },
              { name: practice.title, path: `/exercices/${encodeURIComponent(id)}` },
            ]),
            learningResourceJsonLd({
              name: practice.title,
              description: toPlainText(practice.teaser, 300),
              path: `/exercices/${encodeURIComponent(id)}`,
              resourceType: "Exercice corrigé",
              subject: practice.subject,
              level: practice.levels.join(", "),
            }),
          ]}
        />
        <PracticeExerciseDetail exercise={practice} />
      </>
    );
  }

  const exercise = await getExercise(id);
  if (!exercise) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Exercices", path: "/exercices" },
            { name: exercise.title, path: `/exercices/${encodeURIComponent(id)}` },
          ]),
          learningResourceJsonLd({
            name: exercise.title,
            description: toPlainText(exercise.teaser ?? exercise.statement, 300),
            path: `/exercices/${encodeURIComponent(id)}`,
            resourceType: "Exercice corrigé",
            subject: exercise.subject,
            level: exercise.level,
          }),
        ]}
      />
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link
              className="back-link"
              href="/exercices"
              style={{ color: "rgba(255,255,255,0.7)", marginBottom: 16, display: "inline-flex" }}
            >
              <Icon name="arrowLeft" /> Tous les exercices
            </Link>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              {exercise.subject} · {exercise.level ?? "Tous niveaux"}
            </p>
            <h1>{exercise.title}</h1>
            <p className="page-hero-description">{exercise.teaser}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="target" /> {exercise.source ?? "MEDIL"}
              </span>
              <span className="hero-meta-pill">
                <StarRow count={exercise.stars} label={false} />
              </span>
              <span className="hero-meta-pill">
                <Icon name="clock" /> {exercise.minutes ?? "—"} min
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="exercise-modal"
            style={{
              background: "var(--white)",
              borderRadius: 24,
              padding: 32,
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div className="exercise-modal-body" style={{ display: "grid", gap: 24 }}>
              <div className="exercise-statement-panel">
                <div className="panel-label">
                  <Icon name="file" /> Énoncé
                </div>
                <div
                  className="exercise-statement"
                  dangerouslySetInnerHTML={{ __html: renderRichText(exercise.statement) }}
                />
                <div className="exercise-hero-equation">
                  <Tex expression={exercise.equation} display />
                </div>
                {exercise.hint ? (
                  <div className="hint-box">
                    <p>{exercise.hint}</p>
                  </div>
                ) : null}
              </div>

              <div className="solution-panel">
                <div className="panel-label">
                  <Icon name="sparkles" /> Correction guidée
                </div>
                <div className="full-solution">
                  {exercise.solution.map((step, index) => (
                    <div className="full-solution-step" key={index}>
                      <span className="solution-step-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{step.title}</h3>
                        <p dangerouslySetInnerHTML={{ __html: renderRichText(step.text) }} />
                        {step.equation ? (
                          <div className="solution-equation">
                            <Tex expression={step.equation} display />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                  <div className="final-answer">
                    <span>
                      <Icon name="checkCircle" /> Réponse finale
                    </span>
                    <div>
                      <Tex expression={exercise.answer} display />
                    </div>
                  </div>
                  <div className="solution-verified">
                    <Icon name="checkCircle" /> Vérifié par un professeur de CPGE · 2 relectures
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
