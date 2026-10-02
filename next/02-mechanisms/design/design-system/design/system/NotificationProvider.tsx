"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type NotificationTone = "info" | "warning" | "error" | "success";

export interface DsNotificationData {
  id: number;
  tone: NotificationTone;
  message: string;
}

interface NotificationContextValue {
  active: DsNotificationData | null;
  notify: (tone: NotificationTone, message: string) => void;
  clear: () => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

/** NotificationProvider — the design-system-wide notification channel (twin of
 *  DsNotificationService): emits + clears only; the header renders `active`. */
export function NotificationProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<DsNotificationData | null>(null);

  const notify = useCallback((tone: NotificationTone, message: string) => {
    setActive({ id: Date.now(), tone, message });
  }, []);
  const clear = useCallback(() => setActive(null), []);

  const value = useMemo<NotificationContextValue>(() => ({ active, notify, clear }), [active, notify, clear]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
}
