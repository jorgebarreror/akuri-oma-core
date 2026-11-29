export interface AgendaItem {
  time: string;
  title: string;
}

export function AgendaList({ items }: { items: AgendaItem[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-3 text-sm">
          <span className="w-14 shrink-0 text-xs font-semibold text-gray-500 dark:text-gray-400">{item.time}</span>
          <span className="text-gray-800 dark:text-gray-100">{item.title}</span>
        </li>
      ))}
    </ul>
  );
}
