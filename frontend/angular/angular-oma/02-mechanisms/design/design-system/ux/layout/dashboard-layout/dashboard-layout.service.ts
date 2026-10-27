import { Injectable, signal } from '@angular/core';
import {
  UxDashboardLayoutPreference,
  UxLayoutCol,
  UxLayoutPage,
  UxLayoutRow,
  UxSectionCatalogEntry,
  UxCatalogSection,
  UxColWidth,
} from './dashboard-layout.model';

const LS_PREFIX = 'inv_ux_layout_';

/**
 * ux-dashboard-layout — layout state + operations for a customizable dashboard.
 * Owns the DashboardLayoutPreference (desktop rows/cols + mobile pages) and
 * persists it to localStorage. The page/integrator provides it (provider),
 * the designer mutates it, the outlet renders by sectionId.
 *
 * Dashboard layout service (ux layer).
 */
@Injectable()
export class UxDashboardLayoutService {
  private readonly layout = signal<UxDashboardLayoutPreference | null>(null);
  private readonly sideboxOpen = signal(false);

  /** Designer UI state (shared so page + designer stay in sync). */
  readonly platform = signal<'desktop' | 'mobile'>('desktop');
  readonly selection = signal<string[]>([]);

  readonly isSideboxOpen = this.sideboxOpen.asReadonly();

  private catalog: Record<string, UxSectionCatalogEntry> = {};
  private defaultLayout: UxDashboardLayoutPreference | null = null;
  private storage: Storage | null = typeof localStorage !== 'undefined' ? localStorage : null;

  /** Register this dashboard's section catalog + default layout. */
  init(
    dashboardId: string,
    catalog: Record<string, UxSectionCatalogEntry>,
    defaults: UxDashboardLayoutPreference,
  ): void {
    this.catalog = catalog;
    this.defaultLayout = defaults;
    const stored = this.storage?.getItem(`${LS_PREFIX}${dashboardId}`);
    this.layout.set(stored ? (JSON.parse(stored) as UxDashboardLayoutPreference) : this.clone(defaults));
  }

  dashboardId(): string {
    return this.defaultLayout?.dashboardId ?? '';
  }

  layoutValue(): UxDashboardLayoutPreference | null {
    return this.layout();
  }

  desktopRows(): UxLayoutRow[] {
    return this.layout()?.desktop ?? [];
  }

  mobilePages(): UxLayoutPage[] {
    return this.layout()?.mobile ?? [];
  }

  sectionCatalog(): Record<string, UxSectionCatalogEntry> {
    return this.catalog;
  }

  /** All catalog sections (assigned anywhere? → assigned flag), sorted by label. */
  catalogSections(): UxCatalogSection[] {
    const assigned = this.assignedIds();
    return Object.entries(this.catalog)
      .map(([id, entry]) => ({
        id,
        label: entry.label,
        defaultWidth: entry.defaultWidth,
        assigned: assigned.has(id),
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  assignedIds(): Set<string> {
    const layout = this.layout();
    if (!layout) return new Set();
    const set = new Set<string>();
    for (const row of layout.desktop) {
      for (const col of row.cols) {
        for (const s of col.sections) set.add(s);
      }
    }
    for (const page of layout.mobile) {
      for (const s of page.sections) set.add(s);
    }
    return set;
  }

  isAssigned(sectionId: string): boolean {
    return this.assignedIds().has(sectionId);
  }

  // ─── Desktop row/col ops ─────────────────────────────────────

  addRow(): void {
    this.update((l) => {
      l.desktop.push({ id: this.uid('row'), cols: [{ id: this.uid('col'), width: 'flex-1', sections: [] }] });
    });
  }

  removeRow(rowId: string): void {
    this.update((l) => {
      l.desktop = l.desktop.filter((r) => r.id !== rowId);
    });
  }

  moveRow(fromIndex: number, toIndex: number): void {
    this.update((l) => {
      if (fromIndex < 0 || fromIndex >= l.desktop.length) return;
      const [moved] = l.desktop.splice(fromIndex, 1);
      l.desktop.splice(Math.min(Math.max(toIndex, 0), l.desktop.length), 0, moved);
    });
  }

  addColumn(rowId: string): void {
    this.update((l) => {
      const row = l.desktop.find((r) => r.id === rowId);
      if (row) row.cols.push({ id: this.uid('col'), width: 'flex-1', sections: [] });
    });
  }

  removeColumn(rowId: string, colId: string): void {
    this.update((l) => {
      const row = l.desktop.find((r) => r.id === rowId);
      if (row && row.cols.length > 1) row.cols = row.cols.filter((c) => c.id !== colId);
    });
  }

  setColumnWidth(rowId: string, colId: string, width: UxColWidth | string): void {
    this.update((l) => {
      const col = l.desktop.find((r) => r.id === rowId)?.cols.find((c) => c.id === colId);
      if (col && this.isWidth(width)) col.width = width as UxColWidth;
    });
  }

  // ─── Section assignment ───────────────────────────────────────

  assignSection(rowId: string, colId: string, sectionId: string): void {
    this.update((l) => {
      const col = l.desktop.find((r) => r.id === rowId)?.cols.find((c) => c.id === colId);
      if (col && !col.sections.includes(sectionId)) col.sections.push(sectionId);
      this.removeFromMobile(l, sectionId);
    });
  }

  removeSectionFromCol(rowId: string, colId: string, sectionId: string): void {
    this.update((l) => {
      const col = l.desktop.find((r) => r.id === rowId)?.cols.find((c) => c.id === colId);
      if (col) col.sections = col.sections.filter((s) => s !== sectionId);
    });
  }

  reorderInCol(rowId: string, colId: string, fromIdx: number, toIdx: number): void {
    this.update((l) => {
      const col = l.desktop.find((r) => r.id === rowId)?.cols.find((c) => c.id === colId);
      if (!col || fromIdx < 0 || fromIdx >= col.sections.length) return;
      const [moved] = col.sections.splice(fromIdx, 1);
      col.sections.splice(Math.min(Math.max(toIdx, 0), col.sections.length), 0, moved);
    });
  }

  unassignSection(sectionId: string): void {
    this.update((l) => {
      for (const row of l.desktop) {
        for (const col of row.cols) {
          col.sections = col.sections.filter((s) => s !== sectionId);
        }
      }
      for (const page of l.mobile) {
        page.sections = page.sections.filter((s) => s !== sectionId);
      }
    });
  }

  // ─── Mobile page ops ──────────────────────────────────────────

  addPage(): void {
    this.update((l) => {
      l.mobile.push({ id: this.uid('page'), label: `Page ${l.mobile.length + 1}`, sections: [] });
    });
  }

  removePage(pageId: string): void {
    this.update((l) => {
      l.mobile = l.mobile.filter((p) => p.id !== pageId);
    });
  }

  movePage(fromIndex: number, toIndex: number): void {
    this.update((l) => {
      if (fromIndex < 0 || fromIndex >= l.mobile.length) return;
      const [moved] = l.mobile.splice(fromIndex, 1);
      l.mobile.splice(Math.min(Math.max(toIndex, 0), l.mobile.length), 0, moved);
    });
  }

  assignSectionToPage(pageId: string, sectionId: string): void {
    this.update((l) => {
      const page = l.mobile.find((p) => p.id === pageId);
      if (page && !page.sections.includes(sectionId)) page.sections.push(sectionId);
      this.removeFromDesktop(l, sectionId);
    });
  }

  removeSectionFromPage(pageId: string, sectionId: string): void {
    this.update((l) => {
      const page = l.mobile.find((p) => p.id === pageId);
      if (page) page.sections = page.sections.filter((s) => s !== sectionId);
    });
  }

  reorderPageSections(pageId: string, fromIdx: number, toIdx: number): void {
    this.update((l) => {
      const page = l.mobile.find((p) => p.id === pageId);
      if (!page || fromIdx < 0 || fromIdx >= page.sections.length) return;
      const [moved] = page.sections.splice(fromIdx, 1);
      page.sections.splice(Math.min(Math.max(toIdx, 0), page.sections.length), 0, moved);
    });
  }

  updatePageLabel(pageId: string, label: string): void {
    this.update((l) => {
      const page = l.mobile.find((p) => p.id === pageId);
      if (page) page.label = label;
    });
  }

  // ─── General ──────────────────────────────────────────────────

  resetToDefault(): void {
    if (!this.defaultLayout) return;
    this.layout.set(this.clone(this.defaultLayout));
    this.persist();
  }

  toggleSidebox(): void {
    this.sideboxOpen.update((v) => !v);
  }

  closeSidebox(): void {
    this.sideboxOpen.set(false);
  }

  isWidth(w: string): boolean {
    return ['flex-1', 'w-64', 'w-80', 'w-96', 'col-span-3', 'col-span-4', 'col-span-5', 'col-span-8', 'col-span-12'].includes(w);
  }

  private removeFromMobile(l: UxDashboardLayoutPreference, sectionId: string): void {
    for (const page of l.mobile) {
      page.sections = page.sections.filter((s) => s !== sectionId);
    }
  }

  private removeFromDesktop(l: UxDashboardLayoutPreference, sectionId: string): void {
    for (const row of l.desktop) {
      for (const col of row.cols) {
        col.sections = col.sections.filter((s) => s !== sectionId);
      }
    }
  }

  private update(mutate: (l: UxDashboardLayoutPreference) => void): void {
    const current = this.layout();
    if (!current) return;
    const next = this.clone(current);
    mutate(next);
    this.layout.set(next);
    this.persist();
  }

  private clone(l: UxDashboardLayoutPreference): UxDashboardLayoutPreference {
    return JSON.parse(JSON.stringify(l)) as UxDashboardLayoutPreference;
  }

  private uid(prefix: string): string {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  private persist(): void {
    const layout = this.layout();
    if (!layout || !this.storage) return;
    this.storage.setItem(`${LS_PREFIX}${layout.dashboardId}`, JSON.stringify(layout));
  }
}