import type { ReactNode } from "react";

import type { DsContainerKind } from "../../system/themes/theme.model";

/** DsContainer — the structural spine primitive: page → area → row|block → section. */
export function DsContainer({
  kind,
  name,
  children,
}: {
  kind: DsContainerKind;
  name?: string;
  children?: ReactNode;
}) {
  return (
    <div className="ds-container" data-ds={kind} data-name={name}>
      {children}
    </div>
  );
}
