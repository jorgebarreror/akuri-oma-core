import type { ReactNode } from "react";

export function DsKpiCard({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="ds-kpi-card">
      <div className="ds-kpi-card__value">{value}</div>
      <div className="ds-kpi-card__label">{label}</div>
    </div>
  );
}
