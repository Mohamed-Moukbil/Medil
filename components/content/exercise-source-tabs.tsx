import Link from "next/link";
import { Icon } from "@/components/icons";
import { HENRI_IV_EXERCISE_SHEETS } from "@/lib/content/henri-iv-exercises";

export type ExerciseSource = "henri-iv" | "medil";

const TABS = [
  {
    id: "henri-iv" as const,
    label: "Henri-IV",
    meta: `${HENRI_IV_EXERCISE_SHEETS.length} fiches`,
    href: "/exercices",
  },
  {
    id: "medil" as const,
    label: "Medil",
    meta: "Bientôt",
    href: "/exercices?source=medil",
  },
];

/**
 * Sélecteur de source de la bibliothèque d’exercices.
 *
 * Les deux sources vivent sur la même page : Henri-IV, avec ses fiches PDF
 * officielles, et Medil, dont les exercices corrigés sont encore en préparation.
 */
export function ExerciseSourceTabs({ active }: { active: ExerciseSource }) {
  return (
    <nav className="exercise-source-tabs" aria-label="Sources d’exercices">
      {TABS.map((tab) => {
        const isActive = tab.id === active;

        return (
          <Link
            key={tab.id}
            className={`exercise-source-tab${isActive ? " is-active" : ""}`}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
          >
            <span className="exercise-source-tab-label">{tab.label}</span>
            <span className="exercise-source-tab-meta">{tab.meta}</span>
          </Link>
        );
      })}
      <span className="exercise-source-note">
        <Icon name="layers" /> Maths MPSI · MP2I
      </span>
    </nav>
  );
}
