"use client";

import { DsButton } from "../../design/components";

export interface ConfirmRequest {
  id: string;
  title: string;
  message: string;
  tone?: "primary" | "danger";
  confirmLabel?: string;
  cancelLabel?: string;
}

/** ConfirmHost — paints the single confirmation dialog (dumb: parent owns the request). */
export function ConfirmHost({ request, onResolve }: { request: ConfirmRequest | null; onResolve: (ok: boolean) => void }) {
  if (!request) return null;
  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/45" onClick={() => onResolve(false)} />
      <div
        className="relative z-[1201] flex w-[min(420px,calc(100vw-2rem))] flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
        role="alertdialog"
        aria-modal="true"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">{request.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{request.message}</p>
        <div className="flex justify-end gap-3">
          <DsButton variant="secondary" onClick={() => onResolve(false)}>
            {request.cancelLabel ?? "Cancel"}
          </DsButton>
          <DsButton variant={request.tone === "danger" ? "danger" : "primary"} onClick={() => onResolve(true)}>
            {request.confirmLabel ?? "Confirm"}
          </DsButton>
        </div>
      </div>
    </div>
  );
}
