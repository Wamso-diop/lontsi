// Après `vite build` : écrit une page HTML complète par adresse (contenu + balises SEO),
// puis sitemap.xml, robots.txt et 404.html. Lancé par `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const serverDir = join(root, "dist-server");
const { render, getSeo, ROUTES, SITE_URL } = await import(join(serverDir, "entry-server.js"));

const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo:start-->") || !template.includes("<!--app-->")) {
  throw new Error("index.html : marqueurs <!--seo:start--> / <!--app--> introuvables");
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const headFor = (seo, { noindex = false } = {}) => {
  const url = SITE_URL + (seo.path === "/" ? "/" : seo.path);
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="geo.region" content="CM-LT" />`,
    `<meta name="geo.placename" content="Douala" />`,
    `<meta name="geo.position" content="4.0511;9.7679" />`,
    `<meta name="ICBM" content="4.0511, 9.7679" />`,
    `<meta property="og:type" content="${seo.type}" />`,
    `<meta property="og:site_name" content="Boris Lontsie" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${seo.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Boris Lontsie, développeur Full-Stack à Douala, Cameroun" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:creator" content="@BorisLontsi4" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.image}" />`,
  ];
  if (seo.published) {
    tags.push(`<meta property="article:published_time" content="${seo.published}" />`);
    tags.push(`<meta property="article:author" content="${SITE_URL}/" />`);
  }
  if (seo.jsonLd) {
    // « </ » échappé : un texte ne doit jamais pouvoir fermer la balise <script>.
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": seo.jsonLd }).replace(/<\//g, "<\\/");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
};

const page = (url, seo, opts) =>
  template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headFor(seo, opts))
    .replace("<!--app-->", render(url));

for (const route of ROUTES) {
  const seo = getSeo(route);
  if (!seo) throw new Error(`Pas de données SEO pour ${route}`);
  const file = route === "/" ? join(dist, "index.html") : join(dist, route, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(route, seo));
  console.log("prérendu", route);
}

// 404 : vraie page « introuvable », non indexée.
writeFileSync(
  join(dist, "404.html"),
  page("/blog/page-introuvable", {
    path: "/404",
    title: "Page introuvable | Boris Lontsie",
    description: "Cette page n'existe pas ou a été déplacée.",
    image: `${SITE_URL}/og-image.png`,
    type: "website",
  }, { noindex: true })
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((route) => {
  const seo = getSeo(route);
  const priority = route === "/" ? "1.0" : route === "/blog" ? "0.8" : "0.6";
  return `  <url><loc>${SITE_URL}${route === "/" ? "/" : route}</loc><lastmod>${seo.published || today}</lastmod><priority>${priority}</priority></url>`;
}).join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

rmSync(serverDir, { recursive: true, force: true });
console.log(`OK : ${ROUTES.length} pages, sitemap.xml, robots.txt, 404.html`);
