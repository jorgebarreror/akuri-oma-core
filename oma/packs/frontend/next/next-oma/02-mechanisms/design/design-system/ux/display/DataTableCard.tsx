import type { ReactNode } from "react";

import { DsCard } from "../../design/components";

export function DataTableCard({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <DsCard>
      <h3 className="ux-table-card__title">{title}</h3>
      <div className="ux-table-card__body">{children}</div>
    </DsCard>
  );
}
