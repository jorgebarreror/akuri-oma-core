/** Theme (design-system configuration) models — the app's configurable branding data. */

export type ThemeMode = 'light' | 'dark';

/** One font entry: a PRIMARY font or an optional complementary one. */
export interface ThemeFont {
  /** Concrete family name (first non-generic in the stack). */
  family: string;
  /** Full CSS font stack (applied verbatim to the `--ds-font-*` token). */
  stack: string;
  /** Optional web-font stylesheet to load (e.g. Google Fonts). */
  url?: string;
}

export interface ThemeFonts {
  /** PRIMARY font → `--ds-font-sans` (+ brand when no display font). */
  primary?: ThemeFont;
  /** Complementary: display/brand → `--ds-font-brand`. */
  display?: ThemeFont;
  /** Complementary: mono/code → `--ds-font-mono`. */
  mono?: ThemeFont;
}

/** A full design-system configuration loaded from `/assets/themes/<id>.json`. */
export interface ThemeDefinition {
  id: string;
  name: string;
  /** Preferred light/dark mode for this design system. */
  mode?: ThemeMode;
  category?: string;
  fonts?: ThemeFonts;
  /** Color anchors keyed by their CSS custom property (e.g. `--ds-color-brand-primary`). */
  tokens: Record<string, string>;
}

export interface ThemeOption {
  id: string;
  name: string;
  category?: string;
  mode?: ThemeMode;
}

export interface ThemeRegistry {
  default: string;
  themes: ThemeOption[];
}
