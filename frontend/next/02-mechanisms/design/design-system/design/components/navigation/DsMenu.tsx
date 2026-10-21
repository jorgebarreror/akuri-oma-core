export interface DsMenuItem {
  id: string;
  label: string;
  href?: string;
}

export function DsMenu({ items }: { items: DsMenuItem[] }) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={item.href ?? "#"}
            className="block rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-neutral-100 dark:text-gray-200 dark:hover:bg-neutral-800"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
