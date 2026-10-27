export function DsTextarea({
  value = "",
  placeholder = "",
  rows = 4,
  disabled = false,
  onChange,
}: {
  value?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <textarea
      value={value}
      placeholder={placeholder}
      rows={rows}
      disabled={disabled}
      className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-400 focus:outline-none dark:border-neutral-700 dark:bg-gray-800 dark:text-gray-200"
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
}
