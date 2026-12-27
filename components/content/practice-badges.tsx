import Link from "next/link";
import { Icon } from "@/components/icons";
import { getPracticeCourseLink } from "@/lib/content/practice-chapters";
import {
  difficultyLabel,
  getPracticeSource,
  type PracticeDifficulty,
  type PracticeSourceId,
} from "@/lib/content/practice-types";
import type { CourseLevel } from "@/lib/content/course-filter-state";
import type { Subject } from "@/lib/content/taxonomy";

export function PracticeSourceBadge({ sourceId }: { sourceId: PracticeSourceId }) {
  const source = getPracticeSource(sourceId);
  return (
    <span className={`practice-source-badge practice-source-badge--${source.tone}`}>
      <span
        className={`practice-source-mark${
          source.icon ? " practice-source-mark--icon" : ` practice-source-mark--${source.tone}`
        }`}
        aria-hidden="true"
      >
        {source.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={source.icon} alt="" decoding="async" />
        ) : (
          source.mark
        )}
      </span>
      {source.shortName}
    </span>
  );
}

export function PracticeDifficultyBadge({
  difficulty,
  compact = false,
}: {
  difficulty: PracticeDifficulty;
  compact?: boolean;
}) {
  return (
    <span
      className={`practice-difficulty practice-difficulty--${difficulty}`}
      aria-label={`Difficulté ${difficulty} sur 5 — ${difficultyLabel(difficulty)}`}
      title={difficultyLabel(difficulty)}
    >
      <span className="practice-difficulty-dots" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((value) => (
          <span key={value} className={value <= difficulty ? "is-on" : ""} />
        ))}
      </span>
      {compact ? null : <span>{difficultyLabel(difficulty)}</span>}
    </span>
  );
}

export function PracticeAlignedCourse({
  subject,
  levels,
  chapters,
  compact = false,
}: {
  subject: Subject;
  levels: readonly CourseLevel[];
  chapters: readonly string[];
  compact?: boolean;
}) {
  const link = getPracticeCourseLink(subject, levels, chapters);
  if (!link) return null;

  return (
    <Link className={`practice-aligned ${compact ? "practice-aligned--compact" : ""}`} href={link.path}>
      <Icon name="book" />
      <span>
        {compact ? link.label : `Cours aligné : ${link.label}`}
        {link.chapterTitle ? ` · ${link.chapterTitle}` : ""}
      </span>
      <Icon name="arrowRight" />
    </Link>
  );
}

export function PracticeLevelChips({ levels }: { levels: readonly CourseLevel[] }) {
  return (
    <span className="practice-level-chips">
      {levels.map((level) => (
        <span key={level}>{level}</span>
      ))}
    </span>
  );
}
