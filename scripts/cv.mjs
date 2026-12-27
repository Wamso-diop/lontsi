// Génère public/cv-boris-lontsie-{fr,en,de}.pdf à partir des données du site (src/data).
// À relancer avec `npm run cv` après chaque changement de parcours, projet ou certification,
// puis à commiter : Vercel n'a pas Chrome. Autre navigateur : CHROME=chromium npm run cv
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const run = promisify(execFile);

const T = {
  fr: {
    title: "Curriculum vitae", job: "Développeur Full-Stack", city: "Douala, Cameroun",
    about: "À propos de moi",
    aboutText: "Étudiant ingénieur en Génie Logiciel, doté de compétences en développement web, programmation et conception de solutions informatiques. Rigoureux, autonome et orienté résultats, je souhaite mettre mes compétences au service d'une entreprise dynamique, contribuer à des projets concrets et poursuivre mon développement professionnel.",
    skills: "Compétences", certs: "Certifications", interests: "Intérêts", education: "Diplômes", experience: "Expériences professionnelles", projects: "Projets réalisés",
    groups: [["Langages", "Python, JavaScript"], ["Frameworks", "Django, FastAPI, React, Tailwind CSS"], ["Bases de données", "PostgreSQL"], ["Outils", "Git, Docker, Linux"], ["Autres", "Architecture logicielle, sécurité et réseaux"]],
    languages: "Langues", spoken: [["Langue maternelle", "Courant"], ["Français", "Courant"], ["Anglais", "A2"]],
    hobbies: ["Codage créatif : projets personnels pour repousser les limites de la programmation", "Lecture", "Cours d'anglais"],
  },
  en: {
    title: "Résumé", job: "Full-Stack Developer", city: "Douala, Cameroon",
    about: "About me",
    aboutText: "Software Engineering student with practical experience in web development, software engineering and the design of IT solutions. Rigorous, self-motivated and results-driven, I am eager to apply my technical skills to real-world projects, contribute to a dynamic team and continuously grow professionally.",
    skills: "Skills", certs: "Certifications", interests: "Interests", education: "Education", experience: "Work experience", projects: "Projects",
    groups: [["Programming Languages", "Python, JavaScript"], ["Frameworks & Libraries", "Django, FastAPI, React, Tailwind CSS"], ["Databases", "PostgreSQL"], ["Tools & Technologies", "Git, Docker, Linux"], ["Other Technical Skills", "Software Architecture, Cybersecurity, Networking"]],
    languages: "Languages", spoken: [["Native language", "Fluent"], ["French", "Fluent"], ["English", "A2"]],
    hobbies: ["Creative coding: personal projects that push the limits of programming", "Reading", "English classes"],
  },
  de: {
    title: "Lebenslauf", job: "Full-Stack-Entwickler", city: "Douala, Kamerun",
    about: "Über mich",
    aboutText: "Student der Softwaretechnik mit Kenntnissen in Webentwicklung, Programmierung und der Konzeption von IT-Lösungen. Sorgfältig, selbstständig und ergebnisorientiert möchte ich meine Fähigkeiten in einem dynamischen Unternehmen einsetzen, an konkreten Projekten mitwirken und mich beruflich weiterentwickeln.",
    skills: "Kompetenzen", certs: "Zertifizierungen", interests: "Interessen", education: "Ausbildung", experience: "Berufserfahrung", projects: "Projekte",
    groups: [["Programmiersprachen", "Python, JavaScript"], ["Frameworks", "Django, FastAPI, React, Tailwind CSS"], ["Datenbanken", "PostgreSQL"], ["Tools", "Git, Docker, Linux"], ["Weiteres", "Softwarearchitektur, Sicherheit und Netzwerke"]],
    // L'allemand ne figure que sur le CV allemand (choix voulu).
    languages: "Sprachen", spoken: [["Muttersprache", "Fließend"], ["Französisch", "Fließend"], ["Englisch", "A2"], ["Deutsch", "A1"]],
    hobbies: ["Kreatives Programmieren: persönliche Projekte, die die Grenzen des Programmierens ausloten", "Lesen", "Deutschkurse"],
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const link = (url, text = url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")) => `<a href="${esc(url)}">${esc(text)}</a>`;
const photo = `data:image/jpeg;base64,${readFileSync(join(root, "scripts/cv-photo.jpg"), "base64")}`;
const teeth = [0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => `<path d="M-17 -68 L-12 -98 H12 L17 -68Z" transform="rotate(${a + 22})"/>`).join("");

// Polices intégrées au HTML : chargées par Chrome, elles arrivaient parfois après l'impression.
const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
};
const fontFaces = async () => {
  const faces = await (await get("https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:ital,wght@0,400;0,600;0,700;1,400")).text();
  const urls = [...new Set(faces.match(/https:[^)]+/g))];
  const data = await Promise.all(urls.map(async (u) => [u, Buffer.from(await (await get(u)).arrayBuffer()).toString("base64")]));
  return data.reduce((out, [u, b64]) => out.replaceAll(u, `data:font/ttf;base64,${b64}`), faces);
};

const css = `
@page { size: A4; margin: 12mm 13mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 400 8.6pt/1.45 Montserrat, sans-serif; color: #444; -webkit-print-color-adjust: exact; }
a { color: inherit; }
h1, h2 { font-family: Anton, sans-serif; font-weight: 400; text-transform: uppercase; color: #12261f; }
h1 { font-size: 29pt; line-height: 1.15; }
.job { font: 15pt/1.3 Anton, sans-serif; text-transform: uppercase; color: #000; }
h2 { font-size: 12pt; letter-spacing: .3px; border-bottom: 1px solid #222; padding-bottom: 3px; margin-bottom: 9px; break-after: avoid; }
h3 { font-size: 8.8pt; font-weight: 700; color: #000; }
header { position: relative; height: 50mm; }
.contact { margin-top: 9px; color: #111; line-height: 1.7; }
.gear { position: absolute; right: 0; top: 0; width: 48mm; height: 48mm; }
.cols { display: grid; grid-template-columns: 52mm 1fr; gap: 9mm; }
section { margin-bottom: 15px; }
aside h3 { margin-top: 6px; }
ul { padding-left: 13px; }
li::marker { color: #58e81a; }
.line { border-left: 1px dotted #222; padding-left: 12px; }
.item { position: relative; margin-bottom: 9px; break-inside: avoid; }
.line .item::before { content: ""; position: absolute; left: -15.5px; top: 3px; width: 6px; height: 6px; background: #58e81a; }
.when { font-weight: 600; color: #000; }
.org { font-style: italic; color: #666; }
.projects { break-before: page; margin-bottom: 22px; }
.projects h2 { margin-bottom: 0; }
.project { display: grid; grid-template-columns: 52mm 1fr; gap: 9mm; padding: 9px 0; border-bottom: 1px solid #ddd; break-inside: avoid; }
.project h3 { font: 11.5pt/1.25 Anton, sans-serif; color: #12261f; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
`;

const page = (lang, tx, fonts, { experiences, education, projects, certifications }) => {
  const t = T[lang];
  const x = (v) => esc(tx(v, lang));
  const h2 = (s) => `<h2>${esc(s)}</h2>`;
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t.title} – Lontsie Yemagou Boris</title><style>${fonts}${css}</style>
<header>
  <h1>Lontsie Yemagou Boris</h1><p class="job">${t.job}</p>
  <p class="contact">+237 698 833 335<br>${link("mailto:blontsi00@gmail.com", "blontsi00@gmail.com")}<br>${t.city}<br>${link("https://lontsi.vercel.app")}</p>
  <svg class="gear" viewBox="-100 -100 200 200"><g fill="#b2f697"><circle r="76"/>${teeth}</g>
    <clipPath id="c"><circle r="56"/></clipPath><image href="${photo}" x="-56" y="-60" width="112" height="135" clip-path="url(#c)"/></svg>
</header>
<div class="cols">
<aside>
  <section>${h2(t.about)}<p>${esc(t.aboutText)}</p></section>
  <section>${h2(t.skills)}${t.groups.map(([k, v]) => `<h3>${esc(k)}</h3><p>${esc(v)}</p>`).join("")}</section>
  <section>${h2(t.certs)}${certifications.map((c) => `<h3>${x(c.title)}</h3><p>${c.verify ? link(c.verify, c.provider) : esc(c.provider)}</p>`).join("")}</section>
</aside>
<main>
  <section>${h2(t.experience)}<div class="line">${experiences.map((e) => `<div class="item"><p class="when">${x(e.period)}</p><h3>${x(e.role)}</h3><p class="org">${esc(e.company)} – ${x(e.location)}</p><ul>${e.description.map((d) => `<li>${x(d)}</li>`).join("")}</ul></div>`).join("")}</div></section>
  <section>${h2(t.education)}<div class="line">${education.map((e) => `<div class="item"><p class="when">${x(e.period)}</p><h3>${x(e.degree)}</h3><p class="org">${esc(e.school)} – ${x(e.location)}</p></div>`).join("")}</div></section>
</main>
</div>
<section class="projects">${h2(t.projects)}${projects.filter((p) => p.cv !== false).map((p) => `<div class="project"><h3>${x(p.title)}</h3><div><p>${x(p.description)}</p><p class="org">${esc(p.tech.join(", "))}${p.demo || p.github ? ` – ${link(p.demo || p.github)}` : ""}</p></div></div>`).join("")}</section>
<div class="grid">
  <section>${h2(t.languages)}${t.spoken.map(([k, v]) => `<p><b>${esc(k)}</b> – ${esc(v)}</p>`).join("")}</section>
  <section>${h2(t.interests)}<ul>${t.hobbies.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></section>
</div>
</html>`;
};

// Vite charge les données comme le site le fait (imports d'images compris).
const vite = await createServer({ root, server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });
const tmp = mkdtempSync(join(tmpdir(), "cv-"));
try {
  const load = (name) => vite.ssrLoadModule(`/src/${name}.js`);
  const [fonts, { LANGS, tx }, ...data] = await Promise.all([fontFaces(), ...["i18n", "data/journey", "data/projects", "data/certifications"].map(load)]);
  const all = Object.assign({}, ...data);
  await Promise.all(LANGS.map(async (lang) => {
    const html = join(tmp, `${lang}.html`);
    const pdf = join(tmp, `${lang}.pdf`);
    writeFileSync(html, page(lang, tx, fonts, all));
    await run(process.env.CHROME || "google-chrome", [
      "--headless", "--no-pdf-header-footer", `--user-data-dir=${join(tmp, lang)}`,
      `--print-to-pdf=${pdf}`, pathToFileURL(html).href,
    ], { timeout: 60000 });
    const bytes = readFileSync(pdf);
    // Chrome remplace une police manquante en silence : on refuse d'écraser le CV publié.
    if (!bytes.includes("Anton") || !bytes.includes("Montserrat")) throw new Error(`${lang} : polices Google absentes du PDF`);
    const pages = bytes.toString("latin1").match(/\/Type \/Page\b/g)?.length;
    if (pages !== 2) throw new Error(`${lang} : ${pages} pages au lieu de 2, texte trop long ?`);
    writeFileSync(join(root, `public/cv-boris-lontsie-${lang}.pdf`), bytes);
    console.log(`public/cv-boris-lontsie-${lang}.pdf`);
  }));
} finally {
  await vite.close();
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
}
