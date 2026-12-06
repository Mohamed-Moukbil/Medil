import Link from "next/link";
import { Icon } from "@/components/icons";
import { getPaperSchoolLogo } from "@/lib/content/schools";
import type { Paper } from "@/lib/content/types";

export function PaperCard({ paper }: { paper: Paper }) {
  const logo = getPaperSchoolLogo(paper.school);

  return (
    <article className="paper-card reveal" data-paper-card data-school={paper.school} data-subject={paper.subject} data-year={paper.year}>
      <Link
        className="paper-open"
        href={`/concours/${paper.id}`}
        aria-label={`Ouvrir le sujet ${paper.title} ${paper.year}`}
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
          <span className="paper-title">{paper.title}</span>
          <span className="paper-details">
            {paper.track ?? "Toutes filières"} <span className="dot-sep" /> {paper.subject} <span className="dot-sep" /> {paper.duration ?? "—"} <span className="dot-sep" /> {paper.parts ?? "—"}
          </span>
        </span>
        <span className="paper-side">
          {paper.hot ? <span className="hot-badge">Incontournable</span> : null}
          <span className="paper-arrow">
            <Icon name="arrowUpRight" />
          </span>
        </span>
      </Link>
    </article>
  );
}
