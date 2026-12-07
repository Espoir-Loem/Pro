export type SheetTab = "description" | "comments" | "likes" | "views";

export type SheetTabDefinition = { key: SheetTab; label: string };

export const sheetTabs: readonly SheetTabDefinition[] = [
  { key: "description", label: "Description" },
  { key: "comments", label: "Commentaires" },
  { key: "likes", label: "Likes" },
  { key: "views", label: "Vues" },
];
