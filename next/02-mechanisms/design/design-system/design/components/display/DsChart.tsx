/** DsChart — a token-driven bar chart placeholder (data-viz series colors). */
export function DsChart({ data = [40, 70, 30, 90, 55] }: { data?: number[] }) {
  const max = Math.max(1, ...data);
  return (
    <div className="flex h-32 items-end gap-1" role="img" aria-label="chart">
      {data.map((value, i) => (
        <div key={i} className="flex-1 rounded-t bg-brand-500" style={{ height: `${(value / max) * 100}%` }} />
      ))}
    </div>
  );
}
