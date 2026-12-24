import { motion, AnimatePresence } from "framer-motion";
import { education, experiences } from "../data/journey";
import { tx, useLang } from "../i18n";
import { useActiveIndex } from "../useActiveIndex";

const T = {
  fr: { kicker: "Parcours", experience: "Expérience", education: "Formation", now: "En cours" },
  en: { kicker: "Journey", experience: "Experience", education: "Education", now: "Now" },
  de: { kicker: "Werdegang", experience: "Erfahrung", education: "Ausbildung", now: "Aktuell" },
};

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
    <section id="experiences" className="relative py-16 sm:py-24 lg:py-32 bg-void">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20">
        {/* Grande année fixe : elle suit l'étape lue à droite. */}
        <div className="lg:sticky lg:top-32 self-start">
          <h2 className="text-accent text-sm font-medium mb-6">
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
                className="font-display text-[13rem] leading-none text-ink tabular-nums"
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
                    reached && i < timeline.length - 1 ? "bg-accent/70" : "bg-line/10"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full border transition-all duration-500 ${
                    isActive
                      ? "bg-accent border-accent shadow-[0_0_16px_rgba(212,242,60,0.7)]"
                      : reached
                        ? "bg-accent/60 border-accent/60"
                        : "bg-void border-line/30"
                  }`}
                />

                <p className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
                  <span className="lg:hidden font-display text-ink">{item.year}</span>
                  {tx(item.period, lang)}
                  {isNow && (
                    <span className="px-2 py-0.5 rounded-full bg-plasma text-[#0A0A0A] text-xs font-semibold">
                      {t.now}
                    </span>
                  )}
                </p>

                <h3
                  className={`font-display text-3xl sm:text-4xl leading-[1.05] mt-2 transition-colors duration-500 ${
                    isActive ? "text-ink" : "text-ink/35"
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
                      <span className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0" />
                      {tx(d, lang)}
                    </li>
                  ))}
                </ul>

                {item.tech && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tech.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded-full border border-line/10 text-xs text-gray-400">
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
