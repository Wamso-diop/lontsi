import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

import unitProject from "../assets/preview.webp";
import saleSystem from "../assets/SaleSystem.webp";
import faceAttend from "../assets/face.webp";
import ecommerce from "../assets/lexora.webp";
import pdfApp from "../assets/pdf.webp";
import messagingApp from "../assets/sms2.webp";
import pes from "../assets/pes.webp";
import zenstocks from "../assets/zenstoks.webp";
import mymoney from "../assets/money.webp";
import edusmart from "../assets/edusmart.webp";
import { tx, useLang } from "../i18n";
import { useActiveIndex } from "../useActiveIndex";

const T = {
  fr: { more: (n) => `Voir les ${n} autres projets`, less: "Afficher moins", kicker: "Projets", title1: "Projets concrets &", title2: "solutions réelles", intro: "Chaque projet est une occasion de résoudre un problème réel avec du code propre et des technologies modernes.", all: "Voir tout", code: "Code source", demo: "Démo live" },
  en: { more: (n) => `See the other ${n} projects`, less: "Show less", kicker: "Projects", title1: "Concrete projects &", title2: "real solutions", intro: "Every project is a chance to solve a real problem with clean code and modern technologies.", all: "See all", code: "Source code", demo: "Live demo" },
  de: { more: (n) => `Die anderen ${n} Projekte ansehen`, less: "Weniger anzeigen", kicker: "Projekte", title1: "Konkrete Projekte &", title2: "echte Lösungen", intro: "Jedes Projekt ist eine Gelegenheit, ein echtes Problem mit sauberem Code und modernen Technologien zu lösen.", all: "Alle ansehen", code: "Quellcode", demo: "Live-Demo" },
};

const projects = [
  {
    title: "EduSmart ENSPD",
    description:
      { fr: "Plateforme de cours en ligne de l'École nationale supérieure polytechnique de Douala : classes virtuelles en direct, présence automatique, contrôles continus en ligne, résultats et emploi du temps. Elle couvre toute l'école (12 départements, 33 filières), avec un pilote au département GIT.", en: "Online learning platform for the National Higher Polytechnic School of Douala: live virtual classes, automatic attendance, online continuous assessments, results and timetables. It covers the whole school (12 departments, 33 programmes), with a pilot in the GIT department.", de: "Online-Lernplattform der Nationalen Polytechnischen Hochschule Douala: virtuelle Live-Kurse, automatische Anwesenheit, Online-Leistungskontrollen, Ergebnisse und Stundenplan. Sie deckt die gesamte Hochschule ab (12 Fachbereiche, 33 Studiengänge), mit einem Pilotprojekt im Fachbereich GIT." },
    tech: ["React", "FastAPI", "Jitsi"],
    github: "https://github.com/Wamso-diop/EdusSmart",
    demo: "https://edus-smart.vercel.app/connexion",
    image: edusmart,
  },
  {

    title: "ZenStocks",
    description:
      { fr: "SaaS de gestion d'inventaire destiné aux commerçants africains, pour suivre stocks et ventes en temps réel.", en: "Inventory management SaaS for African retailers, to track stock and sales in real time.", de: "Bestandsverwaltungs-SaaS für afrikanische Händler, um Lager und Verkäufe in Echtzeit zu verfolgen." },
    tech: ["React", "FastAPI"],
    github: null,
    demo: "https://zenstocks-web.vercel.app/",
    image: zenstocks,
  },
  {
    title: "MyMoney",
    description:
      { fr: "Application web full-stack de gestion des finances personnelles : suivi des revenus et dépenses, budgets par catégorie et historique en temps réel.", en: "Full-stack personal finance web app: income and expense tracking, budgets by category and real-time history.", de: "Full-Stack-Webanwendung für persönliche Finanzen: Einnahmen- und Ausgabenverfolgung, Budgets nach Kategorie und Echtzeit-Verlauf." },
    tech: ["FastAPI", "PostgreSQL", "React"],
    github: "https://github.com/Wamso-diop/MyMoney",
    demo: "https://my-money-gamma-seven.vercel.app",
    image: mymoney,
  },
  {
    title: { fr: "Pôle d'Excellence", en: "Pôle d'Excellence", de: "Pôle d'Excellence" },
    description:
      { fr: "Plateforme web présentant les activités et services du Pôle d'Excellence.", en: "Website presenting the activities and services of Pôle d'Excellence.", de: "Webplattform, die die Aktivitäten und Dienstleistungen des Pôle d'Excellence vorstellt." },
    tech: ["React", "JavaScript"],
    github: null,
    demo: "https://www.poledexcellence.com/fr",
    image: pes,
  },
  {  title: { fr: "Plateforme Projets Universitaires", en: "University Projects Platform", de: "Plattform für Universitätsprojekte" },
    description:
      { fr: "API de gestion de projets étudiants pour l'Université de Douala. Interface moderne avec gestion complète des workflows académiques.", en: "Student project management API for the University of Douala. Modern interface with full management of academic workflows.", de: "API zur Verwaltung studentischer Projekte für die Universität Douala. Moderne Oberfläche mit vollständiger Verwaltung akademischer Abläufe." },
    tech: ["Python", "FastAPI", "JavaScript"],
    github: "https://github.com/Wamso-diop/uniProjet",
    demo: "https://uniproject-alpha.vercel.app/",
    image: unitProject,
  },
  {
    title: { fr: "Système de Vente en Ligne", en: "Online Sales System", de: "Online-Verkaufssystem" },
    description:
      { fr: "Plateforme e-commerce avec gestion de produits, panier dynamique et paiement sécurisé via Stripe.", en: "E-commerce platform with product management, dynamic cart and secure payment via Stripe.", de: "E-Commerce-Plattform mit Produktverwaltung, dynamischem Warenkorb und sicherer Zahlung über Stripe." },
    tech: ["Django", "React", "Stripe"],
    github: "https://github.com/Wamso-diop/SaleSystem",
    demo: "https://salesystem.vercel.app/",
    image: saleSystem,
  },
  {
    title: { fr: "FaceAttend – Reconnaissance Faciale", en: "FaceAttend – Facial Recognition", de: "FaceAttend – Gesichtserkennung" },
    description:
      { fr: "Système intelligent de suivi de présence par reconnaissance faciale, conçu pour le milieu éducatif.", en: "Smart attendance tracking system using facial recognition, designed for schools.", de: "Intelligentes Anwesenheitssystem mit Gesichtserkennung, entwickelt für den Bildungsbereich." },
    tech: ["Python", "OpenCV", "FastAPI"],
    github: "https://github.com/Wamso-diop/faceID",
    demo: null,
    image: faceAttend,
  },
  {
    title: { fr: "Plateforme E-Commerce", en: "E-Commerce Platform", de: "E-Commerce-Plattform" },
    description:
      { fr: "Solution e-commerce complète avec panier dynamique et gestion des commandes en temps réel.", en: "Complete e-commerce solution with dynamic cart and real-time order management.", de: "Komplette E-Commerce-Lösung mit dynamischem Warenkorb und Echtzeit-Bestellverwaltung." },
    tech: ["Django", "React", "Stripe"],
    github: "https://github.com/Wamso-diop/RADIOS",
    demo: null,
    image: ecommerce,
  },
  {
    title: { fr: "App de Lecture PDF", en: "PDF Reader App", de: "PDF-Lese-App" },
    description:
      { fr: "Application desktop pour extraire, analyser et lire des documents PDF. Optimisée pour l'automatisation documentaire.", en: "Desktop app to extract, analyse and read PDF documents. Optimised for document automation.", de: "Desktop-Anwendung zum Extrahieren, Analysieren und Lesen von PDF-Dokumenten. Optimiert für Dokumentenautomatisierung." },
    tech: ["Python", "Tkinter", "PyPDF2"],
    github: "https://github.com/ton/repo-pdf",
    demo: null,
    image: pdfApp,
  },
  {
    title: { fr: "Système d'Envoi de Messages", en: "Messaging System", de: "Nachrichtenversandsystem" },
    description:
      { fr: "Plateforme backend pour l'envoi de SMS et emails en temps réel avec authentification JWT.", en: "Backend platform for sending SMS and emails in real time with JWT authentication.", de: "Backend-Plattform für den Echtzeitversand von SMS und E-Mails mit JWT-Authentifizierung." },
    tech: ["FastAPI", "Twilio", "JWT"],
    github: "https://github.com/Wamso-diop/ashtag",
    demo: null,
    image: messagingApp,
  },
];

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
