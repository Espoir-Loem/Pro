import type { AppNotification } from "../types";

export function unreadCount(notifications: AppNotification[]): number {
  return notifications.filter((notification) => !notification.read).length;
}

export function markRead(notifications: AppNotification[], id: string): AppNotification[] {
  return notifications.map((notification) =>
    notification.id === id ? { ...notification, read: true } : notification,
  );
}

export function markAllRead(notifications: AppNotification[]): AppNotification[] {
  return notifications.map((notification) => ({ ...notification, read: true }));
}
