import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  HENRI_IV_SOURCE_URL,
  getHenriIvSheetChapters,
  getHenriIvSheetsBySemester,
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
 * chercher le bon PDF.
 */
export function HenriIvExerciseLibrary() {
  const groups = getHenriIvSheetsBySemester();

  return (
    <div className="sheet-library">
      <div className="sheet-attribution">
        <span className="sheet-attribution-mark" aria-hidden="true">
          H-IV
        </span>
        <div className="sheet-attribution-copy">
          <p className="sheet-attribution-kicker">Fiches de Christophe Bertault · MPSI</p>
          <p>
            Les énoncés et les indications sont les PDF officiels de Christophe Bertault,
            professeur de mathématiques en MPSI au lycée Henri-IV. Chaque fiche est rattachée aux
            chapitres du cours Medil qu’elle traite, pour les élèves de MPSI et de MP2I.
          </p>
        </div>
        <a
          className="sheet-attribution-link"
          href={HENRI_IV_SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          christophebertault.fr <Icon name="arrowUpRight" />
        </a>
      </div>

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
          Les PDF sont hébergés par christophebertault.fr. Les droits restent ceux de leur auteur.
          Une fiche peut couvrir plusieurs chapitres : elle apparaît à la fin de chacun d’eux.
        </p>
      </div>
    </div>
  );
}
