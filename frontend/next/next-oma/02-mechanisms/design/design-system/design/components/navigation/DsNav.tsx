import type { ReactNode } from "react";

export function DsNav({ items }: { items: ReactNode[] }) {
  return (
    <nav className="ds-nav">
      {items.map((item, i) => (
        <span className="ds-nav__item" key={i}>
          {item}
        </span>
      ))}
    </nav>
  );
}
