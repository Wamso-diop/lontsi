import { motion } from "framer-motion";
import {
  FaPython, FaReact, FaDocker, FaGitAlt, FaDatabase,
} from "react-icons/fa";
import {
  SiDjango, SiFastapi, SiTailwindcss, SiPostgresql, SiJavascript,
} from "react-icons/si";
import { tx, useLang } from "../i18n";

const T = {
  fr: { kicker: "Compétences", title1: "Technologies que j'utilise", title2: "au quotidien" },
  en: { kicker: "Skills", title1: "Technologies I use", title2: "every day" },
  de: { kicker: "Kompetenzen", title1: "Technologien, die ich", title2: "täglich nutze" },
};

const skillCategories = [
  {
    title: "Backend",
    skills: [
      { name: "Python", icon: FaPython, level: 90 },
      { name: "Django", icon: SiDjango, level: 85 },
      { name: "FastAPI", icon: SiFastapi, level: 85 },
      { name: "PostgreSQL", icon: SiPostgresql, level: 75 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: FaReact, level: 80 },
      { name: "JavaScript", icon: SiJavascript, level: 80 },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 85 },
    ],
  },
  {
    title: { fr: "Outils & DevOps", en: "Tools & DevOps", de: "Tools & DevOps" },
    skills: [
      { name: "Git", icon: FaGitAlt, level: 80 },
      { name: "Docker", icon: FaDocker, level: 55 },
      { name: { fr: "Bases de données", en: "Databases", de: "Datenbanken" }, icon: FaDatabase, level: 75 },
    ],
  },
];

const Skills = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <section id="skills" className="relative py-16 sm:py-24 lg:py-32 bg-void">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <p className="text-accent text-sm font-medium mb-5">{t.kicker}</p>
        <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] text-ink max-w-4xl mb-16">{t.title1} {t.title2}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-16 gap-y-14">
          {skillCategories.map((category, catIdx) => (
            <div key={catIdx}>
              <h3 className="text-gray-400 mb-4">{tx(category.title, lang)}</h3>
              <ul>
                {category.skills.map((skill, skillIdx) => (
                  <li key={skillIdx} className="group relative py-3.5 sm:py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="flex items-center gap-3 font-display text-2xl text-ink/60 group-hover:text-ink transition-colors duration-300">
                        <skill.icon className="w-5 h-5 text-gray-500 group-hover:text-accent transition-colors duration-300" />
                        {tx(skill.name, lang)}
                      </span>
                      <span className="font-display text-3xl tabular-nums text-ink">
                        {skill.level}
                        <span className="text-base text-gray-500">%</span>
                      </span>
                    </div>
                    {/* Ligne de base + remplissage lime proportionnel au niveau. */}
                    <div className="absolute left-0 right-0 bottom-0 h-px bg-line/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: catIdx * 0.15 + skillIdx * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                        className="h-px bg-accent shadow-[0_0_10px_rgba(212,242,60,0.8)]"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
