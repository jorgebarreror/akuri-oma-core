"use client";

import { DsBadge } from "../../design/components";
import { useNetworkState } from "../../design/system";

export function SyncIndicator({ syncing = false }: { syncing?: boolean }) {
  const { isOnline } = useNetworkState();
  if (syncing) return <DsBadge tone="info" variant="dot">Syncing…</DsBadge>;
  return <DsBadge tone={isOnline ? "success" : "warning"} variant="dot">{isOnline ? "Synced" : "Offline"}</DsBadge>;
}
