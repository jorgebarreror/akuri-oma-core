import { DsCard } from "../../design/components";

export function PropertyCard({ title, properties }: { title?: string; properties: { label: string; value: string }[] }) {
  return (
    <DsCard>
      {title ? <h3 className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h3> : null}
      <dl className="flex flex-col gap-2">
        {properties.map((p, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <dt className="text-xs text-gray-500 dark:text-gray-400">{p.label}</dt>
            <dd className="text-sm text-gray-800 dark:text-gray-100">{p.value}</dd>
          </div>
        ))}
      </dl>
    </DsCard>
  );
}
