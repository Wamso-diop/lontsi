import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tx, useLang } from "../i18n";

const T = {
  fr: { kicker: "Témoignages", title1: "Ils m'ont fait", title2: "confiance", intro: "Des collaborations basées sur la performance, la fiabilité et la valeur à long terme." },
  en: { kicker: "Testimonials", title1: "They", title2: "trusted me", intro: "Collaborations built on performance, reliability and long-term value." },
  de: { kicker: "Referenzen", title1: "Sie haben mir", title2: "vertraut", intro: "Zusammenarbeit, die auf Leistung, Zuverlässigkeit und langfristigem Mehrwert beruht." },
};

const testimonials = [
  {
    name: "Carlos Nogning",
    role: { fr: "Ingénieure Machine Learning", en: "Machine Learning Engineer", de: "Machine-Learning-Ingenieurin" },
    company: "DjangoCon Africa & PyLadiesCon",
    text: { fr: "Collaborer avec Boris a été une excellente expérience. Il est force de proposition, communique clairement et trouve toujours des solutions pertinentes. Son professionnalisme a largement contribué au succès du projet.", en: "Working with Boris was an excellent experience. He brings ideas to the table, communicates clearly and always finds relevant solutions. His professionalism contributed greatly to the project's success.", de: "Die Zusammenarbeit mit Boris war eine hervorragende Erfahrung. Er bringt eigene Vorschläge ein, kommuniziert klar und findet immer passende Lösungen. Seine Professionalität hat wesentlich zum Erfolg des Projekts beigetragen." },
    stars: 5,
    image: "/temoignages/im1.jpg",
  },
  {
    name: "Fetue Nathanael",
    role: { fr: "Développeur Full-Stack", en: "Full-Stack Developer", de: "Full-Stack-Entwickler" },
    company: "KG-Code",
    text: { fr: "J'ai été impressionné par sa rapidité d'exécution et la qualité de son code. Chaque fonctionnalité était bien pensée, proprement développée et livrée dans les délais convenus.", en: "I was impressed by how fast he delivers and by the quality of his code. Every feature was well thought out, cleanly built and delivered on schedule.", de: "Ich war beeindruckt von seiner schnellen Umsetzung und der Qualität seines Codes. Jede Funktion war durchdacht, sauber entwickelt und termingerecht geliefert." },
    stars: 5,
    image: "/temoignages/im2.jpg",
  },
  {
    name: "Abogo Lincoln",
    role: { fr: "Consultant IT", en: "IT Consultant", de: "IT-Berater" },
    company: "Montréal",
    text: { fr: "Boris accorde une grande importance aux détails, à la sécurité et à l'expérience utilisateur. Son sérieux, sa capacité d'écoute et son engagement font de lui un développeur sur lequel on peut compter.", en: "Boris pays close attention to detail, security and user experience. His reliability, his listening skills and his commitment make him a developer you can count on.", de: "Boris legt großen Wert auf Details, Sicherheit und Nutzererlebnis. Seine Zuverlässigkeit, sein Zuhören und sein Engagement machen ihn zu einem Entwickler, auf den man zählen kann." },
    stars: 5,
    image: "/temoignages/im3.jpg",
  },
{
  name: "Soppi Dipanda",
  role: { fr: "Ingénieure en Génie Logiciel", en: "Software Engineer", de: "Softwareingenieurin" },
  company: "TechNova",
  text: { fr: "Boris comprend rapidement les besoins du projet et propose toujours des solutions pertinentes. Son sens de l'organisation et sa capacité à résoudre des problèmes complexes ont fait toute la différence.", en: "Boris quickly understands a project's needs and always suggests relevant solutions. His organisation and his ability to solve complex problems made all the difference.", de: "Boris versteht schnell die Anforderungen eines Projekts und schlägt stets passende Lösungen vor. Sein Organisationstalent und seine Fähigkeit, komplexe Probleme zu lösen, haben den Unterschied gemacht." },
  stars: 5,
  image: "/temoignages/im4.jpeg",
},
{
  name: "Nelson Kamga",
  role: { fr: "Ingénieur Logiciel / Expert en communication", en: "Software Engineer / Communication Expert", de: "Softwareingenieur / Kommunikationsexperte" },
  company: "Digital Solutions",
  text: { fr: "Au-delà de ses compétences techniques, Boris est une personne fiable et proactive. Il respecte ses engagements, communique efficacement et cherche constamment à apporter plus de valeur au projet.", en: "Beyond his technical skills, Boris is reliable and proactive. He keeps his commitments, communicates effectively and constantly looks to add more value to the project.", de: "Über seine technischen Fähigkeiten hinaus ist Boris zuverlässig und proaktiv. Er hält seine Zusagen ein, kommuniziert effektiv und sucht ständig nach Wegen, dem Projekt mehr Wert zu geben." },
  stars: 5,
  image: "/temoignages/im5.jpeg",
},
{
  name: "Clarisse Mbarga",
  role: "UX/UI Designer",
  company: "Creative Studio",
  text: { fr: "Travailler avec Boris a été un véritable plaisir. Il transforme les maquettes en interfaces fluides et performantes, tout en restant attentif aux détails qui améliorent réellement l'expérience utilisateur.", en: "Working with Boris was a real pleasure. He turns mockups into smooth, fast interfaces while staying attentive to the details that genuinely improve the user experience.", de: "Die Arbeit mit Boris war eine echte Freude. Er verwandelt Entwürfe in flüssige, performante Oberflächen und achtet dabei auf die Details, die das Nutzererlebnis wirklich verbessern." },
  stars: 5,
  image: "/temoignages/im6.jpg",
},
];

const Testimonials = () => {
  const { lang } = useLang();
  const t = T[lang];
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[#D4F23C] text-sm font-medium mb-4">
          {t.kicker} — {t.title1} {t.title2}
        </h2>
        <p className="text-gray-400 max-w-xl mb-14">{t.intro}</p>

        <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-12 lg:gap-20">
          {/* Liste des personnes : celle choisie s'allume, comme l'étape active du parcours. */}
          <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible -mx-6 px-6 lg:mx-0 lg:px-0 lg:border-l lg:border-white/10">
            {testimonials.map((item, i) => (
              <li key={item.name} className="shrink-0">
                <button
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`relative w-full text-left px-4 lg:pl-6 py-3 rounded-lg lg:rounded-none transition-colors duration-300 ${
                    i === active ? "text-[#F2F2EC] bg-white/5 lg:bg-transparent" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {i === active && (
                    <span className="hidden lg:block absolute -left-[5px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] rounded-full bg-[#D4F23C] shadow-[0_0_16px_rgba(212,242,60,0.7)]" />
                  )}
                  <span className="block font-medium whitespace-nowrap">{item.name}</span>
                  <span className="hidden lg:block text-xs text-gray-500">{item.company}</span>
                </button>
              </li>
            ))}
          </ul>

          <figure className="min-h-[22rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <blockquote className="font-display text-2xl sm:text-4xl leading-[1.15] text-[#F2F2EC]">
                  <span className="text-[#D4F23C]">“</span>
                  {tx(current.text, lang)}
                  <span className="text-[#D4F23C]">”</span>
                </blockquote>
                <figcaption className="flex items-center gap-4 mt-10">
                  <img loading="lazy" decoding="async" src={current.image} alt={current.name} className="w-14 h-14 rounded-full object-cover border border-white/10" />
                  <div>
                    <p className="text-[#F2F2EC] font-medium">{current.name}</p>
                    <p className="text-sm text-gray-400">
                      {tx(current.role, lang)} · {current.company}
                    </p>
                  </div>
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
