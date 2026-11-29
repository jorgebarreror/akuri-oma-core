export function DsDonutChart({ value = 66 }: { value?: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="flex h-28 w-28 items-center justify-center rounded-full" style={{ background: `conic-gradient(var(--ds-color-brand-primary) ${clamped}%, var(--ds-surface-muted) ${clamped}% 100%)` }}>
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-sm font-semibold dark:bg-neutral-900">{clamped}%</div>
    </div>
  );
}
