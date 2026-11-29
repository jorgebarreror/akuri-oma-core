/**
 * ux-dashboard-layout — layout model types (ported from older shared
 * DashboardLayoutService, adapted to the ux layer / --ds-* tokens).
 */

/** Column widths available to the designer. */
export type UxColWidth =
  | 'flex-1'
  | 'w-64'
  | 'w-80'
  | 'w-96'
  | 'col-span-3'
  | 'col-span-4'
  | 'col-span-5'
  | 'col-span-8'
  | 'col-span-12';

export interface UxLayoutCol {
  id: string;
  width: UxColWidth;
  sections: string[];
}

export interface UxLayoutRow {
  id: string;
  cols: UxLayoutCol[];
}

export interface UxLayoutPage {
  id: string;
  label: string;
  sections: string[];
}

export interface UxDashboardLayoutPreference {
  dashboardId: string;
  version: number;
  desktop: UxLayoutRow[];
  mobile: UxLayoutPage[];
}

/** Section registry entry: label + default column width. */
export interface UxSectionCatalogEntry {
  label: string;
  defaultWidth: UxColWidth;
}

/** A section as the designer exposes it: catalog entry + assignment state. */
export interface UxCatalogSection {
  id: string;
  label: string;
  defaultWidth: UxColWidth;
  assigned: boolean;
}