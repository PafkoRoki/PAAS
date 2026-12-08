import { useCallback, useEffect, useMemo, useState } from "react";
import type { CatalogItem } from "../../catalog";
import { useLanguage } from "../../i18n/useLanguage";
import CatalogModal from "./CatalogModal";
import CatalogResults, { type CatalogView } from "./CatalogResults";
import CatalogRibbon from "./CatalogRibbon";
import { FAMILIES, inSelection, matchesQuery, queryWords, type Selection } from "./search";
import "./Catalog.css";

const VIEW_KEY = "paas-catalog-view";

/** Menu links (`#rodziny`, `#materialy`, `#wzory`) that open the catalogue filtered. */
const HASH_SELECTIONS: Record<string, Selection> = {
  rodziny: { group: FAMILIES },
  materialy: { tab: "Materiały" },
  wzory: { tab: "Wzory" },
};

function readView(): CatalogView {
  try {
    return localStorage.getItem(VIEW_KEY) === "list" ? "list" : "thumbnails";
  } catch {
    return "thumbnails";
  }
}

interface CatalogProps {
  items: CatalogItem[];
  /** Ribbon title, e.g. "Library Browser". */
  title: string;
}

export default function Catalog({ items, title }: CatalogProps) {
  const { lang, term } = useLanguage();
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState<Selection>({});
  const [view, setView] = useState<CatalogView>(readView);
  const [ribbonMinimized, setRibbonMinimized] = useState(false);
  // `?e=<item id>` (used by the static item pages) opens that item directly
  const [activeItem, setActiveItem] = useState<CatalogItem | null>(() => {
    const id = new URLSearchParams(window.location.search).get("e");
    return items.find((item) => item.id === id) ?? null;
  });

  // Apply a menu link, then drop the hash so the same link works again later.
  useEffect(() => {
    const apply = () => {
      const next = HASH_SELECTIONS[window.location.hash.slice(1)];
      if (!next) return;
      setSelection(next);
      setQuery("");
      const url = new URL(window.location.href);
      url.hash = "";
      window.history.replaceState(null, "", url);
      document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const words = useMemo(() => queryWords(query), [query]);
  const matching = useMemo(
    () => items.filter((item) => matchesQuery(item, words, lang, term)),
    [items, words, lang, term]
  );
  const results = useMemo(() => matching.filter((item) => inSelection(item, selection)), [matching, selection]);

  const changeView = (next: CatalogView) => {
    setView(next);
    try {
      localStorage.setItem(VIEW_KEY, next);
    } catch {
      // ignore
    }
  };

  // keep the open item in the URL so it can be shared; closing removes it
  const setItemParam = (id: string | null) => {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("e", id);
    else url.searchParams.delete("e");
    window.history.replaceState(null, "", url);
  };
  const openItem = useCallback((item: CatalogItem) => {
    setActiveItem(item);
    setItemParam(item.id);
  }, []);
  const closeModal = useCallback(() => {
    setActiveItem(null);
    setItemParam(null);
  }, []);

  return (
    <div className="catalog">
      <CatalogRibbon
        title={title}
        items={items}
        matching={matching}
        selection={selection}
        onSelect={setSelection}
        query={query}
        onQueryChange={setQuery}
        view={view}
        onViewChange={changeView}
        minimized={ribbonMinimized}
        onMinimizedChange={setRibbonMinimized}
      />

      <CatalogResults
        items={results}
        selection={selection}
        onSelect={setSelection}
        onOpenItem={openItem}
        words={words}
        view={view}
        onClearFilters={() => {
          setQuery("");
          setSelection({});
        }}
      />

      {activeItem && <CatalogModal item={activeItem} onClose={closeModal} />}
    </div>
  );
}
