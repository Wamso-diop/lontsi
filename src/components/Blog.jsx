import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import { formatDate, tx, useLang } from "../i18n";

const T = {
  fr: { title: "Derniers articles", sub: "Retours d'expérience et tutoriels issus de mes projets et missions.", all: "Tous les articles", featured: "Article à la une", read: "Lire" },
  en: { title: "Latest articles", sub: "Lessons learned and tutorials from my projects and assignments.", all: "All articles", featured: "Featured article", read: "Read" },
  de: { title: "Neueste Artikel", sub: "Erfahrungsberichte und Tutorials aus meinen Projekten und Einsätzen.", all: "Alle Artikel", featured: "Hervorgehobener Artikel", read: "Lesen" },
};

const blogPosts = articles.slice(0, 3);

const Blog = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <section id="blog-preview" className="relative py-16 sm:py-24 lg:py-32 bg-void">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-accent text-sm font-medium mb-5">Blog</p>
            <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] text-ink max-w-4xl mb-6">{t.title}</h2>
            <p className="text-gray-400 max-w-xl">{t.sub}</p>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors">
            {t.all} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ul className="border-t border-line/10">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/blog/${post.slug}`}
                className="group grid grid-cols-1 md:grid-cols-[10rem_1fr_auto] gap-x-10 gap-y-2 items-baseline py-10 border-b border-line/10"
              >
                <span className="text-sm text-gray-500">{formatDate(post.date, lang)}</span>
                <div>
                  <p className="text-sm text-accent mb-2">{tx(post.category, lang)}</p>
                  <h3 className="font-display text-2xl sm:text-4xl leading-[1.05] text-ink/60 group-hover:text-ink transition-colors duration-300">
                    {tx(post.title, lang)}
                  </h3>
                  <p className="mt-3 max-w-2xl text-gray-500 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                    {tx(post.excerpt, lang)}
                  </p>
                </div>
                <span className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-accent transition-colors">
                  <Clock className="w-3.5 h-3.5" /> {post.readTime}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Blog;
