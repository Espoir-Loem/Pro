import type { SharedDocument } from "../types";

/** Sample documents offered until a file picker exists. */
export const sharedDocuments: [SharedDocument, ...SharedDocument[]] = [
  { id: "d1", title: "Curriculum vitae", kind: "CV", pages: 2 },
  { id: "d2", title: "Portfolio des réalisations", kind: "Portfolio", pages: 12 },
  { id: "d3", title: "Plaquette de l'atelier", kind: "Plaquette", pages: 4 },
  { id: "d4", title: "Grille tarifaire 2027", kind: "Tarifs", pages: 1 },
];
