export function DsUpload({ label = "Upload", onChange }: { label?: string; onChange?: (files: FileList | null) => void }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-neutral-300 px-4 py-3 text-sm text-gray-600 dark:border-neutral-700 dark:text-gray-300">
      {label}
      <input type="file" className="hidden" onChange={(e) => onChange?.(e.target.files)} />
    </label>
  );
}
