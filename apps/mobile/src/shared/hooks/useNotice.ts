import { useState } from "react";
import type { NoticeState } from "../types/hooks/useNotice";

export function useNotice(): NoticeState {
  const [message, setMessage] = useState("");
  return { message, show: setMessage };
}
