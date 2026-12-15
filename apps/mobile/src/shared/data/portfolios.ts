import type { Portfolio } from "../types";

/** Local portfolio content keyed by account id, with placeholder photos. */
export const portfolios: Record<string, Portfolio> = {
  "a-espoir": {
    cover: "dark-desk",
    headline: "Je conçois des outils numériques simples pour les métiers de terrain.",
    works: [
      { id: "w1", title: "Pro, application mobile", detail: "Produit, 2026", cover: "laptop-work" },
      { id: "w2", title: "Charte d'un atelier", detail: "Identité, 2025", cover: "design-desk" },
      { id: "w3", title: "Carnet de chantier", detail: "Recherche, 2025", cover: "notebook" },
      { id: "w4", title: "Portraits d'artisans", detail: "Photo, 2024", cover: "camera" },
    ],
    experiences: [
      {
        id: "x1",
        role: "Chef de projet",
        organization: "Pro",
        period: "2026, en cours",
        current: true,
      },
      {
        id: "x2",
        role: "UI Designer",
        organization: "Atelier Kongo",
        period: "2024 à 2026",
        current: false,
      },
      {
        id: "x3",
        role: "Développeur web",
        organization: "Indépendant",
        period: "2022 à 2024",
        current: false,
      },
    ],
  },
  "a-atelier": {
    cover: "workspace-wood",
    headline: "Agencement sur mesure, cuisines et mobilier, de Brazzaville à Pointe-Noire.",
    works: [
      { id: "w5", title: "Comptoir d'un café", detail: "Agencement, 2026", cover: "coffee" },
      { id: "w6", title: "Bureau en iroko", detail: "Mobilier, 2025", cover: "laptop-cafe" },
      {
        id: "w7",
        title: "Atelier ouvert",
        detail: "Portes ouvertes, 2025",
        cover: "workspace-wood",
      },
      { id: "w8", title: "Machine restaurée", detail: "Patrimoine, 2024", cover: "typewriter" },
    ],
    experiences: [
      {
        id: "x4",
        role: "Atelier fondé",
        organization: "Brazzaville",
        period: "Depuis 2018",
        current: true,
      },
      {
        id: "x5",
        role: "Second atelier",
        organization: "Pointe-Noire",
        period: "Depuis 2023",
        current: true,
      },
    ],
  },
};
