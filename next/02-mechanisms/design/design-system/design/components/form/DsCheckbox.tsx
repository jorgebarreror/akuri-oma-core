export function DsCheckbox({
  checked = false,
  label,
  disabled = false,
  invalid = false,
  onChange,
}: {
  checked?: boolean;
  label?: string;
  disabled?: boolean;
  invalid?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-invalid={invalid}
        className="h-4 w-4 rounded border-neutral-300 text-brand-500 focus:ring-brand-400"
        onChange={(e) => onChange?.(e.target.checked)}
      />
      {label}
    </label>
  );
}
