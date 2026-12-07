import { useEffect, useState } from "react";
import { DEFAULT_LANG, LANGS, LangContext } from "./i18n";

// Langue du téléphone / navigateur (fiable même derrière un VPN, contrairement à la position).
// Les robots (Google…) restent en français : c'est la langue indexée.
const detectLang = () => {
  if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return DEFAULT_LANG;
  for (const l of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const code = l?.slice(0, 2).toLowerCase();
    if (LANGS.includes(code)) return code;
  }
  return DEFAULT_LANG;
};

// Priorité : choix fait par le visiteur dans le menu > langue de l'appareil > français.
const initialLang = () => {
  try {
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    return detectLang();
  } catch { /* prérendu ou stockage bloqué */ }
  return DEFAULT_LANG;
};

const LangProvider = ({ children }) => {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Seul un choix explicite est mémorisé : sinon on suit la langue de l'appareil à chaque visite.
  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* pas grave */ }
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
};

export default LangProvider;
