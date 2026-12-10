import Link from "next/link";
import { Icon } from "@/components/icons";
import { getHenriIvSheetsForChapter } from "@/lib/content/henri-iv-exercises";

/**
 * Bloc d’exercices affiché à la fin d’un chapitre du cours Medil de maths
 * MPSI / MP2I.
 *
 * Il relie le chapitre aux fiches d’Henri-IV qui le traitent, avec les énoncés
 * et les indications officiels en PDF.
 */
export function ChapterExercises({ chapterId }: { chapterId: string }) {
  const sheets = getHenriIvSheetsForChapter(chapterId);

  return (
    <section className="chapter-exercises" aria-labelledby="chapter-exercises-title">
      <header className="chapter-exercises-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Exercices
          </p>
          <h2 id="chapter-exercises-title">Passer à l’entraînement.</h2>
        </div>
        <p>
          Les fiches d’Henri-IV qui traitent ce chapitre, pour les élèves de MPSI et de MP2I.
        </p>
      </header>

      {sheets.length > 0 ? (
        <div className="chapter-exercise-list">
          {sheets.map((sheet) => (
            <article className="chapter-exercise" key={sheet.id}>
              <span className="chapter-exercise-number">
                Fiche {String(sheet.number).padStart(2, "0")}
              </span>
              <div className="chapter-exercise-body">
                <h3>{sheet.title}</h3>
                <p>
                  <Icon name="user" /> Christophe Bertault · Lycée Henri-IV
                </p>
              </div>
              <div className="chapter-exercise-actions">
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
          ))}

          <Link className="chapter-exercises-more" href="/exercices">
            Voir toutes les fiches Henri-IV <Icon name="arrowRight" />
          </Link>
        </div>
      ) : (
        <div className="chapter-exercises-empty">
          <Icon name="clock" />
          <p>
            La fiche d’exercices de ce chapitre est en préparation. En attendant, les indications
            des autres chapitres restent disponibles dans la bibliothèque.
          </p>
          <Link href="/exercices">Parcourir les fiches Henri-IV</Link>
        </div>
      )}
    </section>
  );
}
