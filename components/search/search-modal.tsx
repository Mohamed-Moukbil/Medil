"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { SearchResult } from "@/lib/content/types";
import { Icon } from "@/components/icons";
import { searchAction, getSearchMeta } from "@/lib/search/actions";
import {
  POPULAR_SEARCH_QUERIES,
  groupSearchResults,
  searchResultHref,
} from "@/lib/search/result-meta";

type SearchMeta = Awaited<ReturnType<typeof getSearchMeta>>;

const PREVIEW_PER_GROUP = 4;

function normalize(value: string) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHTML(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return escapeHTML(text);
  const normalizedText = normalize(text);
  const normalizedQuery = normalize(query.trim());
  const index = normalizedText.indexOf(normalizedQuery);
  if (index === -1) return escapeHTML(text);

  const map: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const normalized = normalize(text[i]);
    if (normalized.length === 0) map.push(i);
    else for (let j = 0; j < normalized.length; j++) map.push(i);
  }
  const start = map[index];
  const end = map[index + normalizedQuery.length - 1] + 1;
  return `${escapeHTML(text.slice(0, start))}<mark>${escapeHTML(text.slice(start, end))}</mark>${escapeHTML(text.slice(end))}`;
}

export function SearchModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [meta, setMeta] = useState<SearchMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const contentRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback(() => {
    setOpen(true);
    setQuery("");
    setResults([]);
    setFocusedIndex(-1);
    setLoading(false);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  const updateQuery = useCallback((value: string) => {
    setQuery(value);
    setFocusedIndex(-1);
    if (value.trim().length < 2) {
      setResults([]);
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, []);

  useEffect(() => {
    const openHandler = () => openModal();
    const keyHandler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openModal();
      }
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("medil:open-search", openHandler);
    window.addEventListener("keydown", keyHandler);
    return () => {
      window.removeEventListener("medil:open-search", openHandler);
      window.removeEventListener("keydown", keyHandler);
    };
  }, [openModal, closeModal]);

  useEffect(() => {
    if (open) document.body.classList.add("no-scroll");
    else document.body.classList.remove("no-scroll");
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  useEffect(() => {
    if (open && !meta) {
      getSearchMeta().then(setMeta).catch(() => setMeta(null));
    }
  }, [open, meta]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    let cancelled = false;
    const timeout = setTimeout(() => {
      searchAction(trimmed)
        .then((rows) => {
          if (cancelled) return;
          setResults(rows);
          setFocusedIndex(-1);
        })
        .catch(() => {
          if (!cancelled) setResults([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [query, open]);

  useEffect(() => {
    if (!open || focusedIndex < 0) return;
    const node = contentRef.current?.querySelector<HTMLElement>(
      `[data-search-index="${focusedIndex}"]`,
    );
    node?.scrollIntoView({ block: "nearest" });
  }, [focusedIndex, open]);

  const groupedResults = groupSearchResults(results);
  const previewGroups = groupedResults.map((group, groupIndex) => {
    const visible = group.results.slice(0, PREVIEW_PER_GROUP);
    const startIndex = groupedResults
      .slice(0, groupIndex)
      .reduce(
        (total, previous) => total + Math.min(previous.results.length, PREVIEW_PER_GROUP),
        0,
      );
    return { ...group, visible, total: group.results.length, startIndex };
  });
  const visibleResults = previewGroups.flatMap((group) => group.visible);
  const total = results.length;

  const goTo = useCallback(
    (result: SearchResult) => {
      closeModal();
      router.push(searchResultHref(result.type, result.id));
    },
    [closeModal, router],
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      if (visibleResults.length === 0) return;
      event.preventDefault();
      setFocusedIndex((index) => (index < visibleResults.length - 1 ? index + 1 : 0));
      return;
    }

    if (event.key === "ArrowUp") {
      if (visibleResults.length === 0) return;
      event.preventDefault();
      setFocusedIndex((index) => (index > 0 ? index - 1 : visibleResults.length - 1));
      return;
    }

    if (event.key === "Enter") {
      const target = visibleResults[focusedIndex] ?? visibleResults[0];
      if (!target) return;
      event.preventDefault();
      goTo(target);
    }
  };

  if (!open) {
    return <div className="search-overlay" hidden />;
  }

  const trimmedQuery = query.trim();

  return (
    <div className="search-overlay is-open">
      <div className="search-backdrop" onClick={closeModal} />
      <div className="search-panel" role="dialog" aria-modal="true" aria-label="Recherche globale">
        <div className="search-input-row">
          <span className="search-input-icon">
            <Icon name="search" />
          </span>
          <input
            id="search-input"
            type="search"
            placeholder="Cours, exercice, sujet, livre, problème…"
            autoComplete="off"
            aria-label="Rechercher dans tout MEDIL"
            role="combobox"
            aria-expanded={total > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={
              focusedIndex >= 0 ? `search-result-${focusedIndex}` : undefined
            }
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            autoFocus
          />
          <kbd>ESC</kbd>
          <button className="search-close" onClick={closeModal} aria-label="Fermer la recherche">
            <Icon name="close" />
          </button>
        </div>

        <div
          className="search-content"
          id="search-content"
          ref={contentRef}
        >
          {query.trim().length < 2 ? (
            <div className="search-suggestions">
              <p className="search-section-label">Recherches populaires</p>
              <div className="search-chips">
                {POPULAR_SEARCH_QUERIES.map((term) => (
                  <button key={term} type="button" onClick={() => updateQuery(term)}>
                    <Icon name="search" /> {term}
                  </button>
                ))}
              </div>
              <p className="search-section-label">Aller directement</p>
              <div className="search-shortcuts">
                <Link href="/cours" onClick={closeModal}>
                  <Icon name="book" />
                  <span>
                    <strong>Les cours</strong>
                    <small>
                      {meta ? `${meta.courses} cours · ${meta.chapters} chapitres` : "…"}
                    </small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/exercices" onClick={closeModal}>
                  <Icon name="target" />
                  <span>
                    <strong>Les exercices</strong>
                    <small>{meta ? `${meta.exercises} exercices corrigés` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/problemes" onClick={closeModal}>
                  <Icon name="lightbulb" />
                  <span>
                    <strong>Les problèmes</strong>
                    <small>{meta ? `${meta.problems} problèmes Troesch` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/concours" onClick={closeModal}>
                  <Icon name="file" />
                  <span>
                    <strong>La banque de concours</strong>
                    <small>{meta ? `${meta.papers} sujets · ${meta.concours} concours` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/bibliotheque" onClick={closeModal}>
                  <Icon name="book" />
                  <span>
                    <strong>La bibliothèque</strong>
                    <small>{meta ? `${meta.books} livres à lire` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/ressources" onClick={closeModal}>
                  <Icon name="link" />
                  <span>
                    <strong>Les ressources</strong>
                    <small>{meta ? `${meta.resources} liens vérifiés` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/ecoles" onClick={closeModal}>
                  <Icon name="building" />
                  <span>
                    <strong>Les écoles</strong>
                    <small>{meta ? `${meta.ecoles} écoles et concours` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
                <Link href="/forum" onClick={closeModal}>
                  <Icon name="forum" />
                  <span>
                    <strong>Le forum</strong>
                    <small>{meta ? `${meta.threads} discussions` : "…"}</small>
                  </span>
                  <Icon name="arrowRight" />
                </Link>
              </div>
            </div>
          ) : loading ? (
            <div className="search-empty">
              <span>
                <Icon name="search" />
              </span>
              <h3>Recherche…</h3>
            </div>
          ) : total === 0 ? (
            <div className="search-empty">
              <span>
                <Icon name="search" />
              </span>
              <h3>Aucun résultat pour « {trimmedQuery} ».</h3>
              <p>
                Essaie un mot-clé plus court, ou explore directement les cours, la
                bibliothèque et les problèmes.
              </p>
              <Link className="btn btn--outline" href="/recherche" onClick={closeModal}>
                Ouvrir la recherche complète <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <>
              <div
                id="search-results"
                role="listbox"
                aria-label="Résultats de recherche"
              >
                {previewGroups.map((group) => (
                  <div
                    className="search-group"
                    key={group.type}
                    role="group"
                    aria-labelledby={`search-group-label-${group.type}`}
                  >
                    <p
                      className="search-section-label"
                      id={`search-group-label-${group.type}`}
                    >
                      {group.meta.label} <span>{group.total}</span>
                    </p>
                    {group.visible.map((result, offset) => {
                      const index = group.startIndex + offset;
                      const focused = focusedIndex === index;
                      return (
                        <button
                          key={`${result.type}-${result.id}`}
                          id={`search-result-${index}`}
                          data-search-index={index}
                          className={`search-result${focused ? " is-focused" : ""}`}
                          type="button"
                          role="option"
                          aria-selected={focused}
                          tabIndex={-1}
                          onMouseEnter={() => setFocusedIndex(index)}
                          onClick={() => goTo(result)}
                        >
                          <span
                            className={`search-result-icon search-result-icon--${result.type}`}
                          >
                            <Icon name={group.meta.icon} />
                          </span>
                          <span className="search-result-copy">
                            <strong
                              dangerouslySetInnerHTML={{
                                __html: highlightMatch(result.title, query),
                              }}
                            />
                            <span>{result.meta}</span>
                          </span>
                          <span className="search-result-arrow">
                            <Icon name="arrowUpRight" />
                          </span>
                        </button>
                      );
                    })}
                    {group.total > group.visible.length ? (
                      <Link
                        className="search-group-more"
                        href={`/recherche?q=${encodeURIComponent(trimmedQuery)}&type=${group.type}`}
                        onClick={closeModal}
                      >
                        Voir les {group.total} résultats « {group.meta.label} »{" "}
                        <Icon name="arrowRight" />
                      </Link>
                    ) : null}
                  </div>
                ))}
              </div>
              <Link
                className="search-see-all"
                href={`/recherche?q=${encodeURIComponent(trimmedQuery)}`}
                onClick={closeModal}
              >
                Voir tous les {total} résultats dans la recherche complète{" "}
                <Icon name="arrowRight" />
              </Link>
              <p className="search-total">
                {total} résultat{total > 1 ? "s" : ""} pour « {trimmedQuery} »
              </p>
            </>
          )}
        </div>

        <div className="search-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> naviguer
          </span>
          <span>
            <kbd>↵</kbd> ouvrir
          </span>
          <span className="search-footer-brand">
            <span className="study-brand-mark">M</span> MEDIL Search
          </span>
        </div>
      </div>
    </div>
  );
}
