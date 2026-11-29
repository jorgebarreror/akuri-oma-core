"use client";

import { useNotifications } from "../../system/NotificationProvider";

/** DsNotification — renders the active notification from the channel (click to clear). */
export function DsNotification() {
  const { active, clear } = useNotifications();
  if (!active) return null;
  const tone = active.tone === "error" ? "danger" : active.tone;
  return (
    <div className={`ds-notification ds-notification--${tone}`} role="status" onClick={clear}>
      {active.message}
    </div>
  );
}
