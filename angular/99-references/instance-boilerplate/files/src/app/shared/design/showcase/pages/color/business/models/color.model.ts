/** Color — data models (OMA business/models). */

/** A named color role (e.g. brand-primary) with its token root and tonal steps. */
export interface ColorRole {
  /** Display label, e.g. "Brand · Primary". */
  label: string;
  /** Token root WITHOUT the step, e.g. --ds-color-brand-primary. */
  token: string;
  /** The base role token (the 500 anchor) e.g. --ds-color-brand-primary. */
  base: string;
  /** Tonal steps to render (e.g. 50..950). Empty = no scale (special / tooling). */
  steps: number[];
}

/** A group of roles rendered as one section: Special, Brand, Design, State, Tooling. */
export interface ColorGroup {
  /** Stable id, e.g. 'brand'. */
  id: string;
  /** i18n key root for the section title, e.g. 'SHOWCASE_COLOR.GROUP_BRAND'. */
  titleKey: string;
  roles: ColorRole[];
}

/** One rendered swatch: resolved hex + official token name. */
export interface ColorSwatch {
  /** Official token name (e.g. --ds-color-brand-primary-500). */
  name: string;
  /** Resolved hex value as rendered by the browser. */
  hex: string;
}