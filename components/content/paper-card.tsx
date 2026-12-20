import Link from "next/link";
import { Icon } from "@/components/icons";
import { getPaperSchoolLogo } from "@/lib/content/schools";
import type { Paper } from "@/lib/content/types";

/**
 * Carte d’un sujet de concours.
 *
 * Le lien couvre toute la carte et mène à la fiche du sujet. Les informations
 * affichées (concours, session, filière, matière, durée, nombre de parties,
 * corrigé disponible) sont celles de la fiche : aucune métadonnée n’est
 * complétée par défaut.
 */
export function PaperCard({ paper }: { paper: Paper }) {
  const logo = getPaperSchoolLogo(paper.school);
  const details = [
    paper.track ?? "Toutes filières",
    paper.subject,
    paper.duration,
    paper.parts,
  ].filter((value): value is string => Boolean(value));

  return (
    <article
      className="paper-card reveal"
      data-paper-card
      data-paper-id={paper.id}
      data-school={paper.school}
      data-subject={paper.subject}
      data-year={paper.year}
      data-correction={paper.correction ? "1" : "0"}
    >
      <Link
        className="paper-open"
        href={`/concours/${paper.id}`}
        aria-label={`Ouvrir le sujet ${paper.title} — ${paper.school}, session ${paper.year}${
          paper.correction ? ", avec corrigé" : ""
        }`}
      >
        <span
          className={`paper-logo ${logo ? "paper-logo--brand" : `logo--${paper.color ?? "lime"}`}`}
        >
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="paper-logo-image"
              src={logo}
              alt=""
              width={192}
              height={192}
              decoding="async"
            />
          ) : (
            (paper.short ?? paper.school.slice(0, 2))
          )}
        </span>
        <span className="paper-info">
          <span className="paper-overline">
            {paper.school} <span className="dot-sep" /> Session {paper.year}
          </span>
          <h3 className="paper-title">{paper.title}</h3>
          <span className="paper-details">
            {details.map((detail, index) => (
              <span className="paper-detail-item" key={`${detail}-${index}`}>
                {index > 0 ? <span className="dot-sep" /> : null}
                {detail}
              </span>
            ))}
          </span>
        </span>
        <span className="paper-side">
          <span className="paper-badges">
            {paper.hot ? <span className="hot-badge">Incontournable</span> : null}
            {paper.correction ? (
              <span className="paper-correction-badge">
                <Icon name="checkCircle" /> Corrigé
              </span>
            ) : null}
          </span>
          <span className="paper-arrow" aria-hidden="true">
            <Icon name="arrowUpRight" />
          </span>
        </span>
      </Link>
    </article>
  );
}
