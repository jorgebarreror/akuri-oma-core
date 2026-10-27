export type DsFieldState = "default" | "success" | "warning" | "error" | "neutral";

function borderClass(state: DsFieldState): string {
  const base =
    "h-11 w-full rounded-lg bg-white px-4 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none dark:bg-gray-800 dark:text-gray-200";
  switch (state) {
    case "neutral":
      return `${base} border border-neutral-400 bg-neutral-100 text-neutral-500 cursor-not-allowed opacity-70 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400`;
    case "success":
      return `${base} border border-success-500 dark:border-success-600`;
    case "warning":
      return `${base} border border-warning-500 dark:border-warning-600`;
    case "error":
      return `${base} border border-danger-500 focus:shadow-focus-ring dark:border-danger-600`;
    default:
      return `${base} border border-neutral-300 focus:border-brand-400 focus:shadow-focus-ring dark:border-neutral-700`;
  }
}

/** DsInput — universal text input; the border reacts to `state` (like ds-form-input). */
export function DsInput({
  type = "text",
  value = "",
  placeholder = "",
  disabled = false,
  readOnly = false,
  state = "default",
  onChange,
}: {
  type?: "text" | "email" | "password" | "number" | "tel" | "url";
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  state?: DsFieldState;
  onChange?: (value: string) => void;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      disabled={disabled || state === "neutral"}
      readOnly={readOnly}
      aria-invalid={state === "error" || state === "warning"}
      className={borderClass(state)}
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
}
