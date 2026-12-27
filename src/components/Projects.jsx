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

const linkClass = "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-line/15 bg-void text-ink hover:border-accent hover:text-accent transition-colors";

const ProjectLinks = ({ project, t, className }) =>
  (project.github || project.demo) && (
    <div className={`flex flex-wrap items-center gap-3 text-sm ${className}`}>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <ArrowUpRight size={14} /> {t.demo}
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <FaGithub size={14} /> {t.code}
        </a>
      )}
    </div>
  );

// Projet actif : l'image reste nette un instant, puis se floute et laisse apparaître les liens.
const ProjectShot = ({ project, t, lang, active, className }) => {
  const showLinks = active && Boolean(project.github || project.demo);
  const transition = { duration: 0.4, delay: showLinks ? 0.6 : 0 };
  return (
    <div className={`relative overflow-hidden border border-line/10 bg-hull ${className}`}>
      <motion.img
        loading="lazy"
        decoding="async"
        src={project.image}
        width={project.imageSize[0]}
        height={project.imageSize[1]}
        alt={tx(project.title, lang)}
        initial={{ filter: "blur(0px)" }}
        animate={{ filter: showLinks ? "blur(1.5px)" : "blur(0px)" }}
        transition={transition}
        className="block w-full h-auto"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showLinks ? 1 : 0 }}
        transition={transition}
        className={`absolute inset-0 flex items-center justify-center bg-void/20 focus-within:opacity-100! ${showLinks ? "" : "pointer-events-none"}`}
      >
        <ProjectLinks project={project} t={t} className="justify-center" />
      </motion.div>
    </div>
  );
};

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
          {/* Hauteur réservée = capture la plus haute (FaceAttend) ; chaque image garde son propre format. */}
          <div className="relative aspect-[1200/1038]">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.image}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-x-0 top-0"
              >
                <ProjectShot project={current} t={t} lang={lang} active className="rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(212,242,60,0.25)]" />
              </motion.div>
            </AnimatePresence>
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
                <ProjectShot project={project} t={t} lang={lang} active={isActive} className="lg:hidden rounded-xl mb-6" />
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
                <ProjectLinks project={project} t={t} className="mt-5 max-lg:hidden" />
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
