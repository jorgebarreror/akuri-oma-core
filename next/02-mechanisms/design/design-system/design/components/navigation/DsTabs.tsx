"use client";

export interface DsTab {
  id: string;
  label: string;
}

export function DsTabs({ tabs, active, onChange }: { tabs: DsTab[]; active: string; onChange?: (id: string) => void }) {
  return (
    <div className="flex gap-1 border-b border-neutral-200 dark:border-neutral-700">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange?.(tab.id)}
          className={`px-3 py-2 text-sm ${
            tab.id === active
              ? "border-b-2 border-brand-500 font-semibold text-brand-600"
              : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
