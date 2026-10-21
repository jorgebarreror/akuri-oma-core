import { DsAlert, DsBadge, DsButton, DsCard, DsKpiCard, DsTable } from "../components";

/** Showcase — a gallery of the design-system components (the DS reference page). */
export function Showcase() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">Akuri-OMA Design System</h1>

      <div className="flex flex-wrap items-center gap-2">
        <DsButton>Primary</DsButton>
        <DsButton variant="secondary">Secondary</DsButton>
        <DsButton variant="danger">Danger</DsButton>
        <DsBadge tone="success">Active</DsBadge>
        <DsBadge tone="warning" variant="dot">
          Pending
        </DsBadge>
        <DsBadge tone="neutral">Draft</DsBadge>
      </div>

      <div className="flex flex-col gap-2">
        <DsAlert tone="info">This is an info alert.</DsAlert>
        <DsAlert tone="success">Saved.</DsAlert>
        <DsAlert tone="danger">Something failed.</DsAlert>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <DsKpiCard label="Users" value="1,204" />
        <DsKpiCard label="Revenue" value="$8.2k" />
        <DsKpiCard label="Errors" value="3" />
      </div>

      <DsCard>
        <DsTable
          columns={[
            { key: "id", header: "ID" },
            { key: "name", header: "Name" },
          ]}
          rows={[
            { id: "1", name: "One" },
            { id: "2", name: "Two" },
          ]}
        />
      </DsCard>
    </div>
  );
}
