"use client";

import { useState, type ReactNode } from "react";
import { CourseFilterDialog, type CourseFilterSource } from "./course-filter-dialog";
import type { CourseFilterItem, CourseFilters } from "@/lib/content/course-filter-state";

type CourseSourceFilterTriggerProps = {
  children: ReactNode;
  className: string;
  label: string;
  initialFilters: CourseFilters;
  items: CourseFilterItem[];
  sources: CourseFilterSource[];
  title?: string;
};

/**
 * Carte de source interactive.
 *
 * Le contenu de la carte est rendu côté serveur (marque, description,
 * chapitres) ; ce composant se contente d’ouvrir le panneau de filtres, déjà
 * pré-rempli avec la source cliquée. La source est verrouillée dans le panneau
 * (pas de facette « Source » à re-choisir) : il ne reste que la filière et la
 * matière. On évite ainsi d’embarquer tout le catalogue dans le bundle client.
 */
export function CourseSourceFilterTrigger({
  children,
  className,
  label,
  initialFilters,
  items,
  sources,
  title = "Filtrer les cours",
}: CourseSourceFilterTriggerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
      >
        {children}
      </button>

      <CourseFilterDialog
        items={items}
        sources={sources}
        initialFilters={initialFilters}
        open={open}
        onOpenChange={setOpen}
        hideTrigger
        hideSourceFilter
        title={title}
      />
    </>
  );
}
