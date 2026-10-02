import type { ReactNode } from "react";

export interface DsColumn {
  key: string;
  header: string;
}

export function DsTable({ columns, rows }: { columns: DsColumn[]; rows: Record<string, ReactNode>[] }) {
  return (
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              className="border-b border-neutral-200 px-4 py-2 text-left font-semibold text-gray-700 dark:border-neutral-700 dark:text-gray-200"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-neutral-50 dark:hover:bg-neutral-800">
            {columns.map((column) => (
              <td key={column.key} className="border-b border-neutral-100 px-4 py-2 text-gray-600 dark:border-neutral-800 dark:text-gray-300">
                {row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
