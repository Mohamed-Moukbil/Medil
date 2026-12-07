import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { PaperCard } from "@/components/content/paper-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getPapers } from "@/lib/content/public";
import { getConcoursPage } from "@/lib/content/concours-pages";
import {
  getEcolePage,
  type EcolePage,
} from "@/lib/content/ecoles";
import {
  breadcrumbJsonLd,
  educationalOrganizationJsonLd,
} from "@/lib/seo";

export async function EcolePageView({ slug }: { slug: string }) {
  const ecole = getEcolePage(slug);
  if (!ecole) notFound();

  const concours = getConcoursPage(ecole.concoursSlug);
  const allPapers = await getPapers();
  const papers = allPapers
    .filter((paper) => paper.school === ecole.school)
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "fr"));
  const recentPapers = papers.slice(0, 4);
  const related = ecole.related
    .map((relatedSlug) => getEcolePage(relatedSlug))
    .filter((item): item is EcolePage => item !== null);
  const path = `/ecoles/${ecole.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Écoles", path: "/ecoles" },
            { name: ecole.name, path },
          ]),
          educationalOrganizationJsonLd({
            name: ecole.name,
            description: ecole.metaDescription,
            path,
            city: ecole.city,
          }),
        ]}
      />

      <section className="page-hero page-hero--ecole">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link className="back-link" href="/ecoles">
              <Icon name="arrowLeft" /> Toutes les écoles
            </Link>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              École · {ecole.school}
            </p>
            <h1>
              {ecole.name}
              <br />
              <span className="serif-italic">{ecole.tagline}.</span>
            </h1>
            <p className="page-hero-description">{ecole.heroDescription}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="home" /> {ecole.city}
              </span>
              <span className="hero-meta-pill">
                <Icon name="trophy" /> Concours {ecole.concoursName}
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {papers.length} sujet{papers.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section concours-page-section">
        <div className="container">
          <div className="concours-page-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> L’école
            </p>
            <h2>Comprendre {ecole.shortName} avant de candidater.</h2>
            {ecole.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="concours-page-grid">
            {ecole.focus.map((item, index) => (
              <article className="concours-page-card" key={item.title}>
                <span className="concours-page-card-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section concours-ecoles-section">
        <div className="container">
          <div className="ecole-annales-card">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" /> Les annales
              </p>
              <h2>Préparer {ecole.shortName} avec les sujets du concours.</h2>
              <p>
                {ecole.name} recrute par le concours {ecole.concoursName}. Les sujets
                officiels — et leurs corrigés lorsqu’ils existent — sont regroupés sur
                la page du concours.
              </p>
              <div className="ecole-annales-actions">
                {concours ? (
                  <Link className="btn btn--dark" href={`/concours/${concours.slug}#sujets`}>
                    <Icon name="file" /> Annales {ecole.concoursName}
                  </Link>
                ) : null}
                <Link className="btn btn--outline" href="/cours">
                  <Icon name="book" /> Réviser le cours
                </Link>
              </div>
            </div>
            <div className="ecole-annales-stats">
              <span>
                <strong>{papers.length}</strong>
                sujets
              </span>
              <span>
                <strong>{papers.filter((paper) => paper.correction).length}</strong>
                corrigés
              </span>
              <span>
                <strong>{[...new Set(papers.map((paper) => paper.year))].length}</strong>
                sessions
              </span>
            </div>
          </div>

          {recentPapers.length > 0 ? (
            <>
              <div className="concours-page-head">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" /> À travailler
                  </p>
                  <h2>Les derniers sujets du concours.</h2>
                </div>
                <p>
                  Un aperçu des sujets récents. Toute la banque reste accessible depuis
                  la page du concours {ecole.concoursName}.
                </p>
              </div>
              <div className="paper-grid">
                {recentPapers.map((paper) => (
                  <PaperCard key={paper.id} paper={paper} />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>

      <section className="section concours-page-next">
        <div className="container">
          <div className="concours-page-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Continuer
            </p>
            <h2>Les écoles voisines.</h2>
            <p>
              Compare les écoles d’un même concours ou regarde ce que proposent les
              autres banques avant de faire ton choix.
            </p>
          </div>

          <div className="concours-related">
            {related.map((item) => (
              <Link className="concours-related-card" href={`/ecoles/${item.slug}`} key={item.slug}>
                <span>{item.school}</span>
                <strong>{item.name}</strong>
                <Icon name="arrowUpRight" />
              </Link>
            ))}
            {concours ? (
              <Link className="concours-related-card" href={`/concours/${concours.slug}`}>
                <span>Concours</span>
                <strong>{concours.name}</strong>
                <Icon name="arrowUpRight" />
              </Link>
            ) : null}
          </div>

          <div className="concours-page-cta">
            <Link className="btn btn--dark" href="/ecoles">
              <Icon name="grid" /> Toutes les écoles
            </Link>
            <Link className="btn btn--outline" href="/concours">
              <Icon name="file" /> Toute la banque
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
