import Link from "next/link";
import { Icon } from "@/components/icons";
import { SaveButton } from "@/components/save-button";
import type { LibraryCourse } from "@/lib/content/course-library";

export function LibraryCourseCard({
  course,
  initialSaved,
}: {
  course: LibraryCourse;
  initialSaved?: boolean;
}) {
  const isCollection = course.kind === "collection";

  return (
    <article
      className="course-card reveal library-course-card"
      data-library-course-id={course.id}
    >
      <div className={`course-cover cover--${course.tone} library-course-cover`}>
        <div className="course-cover-top">
          <span className="cover-tag">{isCollection ? "Parcours" : "Chapitre"}</span>
          <SaveButton
            itemType="course"
            itemId={course.id}
            title={course.title}
            className="icon-button icon-button--cover"
            initialSaved={initialSaved}
          />
        </div>
        <div className="library-course-cover-art" aria-hidden="true">
          <span className="library-course-cover-mark">
            {course.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={course.logo} alt="" decoding="async" />
            ) : (
              course.mark
            )}
          </span>
          <span className="library-course-cover-source">{course.context}</span>
        </div>
        <div className="course-cover-bottom">
          <span className="cover-level">{course.levels.join(" · ")}</span>
          <span className="cover-chapters">
            {isCollection ? `${course.chaptersCount} chapitres` : "Chapitre"}
          </span>
        </div>
      </div>
      <div className="course-card-body">
        <div className="course-kicker">
          <span>{course.subjects.join(" · ")}</span>
          <span className="dot-sep" />
          <span>{isCollection ? "Cours" : "Chapitre"}</span>
        </div>
        <h3>
          <Link href={course.href}>{course.title}</Link>
        </h3>
        <p>{course.description}</p>
        <div className="course-meta">
          <span>
            <Icon name="book" /> {course.sourceName}
          </span>
          {course.chaptersCount !== null ? (
            <span>
              <Icon name="layers" /> {course.chaptersCount} ch.
            </span>
          ) : course.eyebrow ? (
            <span>
              <Icon name="layers" /> {course.eyebrow}
            </span>
          ) : null}
          <span className="library-course-open">
            Ouvrir <Icon name="arrowUpRight" />
          </span>
        </div>
      </div>
    </article>
  );
}
