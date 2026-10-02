"use client";

export interface WidgetOption {
  id: string;
  label: string;
  enabled: boolean;
}

/** DsDashboardDesignerSidebox — the widget toggles for the dashboard designer. */
export function DsDashboardDesignerSidebox({ widgets, onToggle }: { widgets: WidgetOption[]; onToggle?: (id: string) => void }) {
  return (
    <aside className="flex w-56 flex-col gap-2 rounded-lg border border-neutral-200 p-3 dark:border-neutral-700">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Widgets</span>
      {widgets.map((w) => (
        <label key={w.id} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
          <input type="checkbox" checked={w.enabled} onChange={() => onToggle?.(w.id)} />
          {w.label}
        </label>
      ))}
    </aside>
  );
}
