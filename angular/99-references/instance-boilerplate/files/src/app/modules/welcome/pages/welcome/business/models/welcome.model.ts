/** Page models (typed). The view consumes these through the state contract. */

export interface WelcomeHeroData {
  imagePath: string;
  imageAltKey: string;
  logoLightPath: string;
  logoDarkPath: string;
  logoAltKey: string;
  titleKey: string;
  subtitleKey: string;
  ctaLabelKey: string;
  ctaRoute: string;
}

export type DsShowcaseKind = 'color' | 'typography' | 'radius' | 'shadow' | 'spacing';

/** One key design-system element to show (colors, typography, radius, shadow, spacing). */
export interface DsShowcaseItem {
  kind: DsShowcaseKind;
  labelKey: string;
  /** Sample text (typography) or empty. */
  sample: string;
  /** The token expression, e.g. `var(--ds-color-brand-primary-500)` — never a literal. */
  token: string;
}

export interface WelcomeContent {
  hero: WelcomeHeroData;
  showcase: DsShowcaseItem[];
}
