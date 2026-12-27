import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { count, desc, eq } from "drizzle-orm";

import { userCompleted, userLikes, userSaves } from "@/db/schema";
import { signOut } from "@/lib/auth/actions";
import { getSessionUserResult } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import { getCourses, getExercise } from "@/lib/content/public";
import { getLibraryCourse, type LibraryCourse } from "@/lib/content/course-library";
import { getPracticeExercise } from "@/lib/content/practice-exercises";
import { getPracticeProblem } from "@/lib/content/practice-problems";
import type { PracticeExercise, PracticeProblem } from "@/lib/content/practice-types";
import type { Course, Exercise } from "@/lib/content/types";
import { CourseCard } from "@/components/content/course-card";
import { ExerciseCard } from "@/components/content/exercise-card";
import { LibraryCourseCard } from "@/components/content/library-course-card";
import { PracticeExerciseCard } from "@/components/content/practice-exercise-card";
import { PracticeProblemCard } from "@/components/content/practice-problem-card";
import { Icon } from "@/components/icons";
import { ProfileSettings } from "@/components/profile/profile-settings";
import { initials } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

type ResolvedCourse =
  | { kind: "legacy"; course: Course }
  | { kind: "library"; course: LibraryCourse };

type ResolvedExercise =
  | { kind: "practice"; exercise: PracticeExercise }
  | { kind: "legacy"; exercise: Exercise };

// Session-dependent page: must never be prerendered statically (reading
// `headers()` during a static render turns the login redirect into a 500
// under OpenNext — "Page changed from static to dynamic at runtime").
export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Mon profil",
  description: "Ton espace personnel MEDIL : progression, cours sauvegardés et préférences.",
  path: "/profil",
  noindex: true,
});

export default async function ProfilePage() {
  const { user, error: sessionError } = await getSessionUserResult();

  if (!user) {
    if (!sessionError) redirect("/connexion?next=/profil");

    return (
      <section className="section">
        <div className="container">
          <div className="empty-state profile-session-error">
            <span className="empty-icon">
              <Icon name="lock" />
            </span>
            <h3>Impossible de vérifier ta session.</h3>
            <p>Un incident temporaire empêche l’accès à ton espace. Réessaie dans un instant.</p>
            <a className="btn btn--dark" href="/profil">
              Réessayer <Icon name="arrowRight" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  const db = await getDb();

  let savesCount = 0;
  let completedCount = 0;
  let likesCount = 0;
  const savedCourseIds: string[] = [];
  const savedExerciseIds: string[] = [];
  const savedProblemIds: string[] = [];

  if (db) {
    try {
      const [completed, likes, savedRows] = await Promise.all([
        db
          .select({ value: count() })
          .from(userCompleted)
          .where(eq(userCompleted.userId, user.id)),
        db
          .select({ value: count() })
          .from(userLikes)
          .where(eq(userLikes.userId, user.id)),
        db
          .select({ itemType: userSaves.itemType, itemId: userSaves.itemId })
          .from(userSaves)
          .where(eq(userSaves.userId, user.id))
          .orderBy(desc(userSaves.createdAt)),
      ]);

      completedCount = completed[0]?.value ?? 0;
      likesCount = likes[0]?.value ?? 0;
      savesCount = savedRows.length;
      for (const row of savedRows) {
        if (row.itemType === "course") savedCourseIds.push(row.itemId);
        else if (row.itemType === "exercise") savedExerciseIds.push(row.itemId);
        else if (row.itemType === "problem") savedProblemIds.push(row.itemId);
      }
    } catch (error) {
      console.error("[profil] stats:", error);
    }
  }

  const allCourses = await getCourses();
  const coursesById = new Map(allCourses.map((course) => [course.id, course]));
  const savedCourses = savedCourseIds
    .map((id): ResolvedCourse | null => {
      const legacy = coursesById.get(id);
      if (legacy) return { kind: "legacy", course: legacy };
      const library = getLibraryCourse(id);
      if (library) return { kind: "library", course: library };
      return null;
    })
    .filter((entry): entry is ResolvedCourse => entry !== null);

  const savedExercises = (
    await Promise.all(
      savedExerciseIds.map(async (id): Promise<ResolvedExercise | null> => {
        const practice = getPracticeExercise(id);
        if (practice) return { kind: "practice", exercise: practice };
        const legacy = await getExercise(id);
        return legacy ? { kind: "legacy", exercise: legacy } : null;
      }),
    )
  ).filter((entry): entry is ResolvedExercise => entry !== null);

  const savedProblems = savedProblemIds
    .map((id) => getPracticeProblem(id))
    .filter((problem): problem is PracticeProblem => problem !== null);

  const name = String(user.name || user.email?.split("@")[0] || "Taupin MEDIL").trim();
  const rawGrade = String(user.grade ?? "").trim();
  const grade = rawGrade || "Membre MEDIL";
  const isAdmin = Boolean(user.isAdmin);
  const avatarUrl = String(user.avatarUrl || user.image || "").trim();
  const firstName = name.split(/\s+/)[0] || name;

  const created = user.createdAt instanceof Date ? user.createdAt : new Date(user.createdAt);
  const memberSince = Number.isNaN(created.getTime())
    ? null
    : new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(created);

  const shortcuts = [
    {
      href: "/cours",
      icon: "book" as const,
      title: "Mes cours",
      description: "Chapitres et polycopiés",
    },
    {
      href: "/exercices",
      icon: "target" as const,
      title: "Mes exercices",
      description: "Fiches Henri-IV et entraînement",
    },
    {
      href: "/problemes",
      icon: "file" as const,
      title: "Mes problèmes",
      description: "Problèmes et séries longues",
    },
    {
      href: "/forum",
      icon: "forum" as const,
      title: "Forum",
      description: "Entraide entre taupins",
    },
    ...(isAdmin
      ? [
          {
            href: "/admin",
            icon: "settings" as const,
            title: "Studio admin",
            description: "Gérer le contenu MEDIL",
          },
        ]
      : []),
  ];

  return (
    <>
      <section className="profile-hero">
        <div className="profile-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="profile-hero-inner">
            <div className="profile-hero-copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-dot" />
                Mon espace MEDIL
              </p>
              <h1>
                Bonjour,
                <br />
                <span className="serif-italic">{firstName}.</span>
              </h1>
              <p className="profile-hero-description">
                Ton espace personnel : progression, cours, exercices et problèmes sauvegardés,
                et réglages du compte.
              </p>
              <div className="profile-hero-meta">
                <span className="hero-meta-pill">
                  <Icon name="mail" />
                  <span className="profile-hero-meta-text">{user.email}</span>
                </span>
                <span className="hero-meta-pill">
                  <Icon name="sparkles" />
                  <span className="profile-hero-meta-text">{grade}</span>
                </span>
                {isAdmin ? (
                  <span className="hero-meta-pill profile-hero-admin">
                    <Icon name="settings" /> Admin
                  </span>
                ) : null}
              </div>
              <div className="profile-hero-actions">
                <Link className="btn btn--lime btn--lg" href="/cours">
                  Continuer mes cours <Icon name="arrowRight" />
                </Link>
                <a className="btn btn--ghost btn--lg" href="#parametres">
                  Paramètres du profil
                </a>
              </div>
            </div>

            <div className="profile-hero-card">
              <div className="profile-hero-avatar">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarUrl} alt="" referrerPolicy="no-referrer" />
                ) : (
                  <span>{initials(name)}</span>
                )}
              </div>
              <div className="profile-hero-card-copy">
                <span className="profile-hero-card-label">Compte MEDIL</span>
                <strong>{name}</strong>
                <span>{memberSince ? `Membre depuis ${memberSince}` : grade}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="profile-section">
        <div className="container">
          <div className="profile-stats" role="group" aria-label="Tes statistiques">
            <div className="profile-stat profile-stat--lime">
              <span className="profile-stat-icon">
                <Icon name="bookmark" />
              </span>
              <div className="profile-stat-copy">
                <strong>{savesCount}</strong>
                <span>Ressources sauvegardées</span>
              </div>
            </div>
            <div className="profile-stat profile-stat--sky">
              <span className="profile-stat-icon">
                <Icon name="checkCircle" />
              </span>
              <div className="profile-stat-copy">
                <strong>{completedCount}</strong>
                <span>Cours terminés</span>
              </div>
            </div>
            <div className="profile-stat profile-stat--lilac">
              <span className="profile-stat-icon">
                <Icon name="heart" />
              </span>
              <div className="profile-stat-copy">
                <strong>{likesCount}</strong>
                <span>Réactions</span>
              </div>
            </div>
          </div>

          <div className="profile-layout">
            <div className="profile-main">
              <section
                className="profile-panel profile-panel--saved"
                id="cours-sauvegardes"
                aria-labelledby="profile-saved-title"
              >
                <div className="profile-panel-head">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-dot" />
                      Ta bibliothèque
                    </p>
                    <h2 id="profile-saved-title">Cours sauvegardés</h2>
                  </div>
                  <span className="profile-count-pill">
                    <Icon name="bookmark" /> {savedCourses.length} cours
                  </span>
                </div>

                {savedCourses.length === 0 ? (
                  <div className="profile-empty">
                    <span className="profile-empty-icon">
                      <Icon name="bookmark" />
                    </span>
                    <div className="profile-empty-copy">
                      <h3>Ta liste est encore vide.</h3>
                      <p>
                        Parcours la bibliothèque et clique sur l’icône favori d’un cours pour le
                        retrouver ici.
                      </p>
                    </div>
                    <Link className="btn btn--dark" href="/cours">
                      Explorer les cours <Icon name="arrowUpRight" />
                    </Link>
                  </div>
                ) : (
                  <div className="profile-saved-grid">
                    {savedCourses.map((entry) =>
                      entry.kind === "legacy" ? (
                        <CourseCard
                          key={`legacy-${entry.course.id}`}
                          course={entry.course}
                          initialSaved
                        />
                      ) : (
                        <LibraryCourseCard
                          key={entry.course.id}
                          course={entry.course}
                          initialSaved
                        />
                      ),
                    )}
                  </div>
                )}
              </section>

              <section
                className="profile-panel profile-panel--saved"
                id="exercices-sauvegardes"
                aria-labelledby="profile-saved-exercises-title"
              >
                <div className="profile-panel-head">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-dot" />
                      Ta bibliothèque
                    </p>
                    <h2 id="profile-saved-exercises-title">Exercices sauvegardés</h2>
                  </div>
                  <span className="profile-count-pill">
                    <Icon name="bookmark" /> {savedExercises.length} exercice
                    {savedExercises.length === 1 ? "" : "s"}
                  </span>
                </div>

                {savedExercises.length === 0 ? (
                  <div className="profile-empty">
                    <span className="profile-empty-icon">
                      <Icon name="target" />
                    </span>
                    <div className="profile-empty-copy">
                      <h3>Aucun exercice sauvegardé.</h3>
                      <p>
                        Parcours la banque d’exercices et clique sur le marque-page d’un énoncé
                        pour le retrouver ici.
                      </p>
                    </div>
                    <Link className="btn btn--dark" href="/exercices">
                      Explorer les exercices <Icon name="arrowUpRight" />
                    </Link>
                  </div>
                ) : (
                  <div className="profile-saved-grid">
                    {savedExercises.map((entry, index) =>
                      entry.kind === "practice" ? (
                        <PracticeExerciseCard
                          key={`practice-${entry.exercise.id}`}
                          exercise={entry.exercise}
                          index={index}
                          initialSaved
                        />
                      ) : (
                        <ExerciseCard
                          key={`legacy-${entry.exercise.id}`}
                          exercise={entry.exercise}
                          index={index}
                          initialSaved
                        />
                      ),
                    )}
                  </div>
                )}
              </section>

              <section
                className="profile-panel profile-panel--saved"
                id="problemes-sauvegardes"
                aria-labelledby="profile-saved-problems-title"
              >
                <div className="profile-panel-head">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-dot" />
                      Ta bibliothèque
                    </p>
                    <h2 id="profile-saved-problems-title">Problèmes sauvegardés</h2>
                  </div>
                  <span className="profile-count-pill">
                    <Icon name="bookmark" /> {savedProblems.length} problème
                    {savedProblems.length === 1 ? "" : "s"}
                  </span>
                </div>

                {savedProblems.length === 0 ? (
                  <div className="profile-empty">
                    <span className="profile-empty-icon">
                      <Icon name="book" />
                    </span>
                    <div className="profile-empty-copy">
                      <h3>Aucun problème sauvegardé.</h3>
                      <p>
                        Retrouve les problèmes Medil, Troesch, Bibmath, Exo7 et les annales, puis
                        garde-les sous la main avec le marque-page.
                      </p>
                    </div>
                    <Link className="btn btn--dark" href="/problemes">
                      Explorer les problèmes <Icon name="arrowUpRight" />
                    </Link>
                  </div>
                ) : (
                  <div className="profile-saved-grid">
                    {savedProblems.map((problem, index) => (
                      <PracticeProblemCard
                        key={problem.id}
                        problem={problem}
                        index={index}
                        initialSaved
                      />
                    ))}
                  </div>
                )}
              </section>

              <section
                className="profile-panel profile-panel--settings"
                id="parametres"
                aria-label="Paramètres du profil"
              >
                <ProfileSettings
                  initialName={name}
                  initialGrade={rawGrade}
                  initialAvatarUrl={avatarUrl}
                  initialEmail={user.email ?? ""}
                />
              </section>
            </div>

            <aside className="profile-sidebar" aria-label="Raccourcis et session">
              <section className="profile-panel profile-shortcuts-panel">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Accès rapides
                </p>
                <h2>Reprendre où tu en étais</h2>
                <div className="profile-shortcuts">
                  {shortcuts.map((item) => (
                    <Link key={item.href} className="profile-shortcut" href={item.href}>
                      <span className="profile-shortcut-icon">
                        <Icon name={item.icon} />
                      </span>
                      <span className="profile-shortcut-copy">
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </span>
                      <Icon name="arrowUpRight" />
                    </Link>
                  ))}
                </div>
              </section>

              <section className="profile-panel profile-session-panel">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Session
                </p>
                <p className="profile-session-text">
                  Connecté avec
                  <strong>{user.email}</strong>
                </p>
                <form action={signOut}>
                  <button className="btn btn--ghost-dark btn--full" type="submit">
                    <Icon name="logout" /> Se déconnecter
                  </button>
                </form>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
