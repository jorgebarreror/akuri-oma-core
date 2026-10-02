import { DsAlert } from "../../design/components";

export function DsNotificationBanner({ message }: { message: string }) {
  return <DsAlert tone="info">{message}</DsAlert>;
}
