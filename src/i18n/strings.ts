import type { Lang } from "../catalog/types";

const plPlural = new Intl.PluralRules("pl");
const plItems = (n: number) => {
  const form = plPlural.select(n);
  return `${n} ${form === "one" ? "element" : form === "few" ? "elementy" : "elementów"}`;
};

const pl = {
  pageTitle: "PAAS — polskie rodziny, materiały i wzory .pat do Revita",

  nav: {
    library: "BIBLIOTEKA",
    libraryAria: "Przejdź do biblioteki",
    families: "RODZINY",
    familiesAria: "Pokaż rodziny",
    materials: "MATERIAŁY",
    materialsAria: "Pokaż materiały",
    patterns: "WZORY",
    patternsAria: "Pokaż wzory",
  },

  menu: {
    open: "Menu",
    close: "Zamknij",
    openAria: "Otwórz menu",
    closeAria: "Zamknij menu",
    socials: "Social media",
    empty: "Brak pozycji",
  },

  language: {
    switchAria: "Zmień język",
  },

  library: {
    heading: "BIBLIOTEKA",
    intro: "Rodziny, typy systemowe i materiały Revit dopasowane do polskich norm i rysunku technicznego.",
  },

  catalog: {
    all: "Wszystkie",
    search: "Szukaj…",
    clearSearch: "Wyczyść wyszukiwanie",
    clearFilters: "Wyczyść filtry",
    noResults: "Brak wyników.",
    items: plItems,
    viewThumbnails: "Miniatury",
    viewList: "Lista",
    ribbonCategories: "Kategorie",
    ribbonSearch: "Wyszukaj",
    ribbonView: "Widok",
    minimizeRibbon: "Zwiń wstążkę",
    expandRibbon: "Rozwiń wstążkę",
    columns: { name: "Nazwa", category: "Kategoria", subTag: "Podkategoria", files: "Pliki" },
    download: (ext: string) => `POBIERZ PLIK .${ext}`,
    comingSoon: "PLIK WKRÓTCE",
    close: "Zamknij",
    views: {
      aksonometria: "Aksonometria z cięciem",
      "przekroj-pionowy": "Przekrój pionowy",
      "przekroj-poziomy": "Przekrój poziomy",
      elewacja: "Elewacja",
      "elewacja-zewn": "Elewacja zewnętrzna",
      "elewacja-wewn": "Elewacja wewnętrzna",
      "widok-z-gory": "Widok z góry",
    } as Record<string, string>,
  },
};

export type Strings = typeof pl;

const en: Strings = {
  pageTitle: "PAAS — Polish Revit families, materials and .pat patterns",

  nav: {
    library: "LIBRARY",
    libraryAria: "Go to the library",
    families: "FAMILIES",
    familiesAria: "Show families",
    materials: "MATERIALS",
    materialsAria: "Show materials",
    patterns: "PATTERNS",
    patternsAria: "Show patterns",
  },

  menu: {
    open: "Menu",
    close: "Close",
    openAria: "Open menu",
    closeAria: "Close menu",
    socials: "Socials",
    empty: "No items",
  },

  language: {
    switchAria: "Change language",
  },

  library: {
    heading: "LIBRARY",
    intro: "Revit families, system types and materials tailored to Polish codes and technical drawing standards.",
  },

  catalog: {
    all: "All",
    search: "Search…",
    clearSearch: "Clear search",
    clearFilters: "Clear filters",
    noResults: "No results.",
    items: (n: number) => `${n} ${n === 1 ? "item" : "items"}`,
    viewThumbnails: "Thumbnails",
    viewList: "List",
    ribbonCategories: "Categories",
    ribbonSearch: "Search",
    ribbonView: "View",
    minimizeRibbon: "Minimize the ribbon",
    expandRibbon: "Expand the ribbon",
    columns: { name: "Name", category: "Category", subTag: "Subcategory", files: "Files" },
    download: (ext: string) => `DOWNLOAD .${ext} FILE`,
    comingSoon: "FILE COMING SOON",
    close: "Close",
    views: {
      aksonometria: "Axonometric cutaway",
      "przekroj-pionowy": "Vertical section",
      "przekroj-poziomy": "Horizontal section",
      elewacja: "Elevation",
      "elewacja-zewn": "Exterior elevation",
      "elewacja-wewn": "Interior elevation",
      "widok-z-gory": "Top view",
    },
  },
};

export const strings: Record<Lang, Strings> = { pl, en };
