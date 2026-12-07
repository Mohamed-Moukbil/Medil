import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { PaperCard } from "@/components/content/paper-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getPapers } from "@/lib/content/public";
import {
  getConcoursPage,
  type ConcoursPage,
} from "@/lib/content/concours-pages";
import { getEcolePage, type EcolePage } from "@/lib/content/ecoles";
import { getPaperSchoolLogo } from "@/lib/content/schools";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
} from "@/lib/seo";

export async function ConcoursPageView({ slug }: { slug: string }) {
  const concours = getConcoursPage(slug);
  if (!concours) notFound();

  const allPapers = await getPapers();
  const papers = allPapers
    .filter((paper) => paper.school === concours.school)
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "fr"));
  const correctionCount = papers.filter((paper) => paper.correction).length;
  const years = [...new Set(papers.map((paper) => paper.year))].sort((a, b) => b - a);
  const subjects = [...new Set(papers.map((paper) => paper.subject))];
  const recentPapers = papers.slice(0, 24);
  const logo = getPaperSchoolLogo(concours.school);
  const filteredHref = `/concours?school=${encodeURIComponent(concours.school)}#sujets`;

  const ecoles = concours.ecoles
    .map((ecoleSlug) => getEcolePage(ecoleSlug))
    .filter((ecole): ecole is EcolePage => ecole !== null);
  const related = concours.related
    .map((relatedSlug) => getConcoursPage(relatedSlug))
    .filter((item): item is ConcoursPage => item !== null);
  const path = `/concours/${concours.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Concours", path: "/concours" },
            { name: concours.name, path },
          ]),
          collectionPageJsonLd({
            name: concours.metaTitle,
            description: concours.metaDescription,
            path,
          }),
        ]}
      />

      <section className="page-hero page-hero--concours">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link className="back-link" href="/concours">
              <Icon name="arrowLeft" /> Toute la banque
            </Link>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Concours · {concours.shortName}
            </p>
            <h1>
              {concours.name}
              <br />
              <span className="serif-italic">{concours.tagline}.</span>
            </h1>
            <p className="page-hero-description">{concours.heroDescription}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="file" /> {papers.length} sujet{papers.length === 1 ? "" : "s"}
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> {correctionCount} corrigé{correctionCount === 1 ? "" : "s"}
              </span>
              <span className="hero-meta-pill">
                <Icon name="calendar" /> Sessions {years.length > 0 ? `${years[years.length - 1]} — ${years[0]}` : "à venir"}
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> {subjects.join(" · ")}
              </span>
            </div>
            <div className="concours-hero-mark" aria-hidden="true">
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo} alt="" width={192} height={192} decoding="async" />
              ) : (
                concours.shortName
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section concours-page-section">
        <div className="container">
          <div className="concours-page-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Le concours
            </p>
            <h2>Comprendre {concours.shortName} avant de réviser.</h2>
            {concours.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="concours-page-grid">
            {concours.focus.map((item, index) => (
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

      {ecoles.length > 0 ? (
        <section className="section concours-ecoles-section">
          <div className="container">
            <div className="concours-page-intro">
              <p className="eyebrow">
                <span className="eyebrow-dot" /> Les écoles
              </p>
              <h2>Les écoles du concours {concours.shortName}.</h2>
              <p>
                Chaque école a ses spécialités et ses oraux. Retrouve sa présentation,
                puis ouvre les annales du concours pour t’entraîner.
              </p>
            </div>
            <div className="ecoles-grid">
              {ecoles.map((ecole) => (
                <Link className="ecole-card" href={`/ecoles/${ecole.slug}`} key={ecole.slug}>
                  <span className="ecole-card-badge">{ecole.school}</span>
                  <strong>{ecole.name}</strong>
                  <span className="ecole-card-city">
                    <Icon name="home" /> {ecole.city}
                  </span>
                  <span className="ecole-card-link">
                    Découvrir <Icon name="arrowUpRight" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section papers-section" id="sujets">
        <div className="container">
          <div className="concours-page-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" /> Les annales
              </p>
              <h2>Les sujets {concours.shortName}.</h2>
            </div>
            <p>
              Tous les sujets publiés pour ce concours, du plus récent au plus ancien.
              Les corrigés sont relus par des professeurs de prépa.
            </p>
          </div>

          {papers.length > 0 ? (
            <>
              <div className="paper-grid">
                {recentPapers.map((paper) => (
                  <PaperCard key={paper.id} paper={paper} />
                ))}
              </div>
              {papers.length > recentPapers.length ? (
                <p className="concours-more">
                  {papers.length} sujets au total pour ce concours.{" "}
                  <Link href={filteredHref}>
                    Voir toutes les sessions <Icon name="arrowUpRight" />
                  </Link>
                </p>
              ) : null}
            </>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">
                <Icon name="file" />
              </span>
              <h3>Les sujets arrivent.</h3>
              <p>Les annales de ce concours sont en cours d’ajout. Reviens bientôt.</p>
              <Link className="btn btn--dark" href="/concours">
                Toute la banque
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section concours-faq-section">
        <div className="container">
          <div className="concours-page-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Questions fréquentes
            </p>
            <h2>{concours.shortName} : ce qu’il faut savoir.</h2>
          </div>
          <div className="concours-faq">
            {concours.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section concours-page-next">
        <div className="container">
          <div className="concours-page-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Continuer
            </p>
            <h2>Les autres concours.</h2>
            <p>
              Chaque concours a son style et ses exigences. Compare les sujets pour
              choisir ceux qui correspondent à tes objectifs.
            </p>
          </div>

          <div className="concours-related">
            {related.map((item) => (
              <Link className="concours-related-card" href={`/concours/${item.slug}`} key={item.slug}>
                <span>{item.shortName}</span>
                <strong>{item.tagline}</strong>
                <Icon name="arrowUpRight" />
              </Link>
            ))}
          </div>

          <div className="concours-page-cta">
            <Link className="btn btn--dark" href="/cours">
              <Icon name="book" /> Tous les cours
            </Link>
            <Link className="btn btn--outline" href="/exercices">
              <Icon name="target" /> Exercices corrigés
            </Link>
            <Link className="btn btn--ghost" href="/ecoles">
              Toutes les écoles <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
