import Link from "next/link";
import { Icon } from "@/components/icons";
import { getPaperSchoolLogo } from "@/lib/content/schools";
import { COURSE_LEVELS, type CourseLevel } from "@/lib/content/course-filter-state";
import { PracticeAlignedCourse } from "./practice-badges";
import type { Paper } from "@/lib/content/types";

function paperLevel(track: string | null): CourseLevel | null {
  if (!track) return null;
  const folded = track.replace(/\*+$/, "");
  return COURSE_LEVELS.includes(folded as CourseLevel) ? (folded as CourseLevel) : null;
}

/**
 * Carte d’un sujet de concours, alignée sur le cours et les exercices de sa
 * filière et de sa matière.
 */
export function PaperCard({ paper }: { paper: Paper }) {
  const logo = getPaperSchoolLogo(paper.school);
  const level = paperLevel(paper.track);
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
      {level ? (
        <div className="paper-card-aligned">
          <PracticeAlignedCourse subject={paper.subject} levels={[level]} chapters={[]} compact />
          <Link
            className="paper-card-exercises"
            href={`/exercices?subject=${encodeURIComponent(paper.subject)}&level=${encodeURIComponent(level)}`}
          >
            Exercices <Icon name="arrowRight" />
          </Link>
        </div>
      ) : null}
    </article>
  );
}
