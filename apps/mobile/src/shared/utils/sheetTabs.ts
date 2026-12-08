export type SheetTab = "description" | "comments" | "likes";

export type SheetTabDefinition = { key: SheetTab; label: string };

export const sheetTabs: readonly SheetTabDefinition[] = [
  { key: "description", label: "Info" },
  { key: "comments", label: "Commentaires" },
  { key: "likes", label: "Likes" },
];
