import Link from "next/link";
import { Icon } from "@/components/icons";

type CatalogToolbarSearchProps = {
  id: string;
  action: string;
  query: string;
  placeholder: string;
  ariaLabel: string;
  clearHref: string;
  hiddenInputs?: Array<{ name: string; value: string }>;
};

/**
 * Recherche GET des catalogues (cours, bibliothèque, ressources).
 *
 * Le formulaire reste côté serveur : l’URL porte la requête (`q`) et les
 * filtres actifs sont réinjectés dans des champs cachés, ce qui permet de
 * recharger la page filtrée sans état client supplémentaire.
 */
export function CatalogToolbarSearch({
  id,
  action,
  query,
  placeholder,
  ariaLabel,
  clearHref,
  hiddenInputs = [],
}: CatalogToolbarSearchProps) {
  return (
    <form className="paper-toolbar-search" action={action} method="get" role="search" aria-label={ariaLabel}>
      {hiddenInputs.map((input) => (
        <input key={input.name} type="hidden" name={input.name} value={input.value} />
      ))}
      <Icon name="search" />
      <label className="sr-only" htmlFor={id}>
        {ariaLabel}
      </label>
      <input
        id={id}
        type="search"
        name="q"
        defaultValue={query}
        placeholder={placeholder}
        autoComplete="off"
      />
      {query ? (
        <Link
          className="paper-toolbar-search-clear"
          href={clearHref}
          aria-label={`Effacer la recherche « ${query} »`}
        >
          <Icon name="close" />
        </Link>
      ) : null}
      <button className="paper-toolbar-search-submit" type="submit" aria-label="Lancer la recherche">
        <Icon name="arrowRight" />
      </button>
    </form>
  );
}
