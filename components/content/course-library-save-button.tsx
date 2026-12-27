import { SaveButton } from "@/components/save-button";
import { getLibraryCourse, libraryCourseId } from "@/lib/content/course-library";

type CourseLibrarySaveButtonProps = {
  path: string;
  className?: string;
  showLabel?: boolean;
};

/**
 * Bouton de sauvegarde des pages de cours statiques.
 *
 * L’identifiant est dérivé du chemin (`library:/cours/...`) pour ne jamais
 * entrer en collision avec les cours stockés en base. L’état est hydraté côté
 * client, ce qui permet aux pages de cours de rester statiques.
 */
export function CourseLibrarySaveButton({
  path,
  className = "btn btn--outline",
  showLabel = true,
}: CourseLibrarySaveButtonProps) {
  const course = getLibraryCourse(path);

  return (
    <SaveButton
      itemType="course"
      itemId={libraryCourseId(path)}
      title={course?.title ?? path}
      className={className}
      showLabel={showLabel}
    />
  );
}
