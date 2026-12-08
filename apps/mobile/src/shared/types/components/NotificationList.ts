import type { AppNotification } from "../index";

export type Props = {
  notifications: AppNotification[];
  onRead: (id: string) => void;
};
