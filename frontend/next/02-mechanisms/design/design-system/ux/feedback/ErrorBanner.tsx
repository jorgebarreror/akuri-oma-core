import { DsBanner } from "../../design/components";

export function ErrorBanner({ message }: { message: string }) {
  return <DsBanner tone="danger">{message}</DsBanner>;
}
