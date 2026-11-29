export function DsBarChart({ data = [30, 60, 90, 45] }: { data?: number[] }) {
  const max = Math.max(1, ...data);
  return (
    <div className="flex h-24 items-end gap-2">
      {data.map((value, i) => (
        <div key={i} className="w-6 rounded-t bg-info-500" style={{ height: `${(value / max) * 100}%` }} />
      ))}
    </div>
  );
}
