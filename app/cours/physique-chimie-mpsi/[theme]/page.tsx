import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PHYSIQUE_CHIMIE_MPSI_COURSE,
  PHYSIQUE_CHIMIE_MPSI_THEMES,
  getPhysiqueChimieTheme,
  getPhysiqueChimieThemeNeighbours,
  physiqueChimieThemePath,
} from "@/lib/content/physique-chimie-mpsi";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

type ThemePageProps = {
  params: Promise<{ theme: string }>;
};

export function generateStaticParams() {
  return PHYSIQUE_CHIMIE_MPSI_THEMES.map((theme) => ({ theme: theme.id }));
}

export async function generateMetadata({ params }: ThemePageProps): Promise<Metadata> {
  const { theme: themeId } = await params;
  const theme = getPhysiqueChimieTheme(themeId);
  if (!theme) return {};

  return buildMetadata({
    title: `${theme.title} — Physique-chimie MPSI`,
    description: toPlainText(
      `Programme officiel de physique-chimie MPSI, semestre ${theme.semester}, thème ${theme.theme} : ${theme.sections.map((section) => section.title).join(", ")}.`,
      300,
    ),
    path: physiqueChimieThemePath(theme),
    type: "article",
  });
}

export default async function PhysiqueChimieThemePage({ params }: ThemePageProps) {
  const { theme: themeId } = await params;
  const theme = getPhysiqueChimieTheme(themeId);
  if (!theme) notFound();

  const { previous, next } = getPhysiqueChimieThemeNeighbours(theme.id);
  const programmeUrl = PHYSIQUE_CHIMIE_MPSI_COURSE.sources[0]?.url;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Physique-chimie MPSI", path: PHYSIQUE_CHIMIE_MPSI_COURSE.path },
            { name: theme.title, path: physiqueChimieThemePath(theme) },
          ]),
          learningResourceJsonLd({
            name: `${theme.title} — Physique-chimie MPSI`,
            description: toPlainText(
              `Programme officiel de physique-chimie MPSI, semestre ${theme.semester}, thème ${theme.theme}.`,
              300,
            ),
            path: physiqueChimieThemePath(theme),
            resourceType: "Cours",
            subject: "Physique-chimie",
            level: "MPSI",
            datePublished: "2026-12-09",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={PHYSIQUE_CHIMIE_MPSI_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les thèmes
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Semestre {theme.semester} · Thème {theme.theme} · Physique-chimie MPSI
            </p>
            <h1>{theme.title}</h1>
            <p className="maths-course-lead">
              Programme officiel de physique-chimie MPSI — semestre {theme.semester}, thème{" "}
              {theme.theme}.
            </p>
            <div className="maths-course-facts">
              <span>
                <strong>{theme.sections.length}</strong>
                <small>sections</small>
              </span>
              <span>
                <strong>S{theme.semester}</strong>
                <small>semestre</small>
              </span>
              <span>
                <strong>Thème {theme.theme}</strong>
                <small>programme officiel</small>
              </span>
              <span>
                <strong>MPSI</strong>
                <small>filière</small>
              </span>
            </div>
            {programmeUrl ? (
              <div className="maths-course-actions">
                <a
                  className="btn btn--outline"
                  href={programmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Programme officiel <Icon name="arrowUpRight" />
                </a>
              </div>
            ) : null}
          </header>

          <ol className="programme-outline">
            {theme.sections.map((section) => (
              <li
                className="programme-outline-group"
                id={`${theme.id}-${section.id}`}
                key={section.id}
              >
                <div className="programme-outline-head">
                  <span className="programme-outline-num">{section.number}</span>
                  <h2>{section.title}</h2>
                </div>

                {section.items?.length ? (
                  <ol className="programme-outline-items">
                    {section.items.map((item) => (
                      <li key={item.number}>
                        <span className="programme-outline-item-num">{item.number}</span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </li>
            ))}
          </ol>

          <nav className="maths-course-pager" aria-label="Navigation entre les thèmes">
            {previous ? (
              <Link className="maths-course-pager-link" href={physiqueChimieThemePath(previous)}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Thème {previous.theme} · Semestre {previous.semester}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={PHYSIQUE_CHIMIE_MPSI_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Physique-chimie MPSI</small>
                  Tous les thèmes
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={physiqueChimieThemePath(next)}
              >
                <span>
                  <small>Thème {next.theme} · Semestre {next.semester}</small>
                  {next.title}
                </span>
                <Icon name="arrowRight" />
              </Link>
            ) : (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={PHYSIQUE_CHIMIE_MPSI_COURSE.path}
              >
                <span>
                  <small>Fin du programme</small>
                  Tous les thèmes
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
