export type ThemeMode = "light" | "dark";

export const DS_CONTAINER_KINDS = [
  "page",
  "area",
  "container",
  "row",
  "card",
  "section",
  "subsection",
  "content",
] as const;

export type DsContainerKind = (typeof DS_CONTAINER_KINDS)[number];
