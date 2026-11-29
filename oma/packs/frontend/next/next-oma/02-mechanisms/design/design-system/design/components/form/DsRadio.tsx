export function DsRadio({
  name,
  value,
  checked = false,
  label,
  disabled = false,
  onChange,
}: {
  name: string;
  value: string;
  checked?: boolean;
  label?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        className="h-4 w-4 border-neutral-300 text-brand-500 focus:ring-brand-400"
        onChange={() => onChange?.(value)}
      />
      {label}
    </label>
  );
}
