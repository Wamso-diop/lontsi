import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Copy, Clock } from "lucide-react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { articles } from "../data/articles";
import authorImg from "../assets/tof.webp";
import { formatDate, tx, useLang } from "../i18n";

const T = {
  fr: { notFound: "Cet article n'existe pas ou a été déplacé.", back: "Retour au blog", read: "de lecture", bio: "Développeur Full-Stack & étudiant en Génie Logiciel à l'ENSPD. Passionné par Python, Django, FastAPI et React.", related: "À lire ensuite", share: "Partager", copyLink: "Copier le lien", copied: "Copié", copyCode: "Copier", ctaTitle: "Un projet en tête ?", cta: "Me contacter" },
  en: { notFound: "This article doesn't exist or has moved.", back: "Back to the blog", read: "read", bio: "Full-Stack Developer & Software Engineering student at ENSPD. Passionate about Python, Django, FastAPI and React.", related: "Read next", share: "Share", copyLink: "Copy link", copied: "Copied", copyCode: "Copy", ctaTitle: "Have a project in mind?", cta: "Contact me" },
  de: { notFound: "Dieser Artikel existiert nicht oder wurde verschoben.", back: "Zurück zum Blog", read: "Lesezeit", bio: "Full-Stack-Entwickler & Student der Softwaretechnik an der ENSPD. Begeistert von Python, Django, FastAPI und React.", related: "Als Nächstes lesen", share: "Teilen", copyLink: "Link kopieren", copied: "Kopiert", copyCode: "Kopieren", ctaTitle: "Sie haben ein Projekt?", cta: "Kontakt aufnehmen" },
};

// Copie dans le presse-papiers avec un retour visible pendant 2 s.
const useCopy = () => {
  const [copied, setCopied] = useState(false);
  const copy = (text) =>
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  return [copied, copy];
};

const CodeBlock = ({ code, label, terminal, t }) => {
  const [copied, copy] = useCopy();
  return (
    <figure className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#121212] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <figcaption className="flex items-center justify-between px-5 py-3 border-b border-white/10 text-xs">
        <span className="text-[#D4F23C] font-medium">{label}</span>
        <button onClick={() => copy(code)} className="flex items-center gap-1.5 text-gray-500 hover:text-[#F2F2EC] transition-colors">
          {copied ? <Check className="w-3.5 h-3.5 text-[#D4F23C]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? t.copied : t.copyCode}
        </button>
      </figcaption>
      <pre className="p-5 overflow-x-auto text-sm leading-relaxed">
        <code className={`font-mono ${terminal ? "text-[#E8F5A8]" : "text-gray-300"}`}>{code}</code>
      </pre>
    </figure>
  );
};

const ArticlePage = () => {
  const { slug } = useParams();
  const { lang } = useLang();
  const t = T[lang];
  const [linkCopied, copyLink] = useCopy();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center">
        <div className="max-w-7xl mx-auto px-6 pt-32 w-full">
          <p className="font-display text-[8rem] leading-none text-[#F2F2EC]/10">404</p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#F2F2EC] mt-4">{t.notFound}</h1>
          <Link to="/blog" className="inline-flex items-center gap-2 mt-8 text-[#F2F2EC] border-b border-[#D4F23C] pb-1 hover:text-[#D4F23C] transition-colors">
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </Link>
        </div>
      </div>
    );
  }

  const title = tx(article.title, lang);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const related = (article.relatedSlugs || []).map((s) => articles.find((a) => a.slug === s)).filter(Boolean);
  const shareLinks = [
    { label: "LinkedIn", icon: FaLinkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      {/* Barre de progression de lecture. */}
      <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#D4F23C] shadow-[0_0_12px_rgba(212,242,60,0.8)] z-[60]" />

      <header className="relative pt-36 pb-14 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[400px] bg-[#D4F23C]/[0.07] rounded-full blur-[140px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4F23C] transition-colors">
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </Link>
          <p className="text-[#D4F23C] text-sm font-medium mt-10">
            {tx(article.category, lang)} — {article.readTime} {t.read}
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display text-4xl sm:text-6xl leading-[1.02] text-[#F2F2EC] mt-4"
          >
            {title}
          </motion.h1>
          <p className="text-xl text-gray-400 leading-relaxed mt-6 max-w-2xl">{tx(article.excerpt, lang)}</p>

          <div className="flex flex-wrap items-center justify-between gap-6 mt-10 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <img loading="lazy" decoding="async" src={authorImg} alt="Boris Lontsie" className="w-11 h-11 rounded-full object-cover border border-white/10" />
              <div>
                <p className="text-[#F2F2EC] font-medium">Boris Lontsie</p>
                <p className="text-sm text-gray-500">{formatDate(article.date, lang)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2" aria-label={t.share}>
              {shareLinks.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${t.share} — ${s.label}`} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#0A0A0A] hover:bg-[#D4F23C] hover:border-[#D4F23C] transition-all duration-300">
                  <s.icon size={14} />
                </a>
              ))}
              <button onClick={() => copyLink(url)} className="h-10 px-4 rounded-full border border-white/10 flex items-center gap-2 text-sm text-gray-400 hover:text-[#F2F2EC] hover:border-white/30 transition-colors">
                {linkCopied ? <Check className="w-4 h-4 text-[#D4F23C]" /> : <Copy className="w-4 h-4" />}
                {linkCopied ? t.copied : t.copyLink}
              </button>
            </div>
          </div>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-6 pb-20">
        <div className="max-w-[68ch]">
          {article.content.map((block, i) => {
            switch (block.type) {
              case "paragraph":
                return <p key={i} className="text-gray-300 text-lg leading-[1.8] mb-7">{tx(block.text, lang)}</p>;
              case "heading":
                return <h2 key={i} className="font-display text-3xl sm:text-4xl leading-[1.1] text-[#F2F2EC] mt-16 mb-6">{tx(block.text, lang)}</h2>;
              case "code":
                return <CodeBlock key={i} code={tx(block.code, lang)} label={block.language} t={t} />;
              case "terminal":
                return <CodeBlock key={i} code={tx(block.code, lang)} label="terminal" terminal t={t} />;
              case "image":
                return (
                  <figure key={i} className="my-12">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={block.src}
                      alt={tx(block.alt, lang)}
                      className={`rounded-2xl border border-white/10 ${block.contain ? "max-h-72 w-auto mx-auto bg-white p-6" : "w-full"}`}
                    />
                    {block.caption && <figcaption className="mt-3 text-sm text-gray-500">{tx(block.caption, lang)}</figcaption>}
                  </figure>
                );
              case "quote":
                return (
                  <blockquote key={i} className="my-12 pl-6 border-l-2 border-[#D4F23C] font-display text-2xl sm:text-3xl leading-[1.25] text-[#F2F2EC]">
                    {tx(block.text, lang)}
                  </blockquote>
                );
              default:
                return null;
            }
          })}
        </div>

        <div className="flex items-center gap-4 mt-16 pt-10 border-t border-white/10">
          <img loading="lazy" decoding="async" src={authorImg} alt="Boris Lontsie" className="w-16 h-16 rounded-full object-cover border border-white/10" />
          <div>
            <p className="font-display text-xl text-[#F2F2EC]">Boris Lontsie</p>
            <p className="text-gray-400 max-w-lg">{t.bio}</p>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 pb-20">
          <h2 className="text-[#D4F23C] text-sm font-medium mb-4">{t.related}</h2>
          <ul className="border-t border-white/10">
            {related.map((rel) => (
              <li key={rel.slug}>
                <Link to={`/blog/${rel.slug}`} className="group flex items-baseline justify-between gap-6 py-8 border-b border-white/10">
                  <div>
                    <p className="text-sm text-gray-500 mb-2">{tx(rel.category, lang)}</p>
                    <h3 className="font-display text-2xl sm:text-3xl leading-[1.1] text-[#F2F2EC]/60 group-hover:text-[#F2F2EC] transition-colors duration-300">
                      {tx(rel.title, lang)}
                    </h3>
                  </div>
                  <span className="flex items-center gap-2 shrink-0 text-sm text-gray-500 group-hover:text-[#D4F23C] transition-colors">
                    <Clock className="w-3.5 h-3.5" /> {rel.readTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="max-w-4xl mx-auto px-6 pb-32">
        <div className="flex flex-wrap items-center justify-between gap-6 py-10 border-y border-white/10">
          <p className="font-display text-3xl sm:text-5xl text-[#F2F2EC]">{t.ctaTitle}</p>
          <Link to="/#contact" className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#D4F23C] text-[#0A0A0A] font-semibold hover:bg-[#C2E02A] hover:shadow-[0_0_40px_rgba(212,242,60,0.4)] transition-all duration-300">
            {t.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ArticlePage;
