import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../i18n";

const T = {
  fr: { bio: "Développeur Full-Stack & étudiant en Génie Logiciel à l'École Nationale Supérieure Polytechnique de Douala. Passionné par la création de solutions digitales performantes.", nav: "Navigation", social: "Réseaux sociaux", available: "Disponible pour freelance & opportunités", rights: "Tous droits réservés.", top: "Retour en haut" },
  en: { bio: "Full-Stack Developer & Software Engineering student at the École Nationale Supérieure Polytechnique de Douala. Passionate about building high-performing digital solutions.", nav: "Navigation", social: "Social media", available: "Available for freelance work & opportunities", rights: "All rights reserved.", top: "Back to top" },
  de: { bio: "Full-Stack-Entwickler & Student der Softwaretechnik an der École Nationale Supérieure Polytechnique de Douala. Leidenschaftlich bei der Entwicklung leistungsstarker digitaler Lösungen.", nav: "Navigation", social: "Soziale Netzwerke", available: "Verfügbar für Freelance-Aufträge & Angebote", rights: "Alle Rechte vorbehalten.", top: "Nach oben" },
};

const footerLinks = [
  { label: { fr: "Accueil", en: "Home", de: "Start" }, href: "/#hero" },
  { label: { fr: "À propos", en: "About", de: "Über mich" }, href: "/#about" },
  { label: { fr: "Compétences", en: "Skills", de: "Kompetenzen" }, href: "/#skills" },
  { label: { fr: "Projets", en: "Projects", de: "Projekte" }, href: "/#projects" },
  { label: { fr: "Blog", en: "Blog", de: "Blog" }, href: "/blog", isRoute: true },
  { label: { fr: "Contact", en: "Contact", de: "Kontakt" }, href: "/#contact" },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/wamso-diop", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/boris-lontsie-039742200/", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com/BorisLontsi4", label: "Twitter" },
  { icon: FaWhatsapp, href: "https://wa.me/237698833335", label: "WhatsApp" },
];

const Footer = () => {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <footer className="relative bg-void border-t border-line/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-12">
          <p className="text-gray-400 leading-relaxed max-w-xs">{t.bio}</p>

          <nav aria-label={t.nav}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  {link.isRoute ? (
                    <Link to={link.href} className="text-gray-400 hover:text-accent transition-colors">
                      {link.label[lang]}
                    </Link>
                  ) : (
                    <a href={link.href} className="text-gray-400 hover:text-accent transition-colors">
                      {link.label[lang]}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className="flex gap-2 mb-4">
              {socialLinks.map((s) => (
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
            <p className="text-sm text-gray-500">{t.available}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mt-16 pt-6 border-t border-line/10">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Lontsie Yemagou Boris. {t.rights}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-10 h-10 rounded-full border border-line/10 flex items-center justify-center text-gray-400 hover:text-[#0A0A0A] hover:bg-plasma hover:border-accent transition-all"
            aria-label={t.top}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Signature géante, coupée par le bas de page comme un nom gravé. */}
      <p aria-hidden="true" className="font-display text-[22vw] leading-[0.8] text-center text-ink/[0.06] whitespace-nowrap select-none mt-8 -mb-[3vw]">
        Lontsie
      </p>
    </footer>
  );
};

export default Footer;
