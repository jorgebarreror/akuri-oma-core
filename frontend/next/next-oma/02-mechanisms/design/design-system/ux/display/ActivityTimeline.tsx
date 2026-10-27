export interface TimelineEntry {
  title: string;
  time?: string;
}

export function ActivityTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col gap-3 border-l border-neutral-200 pl-4 dark:border-neutral-700">
      {entries.map((e, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[1.35rem] top-1 h-2 w-2 rounded-full bg-brand-500" />
          <div className="text-sm text-gray-800 dark:text-gray-100">{e.title}</div>
          {e.time ? <div className="text-xs text-gray-500 dark:text-gray-400">{e.time}</div> : null}
        </li>
      ))}
    </ol>
  );
}
