/** Contenu institutionnel GGMM (Plan.docx) — fallback hors CMS Supabase */

export const ggmmIdentity = {
  legalName: "Global Guinée Moderne Multiservices SARL",
  tagline: "L'Excellence Multiservices au Cœur de la Guinée",
  founded: "26 décembre 2024",
  capital: "1 000 000 GNF",
  headquarters: "Quartier Cobayah, commune de Ratoma, République de Guinée",
  phones: ["+224 622 41 18 47", "+224 622 91 64 77"],
  email: "ggmm24@gmail.com",
};

export const ggmmValues = [
  {
    title: "Fiabilité et crédibilité",
    description:
      "Tenir nos engagements et bâtir des relations de confiance durable avec nos partenaires publics et privés.",
  },
  {
    title: "Qualité et efficacité",
    description:
      "Offrir des prestations irréprochables grâce à une rigueur managériale et des processus optimisés.",
  },
  {
    title: "Diligence et réactivité",
    description: "Répondre aux besoins de nos clients avec célérité et professionnalisme.",
  },
  {
    title: "Engagement humain",
    description:
      "Valoriser un personnel qualifié, responsable et tourné vers la satisfaction client.",
  },
];

export const ggmmMilestones = [
  {
    date: "10 décembre 2025",
    text: "Réception de la première commande de cosmétiques (parfums), distribution en cours (~60 %).",
  },
  {
    date: "2025",
    text: "Lancement des détergents en poudre (900 g, 450 g, 300 g), distribution ~70 %.",
  },
  {
    date: "Réseau national",
    text: "Maillage national via partenaires et points focaux dans les régions de Guinée.",
  },
];

export const ggmmVision =
  "Devenir le partenaire de référence, le plus crédible et le plus fiable auprès des structures privées et publiques en Guinée et dans la sous-région, en garantissant des services de qualité supérieure portés par des infrastructures logistiques adéquates et une équipe d'experts hautement qualifiés.";

export const ggmmPoles = [
  {
    id: "gros",
    title: "Pôle Commerce de gros & distribution",
    body: "Commercialisation de produits de grande consommation (PGC) : approvisionnement des réseaux de distribution et points focaux à l'échelle nationale.",
  },
  {
    id: "btp",
    title: "Pôle BTP & Travaux publics",
    body: "Construction et aménagement : chantiers d'infrastructure, respect des normes, sécurité et durabilité des ouvrages.",
  },
  {
    id: "logistique",
    title: "Pôle Logistique & transport",
    body: "Acheminement des marchandises, gestion de flotte et livraisons rapides et sécurisées sur le territoire guinéen.",
  },
];

export const ggmmCatalogRows = [
  {
    category: "Cosmétiques & parfumerie",
    products: "Parfums de qualité supérieure",
    status: "En cours de distribution (~60 %)",
  },
  {
    category: "Détergents en poudre",
    products: "Formats 900 g, 450 g et 300 g",
    status: "En cours de distribution (~70 %)",
  },
  {
    category: "Commerce général",
    products: "Divers biens de consommation",
    status: "Disponible sur commande",
  },
];

export const ggmmReferences = [
  "Pénétration réussie du marché guinéen dès les premières phases de lancement fin 2025.",
  "Maillage national grâce à l'intégration de partenaires et points focaux dans les régions.",
  "Maîtrise de la chaîne d'approvisionnement : écoulement rapide (>60–70 %) des stocks initiaux.",
];

export const ggmmTenderDomains =
  "BTP, transport & logistique, prestation de services, gestion du personnel et agriculture.";

/** Produits affichés sur le site public si Supabase n'est pas encore alimenté */
export const ggmmCatalogFallback = [
  {
    sku: "PAR-001",
    name: "Parfums — gamme premium",
    description: "Cosmétiques & parfumerie. Distribution nationale en cours (~60 %).",
  },
  {
    sku: "DET-900",
    name: "Détergent en poudre 900 g",
    description: "Format familial — disponible via réseau de points focaux.",
  },
  {
    sku: "DET-450",
    name: "Détergent en poudre 450 g",
    description: "Format intermédiaire — distribution ~70 %.",
  },
  {
    sku: "DET-300",
    name: "Détergent en poudre 300 g",
    description: "Format compact pour détaillants et grossistes.",
  },
  {
    sku: "CG-001",
    name: "Commerce général",
    description: "Divers biens de consommation — disponible sur commande.",
  },
];
