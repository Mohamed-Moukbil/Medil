import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  HENRI_IV_SOURCE_URL,
  getHenriIvSheetChapters,
  type HenriIvExerciseSheet,
} from "@/lib/content/henri-iv-exercises";
import { mathsChapterPath } from "@/lib/content/maths-commun-mpsi-mp2i";

const SEMESTER_LABELS = {
  1: { title: "Premier semestre", eyebrow: "Chapitres 1 à 10" },
  2: { title: "Deuxième semestre", eyebrow: "Chapitres 11 à 20" },
} as const;

/**
 * Bibliothèque des fiches d’exercices d’Henri-IV.
 *
 * Chaque fiche est reliée aux chapitres du cours Medil de maths MPSI / MP2I
 * qu’elle traite, pour que l’élève puisse passer du cours aux exercices sans
 * chercher le bon PDF. Les fiches reçues sont déjà filtrées par la page.
 */
export function HenriIvExerciseLibrary({ sheets }: { sheets: readonly HenriIvExerciseSheet[] }) {
  const groups = ([1, 2] as const)
    .map((semester) => ({
      semester,
      sheets: sheets.filter((sheet) => sheet.semester === semester),
    }))
    .filter((group) => group.sheets.length > 0);

  return (
    <div className="sheet-library">
      {groups.map((group) => (
        <section className="sheet-group" key={group.semester}>
          <header className="sheet-group-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                {SEMESTER_LABELS[group.semester].eyebrow}
              </p>
              <h2>{SEMESTER_LABELS[group.semester].title}</h2>
            </div>
            <span>
              {group.sheets.length} fiche{group.sheets.length === 1 ? "" : "s"}
            </span>
          </header>

          <div className="sheet-grid">
            {group.sheets.map((sheet) => {
              const chapters = getHenriIvSheetChapters(sheet);

              return (
                <article className="sheet-card" key={sheet.id}>
                  <div className="sheet-card-top">
                    <span className="sheet-card-number">
                      Fiche {String(sheet.number).padStart(2, "0")}
                    </span>
                    <span className="sheet-card-source">Henri-IV</span>
                  </div>

                  <h3>{sheet.title}</h3>

                  <div className="sheet-card-chapters">
                    <span className="sheet-card-chapters-label">
                      <Icon name="book" /> Chapitre{chapters.length > 1 ? "s" : ""} traité
                      {chapters.length > 1 ? "s" : ""}
                    </span>
                    {chapters.map((chapter) => (
                      <Link
                        className="sheet-card-chapter"
                        href={mathsChapterPath(chapter)}
                        key={chapter.id}
                      >
                        <span>Ch. {String(chapter.number).padStart(2, "0")}</span>
                        {chapter.title}
                      </Link>
                    ))}
                  </div>

                  <div className="sheet-card-actions">
                    <a
                      className="sheet-action sheet-action--primary"
                      href={sheet.exerciseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Énoncés <Icon name="file" />
                    </a>
                    <a
                      className="sheet-action"
                      href={sheet.indicationsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Indications <Icon name="lightbulb" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <div className="sheet-library-foot">
        <span className="sheet-library-foot-icon">
          <Icon name="lightbulb" />
        </span>
        <p>
          Les PDF sont hébergés par{" "}
          <a href={HENRI_IV_SOURCE_URL} target="_blank" rel="noopener noreferrer">
            christophebertault.fr
          </a>
          . Les droits restent ceux de leur auteur. Une fiche peut couvrir plusieurs chapitres :
          elle apparaît à la fin de chacun d’eux.
        </p>
      </div>
    </div>
  );
}
