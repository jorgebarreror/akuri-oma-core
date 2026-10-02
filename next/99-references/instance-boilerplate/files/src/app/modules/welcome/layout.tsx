import { MainLayout } from "@/shared/layouts/MainLayout";

/** The welcome module shell — wraps the welcome page in the app layout. */
export default function WelcomeLayout({ children }: { children: React.ReactNode }) {
  return <MainLayout>{children}</MainLayout>;
}
