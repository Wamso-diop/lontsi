import { motion, AnimatePresence } from "framer-motion";
import { tx, useLang } from "../i18n";
import { useActiveIndex } from "../useActiveIndex";

const T = {
  fr: { kicker: "Parcours", experience: "Expérience", education: "Formation", now: "En cours" },
  en: { kicker: "Journey", experience: "Experience", education: "Education", now: "Now" },
  de: { kicker: "Werdegang", experience: "Erfahrung", education: "Ausbildung", now: "Aktuell" },
};

const experiences = [
  {
    type: "work",
    role: { fr: "Développeur Backend", en: "Backend Developer", de: "Backend-Entwickler" },
    company: "Soluty Agency",
    year: 2024,
    period: { fr: "juin 2024 – Aujourd'hui", en: "June 2024 – Present", de: "Juni 2024 – heute" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    description: [
      { fr: "Développement de ZenStocks, SaaS de gestion d'inventaire pour commerçants africains", en: "Building ZenStocks, an inventory management SaaS for African retailers", de: "Entwicklung von ZenStocks, einem Bestandsverwaltungs-SaaS für afrikanische Händler" },
      { fr: "Architecture backend avec FastAPI et interface React pour le suivi des stocks en temps réel", en: "Backend architecture with FastAPI and a React interface for real-time stock tracking", de: "Backend-Architektur mit FastAPI und React-Oberfläche zur Echtzeit-Bestandsverfolgung" },
      { fr: "Poursuite de la collaboration avec l'agence après la fin du stage initial", en: "Continued working with the agency after the initial internship ended", de: "Fortsetzung der Zusammenarbeit mit der Agentur nach Ende des ursprünglichen Praktikums" },
    ],
    tech: ["React", "FastAPI","Rust","Next", "React Native"],
  },
  {
    type: "freelance",
    role: { fr: "Développeur Frontend Freelance", en: "Freelance Frontend Developer", de: "Freiberuflicher Frontend-Entwickler" },
    company: "Pôle d'Excellence",
    year: 2026,
    period: { fr: "jan. 2026 – mars 2026", en: "Jan 2026 – Mar 2026", de: "Jan. 2026 – März 2026" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    description: [
      { fr: "Conception et développement de la plateforme web du Pôle d'Excellence", en: "Design and development of the Pôle d'Excellence website", de: "Konzeption und Entwicklung der Webplattform des Pôle d'Excellence" },
      { fr: "Interface utilisateur responsive présentant les activités et services", en: "Responsive user interface presenting its activities and services", de: "Responsive Benutzeroberfläche, die Aktivitäten und Dienstleistungen vorstellt" },
    ],
    tech: ["React", "JavaScript"],
  },
  {
    type: "work",
    role: { fr: "Développeur Backend / API Developer", en: "Backend / API Developer", de: "Backend- / API-Entwickler" },
    company: "ADS Ltd",
    year: 2025,
    period: { fr: "mars 2025 – nov. 2025", en: "Mar 2025 – Nov 2025", de: "März 2025 – Nov. 2025" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    description: [
      { fr: "Conception et développement d'API sécurisées pour des compagnies d'assurance", en: "Design and development of secure APIs for insurance companies", de: "Konzeption und Entwicklung sicherer APIs für Versicherungsunternehmen" },
      { fr: "Architecture backend avec Django et FastAPI pour scalabilité et performance", en: "Backend architecture with Django and FastAPI for scalability and performance", de: "Backend-Architektur mit Django und FastAPI für Skalierbarkeit und Performance" },
      { fr: "Intégration de systèmes d'authentification et autorisation", en: "Integration of authentication and authorisation systems", de: "Integration von Authentifizierungs- und Autorisierungssystemen" },
      { fr: "Optimisation des requêtes et endpoints pour réduire les temps de réponse", en: "Optimised queries and endpoints to cut response times", de: "Optimierung von Abfragen und Endpunkten zur Verkürzung der Antwortzeiten" },
    ],
  },
  {
    type: "work",
    role: { fr: "Développeur Frontend", en: "Frontend Developer", de: "Frontend-Entwickler" },
    company: "Unilym Service",
    year: 2023,
    period: { fr: "juin 2023 – août 2024", en: "June 2023 – Aug 2024", de: "Juni 2023 – Aug. 2024" },
    location: { fr: "Mbouda, Cameroun", en: "Mbouda, Cameroon", de: "Mbouda, Kamerun" },
    description: [
      { fr: "Développement du site web avec React et Tailwind CSS", en: "Built the website with React and Tailwind CSS", de: "Entwicklung der Website mit React und Tailwind CSS" },
      { fr: "Création d'interfaces utilisateurs responsives et modernes", en: "Created modern, responsive user interfaces", de: "Erstellung moderner, responsiver Benutzeroberflächen" },
      { fr: "Intégration des composants interactifs et optimisation de la navigation", en: "Integrated interactive components and improved navigation", de: "Integration interaktiver Komponenten und Optimierung der Navigation" },
      { fr: "Mise en place de bonnes pratiques de performance et d'accessibilité", en: "Applied performance and accessibility best practices", de: "Umsetzung von Best Practices für Performance und Barrierefreiheit" },
    ],
  },
];

const education = [
  {
    degree: { fr: "Diplôme d'Ingénieur en Génie Logiciel", en: "Software Engineering Degree (Diplôme d'Ingénieur)", de: "Ingenieurdiplom in Softwaretechnik" },
    school: "École Nationale Polytechnique de Douala",
    year: 2027,
    period: { fr: "2027 (prévu)", en: "2027 (expected)", de: "2027 (voraussichtlich)" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    highlights: [{ fr: "Génie logiciel", en: "Software engineering", de: "Softwaretechnik" }, { fr: "Architecture & Systèmes", en: "Architecture & Systems", de: "Architektur & Systeme" }],
  },
  {
    degree: { fr: "Bac +1 en Informatique", en: "First year of a Computer Science degree", de: "Erstes Studienjahr Informatik" },
    school: "Université de Yaoundé 1",
    year: 2021,
    period: "2021",
    location: { fr: "Yaoundé, Cameroun", en: "Yaoundé, Cameroon", de: "Yaoundé, Kamerun" },
    highlights: [{ fr: "Systèmes d'exploitation", en: "Operating systems", de: "Betriebssysteme" }, { fr: "Réseaux & Algorithmique", en: "Networks & Algorithms", de: "Netzwerke & Algorithmik" }],
  },
  {
    degree: { fr: "Baccalauréat en Technologie de l'Informatique", en: "Baccalaureate in Computer Technology", de: "Abitur in Informationstechnologie" },
    school: "Lycée Bilingue de Mbouda",
    year: 2020,
    period: "2020",
    location: { fr: "Mbouda, Cameroun", en: "Mbouda, Cameroon", de: "Mbouda, Kamerun" },
    highlights: [{ fr: "Programmation", en: "Programming", de: "Programmierung" }, { fr: "Réseaux & Systèmes", en: "Networks & Systems", de: "Netzwerke & Systeme" }],
  },
];

// Une seule frise chronologique : formation et postes mêlés, du plus ancien au plus récent.
const timeline = [
  ...experiences.map((e) => ({ kind: "experience", title: e.role, org: e.company, ...e })),
  ...education.map((e) => ({ kind: "education", title: e.degree, org: e.school, description: e.highlights, ...e })),
].sort((a, b) => a.year - b.year);

const Experience = () => {
  const { lang } = useLang();
  const t = T[lang];
  const [active, , register] = useActiveIndex();

  const current = timeline[active];

  return (
    <section id="experiences" className="relative py-16 sm:py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20">
        {/* Grande année fixe : elle suit l'étape lue à droite. */}
        <div className="lg:sticky lg:top-32 self-start">
          <h2 className="text-[#D4F23C] text-sm font-medium mb-6">
            {t.kicker} — {t.experience} & {t.education}
          </h2>
          <div className="hidden lg:block relative h-[15rem] overflow-hidden" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.year}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="font-display text-[13rem] leading-none text-[#F2F2EC] tabular-nums"
              >
                {current.year}
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="hidden lg:block text-lg text-gray-400 mt-2">
            {current.kind === "education" ? t.education : t.experience} · {current.org}
          </p>
        </div>

        <ol className="relative">
          {timeline.map((item, i) => {
            const isActive = i === active;
            const reached = i <= active;
            const isNow = item.kind === "experience" && item.period.en?.includes("Present");
            return (
              <li
                key={`${item.org}-${item.year}`}
                ref={register(i)}
                className="relative pl-10 sm:pl-12 pb-12 sm:pb-16 last:pb-0"
              >
                {/* Segment de frise : il s'allume en lime jusqu'à l'étape active. */}
                <span
                  className={`absolute left-[5px] top-2 bottom-0 w-px transition-colors duration-500 ${
                    reached && i < timeline.length - 1 ? "bg-[#D4F23C]/70" : "bg-white/10"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full border transition-all duration-500 ${
                    isActive
                      ? "bg-[#D4F23C] border-[#D4F23C] shadow-[0_0_16px_rgba(212,242,60,0.7)]"
                      : reached
                        ? "bg-[#D4F23C]/60 border-[#D4F23C]/60"
                        : "bg-[#0A0A0A] border-white/30"
                  }`}
                />

                <p className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
                  <span className="lg:hidden font-display text-[#F2F2EC]">{item.year}</span>
                  {tx(item.period, lang)}
                  {isNow && (
                    <span className="px-2 py-0.5 rounded-full bg-[#D4F23C] text-[#0A0A0A] text-xs font-semibold">
                      {t.now}
                    </span>
                  )}
                </p>

                <h3
                  className={`font-display text-3xl sm:text-4xl leading-[1.05] mt-2 transition-colors duration-500 ${
                    isActive ? "text-[#F2F2EC]" : "text-[#F2F2EC]/35"
                  }`}
                >
                  {tx(item.title, lang)}
                </h3>
                <p className="text-gray-400 mt-2">
                  {item.org} · {tx(item.location, lang)}
                </p>

                <ul
                  className={`mt-4 space-y-1.5 text-sm leading-relaxed transition-colors duration-500 ${
                    isActive ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {item.description.map((d, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[#D4F23C] shrink-0" />
                      {tx(d, lang)}
                    </li>
                  ))}
                </ul>

                {item.tech && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tech.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded-full border border-white/10 text-xs text-gray-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
