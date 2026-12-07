import { motion } from "framer-motion";
import { Code2, Layers, GraduationCap, Rocket } from "lucide-react";
import { tx, useLang } from "../i18n";

const T = {
  fr: { kicker: "À propos", title1: "Ingénieur en formation,", title2: "développeur en action", intro: "Je combine une formation académique exigeante à l'École Nationale Supérieure Polytechnique de Douala et une pratique terrain orientée résultats. Chaque projet est une occasion de livrer de la valeur concrète." },
  en: { kicker: "About", title1: "Engineer in training,", title2: "developer in action", intro: "I combine demanding academic training at the École Nationale Supérieure Polytechnique de Douala with hands-on, results-driven practice. Every project is a chance to deliver real value." },
  de: { kicker: "Über mich", title1: "Ingenieur in Ausbildung,", title2: "Entwickler in Aktion", intro: "Ich verbinde ein anspruchsvolles Studium an der École Nationale Supérieure Polytechnique de Douala mit ergebnisorientierter Praxis. Jedes Projekt ist eine Gelegenheit, echten Mehrwert zu liefern." },
};

const services = [
  {
    icon: Code2,
    title: { fr: "Développement Web", en: "Web Development", de: "Webentwicklung" },
    description: {
      fr: "Applications web complètes avec Python (Django, FastAPI) côté serveur et React côté client. Architecture solide, code propre et performant.",
      en: "Complete web applications with Python (Django, FastAPI) on the server and React on the client. Solid architecture, clean and fast code.",
      de: "Komplette Webanwendungen mit Python (Django, FastAPI) auf dem Server und React im Client. Solide Architektur, sauberer und performanter Code.",
    },
  },
  {
    icon: Layers,
    title: { fr: "Architecture Backend", en: "Backend Architecture", de: "Backend-Architektur" },
    description: {
      fr: "Conception d'API RESTful sécurisées, bases de données PostgreSQL optimisées, authentification JWT et intégration de services tiers.",
      en: "Design of secure RESTful APIs, optimised PostgreSQL databases, JWT authentication and third-party service integration.",
      de: "Entwurf sicherer RESTful-APIs, optimierte PostgreSQL-Datenbanken, JWT-Authentifizierung und Integration von Drittanbieterdiensten.",
    },
  },
  {
    icon: GraduationCap,
    title: { fr: "Ingénierie Logicielle", en: "Software Engineering", de: "Softwaretechnik" },
    description: {
      fr: "Formation en Génie Logiciel (GL4) à l'École Nationale Supérieure Polytechnique de Douala. Bases solides en algorithmique, architecture logicielle et ingénierie des systèmes.",
      en: "Software Engineering studies (GL4) at the École Nationale Supérieure Polytechnique de Douala. Strong foundations in algorithms, software architecture and systems engineering.",
      de: "Studium der Softwaretechnik (GL4) an der École Nationale Supérieure Polytechnique de Douala. Solide Grundlagen in Algorithmik, Softwarearchitektur und Systems Engineering.",
    },
  },
  {
    icon: Rocket,
    title: { fr: "DevOps & Déploiement", en: "DevOps & Deployment", de: "DevOps & Deployment" },
    description: {
      fr: "En montée de compétence sur Docker, CI/CD et le cloud. Objectif : livrer des solutions fiables, scalables et prêtes pour la production.",
      en: "Building my skills in Docker, CI/CD and the cloud. Goal: deliver reliable, scalable, production-ready solutions.",
      de: "Ich baue meine Kenntnisse in Docker, CI/CD und Cloud aus. Ziel: zuverlässige, skalierbare und produktionsreife Lösungen liefern.",
    },
  },
];

const About = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32 bg-void">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-accent text-sm font-medium mb-8">
          {t.kicker} — {t.title1} {t.title2}
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink max-w-5xl"
        >
          {t.intro}
        </motion.p>

        <ul className="mt-20 border-t border-line/10">
          {services.map((service) => (
            <li
              key={service.title.en}
              className="group grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_1.2fr] gap-x-6 gap-y-2 items-baseline py-8 border-b border-line/10"
            >
              <service.icon className="w-6 h-6 text-gray-500 group-hover:text-accent transition-colors duration-300 self-center" />
              <h3 className="font-display text-2xl sm:text-3xl text-ink/60 group-hover:text-ink transition-colors duration-300">
                {tx(service.title, lang)}
              </h3>
              <p className="col-start-2 md:col-start-3 text-gray-500 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                {tx(service.description, lang)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
