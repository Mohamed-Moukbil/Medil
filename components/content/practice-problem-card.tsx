import Link from "next/link";
import { Icon } from "@/components/icons";
import { SaveButton } from "@/components/save-button";
import {
  PracticeAlignedCourse,
  PracticeDifficultyBadge,
  PracticeLevelChips,
  PracticeSourceBadge,
} from "./practice-badges";
import { formatProblemSize } from "@/lib/content/troesch-problems";
import type { PracticeProblem } from "@/lib/content/practice-types";

export function PracticeProblemCard({
  problem,
  index = 0,
  initialSaved,
}: {
  problem: PracticeProblem;
  index?: number;
  initialSaved?: boolean;
}) {
  const isPdf = problem.kind === "pdf";

  return (
    <article className="practice-card practice-card--problem reveal" data-problem-id={problem.id}>
      <div className="practice-card-top">
        <PracticeSourceBadge sourceId={problem.source} />
        <div className="practice-card-top-actions">
          <PracticeDifficultyBadge difficulty={problem.difficulty} />
          <SaveButton
            itemType="problem"
            itemId={problem.id}
            title={problem.title}
            className="icon-button practice-card-save"
            initialSaved={initialSaved}
          />
        </div>
      </div>

      <div className="practice-card-heading">
        <span className="practice-card-index">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <div className="practice-card-meta">
            <span>{problem.subject}</span>
            <span>{problem.theme}</span>
            <PracticeLevelChips levels={problem.levels} />
          </div>
          <h3>
            <Link href={`/problemes/${encodeURIComponent(problem.id)}`}>{problem.title}</Link>
          </h3>
        </div>
      </div>

      <p className="practice-card-teaser">{problem.teaser}</p>

      <div className="practice-card-tags">
        {(problem.tags ?? []).slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <PracticeAlignedCourse
        subject={problem.subject}
        levels={problem.levels}
        chapters={problem.chapters}
        compact
      />

      <div className="practice-card-footer">
        <span className="practice-card-time">
          <Icon name="clock" /> {problem.duration}
          <span className="dot-sep" />
          <Icon name={isPdf ? "file" : "book"} />
          {isPdf
            ? `${problem.pages ?? "—"} p. · ${problem.bytes ? formatProblemSize(problem.bytes) : "PDF"}`
            : "Énoncé détaillé"}
        </span>
        <Link className="practice-card-cta" href={`/problemes/${encodeURIComponent(problem.id)}`}>
          {isPdf ? "Ouvrir le PDF" : "Voir le problème"} <Icon name="arrowRight" />
        </Link>
      </div>
    </article>
  );
}
