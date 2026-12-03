import { createContext, useContext } from "react";

export const LANGS = ["en", "fr", "de"];
export const DEFAULT_LANG = "fr";

export const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} });

export const useLang = () => useContext(LangContext);

// Un texte est soit une chaîne (identique dans toutes les langues), soit { fr, en, de }.
// S'il manque une langue, on prend l'anglais, puis le français.
export const tx = (value, lang) =>
  typeof value === "string" ? value : value[lang] ?? value.en ?? value.fr;

// "2025-06-15" -> "June 15, 2025" / "15 juin 2025" / "15. Juni 2025"
export const formatDate = (iso, lang) =>
  new Date(iso).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
