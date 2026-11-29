export interface DsOption {
  value: string;
  label: string;
}

export function DsSelect({
  value = "",
  options = [],
  placeholder = "Select an option",
  disabled = false,
  onChange,
}: {
  value?: string;
  options?: DsOption[];
  placeholder?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <select
      value={value}
      disabled={disabled}
      className="h-11 w-full rounded-lg border border-neutral-300 bg-white px-4 text-sm text-gray-800 focus:border-brand-400 focus:outline-none dark:border-neutral-700 dark:bg-gray-800 dark:text-gray-200"
      onChange={(e) => onChange?.(e.target.value)}
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
