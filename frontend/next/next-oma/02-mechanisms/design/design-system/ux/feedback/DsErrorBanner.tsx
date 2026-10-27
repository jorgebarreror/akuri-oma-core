import { DsAlert } from "../../design/components";

export function DsErrorBanner({ message }: { message: string }) {
  return <DsAlert tone="danger">{message}</DsAlert>;
}
