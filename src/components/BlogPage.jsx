import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import { formatDate, tx, useLang } from "../i18n";

const T = {
  fr: { all: "Tous", kicker: "Retours d'expérience & tutoriels", intro: "Retours d'expérience, tutoriels techniques et réflexions sur le développement web, l'architecture logicielle et la vie de développeur.", count: (n) => `${n} article${n > 1 ? "s" : ""}`, search: "Rechercher un article", empty: "Aucun article ne correspond à cette recherche.", reset: "Voir tous les articles" },
  en: { all: "All", kicker: "Lessons learned & tutorials", intro: "Lessons learned, technical tutorials and thoughts on web development, software architecture and life as a developer.", count: (n) => `${n} article${n > 1 ? "s" : ""}`, search: "Search for an article", empty: "No article matches this search.", reset: "Show all articles" },
  de: { all: "Alle", kicker: "Erfahrungsberichte & Tutorials", intro: "Erfahrungsberichte, technische Tutorials und Gedanken zu Webentwicklung, Softwarearchitektur und dem Alltag als Entwickler.", count: (n) => `${n} Artikel`, search: "Artikel suchen", empty: "Kein Artikel passt zu dieser Suche.", reset: "Alle Artikel anzeigen" },
};

const BlogPage = () => {
  const { lang } = useLang();
  const t = T[lang];
  // null = toutes les catégories ; on compare le libellé dans la langue affichée.
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const categories = [...new Set(articles.map((a) => tx(a.category, lang)))];
  // Après un changement de langue, l'ancien libellé n'existe plus : on revient à « Tous ».
  const current = categories.includes(activeCategory) ? activeCategory : null;

  const q = searchQuery.trim().toLowerCase();
  const filtered = articles.filter(
    (a) =>
      (!current || tx(a.category, lang) === current) &&
      (tx(a.title, lang).toLowerCase().includes(q) || tx(a.excerpt, lang).toLowerCase().includes(q))
  );

  const reset = () => {
    setActiveCategory(null);
    setSearchQuery("");
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[600px] h-[400px] bg-[#D4F23C]/[0.07] rounded-full blur-[140px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <h1 className="text-[#D4F23C] text-sm font-medium">Blog — {t.kicker}</h1>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            {/* Le mot « Blog » sert d'élément visuel, comme la grande année du parcours. */}
            <div className="overflow-hidden pb-[0.18em] -mb-[0.18em] text-[28vw] sm:text-[11rem] lg:text-[14rem]">
              <motion.p
                aria-hidden="true"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                className="font-display leading-[0.85] text-[#F2F2EC]"
              >
                Blog
              </motion.p>
            </div>
            <div className="max-w-md pb-4">
              <p className="font-display text-3xl text-[#F2F2EC] tabular-nums">{t.count(articles.length)}</p>
              <p className="text-gray-400 mt-3 leading-relaxed">{t.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative max-w-7xl mx-auto px-6 pb-32">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 py-6 border-y border-white/10">
          <div className="flex flex-wrap gap-x-6 gap-y-2" role="group">
            {[null, ...categories].map((cat) => {
              const isActive = cat === current;
              return (
                <button
                  key={cat ?? "all"}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`relative flex items-center gap-2 py-1 transition-colors duration-300 ${
                    isActive ? "text-[#F2F2EC]" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? "bg-[#D4F23C] shadow-[0_0_10px_rgba(212,242,60,0.9)]" : "bg-transparent"
                    }`}
                  />
                  {cat ?? t.all}
                </button>
              );
            })}
          </div>

          <label className="relative w-full lg:w-72">
            <span className="sr-only">{t.search}</span>
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search}
              className="w-full bg-transparent border-0 border-b border-white/15 pl-7 py-2 text-[#F2F2EC] placeholder-gray-600 focus:border-[#D4F23C] transition-colors"
            />
          </label>
        </div>

        {filtered.length > 0 ? (
          <ul>
            {filtered.map((article) => (
              <li key={article.slug}>
                <Link
                  to={`/blog/${article.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-[10rem_1fr_auto] gap-x-10 gap-y-2 items-baseline py-10 border-b border-white/10"
                >
                  <span className="text-sm text-gray-500">{formatDate(article.date, lang)}</span>
                  <div>
                    <p className="text-sm text-[#D4F23C] mb-2">{tx(article.category, lang)}</p>
                    <h2 className="font-display text-2xl sm:text-4xl leading-[1.05] text-[#F2F2EC]/60 group-hover:text-[#F2F2EC] transition-colors duration-300">
                      {tx(article.title, lang)}
                    </h2>
                    <p className="mt-3 max-w-2xl text-gray-500 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                      {tx(article.excerpt, lang)}
                    </p>
                  </div>
                  <span className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-[#D4F23C] transition-colors">
                    <Clock className="w-3.5 h-3.5" /> {article.readTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-24">
            <p className="font-display text-3xl text-[#F2F2EC]/60">{t.empty}</p>
            <button onClick={reset} className="mt-6 text-[#F2F2EC] border-b border-[#D4F23C] pb-1 hover:text-[#D4F23C] transition-colors">
              {t.reset}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default BlogPage;
