export interface PageGroupLink {
  id: string;
  label: string;
  href: string;
}

export function DsPageGroupNav({ links, activeId }: { links: PageGroupLink[]; activeId?: string }) {
  return (
    <nav className="flex flex-wrap gap-1">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className={`rounded-md px-3 py-1.5 text-sm ${
            link.id === activeId ? "bg-brand-500 text-white" : "text-gray-600 hover:bg-neutral-100 dark:text-gray-300 dark:hover:bg-neutral-800"
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
