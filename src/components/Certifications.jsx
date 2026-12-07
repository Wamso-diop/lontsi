import { FaPython, FaReact, FaLinux, FaNetworkWired } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

import pythonCert from "../assets/python.webp";
import devopsCert from "../assets/site.webp";
import linuxCert from "../assets/linux.webp";
import ciscoCert from "../assets/cisco-networking.webp";
import { tx, useLang } from "../i18n";

const T = {
  fr: { verify: "Vérifier le certificat", kicker: "Certifications", title1: "Preuves de compétence &", title2: "apprentissage continu" },
  en: { verify: "Verify certificate", kicker: "Certifications", title1: "Proof of skills &", title2: "continuous learning" },
  de: { verify: "Zertifikat prüfen", kicker: "Zertifizierungen", title1: "Kompetenznachweise &", title2: "lebenslanges Lernen" },
};

const certifications = [
  {
    title: "Basics of Cisco Networking",
    provider: "LearnQuest / Coursera",
    description: {
      fr: "Fondamentaux des réseaux Cisco : modèles OSI et TCP/IP, adressage IP, commutation, routage et configuration des équipements réseau.",
      en: "Cisco networking fundamentals: OSI and TCP/IP models, IP addressing, switching, routing and network device configuration.",
      de: "Grundlagen der Cisco-Netzwerktechnik: OSI- und TCP/IP-Modell, IP-Adressierung, Switching, Routing und Konfiguration von Netzwerkgeräten.",
    },
    icon: FaNetworkWired,
    image: ciscoCert,
    verify: "https://coursera.org/verify/UMNG1KNHEMLG",
  },
  {
    title: "Hands-on Introduction to Linux Commands and Shell Scripting",
    provider: "IBM / Coursera",
    verify: "https://coursera.org/share/7f14c64321317c36d10300cfc3c69cfd",
    description:
{
      fr: "Prise en main des commandes Linux essentielles et introduction au shell scripting pour l'administration système.",
      en: "Getting started with essential Linux commands and an introduction to shell scripting for system administration.",
      de: "Einstieg in die wichtigsten Linux-Befehle und Einführung in Shell-Scripting für die Systemadministration.",
    },
    icon: FaLinux,
    image: linuxCert,
  },
  {
    title: { fr: "Certification Python", en: "Python Certification", de: "Python-Zertifizierung" },
    provider: "Udemy",
    verify: "https://www.udemy.com/certificate/UC-d72710b4-c6bc-48fd-9063-d0f9e62f3ccb/",
    description:
{
      fr: "Maîtrise avancée de Python orientée développement backend, automatisation et bonnes pratiques professionnelles.",
      en: "Advanced Python skills focused on backend development, automation and professional best practices.",
      de: "Fortgeschrittene Python-Kenntnisse mit Fokus auf Backend-Entwicklung, Automatisierung und professionelle Best Practices.",
    },
    icon: FaPython,
    image: pythonCert,
  },
  {
    title: { fr: "Certification React JS", en: "React JS Certification", de: "React-JS-Zertifizierung" },
    provider: "Coursera",
    description:
{
      fr: "Maîtrise de la bibliothèque React JS pour le développement d'interfaces utilisateur dynamiques et responsives.",
      en: "Proficiency with the React JS library for building dynamic, responsive user interfaces.",
      de: "Beherrschung der React-JS-Bibliothek zur Entwicklung dynamischer und responsiver Benutzeroberflächen.",
    },
    icon: FaReact,
    image: devopsCert,
  }
];

const Certifications = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <section id="certifications" className="relative py-16 sm:py-24 lg:py-32 bg-void">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <p className="text-accent text-sm font-medium mb-5">{t.kicker}</p>
        <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] text-ink max-w-4xl mb-12">{t.title1} {t.title2}</h2>

        <ul className="border-t border-line/10">
          {certifications.map((cert, i) => (
            <li
              key={i}
              className="group grid grid-cols-[1fr_5.5rem] md:grid-cols-[1fr_14rem] gap-5 md:gap-12 items-start md:items-center py-8 md:py-10 border-b border-line/10"
            >
              <div>
                <p className="flex items-center gap-2 text-sm text-gray-400">
                  <cert.icon className="w-4 h-4 text-accent" />
                  {cert.provider}
                </p>
                <h3 className="font-display text-2xl sm:text-4xl leading-[1.05] mt-2 text-ink/60 group-hover:text-ink transition-colors duration-300">
                  {tx(cert.title, lang)}
                </h3>
                <p className="mt-3 max-w-2xl text-gray-500 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                  {tx(cert.description, lang)}
                </p>
                {cert.verify && (
                  <a
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-sm text-ink border-b border-accent pb-0.5 hover:text-accent transition-colors"
                  >
                    {t.verify} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-line/10">
                <img loading="lazy" decoding="async"
                  src={cert.image}
                  alt={tx(cert.title, lang)}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40 pointer-events-none" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
