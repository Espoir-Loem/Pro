import type { Conversation, Person, Stat, Video } from "./types";

export const cities = ["Brazzaville", "Kinshasa", "Pointe-Noire"];

export const trades = ["Menuiserie", "Développement", "Électricité", "Couture", "Logistique"];

export const videos: Video[] = [
  {
    id: "v1",
    author: "Aline Mabiala",
    initials: "AM",
    trade: "Développement",
    city: "Brazzaville",
    caption:
      "Trois écrans, une seule base de code. Je montre comment je structure un projet mobile.",
    duration: "0:48",
    publishedAt: "2026-12-07T14:35:00",
    likes: "214",
    comments: "19",
    poster: "#1F3A33",
    posterDeep: "#14241F",
  },
  {
    id: "v2",
    author: "Serge Kimbembé",
    initials: "SK",
    trade: "Menuiserie",
    city: "Kinshasa",
    caption: "Un meuble sur mesure livré en quatre jours, du plan à la pose chez le client.",
    duration: "0:56",
    publishedAt: "2026-12-06T18:20:00",
    likes: "342",
    comments: "41",
    poster: "#6B3F2A",
    posterDeep: "#432619",
  },
  {
    id: "v3",
    author: "Rachel Nkodia",
    initials: "RN",
    trade: "Couture",
    city: "Pointe-Noire",
    caption: "Le motif que je viens de terminer pour une cérémonie de samedi.",
    duration: "0:39",
    publishedAt: "2026-12-05T10:15:00",
    likes: "187",
    comments: "14",
    poster: "#3C3550",
    posterDeep: "#251F35",
  },
  {
    id: "v4",
    author: "Patrick Loemba",
    initials: "PL",
    trade: "Électricité",
    city: "Brazzaville",
    caption: "Diagnostic d'un tableau ancien, étape par étape, avec les points de sécurité.",
    duration: "0:59",
    publishedAt: "2026-11-12T09:00:00",
    likes: "156",
    comments: "22",
    poster: "#24405C",
    posterDeep: "#16293D",
  },
];

export const people: Person[] = [
  {
    id: "p1",
    name: "Aline Mabiala",
    initials: "AM",
    trade: "Développement",
    city: "Brazzaville",
    note: "Applications mobiles et outils internes",
  },
  {
    id: "p2",
    name: "Serge Kimbembé",
    initials: "SK",
    trade: "Menuiserie",
    city: "Kinshasa",
    note: "Agencement et mobilier sur mesure",
  },
  {
    id: "p3",
    name: "Rachel Nkodia",
    initials: "RN",
    trade: "Couture",
    city: "Pointe-Noire",
    note: "Tenues de cérémonie et retouches",
  },
];

export const conversations: Conversation[] = [
  {
    id: "c1",
    name: "Serge Kimbembé",
    initials: "SK",
    trade: "Menuiserie",
    preview: "Je peux passer voir l'atelier jeudi matin.",
    time: "09:42",
    unread: 2,
  },
  {
    id: "c2",
    name: "Aline Mabiala",
    initials: "AM",
    trade: "Développement",
    preview: "Le prototype est prêt, je t'envoie le lien.",
    time: "Hier",
    unread: 0,
  },
  {
    id: "c3",
    name: "Rachel Nkodia",
    initials: "RN",
    trade: "Couture",
    preview: "Merci pour le retour sur les mesures.",
    time: "Lundi",
    unread: 0,
  },
];

export const profileStats: Stat[] = [
  { label: "Vidéos", value: "12" },
  { label: "Abonnés", value: "248" },
  { label: "Vues", value: "3 140" },
];
