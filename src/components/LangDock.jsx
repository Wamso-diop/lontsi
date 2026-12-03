import { LANGS, useLang } from "../i18n";

const LABEL = { fr: "Langue", en: "Language", de: "Sprache" };
const NAMES = { fr: "Français", en: "English", de: "Deutsch" };

// Sélecteur de langue flottant, centré en bas : toujours à portée, sur toutes les pages.
const LangDock = () => {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={LABEL[lang]}
      className="hidden lg:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-50 items-center gap-1 p-1 rounded-full bg-[#161616]/80 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={NAMES[l]}
          lang={l}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full text-xs font-semibold uppercase transition-all duration-300 ${
            lang === l ? "bg-[#D4F23C] text-[#0A0A0A] shadow-[0_0_20px_rgba(212,242,60,0.4)]" : "text-gray-400 hover:text-[#F2F2EC]"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
};

export default LangDock;
