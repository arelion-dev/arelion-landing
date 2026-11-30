// The service pages listed on the home, each with what it answers. Labels
// follow the pages' own titles; every line states what the page shows.
// Plain CommonJS, like footer-services.js.
const HOME_SERVICES = [
  {
    to: "/ai-automation-uae/",
    label: { en: "AI automation in the UAE", fr: "Automatisation IA aux Émirats" },
    desc: {
      en: "What to automate first and how to measure it. In one business unit, the work of 30 people now takes 11.",
      fr: "Quoi automatiser d'abord et comment le mesurer. Dans une division, le travail de 30 personnes en prend maintenant 11.",
    },
  },
  {
    to: "/case-studies/document-intelligence-at-scale/",
    label: { en: "Document AI", fr: "IA documentaire" },
    desc: {
      en: "Search and answers over your own documents, built at L'Oréal on more than 100 million pages.",
      fr: "Recherche et réponses sur vos propres documents, construites chez L'Oréal sur plus de 100 millions de pages.",
    },
  },
  {
    to: "/arabic-ocr/",
    label: { en: "Arabic OCR", fr: "OCR arabe" },
    desc: {
      en: "14 OCR engines and AI models tested on UAE law PDFs, scanned books and phone photos.",
      fr: "14 moteurs OCR et modèles d'IA testés sur des PDF de lois émiriennes, des livres scannés et des photos.",
    },
  },
  {
    to: "/guides/arabic-chatbot/",
    label: { en: "Arabic chatbots", fr: "Chatbots en arabe" },
    desc: {
      en: "Which AI model to put behind an Arabic chatbot: 5 tested on 40 questions in Emirati dialect.",
      fr: "Quel modèle d'IA mettre derrière un chatbot en arabe : 5 testés sur 40 questions en dialecte émirien.",
    },
  },
  {
    to: "/legal-ai-uae/",
    label: { en: "Legal AI for law firms", fr: "IA juridique pour cabinets" },
    desc: {
      en: "An assistant that answers from the law and your firm's documents, and checks every citation.",
      fr: "Un assistant qui répond à partir de la loi et des documents du cabinet, et vérifie chaque citation.",
    },
  },
  {
    to: "/software-development-abu-dhabi/",
    label: { en: "App development in Abu Dhabi", fr: "Développement d'apps à Abu Dhabi" },
    desc: {
      en: "Mobile apps, business software and AI for Abu Dhabi companies.",
      fr: "Apps mobiles, logiciels métier et IA pour les entreprises d'Abu Dhabi.",
    },
  },
  {
    to: "/case-studies/fractional-cpto-programme/",
    label: { en: "Fractional CTO", fr: "CTO à temps partagé" },
    desc: {
      en: "The technology side of a company without a tech lead: roadmap, vendors, hiring. Multi-year, for a national news outlet.",
      fr: "La technique d'une entreprise sans directeur technique : feuille de route, prestataires, recrutement. Sur plusieurs années, pour un média national.",
    },
  },
]

module.exports = HOME_SERVICES
