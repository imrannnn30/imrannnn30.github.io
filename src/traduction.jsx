import { createContext, useContext, useEffect, useState } from "react";

const translations = {
  en: {
    // Nav
    projects: "Projects",
    about: "About",
    contact: "Contact",
    // Projects
    selectedWork: "Selected work",
    projectsTitle: "PROJECTS",
    projectPreview: "PROJECT",
    openRepo: "open repo",
    projectsInfo: {
      "01": {
        category: "WEB · AI · FULLSTACK",
        desc:
          "End-of-year fullstack platform aggregating job offers — with a Python AI microservice scoring offers by semantic similarity.",
      },
      "02": {
        category: "AI · BOTS",
        desc:
          "Virtual concierge for a Parisian bistro. Answers customers 24/7 on Telegram and Discord.",
      },
      "03": {
        category: "DATA · MACHINE LEARNING",
        desc:
          "Analyses e-commerce behavior and predicts department performance, with built-in product recommendations.",
      },
      "04": {
        category: "PRODUCT · MOBILE",
        desc:
          "Mobile-first social network for gamers — from user research to shipped MVP.",
      },
      "05": {
        category: "WEB · FULLSTACK",
        desc:
          "Personal task manager with secure accounts, sleek interface and dark mode.",
      },
      "06": {
        category: "CYBERSECURITY",
        desc:
          "17 web security challenges solved, each with a documented attack methodology.",
      },
    },
    // Hero
    subtitle: "Epitech Bachelor Student",
    role: ".STUDENT",
    description:
      "Student at Epitech Mulhouse — building and designing with code & AI. I ship products, not just code.",
    viewWork: "View work →",
    getInTouch: "Get in touch",
    scroll: "Scroll",
    // Skills
    techStack: "Tech stack",
    skills: "SKILLS",
    intermediate: "Intermediate",
    // About
    whoIAm: "Who I am",
    aboutTitle: "ABOUT",
    aboutP1: "First-year student at ",
    aboutEpitech: "Epitech Mulhouse",
    aboutP2:
      ", passionate about tech and driven by curiosity. I explore multiple fields — ",
    aboutFields: "web development, cybersecurity, and AI/Data",
    aboutP3: " — because staying curious and versatile is what drives me.",
    aboutP4: "Beyond school, I run my own ",
    aboutBusiness: "side business",
    aboutP5:
      ". I like turning ideas into real products and solving problems that matter.",
    aboutP6: "I'm convinced that the best way to learn is to ",
    aboutImpact: "build and ship",
    aboutP7: ". Theory is good, execution is better.",
    aboutYear: "1st Year",
    aboutYearLabel: "At Epitech",
    aboutProjects: "Projects shipped",
    aboutFields2: "Web · Cyber · AI",
    aboutFieldsLabel: "Fields of work",
    aboutBizLabel: "Entrepreneur",
    // Beyond school
    beyondEyebrow: "Beyond school",
    beyondTitle: "OUT OF THE CLASSROOM",
    beyondIntro:
      "Where I sharpen what doesn't fit on a transcript — running my own ventures alongside coursework.",
    beyond: [
      {
        n: "01",
        category: "Entrepreneurship · Founder",
        title: "AGENT.OS",
        desc: "AI agency for independent French professionals — hotels, clinics, real estate, restaurants. I design and deploy custom conversational assistants in 24 hours. Solo founder, currently validating the hospitality vertical.",
        period: "2026 — Ongoing",
        href: null,
      },
      {
        n: "02",
        category: "Entrepreneurship · Product",
        title: "AutoHotel",
        desc: "First vertical under AGENT.OS, focused on independent hotels. A custom assistant deployed on each hotel's site that answers guest questions 24/7 (rooms, amenities, services), based on the establishment's scraped profile. Pilot at €99/mo with 14-day free trial — currently prospecting in Mulhouse / Colmar.",
        period: "2026 — Ongoing",
        href: "https://autohotel.fr",
      },
    ],
    // Contact
    letsBuild: "LET'S BUILD",
    somethingTogether: "SOMETHING TOGETHER.",
    downloadCv: "Download CV →",
    formTitle: "Send a message",
    formName: "Name",
    formEmail: "Email",
    formSubject: "Subject",
    formMessage: "Message",
    formSend: "Send",
    formSending: "Sending…",
    formNote: "Direct send — no mail client needed",
    formSuccess:
      "Message sent. Thanks for reaching out — I'll get back to you soon.",
    formError:
      "Something went wrong. Try again, or email me directly at imran.nogueira@epitech.eu.",
    formMessagePlaceholder: "Tell me about your idea, project, or just say hi.",
    // Footer
    openTo: "Open to opportunities",
    builtWith: "Built with React + Tailwind",
  },
  fr: {
    // Nav
    projects: "Projets",
    about: "À propos",
    contact: "Contact",
    // Projects
    selectedWork: "Sélection de projets",
    projectsTitle: "PROJETS",
    projectPreview: "PROJET",
    openRepo: "voir le repo",
    projectsInfo: {
      "01": {
        category: "WEB · IA · FULLSTACK",
        desc:
          "Plateforme fullstack de fin d'année agrégeant des offres d'emploi — avec un microservice IA Python qui les classe par similarité sémantique.",
      },
      "02": {
        category: "IA · BOTS",
        desc:
          "Concierge virtuel pour un bistrot parisien. Répond aux clients 24h/24 sur Telegram et Discord.",
      },
      "03": {
        category: "DATA · MACHINE LEARNING",
        desc:
          "Analyse le comportement e-commerce et prédit la performance par département, avec moteur de recommandation produit intégré.",
      },
      "04": {
        category: "PRODUIT · MOBILE",
        desc:
          "Réseau social mobile-first pour gamers — de la recherche utilisateur au MVP livré.",
      },
      "05": {
        category: "WEB · FULLSTACK",
        desc:
          "Gestionnaire de tâches personnel avec comptes sécurisés, interface soignée et mode sombre.",
      },
      "06": {
        category: "CYBERSÉCURITÉ",
        desc:
          "17 challenges de sécurité web résolus, chacun avec une méthodologie d'attaque documentée.",
      },
    },
    // Hero
    subtitle: "Étudiant Bachelor Epitech",
    role: ".ÉTUDIANT",
    description:
      "Étudiant à Epitech Mulhouse — développement et design de code & IA. Je livre des produits, pas juste du code.",
    viewWork: "Voir mes projets →",
    getInTouch: "Me contacter",
    scroll: "Défiler",
    // Skills
    techStack: "Stack technique",
    skills: "COMPÉTENCES",
    intermediate: "Intermédiaire",
    // About
    whoIAm: "Qui je suis",
    aboutTitle: "À PROPOS",
    aboutP1: "Étudiant en première année à ",
    aboutEpitech: "Epitech Mulhouse",
    aboutP2:
      ", passionné par la tech et guidé par la curiosité. J'explore plusieurs domaines — ",
    aboutFields: "développement web, cybersécurité et IA/Data",
    aboutP3:
      " — parce que rester curieux et polyvalent, c'est ce qui me motive.",
    aboutP4: "En dehors de l'école, je gère mon propre ",
    aboutBusiness: "business",
    aboutP5:
      ". J'aime transformer des idées en vrais produits et résoudre des problèmes concrets.",
    aboutP6: "Je suis convaincu que la meilleure façon d'apprendre, c'est de ",
    aboutImpact: "construire et livrer",
    aboutP7: ". La théorie c'est bien, l'exécution c'est mieux.",
    aboutYear: "1ère année",
    aboutYearLabel: "À Epitech",
    aboutProjects: "Projets livrés",
    aboutFields2: "Web · Cyber · IA",
    aboutFieldsLabel: "Domaines",
    aboutBizLabel: "Entrepreneur",
    // Beyond school
    beyondEyebrow: "Hors école",
    beyondTitle: "AU-DELÀ DES COURS",
    beyondIntro:
      "Là où j'aiguise ce qui ne tient pas sur un relevé de notes — mes propres entreprises menées en parallèle des cours.",
    beyond: [
      {
        n: "01",
        category: "Entrepreneuriat · Fondateur",
        title: "AGENT.OS",
        desc: "Agence d'IA pour pros indépendants français — hôtels, cabinets, immo, restaurants. Je conçois et déploie des assistants conversationnels personnalisés en 24 heures. Fondateur solo, en phase de validation sur la verticale hôtelière.",
        period: "2026 — En cours",
        href: null,
      },
      {
        n: "02",
        category: "Entrepreneuriat · Produit",
        title: "AutoHotel",
        desc: "Première verticale d'AGENT.OS, ciblant les hôtels indépendants. Un assistant intégré au site de chaque hôtel qui répond aux clients 24/7 (chambres, équipements, services), basé sur le profil scrappé de l'établissement. Offre pilote à 99€/mois avec essai gratuit 14 jours — prospection en cours à Mulhouse / Colmar.",
        period: "2026 — En cours",
        href: "https://autohotel.fr",
      },
    ],
    // Contact
    letsBuild: "CONSTRUISONS",
    somethingTogether: "QUELQUE CHOSE ENSEMBLE.",
    downloadCv: "Télécharger CV →",
    formTitle: "Envoyer un message",
    formName: "Nom",
    formEmail: "Mail",
    formSubject: "Objet",
    formMessage: "Message",
    formSend: "Envoyer",
    formSending: "Envoi…",
    formNote: "Envoi direct — pas besoin de client mail",
    formSuccess:
      "Message envoyé. Merci, je te réponds rapidement.",
    formError:
      "Une erreur est survenue. Réessaie, ou contacte-moi directement à imran.nogueira@epitech.eu.",
    formMessagePlaceholder:
      "Parle-moi de ton idée, ton projet, ou juste dis bonjour.",
    // Footer
    openTo: "Ouvert aux opportunités",
    builtWith: "Fait avec React + Tailwind",
  },
};

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");
  const t = translations[lang];
  const toggle = () => setLang((l) => (l === "en" ? "fr" : "en"));

  // Sync <html lang="..."> avec la langue active (SEO + a11y)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
