import { DsBadge, type DsBadgeTone } from "../../design/components";

const STATUS_TONE: Record<string, DsBadgeTone> = {
  active: "success",
  pending: "warning",
  blocked: "danger",
  offline: "neutral",
  locked: "neutral",
};

export function DsStatusBadge({ status, label }: { status: string; label?: string }) {
  const tone = STATUS_TONE[status.toLowerCase()] ?? "info";
  return (
    <DsBadge tone={tone} variant="dot">
      {label ?? status}
    </DsBadge>
  );
}
