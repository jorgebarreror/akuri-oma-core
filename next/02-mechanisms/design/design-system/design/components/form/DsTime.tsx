export function DsTime({ value = "", onChange }: { value?: string; onChange?: (value: string) => void }) {
  return (
    <input
      type="time"
      value={value}
      className="h-11 rounded-lg border border-neutral-300 bg-white px-4 text-sm text-gray-800 focus:border-brand-400 focus:outline-none dark:border-neutral-700 dark:bg-gray-800 dark:text-gray-200"
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
}
