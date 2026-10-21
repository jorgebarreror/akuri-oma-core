"use client";

import { useEffect } from "react";

/** FontLoader — ensures the brand font stylesheet is present (idempotent, twin of FontLoaderService). */
export function FontLoader({
  href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap",
}: {
  href?: string;
}) {
  useEffect(() => {
    if (document.querySelector("link[data-ds-font]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.setAttribute("data-ds-font", "1");
    document.head.appendChild(link);
  }, [href]);
  return null;
}
