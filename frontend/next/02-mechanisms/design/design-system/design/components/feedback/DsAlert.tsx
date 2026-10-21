import type { ReactNode } from "react";

export type DsAlertTone = "info" | "success" | "warning" | "danger";

/** DsAlert — universal alert; tones info/success/warning/danger; optional dismiss. */
export function DsAlert({
  tone = "info",
  dismissible = false,
  onDismiss,
  children,
}: {
  tone?: DsAlertTone;
  dismissible?: boolean;
  onDismiss?: () => void;
  children?: ReactNode;
}) {
  return (
    <div className={`ds-alert ds-alert--${tone}`} role={tone === "danger" || tone === "warning" ? "alert" : "status"}>
      <div className="ds-alert__body">{children}</div>
      {dismissible ? (
        <button className="ds-alert__close" onClick={onDismiss} aria-label="Dismiss">
          ✕
        </button>
      ) : null}
    </div>
  );
}
