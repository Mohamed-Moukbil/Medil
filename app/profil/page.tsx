import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { and, count, desc, eq } from "drizzle-orm";

import { userCompleted, userLikes, userSaves } from "@/db/schema";
import { signOut } from "@/lib/auth/actions";
import { getSessionUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import { getCourses } from "@/lib/content/public";
import { CourseCard } from "@/components/content/course-card";
import { Icon } from "@/components/icons";
import { ProfileSettings } from "@/components/profile/profile-settings";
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
  const user = await getSessionUser();
  if (!user) redirect("/connexion?next=/profil");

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

  const name = user.name || user.email?.split("@")[0] || "Taupin MEDIL";
  const grade = user.grade || "Membre MEDIL";
  const isAdmin = Boolean(user.isAdmin);
  const avatarUrl = String(user.avatarUrl || user.image || "").trim();

  return (
    <section className="section">
      <div className="container">
        <div className="profile-modal" style={{ maxWidth: 640, margin: "0 auto" }}>
          <div className="profile-head">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="profile-avatar profile-avatar--photo" src={avatarUrl} alt="" referrerPolicy="no-referrer" />
            ) : (
              <span className="profile-avatar">{name.slice(0, 2).toUpperCase()}</span>
            )}
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Mon espace
              </p>
              <h2>{name}</h2>
              <p>{user.email}</p>
              <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{grade}</p>
            </div>
          </div>
          <div className="profile-stats">
            <div>
              <strong>{savesCount}</strong>
              <span>ressources sauvegardées</span>
            </div>
            <div>
              <strong>{completedCount}</strong>
              <span>cours terminés</span>
            </div>
            <div>
              <strong>{likesCount}</strong>
              <span>réactions</span>
            </div>
          </div>
          <div className="profile-saved" style={{ marginTop: 22 }}>
            <p className="eyebrow" style={{ marginBottom: 10 }}>
              <span className="eyebrow-dot" />
              Cours sauvegardés
            </p>
            {savedCourses.length === 0 ? (
              <p style={{ color: "var(--ink-muted)", fontSize: 13 }}>
                Tu n’as encore sauvegardé aucun cours. Parcours la bibliothèque et clique sur l’icône favori pour les retrouver ici.
              </p>
            ) : (
              <div className="course-grid" style={{ gridTemplateColumns: "1fr" }}>
                {savedCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </div>
          <ProfileSettings
            initialName={name}
            initialGrade={grade}
            initialAvatarUrl={avatarUrl}
            initialEmail={user.email ?? ""}
          />
          <div className="profile-shortcuts">
            <Link href="/cours" className="profile-shortcut">
              <Icon name="book" /> Continuer mes cours <Icon name="arrowUpRight" />
            </Link>
            <Link href="/exercices" className="profile-shortcut">
              <Icon name="target" /> Mes exercices <Icon name="arrowUpRight" />
            </Link>
            <Link href="/forum" className="profile-shortcut">
              <Icon name="forum" /> Mes discussions <Icon name="arrowUpRight" />
            </Link>
            {isAdmin ? (
              <Link href="/admin" className="profile-shortcut">
                <Icon name="settings" /> Studio admin <Icon name="arrowUpRight" />
              </Link>
            ) : null}
          </div>
          <div className="profile-footer">
            <form action={signOut}>
              <button className="btn btn--outline" type="submit">
                <Icon name="logout" /> Se déconnecter
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
