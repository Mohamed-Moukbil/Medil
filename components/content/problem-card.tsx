import Link from "next/link";
import { Icon } from "@/components/icons";
import { formatProblemDuration } from "@/lib/content/problem-filter-state";
import type { TroeschProblem } from "@/lib/content/troesch-problems";

/**
 * Carte d’un problème de la sélection d’Alain Troesch.
 *
 * Le numéro, le thème, la durée, la difficulté et la présence du corrigé sont
 * ceux relevés dans le sommaire et les PDF sources. Toute la carte ouvre la
 * fiche du problème.
 */
export function ProblemCard({ problem }: { problem: TroeschProblem }) {
  const number = String(problem.number).padStart(2, "0");

  return (
    <article
      className="problem-card reveal"
      data-problem-card
      data-problem-id={problem.id}
      data-theme={problem.theme}
    >
      <Link
        className="card-hit"
        href={`/problemes/${problem.id}`}
        aria-label={`Ouvrir le problème ${problem.number} : ${problem.title}`}
      />

      <div className="problem-card-top">
        <span className="problem-number">Problème {number}</span>
        <span
          className="problem-difficulty"
          aria-label={`Difficulté ${problem.difficulty}`}
        >
          {problem.difficulty}
        </span>
      </div>

      <p className="problem-theme">{problem.theme}</p>
      <h3>{problem.title}</h3>

      <div className="problem-card-facts">
        <span>
          <Icon name="clock" /> {formatProblemDuration(problem.duration)}
        </span>
        <span>
          <Icon name="file" /> {problem.pages} page{problem.pages === 1 ? "" : "s"}
        </span>
        {problem.hasCorrection ? (
          <span>
            <Icon name="checkCircle" /> Corrigé inclus
          </span>
        ) : null}
      </div>
    </article>
  );
}
