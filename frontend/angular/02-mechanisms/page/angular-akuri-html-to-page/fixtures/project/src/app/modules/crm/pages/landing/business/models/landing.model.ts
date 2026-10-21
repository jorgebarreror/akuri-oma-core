/**
 * Model: landing.model.ts
 * en: Typed page models (business/models). No `any`.
 * es: Modelos tipados de la página.
 */
export interface LandingItem {
  id: string;
  label?: string;
  plan?: string;
  precio?: string;
  usuarios?: string;
}

export interface LandingModel {
  title: string;
  items: LandingItem[];
}
