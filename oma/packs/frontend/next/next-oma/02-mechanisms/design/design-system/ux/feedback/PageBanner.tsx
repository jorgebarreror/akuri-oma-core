"use client";

import { DsAlert, DsAlertTone } from "../../design/components";

export interface PageBannerMessage {
  type: DsAlertTone;
  message: string;
}

export function PageBanner({ banners, onDismiss }: { banners: PageBannerMessage[]; onDismiss?: (index: number) => void }) {
  if (banners.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      {banners.map((b, i) => (
        <DsAlert key={i} tone={b.type} dismissible onDismiss={() => onDismiss?.(i)}>
          {b.message}
        </DsAlert>
      ))}
    </div>
  );
}
