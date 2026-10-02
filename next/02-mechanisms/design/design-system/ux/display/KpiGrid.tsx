import type { ReactNode } from "react";

export function KpiGrid({ items }: { items: ReactNode[] }) {
  return (
    <div className="ux-kpi-grid">
      {items.map((item, i) => (
        <div className="ux-kpi" key={i}>
          {item}
        </div>
      ))}
    </div>
  );
}
