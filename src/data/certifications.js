// Affichées sur le site et dans les CV PDF (npm run cv).
import { FaPython, FaReact, FaLinux, FaNetworkWired } from "react-icons/fa";
import pythonCert from "../assets/python.webp";
import devopsCert from "../assets/site.webp";
import linuxCert from "../assets/linux.webp";
import ciscoCert from "../assets/cisco-networking.webp";

export const certifications = [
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
