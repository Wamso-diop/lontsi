import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Globe, ChevronDown, Check, Sun, Moon } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LANGS, useLang } from "../i18n";

const T = {
  fr: { contact: "Me contacter" },
  en: { contact: "Contact me" },
  de: { contact: "Kontakt" },
};


const navLinks = [
  { label: { fr: "Accueil", en: "Home", de: "Start" }, href: "/#hero", sectionId: "hero" },
  { label: { fr: "À propos", en: "About", de: "Über mich" }, href: "/#about", sectionId: "about" },
  { label: { fr: "Compétences", en: "Skills", de: "Kompetenzen" }, href: "/#skills", sectionId: "skills" },
  { label: { fr: "Parcours", en: "Journey", de: "Werdegang" }, href: "/#experiences", sectionId: "experiences" },
  { label: { fr: "Projets", en: "Projects", de: "Projekte" }, href: "/#projects", sectionId: "projects" },
  { label: { fr: "Blog", en: "Blog", de: "Blog" }, href: "/blog", sectionId: "blog-preview" },
  { label: { fr: "Contact", en: "Contact", de: "Kontakt" }, href: "/#contact", sectionId: "contact" },
];

const LANG_LABEL = { fr: "Langue", en: "Language", de: "Sprache" };
const LANG_NAMES = { fr: "Français", en: "English", de: "Deutsch" };

// Sélecteur de langue replié : on voit la langue active, la liste s'ouvre au clic.
const LangSwitcher = () => {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (e.type === "keydown" ? e.key === "Escape" : !ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${LANG_LABEL[lang]} : ${LANG_NAMES[lang]}`}
        className="flex items-center gap-1.5 h-10 px-3 rounded-full bg-line/5 border border-line/10 text-sm font-semibold uppercase text-ink hover:border-line/30 transition-colors"
      >
        <Globe className="w-4 h-4 text-gray-400" aria-hidden="true" />
        {lang}
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full mt-2 min-w-40 p-1.5 rounded-2xl bg-hull border border-line/10 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] origin-top-right"
          >
            {LANGS.map((l) => (
              <li key={l}>
                <button
                  onClick={() => { setLang(l); setOpen(false); }}
                  lang={l}
                  aria-current={lang === l}
                  className={`w-full flex items-center justify-between gap-4 px-3 py-2 rounded-xl text-sm transition-colors ${
                    lang === l ? "text-ink bg-line/5" : "text-gray-400 hover:text-ink hover:bg-line/5"
                  }`}
                >
                  {LANG_NAMES[l]}
                  {lang === l ? <Check className="w-4 h-4 text-accent" aria-hidden="true" /> : <span className="text-xs uppercase">{l}</span>}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const THEME_LABEL = { fr: ["Thème clair", "Thème sombre"], en: ["Light theme", "Dark theme"], de: ["Helles Design", "Dunkles Design"] };

// Thème clair / sombre, mémorisé ; index.html l'applique avant l'affichage pour éviter un flash.
const ThemeToggle = () => {
  const { lang } = useLang();
  const [light, setLight] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "light");
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#E2E3DA" : "#0A0A0A");
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch { /* stockage indisponible */ }
  };
  return (
    <button
      onClick={toggle}
      aria-label={THEME_LABEL[lang][light ? 1 : 0]}
      title={THEME_LABEL[lang][light ? 1 : 0]}
      className="relative w-10 h-10 grid place-items-center rounded-full bg-line/5 border border-line/10 text-ink hover:border-line/30 transition-colors overflow-hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={light ? "moon" : "sun"}
          initial={{ y: 14, rotate: -60, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 60, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const location = useLocation();
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = T[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;

    // Les liens suivent l'ordre de la page : la section active est la dernière dont le haut
    // a passé la ligne des 35 % de l'écran (en bas de page : la dernière).
    const sectionIds = navLinks.filter(l => l.sectionId).map(l => l.sectionId);
    const onScroll = () => {
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sectionIds[sectionIds.length - 1];
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (link) => {
    if (link.href === "/blog" && location.pathname !== "/") return location.pathname.startsWith("/blog");
    if (location.pathname !== "/") return false;
    return activeSection === link.sectionId;
  };

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (location.pathname !== "/") {
        navigate(href);
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-void/90 backdrop-blur-2xl border-b border-line/5 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center" onClick={() => setActiveSection("hero")}>
              <span className="font-display text-3xl font-black italic">
                <span className="text-ink">Bor</span>
                <span className="text-accent">is</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link);
                return link.href === "/blog" ? (
                  <Link
                    key={link.href}
                    to="/blog"
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      active ? "text-accent" : "text-gray-300 hover:text-ink"
                    }`}
                  >
                    {link.label[lang]}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-4 right-4 h-[2px] bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      active ? "text-accent" : "text-gray-300 hover:text-ink"
                    }`}
                  >
                    {link.label[lang]}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-4 right-4 h-[2px] bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="/#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick("/#contact"); }}
                className="hidden lg:flex items-center gap-2 px-6 py-2.5 rounded-full bg-plasma text-[#0A0A0A] text-sm font-semibold hover:bg-[#C2E02A] transition-all duration-300"
              >
                {t.contact}
                <ArrowRight className="w-4 h-4" />
              </a>

              <LangSwitcher />
              <ThemeToggle />

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 rounded-lg bg-line/5 border border-line/10 text-ink hover:bg-line/10 transition-all"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 h-full w-80 bg-void/95 backdrop-blur-2xl border-l border-line/5 p-8 pt-24"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => {
                  const active = isActive(link);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {link.href === "/blog" ? (
                        <Link
                          to="/blog"
                          onClick={() => setMobileOpen(false)}
                          className={`block px-4 py-3.5 rounded-xl text-lg transition-all ${
                            active ? "text-accent bg-accent/10" : "text-gray-300 hover:text-ink hover:bg-line/5"
                          }`}
                        >
                          {link.label[lang]}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                          className={`block px-4 py-3.5 rounded-xl text-lg transition-all ${
                            active ? "text-accent bg-accent/10" : "text-gray-300 hover:text-ink hover:bg-line/5"
                          }`}
                        >
                          {link.label[lang]}
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 pt-8 border-t border-line/5">
                <a
                  href="/#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick("/#contact"); }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-full bg-plasma text-[#0A0A0A] font-semibold"
                >
                  {t.contact}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
