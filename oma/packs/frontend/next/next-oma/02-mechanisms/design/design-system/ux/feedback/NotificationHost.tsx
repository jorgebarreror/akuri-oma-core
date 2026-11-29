"use client";

export interface HostNotification {
  id: string;
  tone: "info" | "success" | "warning" | "danger";
  message: string;
}

/** NotificationHost — paints a stack of notifications (top-right). Dumb: parent owns the list. */
export function NotificationHost({ items, onDismiss }: { items: HostNotification[]; onDismiss?: (id: string) => void }) {
  if (items.length === 0) return null;
  return (
    <div className="fixed right-4 top-4 z-[1100] flex w-[min(420px,calc(100vw-2rem))] flex-col gap-2">
      {items.map((n) => (
        <div key={n.id} className={`ds-notification ds-notification--${n.tone}`} role="status" onClick={() => onDismiss?.(n.id)}>
          {n.message}
        </div>
      ))}
    </div>
  );
}
