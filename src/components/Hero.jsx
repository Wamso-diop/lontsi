import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { ArrowDown, ArrowRight } from "lucide-react";
import HalftonePortrait from "./HalftonePortrait";
import StatusTicker from "./StatusTicker";
import { useLang } from "../i18n";

const T = {
  fr: {
    title: <>Développeur <span className="whitespace-nowrap">Full-Stack</span> à Douala, Cameroun</>,
    intro: <>Je suis <strong className="text-ink">Boris Lontsie Yemagou</strong>, développeur Full-Stack spécialisé en <strong className="text-accent font-medium">Python, Django, FastAPI</strong> et{" "}<strong className="text-accent font-medium">React</strong>. Je conçois des applications web performantes, sécurisées et prêtes pour la production.</>,
    location: "Douala, Cameroun", available: "Disponible pour", availableFor: ["un stage", "des missions freelance", "un poste à temps plein", "des collaborations"], projects: "Voir mes projets", cv: "Télécharger CV",
    stats: ["Ans d'expérience", "Projets livrés", "Satisfaction client"], delivered: "Projets livrés",
    quote: "\"Un travail exceptionnel ! Des idées précieuses qui ont amélioré l'expérience utilisateur.\"", role: "Ingénieure ML",
    talk: "Parlons-en", tz: "Heure d'Afrique centrale et de l'Ouest (UTC+1)", scroll: "Défiler",
    stack: "Stack principal", education: "Formation",
  },
  en: {
    title: <><span className="whitespace-nowrap">Full-Stack</span> developer in Douala, Cameroon</>,
    intro: <>I'm <strong className="text-ink">Boris Lontsie Yemagou</strong>, a Full-Stack developer specialised in <strong className="text-accent font-medium">Python, Django, FastAPI</strong> and{" "}<strong className="text-accent font-medium">React</strong>. I build web applications that are fast, secure and production-ready.</>,
    location: "Douala, Cameroon", available: "Available for", availableFor: ["an internship", "freelance work", "a full-time role", "collaborations"], projects: "See my projects", cv: "Download CV",
    stats: ["Years of experience", "Projects delivered", "Client satisfaction"], delivered: "Projects delivered",
    quote: "\"Exceptional work! Valuable ideas that improved the user experience.\"", role: "ML Engineer",
    talk: "Let's talk", tz: "West Africa Time (UTC+1)", scroll: "Scroll",
    stack: "Main stack", education: "Education",
  },
  de: {
    title: <>Full-Stack-Entwickler in Douala, Kamerun</>,
    intro: <>Ich bin <strong className="text-ink">Boris Lontsie Yemagou</strong>, Full-Stack-Entwickler mit Schwerpunkt auf <strong className="text-accent font-medium">Python, Django, FastAPI</strong> und{" "}<strong className="text-accent font-medium">React</strong>. Ich entwickle schnelle, sichere und produktionsreife Webanwendungen.</>,
    location: "Douala, Kamerun", available: "Verfügbar für", availableFor: ["ein Praktikum", "Freelance-Projekte", "eine Festanstellung", "Kooperationen"], projects: "Meine Projekte", cv: "Lebenslauf herunterladen",
    stats: ["Jahre Erfahrung", "Gelieferte Projekte", "Kundenzufriedenheit"], delivered: "Gelieferte Projekte",
    quote: "\"Hervorragende Arbeit! Wertvolle Ideen, die das Nutzererlebnis verbessert haben.\"", role: "ML-Ingenieurin",
    talk: "Sprechen wir", tz: "Westafrikanische Zeit (UTC+1)", scroll: "Scrollen",
    stack: "Haupt-Stack", education: "Ausbildung",
  },
};

const socials = [
  { icon: FaGithub, href: "https://github.com/wamso-diop", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/boris-lontsie-039742200/", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com/BorisLontsi4", label: "Twitter" },
];


// Globe en pointillés, centré sur l'Afrique ; le point lime marque Douala.
const GLOBE = (() => {
  const pts = [];
  const lon0 = (12 * Math.PI) / 180, lat0 = (5 * Math.PI) / 180;
  const project = (lat, lon) => {
    const cosc = Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(lon - lon0);
    if (cosc < 0) return null; // face cachée
    return [
      Math.cos(lat) * Math.sin(lon - lon0),
      -(Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(lon - lon0)),
      cosc,
    ];
  };
  for (let la = -80; la <= 80; la += 10)
    for (let lo = -180; lo < 180; lo += 10) {
      const p = project((la * Math.PI) / 180, (lo * Math.PI) / 180);
      if (p) pts.push(p);
    }
  return { pts, douala: project((4.05 * Math.PI) / 180, (9.7 * Math.PI) / 180) };
})();

const LocalTime = ({ t, lang }) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Douala" });

  return (
    <div className="flex items-center gap-4">
      <svg viewBox="-1.1 -1.1 2.2 2.2" className="w-14 h-14 shrink-0" aria-hidden="true">
        <circle r="1" fill="none" stroke="var(--color-ink)" strokeOpacity="0.12" strokeWidth="0.02" />
        {GLOBE.pts.map(([x, y, z], i) => (
          <circle key={i} cx={x} cy={y} r={0.018 + 0.012 * z} fill="var(--color-ink)" fillOpacity={0.15 + 0.45 * z} />
        ))}
        <circle cx={GLOBE.douala[0]} cy={GLOBE.douala[1]} r="0.16" fill="rgba(212,242,60,0.25)" className="animate-pulse" />
        <circle cx={GLOBE.douala[0]} cy={GLOBE.douala[1]} r="0.07" fill="var(--color-accent)" />
      </svg>
      <div>
        <p className="text-sm font-medium text-ink tabular-nums">Douala · {time}</p>
        <p className="text-xs text-gray-500">{t.tz}</p>
      </div>
    </div>
  );
};

const Hero = () => {
  const { lang } = useLang();
  const t = T[lang];
  const ease = [0.2, 0.8, 0.2, 1];

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-void flex flex-col">
      {/* Nom géant en filigrane, coupé par le bas de l'écran. */}
      <p
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 translate-y-[28%] font-display text-[19vw] leading-none whitespace-nowrap text-ink/[0.04] select-none pointer-events-none text-center"
      >
        Boris Lontsie
      </p>

      <div className="relative flex-1 max-w-7xl w-full mx-auto px-6 pt-24 lg:pt-20 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-10">
        {/* Portrait en points : il occupe toute la hauteur, posé sur le bas de l'écran. */}
        <div className="relative h-[44vh] lg:h-auto lg:min-h-[calc(100vh-5rem)] -mx-6 lg:mx-0">
          <HalftonePortrait className="light:hidden absolute inset-0 w-full h-full" />
          {/* Thème clair : la photo en noir et blanc, sans cadre. Son fond est blanc pur, donc en multiply
              il prend la couleur de la page ; un fondu très court adoucit seulement les bords. */}
          <img
            src="/boris-light.jpg"
            alt="Boris Lontsie, développeur Full-Stack à Douala, Cameroun"
            loading="lazy"
            decoding="async"
            className="hidden light:block absolute inset-0 w-full h-full object-cover object-[60%_20%] grayscale contrast-[1.08] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,#000_6%,#000_95%,transparent),linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] [mask-composite:intersect]"
          />
        </div>

        <div className="relative z-10 flex flex-col justify-center pb-14 sm:pb-28 lg:pb-24">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mb-6"
          >
            <StatusTicker key={lang} lead={t.available} items={t.availableFor} />
          </motion.p>

          <div className="overflow-hidden pb-2">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
              className="font-display !font-light text-5xl sm:text-6xl xl:text-7xl leading-[1] tracking-[-0.04em] text-ink"
            >
              {t.title}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease }}
          >
            <p className="text-lg text-gray-400 leading-relaxed max-w-md mt-6">{t.intro}</p>

            <div className="flex flex-wrap items-center gap-8 mt-9">
              <a
                href="#contact"
                className="inline-flex items-center px-7 py-3.5 rounded-full bg-plasma text-[#0A0A0A] font-semibold hover:bg-[#C2E02A] hover:shadow-[0_0_40px_rgba(212,242,60,0.4)] transition-all duration-300"
              >
                {t.talk}
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors">
                {t.projects} <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`/cv-boris-lontsie-${lang}.pdf`}
                download={`CV_LONTSIE_YEMAGOU_BORIS_${lang.toUpperCase()}.pdf`}
                className="text-sm text-gray-400 border-b border-line/20 pb-0.5 hover:text-accent hover:border-accent transition-colors"
              >
                {t.cv}
              </a>
            </div>

            <div className="flex gap-2 mt-10">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-line/10 flex items-center justify-center text-gray-400 hover:text-[#0A0A0A] hover:bg-plasma hover:border-accent transition-all duration-300"
                  aria-label={s.label}
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bas d'écran : heure locale à gauche, invitation à défiler à droite (le sélecteur de langue est au centre). */}
      <div className="absolute bottom-6 left-0 right-0 z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 flex items-end justify-between">
          <div className="hidden sm:block pointer-events-auto">
            <LocalTime t={t} lang={lang} />
          </div>
          <a href="#about" className="hidden md:flex items-center gap-2 text-sm text-gray-500 hover:text-ink transition-colors pointer-events-auto mr-20">
            <ArrowDown className="w-4 h-4 animate-bounce" /> {t.scroll}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
