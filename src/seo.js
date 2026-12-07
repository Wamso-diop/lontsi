// Référencement : une seule source pour les titres, descriptions et données structurées.
// Utilisé au build (scripts/prerender.mjs, une page HTML par adresse) et dans le navigateur
// (mise à jour du titre à chaque navigation). Le contenu indexé est en français, la langue
// des recherches visées (« développeur Douala », « développeur Cameroun »).
import { articles } from "./data/articles.js";

export const SITE_URL = "https://lontsi.vercel.app";
const NAME = "Boris Lontsie";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const fr = (v) => (typeof v === "string" ? v : v.fr);

const SOCIALS = [
  "https://github.com/wamso-diop",
  "https://www.linkedin.com/in/boris-lontsie-039742200/",
  "https://twitter.com/BorisLontsi4",
];

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: NAME,
  alternateName: ["Lontsie Yemagou Boris", "Boris Lontsie Yemagou", "Boris Lontsi"],
  givenName: "Boris",
  familyName: "Lontsie Yemagou",
  jobTitle: "Développeur Full-Stack & Ingénieur Logiciel",
  description:
    "Développeur Full-Stack basé à Douala, Cameroun, spécialisé en Python, Django, FastAPI et React. Conception d'applications web, d'API et de SaaS.",
  url: SITE_URL,
  image: `${SITE_URL}/boris.jpg`,
  email: "mailto:blontsi00@gmail.com",
  telephone: "+237698833335",
  address: { "@type": "PostalAddress", addressLocality: "Douala", addressRegion: "Littoral", addressCountry: "CM" },
  nationality: { "@type": "Country", name: "Cameroun" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "École Nationale Supérieure Polytechnique de Douala", alternateName: "ENSPD" },
    { "@type": "CollegeOrUniversity", name: "Université de Yaoundé 1" },
  ],
  worksFor: { "@type": "Organization", name: "Soluty Agency" },
  knowsAbout: [
    "Développement web", "Python", "Django", "FastAPI", "React", "JavaScript", "PostgreSQL",
    "API REST", "Docker", "SaaS", "Génie logiciel", "Réseaux informatiques (Cisco)", "Linux",
  ],
  knowsLanguage: ["fr", "en"],
  sameAs: SOCIALS,
};

// Service local : c'est ce qui aide à ressortir sur « développeur web Douala ».
const service = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: `${NAME} — Développeur web Full-Stack à Douala`,
  description:
    "Création de sites et d'applications web, d'API et de SaaS sur mesure à Douala et partout au Cameroun : Python, Django, FastAPI, React.",
  url: SITE_URL,
  image: OG_IMAGE,
  telephone: "+237698833335",
  email: "blontsi00@gmail.com",
  founder: { "@id": `${SITE_URL}/#person` },
  address: { "@type": "PostalAddress", addressLocality: "Douala", addressRegion: "Littoral", addressCountry: "CM" },
  geo: { "@type": "GeoCoordinates", latitude: 4.0511, longitude: 9.7679 },
  areaServed: [
    { "@type": "City", name: "Douala" },
    { "@type": "City", name: "Yaoundé" },
    { "@type": "Country", name: "Cameroun" },
    { "@type": "Place", name: "Afrique centrale" },
  ],
  knowsLanguage: ["fr", "en"],
  sameAs: SOCIALS,
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: NAME,
  alternateName: ["Lontsie Yemagou Boris", "Boris Lontsie — Développeur Full-Stack"],
  inLanguage: "fr",
  publisher: { "@id": `${SITE_URL}/#person` },
};

const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })),
});

// Renvoie { path, title, description, image, type, jsonLd } pour une adresse, ou null si elle n'existe pas.
export const getSeo = (path) => {
  if (path === "/") {
    return {
      path,
      title: "Lontsie Yemagou Boris (Boris Lontsie) | Développeur Full-Stack à Douala, Cameroun",
      description:
        "Lontsie Yemagou Boris (Boris Lontsie), développeur web Full-Stack à Douala, Cameroun. Je crée des sites, applications web, API et SaaS performants avec Python, Django, FastAPI et React. Disponible pour vos projets.",
      image: OG_IMAGE,
      type: "profile",
      jsonLd: [
        website,
        person,
        service,
        { "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL, name: NAME, mainEntity: { "@id": `${SITE_URL}/#person` }, inLanguage: "fr" },
      ],
    };
  }
  if (path === "/blog") {
    return {
      path,
      title: "Blog de Boris Lontsie | Développement web, Python, Django, React — Cameroun",
      description:
        "Retours d'expérience et tutoriels d'un développeur Full-Stack basé à Douala : FastAPI, Django, React, architecture logicielle, DevOps et sécurité.",
      image: OG_IMAGE,
      type: "website",
      jsonLd: [
        {
          "@type": "Blog",
          "@id": `${SITE_URL}/blog#blog`,
          url: `${SITE_URL}/blog`,
          name: "Blog de Boris Lontsie",
          inLanguage: "fr",
          author: { "@id": `${SITE_URL}/#person` },
          blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: fr(a.title), url: `${SITE_URL}/blog/${a.slug}`, datePublished: a.date })),
        },
        breadcrumb([["Accueil", "/"], ["Blog", "/blog"]]),
        person,
      ],
    };
  }
  const slug = path.startsWith("/blog/") && path.slice(6);
  const article = slug && articles.find((a) => a.slug === slug);
  if (!article) return null;
  const title = fr(article.title);
  return {
    path,
    title: `${title} | Boris Lontsie`,
    description: fr(article.excerpt),
    // Image de partage propre à l'article si elle existe (chemin depuis public/), sinon celle du site.
    image: article.image ? SITE_URL + article.image : OG_IMAGE,
    type: "article",
    published: article.date,
    jsonLd: [
      {
        "@type": "BlogPosting",
        "@id": `${SITE_URL}${path}#article`,
        headline: title,
        description: fr(article.excerpt),
        url: SITE_URL + path,
        mainEntityOfPage: SITE_URL + path,
        datePublished: article.date,
        dateModified: article.date,
        inLanguage: "fr",
        articleSection: fr(article.category),
        image: article.image ? SITE_URL + article.image : OG_IMAGE,
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: NAME, url: SITE_URL },
        publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: NAME },
      },
      breadcrumb([["Accueil", "/"], ["Blog", "/blog"], [title, path]]),
    ],
  };
};

export const ROUTES = ["/", "/blog", ...articles.map((a) => `/blog/${a.slug}`)];
