export function Skeleton({ width = "100%", height = "1rem" }: { width?: string; height?: string }) {
  return <div className="animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" style={{ width, height }} />;
}
