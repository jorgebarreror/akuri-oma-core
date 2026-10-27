import { DsBadge } from "../../design/components";

export interface PipelineStage {
  name: string;
  count: number;
}

export function PipelineList({ stages }: { stages: PipelineStage[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {stages.map((s, i) => (
        <li key={i} className="flex items-center justify-between gap-3 text-sm text-gray-700 dark:text-gray-200">
          <span>{s.name}</span>
          <DsBadge tone="info">{s.count}</DsBadge>
        </li>
      ))}
    </ul>
  );
}
