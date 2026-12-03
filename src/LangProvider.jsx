import { useEffect, useState } from "react";
import { DEFAULT_LANG, LANGS, LangContext } from "./i18n";

const initialLang = () => {
  try {
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
  } catch { /* stockage bloqué : langue par défaut */ }
  return DEFAULT_LANG;
};

const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* pas grave */ }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
};

export default LangProvider;
