import type { ReactNode } from "react";

export function FilterBar({ children }: { children?: ReactNode }) {
  return <form className="ux-filter-bar">{children}</form>;
}
