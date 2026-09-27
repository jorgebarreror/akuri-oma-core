/**
 * Model: resumen.model.ts
 * en: Typed page models (business/models). No `any`.
 * es: Modelos tipados de la página.
 */
export interface ResumenItem {
  id: string;
  label?: string;
  cliente?: string;
  mrr?: string;
  estado?: string;
}

export interface ResumenModel {
  title: string;
  items: ResumenItem[];
}
