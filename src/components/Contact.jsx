import { useRef } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail, MapPin, Download, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { tx, useLang } from "../i18n";

const T = {
  fr: { kicker: "Contact", message: "Message", title1: "Travaillons", title2: "ensemble", intro: "Vous avez un projet en tête ou une opportunité ? Contactez-moi directement.", discuss: "Discutons de votre projet", discussText: "Disponible pour des missions freelance, des opportunités d'emploi ou des collaborations techniques.", findMe: "Retrouvez-moi sur", cv: "Télécharger mon CV", name: "Nom / Entreprise", namePh: "Votre nom", emailPh: "email@exemple.com", subject: "Objet", subjectPh: "Sujet de votre message", messagePh: "Décrivez votre projet ou votre besoin...", send: "Envoyer le message", ok: "Message envoyé avec succès !", error: "Erreur lors de l'envoi. Veuillez réessayer." },
  en: { kicker: "Contact", message: "Message", title1: "Let's work", title2: "together", intro: "Have a project in mind or an opportunity? Contact me directly.", discuss: "Let's talk about your project", discussText: "Available for freelance assignments, job opportunities or technical collaborations.", findMe: "Find me on", cv: "Download my CV", name: "Name / Company", namePh: "Your name", emailPh: "email@example.com", subject: "Subject", subjectPh: "Subject of your message", messagePh: "Describe your project or your needs...", send: "Send message", ok: "Message sent successfully!", error: "Sending failed. Please try again." },
  de: { kicker: "Kontakt", message: "Nachricht", title1: "Lassen Sie uns", title2: "zusammenarbeiten", intro: "Sie haben ein Projekt oder ein Angebot? Kontaktieren Sie mich direkt.", discuss: "Sprechen wir über Ihr Projekt", discussText: "Verfügbar für Freelance-Aufträge, Stellenangebote oder technische Zusammenarbeit.", findMe: "Finden Sie mich auf", cv: "Lebenslauf herunterladen", name: "Name / Unternehmen", namePh: "Ihr Name", emailPh: "email@beispiel.de", subject: "Betreff", subjectPh: "Betreff Ihrer Nachricht", messagePh: "Beschreiben Sie Ihr Projekt oder Ihren Bedarf...", send: "Nachricht senden", ok: "Nachricht erfolgreich gesendet!", error: "Fehler beim Senden. Bitte versuchen Sie es erneut." },
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "blontsi00@gmail.com",
    href: "mailto:blontsi00@gmail.com",
  },
  {
    icon: MapPin,
    label: { fr: "Localisation", en: "Location", de: "Standort" },
    value: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    href: null,
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "+237 698 833 335",
    href: "https://wa.me/237698833335",
  },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/wamso-diop", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/boris-lontsie-039742200/", label: "LinkedIn" },
  { icon: FaWhatsapp, href: "https://wa.me/237698833335", label: "WhatsApp" },
];

const Contact = () => {
  const formRef = useRef();
  const { lang } = useLang();
  const t = T[lang];

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_azxblwy",
        "template_m5qcncx",
        formRef.current,
        "8teECY5dK0eWhmRPz"
      )
      .then(
        () => {
          alert(t.ok);
          formRef.current.reset();
        },
        () => {
          alert(t.error);
        }
      );
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32 bg-[#0A0A0A] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      {/* Halo lime au ras du sol, comme une lumière derrière l'horizon. */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-[#D4F23C]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-[#D4F23C] text-sm font-medium mb-6">
          {t.kicker} — {t.discuss}
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-display text-6xl sm:text-8xl lg:text-[9rem] leading-[0.9] text-[#F2F2EC]"
        >
          {t.title1} {t.title2}
        </motion.p>
        <p className="text-gray-400 mt-8 max-w-xl text-lg">{t.intro}</p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16 lg:gap-24 mt-20">
          <div>
            <ul className="border-t border-white/10">
              {contactInfo.map((info) => (
                <li key={info.href ?? "location"} className="flex items-center gap-4 py-5 border-b border-white/10">
                  <info.icon className="w-5 h-5 text-[#D4F23C] shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">{tx(info.label, lang)}</p>
                    {info.href ? (
                      <a href={info.href} target="_blank" rel="noopener noreferrer" className="text-xl text-[#F2F2EC] hover:text-[#D4F23C] transition-colors">
                        {tx(info.value, lang)}
                      </a>
                    ) : (
                      <p className="text-xl text-[#F2F2EC]">{tx(info.value, lang)}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <p className="text-sm text-gray-500 mt-10 mb-4">{t.findMe}</p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#0A0A0A] hover:bg-[#D4F23C] hover:border-[#D4F23C] transition-all duration-300"
                  aria-label={s.label}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>

            <a
              href="/LontsieBoris.pdf"
              download="CV_LONTSIE_YEMAGOU_BORIS.pdf"
              className="inline-flex items-center gap-3 mt-10 text-[#F2F2EC] border-b border-[#D4F23C] pb-1 hover:text-[#D4F23C] transition-colors"
            >
              <Download className="w-4 h-4" />
              {t.cv}
            </a>
          </div>

          <form ref={formRef} onSubmit={sendEmail} className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <label className="block">
                <span className="text-sm text-gray-400">{t.name}</span>
                <input type="text" name="from_name" required className="w-full bg-transparent border-0 border-b border-white/15 px-0 py-3 text-lg text-[#F2F2EC] placeholder-gray-600 focus:border-[#D4F23C] transition-colors" placeholder={t.namePh} />
              </label>
              <label className="block">
                <span className="text-sm text-gray-400">Email</span>
                <input type="email" name="from_email" required className="w-full bg-transparent border-0 border-b border-white/15 px-0 py-3 text-lg text-[#F2F2EC] placeholder-gray-600 focus:border-[#D4F23C] transition-colors" placeholder={t.emailPh} />
              </label>
            </div>
            <label className="block">
              <span className="text-sm text-gray-400">{t.subject}</span>
              <input type="text" name="subject" className="w-full bg-transparent border-0 border-b border-white/15 px-0 py-3 text-lg text-[#F2F2EC] placeholder-gray-600 focus:border-[#D4F23C] transition-colors" placeholder={t.subjectPh} />
            </label>
            <label className="block">
              <span className="text-sm text-gray-400">{t.message}</span>
              <textarea name="message" rows="4" required className="w-full bg-transparent border-0 border-b border-white/15 px-0 py-3 text-lg text-[#F2F2EC] placeholder-gray-600 focus:border-[#D4F23C] transition-colors resize-none" placeholder={t.messagePh} />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#D4F23C] text-[#0A0A0A] font-semibold hover:bg-[#C2E02A] hover:shadow-[0_0_40px_rgba(212,242,60,0.4)] transition-all duration-300"
            >
              <Send className="w-4 h-4" />
              {t.send}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
