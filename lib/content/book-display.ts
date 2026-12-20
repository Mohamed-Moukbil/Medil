import type { Book, BookFormat } from "./book-library";

/**
 * Petites fonctions d’affichage et liens des livres, sans catalogue de données.
 *
 * Ce module peut être importé par les composants clients sans embarquer les
 * 117 entrées de la bibliothèque dans le bundle navigateur.
 */

export const CPGEISTES_LIBRARY_URL = "https://www.cpgeistes.com/korrid/librairie";

export const BOOK_FORMAT_LABELS: Record<BookFormat, string> = {
  pdf: "PDF",
  djvu: "DjVu",
};

export function formatBookSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  }
  return `${(bytes / (1024 * 1024)).toLocaleString("fr-FR", {
    maximumFractionDigits: bytes >= 100 * 1024 * 1024 ? 0 : 1,
  })} Mo`;
}

export function formatBookPages(pages: number | undefined) {
  if (!pages) return null;
  return `${pages.toLocaleString("fr-FR")} p.`;
}

/** Lien d’ouverture : fichier local proxifié ou fichier Google Drive. */
export function getBookOpenHref(book: Book) {
  return book.provider === "local"
    ? `/api/books/${encodeURIComponent(book.slug)}`
    : `https://drive.google.com/file/d/${encodeURIComponent(book.driveId)}/view`;
}

/** Lien de téléchargement : fichier local en pièce jointe ou export Drive. */
export function getBookDownloadHref(book: Book) {
  return book.provider === "local"
    ? `/api/books/${encodeURIComponent(book.slug)}?download=1`
    : `https://drive.google.com/uc?export=download&id=${encodeURIComponent(book.driveId)}`;
}
