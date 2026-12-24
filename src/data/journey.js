// Affiché sur le site et dans les CV PDF (npm run cv).
export const experiences = [
  {
    type: "work",
    role: { fr: "Développeur Backend", en: "Backend Developer", de: "Backend-Entwickler" },
    company: "Soluty Agency",
    year: 2024,
    period: { fr: "juin 2024 – Aujourd'hui", en: "June 2024 – Present", de: "Juni 2024 – heute" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    description: [
      { fr: "Développement de ZenStocks, SaaS de gestion d'inventaire pour commerçants africains", en: "Developing ZenStocks, an inventory management SaaS platform designed for African retailers", de: "Entwicklung von ZenStocks, einem Bestandsverwaltungs-SaaS für afrikanische Händler" },
      { fr: "Architecture backend avec FastAPI et interface React pour le suivi des stocks en temps réel", en: "Designing and implementing the backend architecture using FastAPI and developing a React interface for real-time inventory tracking", de: "Backend-Architektur mit FastAPI und React-Oberfläche zur Echtzeit-Bestandsverfolgung" },
      { fr: "Poursuite de la collaboration avec l'agence après la fin du stage initial", en: "Retained by the agency following the completion of the initial internship", de: "Fortsetzung der Zusammenarbeit mit der Agentur nach Ende des ursprünglichen Praktikums" },
    ],
    tech: ["React", "FastAPI","Rust","Next", "React Native"],
  },
  {
    type: "freelance",
    role: { fr: "Développeur Frontend Freelance", en: "Freelance Frontend Developer", de: "Freiberuflicher Frontend-Entwickler" },
    company: "Pôle d'Excellence",
    year: 2026,
    period: { fr: "jan. 2026 – mars 2026", en: "Jan 2026 – Mar 2026", de: "Jan. 2026 – März 2026" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    description: [
      { fr: "Conception et développement de la plateforme web du Pôle d'Excellence", en: "Designed and developed the Pôle d'Excellence website", de: "Konzeption und Entwicklung der Webplattform des Pôle d'Excellence" },
      { fr: "Interface utilisateur responsive présentant les activités et services", en: "Built a responsive user interface showcasing the organization's activities and services", de: "Responsive Benutzeroberfläche, die Aktivitäten und Dienstleistungen vorstellt" },
    ],
    tech: ["React", "JavaScript"],
  },
  {
    type: "work",
    role: { fr: "Développeur Backend / API Developer", en: "Backend / API Developer", de: "Backend- / API-Entwickler" },
    company: "ADS Ltd",
    year: 2025,
    period: { fr: "mars 2025 – nov. 2025", en: "Mar 2025 – Nov 2025", de: "März 2025 – Nov. 2025" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    description: [
      { fr: "Conception et développement d'API sécurisées pour des compagnies d'assurance", en: "Designed and developed secure APIs for insurance companies", de: "Konzeption und Entwicklung sicherer APIs für Versicherungsunternehmen" },
      { fr: "Architecture backend avec Django et FastAPI pour scalabilité et performance", en: "Built scalable backend architectures using Django and FastAPI, with a focus on performance", de: "Backend-Architektur mit Django und FastAPI für Skalierbarkeit und Performance" },
      { fr: "Intégration de systèmes d'authentification et autorisation", en: "Integrated authentication and authorization mechanisms", de: "Integration von Authentifizierungs- und Autorisierungssystemen" },
      { fr: "Optimisation des requêtes et endpoints pour réduire les temps de réponse", en: "Optimized database queries and API endpoints to reduce response times", de: "Optimierung von Abfragen und Endpunkten zur Verkürzung der Antwortzeiten" },
    ],
  },
  {
    type: "work",
    role: { fr: "Développeur Frontend", en: "Frontend Developer", de: "Frontend-Entwickler" },
    company: "Unilym Service",
    year: 2023,
    period: { fr: "juin 2023 – août 2024", en: "June 2023 – Aug 2024", de: "Juni 2023 – Aug. 2024" },
    location: { fr: "Mbouda, Cameroun", en: "Mbouda, Cameroon", de: "Mbouda, Kamerun" },
    description: [
      { fr: "Développement du site web avec React et Tailwind CSS", en: "Developed the company's website using React and Tailwind CSS", de: "Entwicklung der Website mit React und Tailwind CSS" },
      { fr: "Création d'interfaces utilisateurs responsives et modernes", en: "Built modern, responsive user interfaces", de: "Erstellung moderner, responsiver Benutzeroberflächen" },
      { fr: "Intégration des composants interactifs et optimisation de la navigation", en: "Integrated interactive components and improved website navigation", de: "Integration interaktiver Komponenten und Optimierung der Navigation" },
      { fr: "Mise en place de bonnes pratiques de performance et d'accessibilité", en: "Applied performance optimization and accessibility best practices", de: "Umsetzung von Best Practices für Performance und Barrierefreiheit" },
    ],
  },
];

export const education = [
  {
    degree: { fr: "Diplôme d'Ingénieur en Génie Logiciel", en: "Engineering Degree in Software Engineering (Diplôme d'Ingénieur)", de: "Ingenieurdiplom in Softwaretechnik" },
    school: "École Nationale Supérieure Polytechnique de Douala",
    year: 2027,
    period: { fr: "2027 (prévu)", en: "2027 (expected)", de: "2027 (voraussichtlich)" },
    location: { fr: "Douala, Cameroun", en: "Douala, Cameroon", de: "Douala, Kamerun" },
    highlights: [{ fr: "Génie logiciel", en: "Software engineering", de: "Softwaretechnik" }, { fr: "Architecture & Systèmes", en: "Architecture & Systems", de: "Architektur & Systeme" }],
  },
  {
    degree: { fr: "Bac +1 en Informatique", en: "First Year of Undergraduate Studies in Computer Science", de: "Erstes Studienjahr Informatik" },
    school: "Université de Yaoundé 1",
    year: 2021,
    period: "2021",
    location: { fr: "Yaoundé, Cameroun", en: "Yaoundé, Cameroon", de: "Yaoundé, Kamerun" },
    highlights: [{ fr: "Systèmes d'exploitation", en: "Operating systems", de: "Betriebssysteme" }, { fr: "Réseaux & Algorithmique", en: "Networks & Algorithms", de: "Netzwerke & Algorithmik" }],
  },
  {
    degree: { fr: "Baccalauréat en Technologie de l'Informatique", en: "Technical Baccalaureate in Information Technology", de: "Abitur in Informationstechnologie" },
    school: "Lycée Bilingue de Mbouda",
    year: 2020,
    period: "2020",
    location: { fr: "Mbouda, Cameroun", en: "Mbouda, Cameroon", de: "Mbouda, Kamerun" },
    highlights: [{ fr: "Programmation", en: "Programming", de: "Programmierung" }, { fr: "Réseaux & Systèmes", en: "Networks & Systems", de: "Netzwerke & Systeme" }],
  },
];
