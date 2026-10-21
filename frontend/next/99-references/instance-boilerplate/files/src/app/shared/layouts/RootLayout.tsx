import type { ReactNode } from "react";

/** RootLayout — the document shell (html/body). Next requires `src/app/layout.tsx`; that
 *  file delegates here, so every layout lives together under `shared/layouts/`. */
export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme-mode="light">
      <body>{children}</body>
    </html>
  );
}
