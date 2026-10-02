"use client";

import { DsAlert } from "../../design/components";
import { useNetworkState } from "../../design/system";

export function OfflineBanner() {
  const { isOnline } = useNetworkState();
  if (isOnline) return null;
  return <DsAlert tone="warning">You are offline.</DsAlert>;
}
