import { DsCard, DsChart } from "../../design/components";

export function ChartCard({ title, data }: { title?: string; data?: number[] }) {
  return (
    <DsCard>
      {title ? <h3 className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h3> : null}
      <DsChart data={data} />
    </DsCard>
  );
}
