import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

import { projects } from "../data/projects";
import { tx, useLang } from "../i18n";
import { useActiveIndex } from "../useActiveIndex";

const T = {
  fr: { more: (n) => `Voir les ${n} autres projets`, less: "Afficher moins", kicker: "Projets", title1: "Projets concrets &", title2: "solutions réelles", intro: "Chaque projet est une occasion de résoudre un problème réel avec du code propre et des technologies modernes.", all: "Voir tout", code: "Code source", demo: "Démo live" },
  en: { more: (n) => `See the other ${n} projects`, less: "Show less", kicker: "Projects", title1: "Concrete projects &", title2: "real solutions", intro: "Every project is a chance to solve a real problem with clean code and modern technologies.", all: "See all", code: "Source code", demo: "Live demo" },
  de: { more: (n) => `Die anderen ${n} Projekte ansehen`, less: "Weniger anzeigen", kicker: "Projekte", title1: "Konkrete Projekte &", title2: "echte Lösungen", intro: "Jedes Projekt ist eine Gelegenheit, ein echtes Problem mit sauberem Code und modernen Technologien zu lösen.", all: "Alle ansehen", code: "Quellcode", demo: "Live-Demo" },
};

const ProjectLinks = ({ project, t }) => (
  <div className="flex items-center gap-5 text-sm">
    {project.github && (
      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-accent transition-colors">
        <FaGithub size={14} /> {t.code}
      </a>
    )}
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-accent transition-colors">
        <ArrowUpRight size={14} /> {t.demo}
      </a>
    )}
  </div>
);

const Projects = () => {
  const { lang } = useLang();
  const t = T[lang];
  const [active, setActive, register] = useActiveIndex();
  // Téléphone : on montre les premiers projets, le reste sur demande (la page restait interminable).
  const [showAll, setShowAll] = useState(false);
  const MOBILE_COUNT = 4;
  const current = projects[active];

  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-32 bg-void">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6 mb-14 sm:mb-20">
        <p className="text-accent text-sm font-medium mb-5">{t.kicker}</p>
        <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] text-ink max-w-4xl mb-6">{t.title1} {t.title2}</h2>
        <p className="text-gray-400 max-w-xl text-lg leading-relaxed">{t.intro}</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20">
        {/* Aperçu fixe : il suit le projet lu (ou survolé) à droite. */}
        <div className="hidden lg:block lg:sticky lg:top-32 self-start">
          <div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line/10 bg-hull shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(212,242,60,0.25)]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={tx(current.title, lang)}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-left-top"
                />
              </AnimatePresence>
              {/* Reflet de vitre sur l'écran. */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40 pointer-events-none" />
            </div>
            <div className="flex items-center justify-between mt-5">
              <p className="text-lg text-gray-400">{tx(current.title, lang)}</p>
              <ProjectLinks project={current} t={t} />
            </div>
          </div>
        </div>

        <ol>
          {projects.map((project, i) => {
            const isActive = i === active;
            return (
              <li
                key={project.image}
                ref={register(i)}
                onMouseEnter={() => setActive(i)}
                className={`py-8 sm:py-10 first:pt-0 border-b border-line/10 last:border-0 ${!showAll && i >= MOBILE_COUNT ? "hidden lg:block" : ""}`}
              >
                <img loading="lazy" decoding="async"
                  src={project.image}
                  alt={tx(project.title, lang)}
                  className="lg:hidden w-full aspect-[16/10] object-cover object-left-top rounded-xl border border-line/10 mb-6"
                />
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-full border border-line/10 text-xs text-gray-400">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3
                  className={`font-display text-3xl sm:text-4xl leading-[1.05] transition-colors duration-500 ${
                    isActive ? "text-ink" : "text-ink/35"
                  }`}
                >
                  {tx(project.title, lang)}
                </h3>
                <p className={`mt-3 leading-relaxed max-w-xl transition-colors duration-500 ${isActive ? "text-gray-300" : "text-gray-500"}`}>
                  {tx(project.description, lang)}
                </p>
                <div className="mt-4 lg:hidden">
                  <ProjectLinks project={project} t={t} />
                </div>
              </li>
            );
          })}
        </ol>

        {projects.length > MOBILE_COUNT && (
          <button
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="lg:hidden lg:col-start-2 justify-self-start -mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line/15 text-ink hover:border-accent hover:text-accent transition-colors"
          >
            {showAll ? t.less : t.more(projects.length - MOBILE_COUNT)}
          </button>
        )}
      </div>
    </section>
  );
};

export default Projects;
