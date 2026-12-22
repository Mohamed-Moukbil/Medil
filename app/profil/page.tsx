import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { and, count, desc, eq } from "drizzle-orm";

import { userCompleted, userLikes, userSaves } from "@/db/schema";
import { signOut } from "@/lib/auth/actions";
import { getSessionUserResult } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import { getCourses } from "@/lib/content/public";
import { CourseCard } from "@/components/content/course-card";
import { Icon } from "@/components/icons";
import { ProfileSettings } from "@/components/profile/profile-settings";
import { initials } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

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
  let savedCourseIds: string[] = [];

  if (db) {
    try {
      const [saves, completed, likes, savedRows] = await Promise.all([
        db
          .select({ value: count() })
          .from(userSaves)
          .where(eq(userSaves.userId, user.id)),
        db
          .select({ value: count() })
          .from(userCompleted)
          .where(eq(userCompleted.userId, user.id)),
        db
          .select({ value: count() })
          .from(userLikes)
          .where(eq(userLikes.userId, user.id)),
        db
          .select({ itemId: userSaves.itemId })
          .from(userSaves)
          .where(and(eq(userSaves.userId, user.id), eq(userSaves.itemType, "course")))
          .orderBy(desc(userSaves.createdAt)),
      ]);

      savesCount = saves[0]?.value ?? 0;
      completedCount = completed[0]?.value ?? 0;
      likesCount = likes[0]?.value ?? 0;
      savedCourseIds = savedRows.map((row) => row.itemId);
    } catch (error) {
      console.error("[profil] stats:", error);
    }
  }

  const allCourses = await getCourses();
  const coursesById = new Map(allCourses.map((course) => [course.id, course]));
  const savedCourses = savedCourseIds
    .map((id) => coursesById.get(id))
    .filter((course): course is (typeof allCourses)[number] => Boolean(course));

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
                Ton espace personnel : progression, cours sauvegardés et réglages du compte.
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
                    {savedCourses.map((course) => (
                      <CourseCard key={course.id} course={course} />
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
