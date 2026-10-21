import type { ReactNode } from "react";

export type DsContainerKind =
  | "page"
  | "area"
  | "container"
  | "row"
  | "card"
  | "section"
  | "subsection"
  | "content";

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
