import { useState } from "react";

export function useNotice() {
  const [message, setMessage] = useState("");
  return { message, show: setMessage };
}
