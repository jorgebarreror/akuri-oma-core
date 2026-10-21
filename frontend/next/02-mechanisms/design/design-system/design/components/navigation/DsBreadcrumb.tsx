export interface DsCrumb {
  label: string;
  href?: string;
}

export function DsBreadcrumb({ items }: { items: DsCrumb[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-2">
          {i > 0 ? <span aria-hidden="true">/</span> : null}
          {item.href ? (
            <a href={item.href} className="hover:text-brand-500">
              {item.label}
            </a>
          ) : (
            <span className="text-gray-800 dark:text-gray-200">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
