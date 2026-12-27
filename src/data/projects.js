// Affichés sur le site et dans les CV PDF (npm run cv).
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

export const projects = [
  {
    title: "EduSmart ENSPD",
    description:
      { fr: "Plateforme de cours en ligne de l'École nationale supérieure polytechnique de Douala : classes virtuelles en direct, présence automatique, contrôles continus en ligne, résultats et emploi du temps. Elle couvre toute l'école (12 départements, 33 filières), avec un pilote au département GIT.", en: "Online learning platform for the National Higher Polytechnic School of Douala: live virtual classes, automatic attendance, online continuous assessments, results and timetables. It covers the whole school (12 departments, 33 programs), with a pilot in the GIT department.", de: "Online-Lernplattform der Nationalen Polytechnischen Hochschule Douala: virtuelle Live-Kurse, automatische Anwesenheit, Online-Leistungskontrollen, Ergebnisse und Stundenplan. Sie deckt die gesamte Hochschule ab (12 Fachbereiche, 33 Studiengänge), mit einem Pilotprojekt im Fachbereich GIT." },
    tech: ["React", "FastAPI", "Jitsi"],
    github: "https://github.com/Wamso-diop/EdusSmart",
    demo: "https://edus-smart.vercel.app/connexion",
    image: edusmart,
    imageSize: [1854, 922],
  },
  {

    title: "ZenStocks",
    description:
      { fr: "SaaS de gestion d'inventaire destiné aux commerçants africains, pour suivre stocks et ventes en temps réel.", en: "Inventory management SaaS for African retailers, enabling real-time inventory and sales tracking.", de: "Bestandsverwaltungs-SaaS für afrikanische Händler, um Lager und Verkäufe in Echtzeit zu verfolgen." },
    tech: ["React", "FastAPI"],
    github: null,
    demo: "https://getzenstock.com/",
    image: zenstocks,
    imageSize: [1600, 974],
  },
  {
    title: "MyMoney",
    cv: false, // absent des CV PDF
    description:
      { fr: "Application web full-stack de gestion des finances personnelles : suivi des revenus et dépenses, budgets par catégorie et historique en temps réel.", en: "Full-stack personal finance web app: income and expense tracking, budgets by category and real-time history.", de: "Full-Stack-Webanwendung für persönliche Finanzen: Einnahmen- und Ausgabenverfolgung, Budgets nach Kategorie und Echtzeit-Verlauf." },
    tech: ["FastAPI", "PostgreSQL", "React"],
    github: "https://github.com/Wamso-diop/MyMoney",
    demo: "https://my-money-gamma-seven.vercel.app",
    image: mymoney,
    imageSize: [1600, 731],
  },
  {
    title: { fr: "Pôle d'Excellence", en: "Pôle d'Excellence", de: "Pôle d'Excellence" },
    description:
      { fr: "Plateforme web présentant les activités et services du Pôle d'Excellence.", en: "Website presenting the activities and services of Pôle d'Excellence.", de: "Webplattform, die die Aktivitäten und Dienstleistungen des Pôle d'Excellence vorstellt." },
    tech: ["React", "JavaScript"],
    github: null,
    demo: "https://www.poledexcellence.com/fr",
    image: pes,
    imageSize: [1386, 646],
  },
  {  title: { fr: "Plateforme Projets Universitaires", en: "University Projects Platform", de: "Plattform für Universitätsprojekte" },
    description:
      { fr: "API de gestion de projets étudiants pour l'Université de Douala. Interface moderne avec gestion complète des workflows académiques.", en: "Student project management API for the University of Douala. Provides a modern interface for managing academic workflows.", de: "API zur Verwaltung studentischer Projekte für die Universität Douala. Moderne Oberfläche mit vollständiger Verwaltung akademischer Abläufe." },
    tech: ["Python", "FastAPI", "JavaScript"],
    github: "https://github.com/Wamso-diop/uniProjet",
    demo: "https://uniproject-alpha.vercel.app/",
    image: unitProject,
    imageSize: [1600, 752],
  },
  {
    title: { fr: "Système de Vente en Ligne", en: "Online Sales System", de: "Online-Verkaufssystem" },
    description:
      { fr: "Plateforme e-commerce avec gestion de produits, panier dynamique et paiement sécurisé via Stripe.", en: "E-commerce platform with product management, dynamic cart and secure payment via Stripe.", de: "E-Commerce-Plattform mit Produktverwaltung, dynamischem Warenkorb und sicherer Zahlung über Stripe." },
    tech: ["Django", "React", "Stripe"],
    github: "https://github.com/Wamso-diop/SaleSystem",
    demo: "https://salesystem.vercel.app/",
    image: saleSystem,
    imageSize: [1600, 752],
  },
  {
    title: { fr: "FaceAttend – Reconnaissance Faciale", en: "FaceAttend – Facial Recognition", de: "FaceAttend – Gesichtserkennung" },
    description:
      { fr: "Système intelligent de suivi de présence par reconnaissance faciale, conçu pour le milieu éducatif.", en: "Smart attendance tracking system using facial recognition, designed for schools.", de: "Intelligentes Anwesenheitssystem mit Gesichtserkennung, entwickelt für den Bildungsbereich." },
    tech: ["Python", "OpenCV", "FastAPI"],
    github: "https://github.com/Wamso-diop/faceID",
    demo: null,
    image: faceAttend,
    imageSize: [1200, 1038],
  },
  {
    title: { fr: "Plateforme E-Commerce", en: "E-Commerce Platform", de: "E-Commerce-Plattform" },
    description:
      { fr: "Solution e-commerce complète avec panier dynamique et gestion des commandes en temps réel.", en: "Complete e-commerce solution with dynamic cart and real-time order management.", de: "Komplette E-Commerce-Lösung mit dynamischem Warenkorb und Echtzeit-Bestellverwaltung." },
    tech: ["Django", "React", "Stripe"],
    github: "https://github.com/Wamso-diop/RADIOS",
    demo: null,
    image: ecommerce,
    imageSize: [1600, 722],
  },
  {
    title: { fr: "App de Lecture PDF", en: "PDF Reader App", de: "PDF-Lese-App" },
    description:
      { fr: "Application desktop pour extraire, analyser et lire des documents PDF. Optimisée pour l'automatisation documentaire.", en: "Desktop app to extract, analyze and read PDF documents. Optimized for document automation.", de: "Desktop-Anwendung zum Extrahieren, Analysieren und Lesen von PDF-Dokumenten. Optimiert für Dokumentenautomatisierung." },
    tech: ["Python", "Tkinter", "PyPDF2"],
    github: null,
    demo: null,
    image: pdfApp,
    imageSize: [960, 600],
  },
  {
    title: { fr: "Système d'Envoi de Messages", en: "Messaging System", de: "Nachrichtenversandsystem" },
    description:
      { fr: "Plateforme backend pour l'envoi de SMS et emails en temps réel avec authentification JWT.", en: "Backend platform for sending SMS and emails in real time with JWT authentication.", de: "Backend-Plattform für den Echtzeitversand von SMS und E-Mails mit JWT-Authentifizierung." },
    tech: ["FastAPI", "Twilio", "JWT"],
    github: "https://github.com/Wamso-diop/ashtag",
    demo: null,
    image: messagingApp,
    imageSize: [966, 700],
  },
];
