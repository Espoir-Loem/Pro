import { useState } from "react";
import { Share } from "react-native";

export function useShareCaption() {
  const [notice, setNotice] = useState("");
  const share = (caption: string) => {
    Share.share({ message: caption }).catch(() => setNotice("Partage indisponible ici."));
  };
  return { notice, share };
}
