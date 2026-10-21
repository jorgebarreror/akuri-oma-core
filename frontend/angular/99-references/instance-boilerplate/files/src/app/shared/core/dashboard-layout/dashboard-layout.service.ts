import { Injectable, signal, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import {
  DashboardLayoutPreference,
  LayoutRow,
  LayoutCol,
  LayoutPage,
  ColWidth,
  DEFAULT_BUYER_LAYOUT,
  BUYER_SECTION_CATALOG,
  DEFAULT_BUYER_CONSOLE_LAYOUT,
  BUYER_CONSOLE_SECTION_CATALOG,
} from './dashboard-layout.model';

const LS_PREFIX = 'inv_dashboard_layout_';

@Injectable({ providedIn: 'root' })
export class DashboardLayoutService {
  private readonly doc = inject(DOCUMENT);
  private readonly storage = this.doc.defaultView?.localStorage ?? null;

  private readonly layoutMap = signal<Record<string, DashboardLayoutPreference>>({});
  private readonly sideboxOpen = signal(false);

  readonly isSideboxOpen = this.sideboxOpen.asReadonly();
  readonly catalogs: Record<string, Record<string, { label: string; defaultWidth: ColWidth }>> = {
    'buyer-property-dashboard': BUYER_SECTION_CATALOG,
    'invesmarket-buyer-console': BUYER_CONSOLE_SECTION_CATALOG,
  };

  constructor() {
    this.loadFromStorage();
  }

  getLayout(dashboardId: string): DashboardLayoutPreference {
    return this.layoutMap()[dashboardId] ?? this.getDefault(dashboardId);
  }

  getDesktopRows(dashboardId: string): LayoutRow[] {
    return this.getLayout(dashboardId).desktop;
  }

  getMobilePages(dashboardId: string): LayoutPage[] {
    return this.getLayout(dashboardId).mobile;
  }

  getSectionCatalog(dashboardId: string): Record<string, { label: string; defaultWidth: ColWidth }> {
    return this.catalogs[dashboardId] ?? {};
  }

  getAssignedSections(dashboardId: string): Set<string> {
    const layout = this.getLayout(dashboardId);
    const assigned = new Set<string>();
    for (const row of layout.desktop) {
      for (const col of row.cols) {
        for (const s of col.sections) assigned.add(s);
      }
    }
    for (const page of layout.mobile) {
      for (const s of page.sections) assigned.add(s);
    }
    return assigned;
  }

  getUnassignedSections(dashboardId: string): string[] {
    const catalog = this.getSectionCatalog(dashboardId);
    const assigned = this.getAssignedSections(dashboardId);
    return Object.keys(catalog).filter(id => !assigned.has(id));
  }

  // ─── Desktop row/col operations ─────────────────────────────

  addRow(dashboardId: string): void {
    this.updateLayout(dashboardId, layout => {
      layout.desktop.push({
        id: `row-${Date.now()}`,
        cols: [{ id: `col-${Date.now()}`, width: 'flex-1', sections: [] }],
      });
    });
  }

  removeRow(dashboardId: string, rowId: string): void {
    this.updateLayout(dashboardId, layout => {
      const idx = layout.desktop.findIndex(r => r.id === rowId);
      if (idx >= 0) layout.desktop.splice(idx, 1);
    });
  }

  addColumn(dashboardId: string, rowId: string): void {
    this.updateLayout(dashboardId, layout => {
      const row = layout.desktop.find(r => r.id === rowId);
      if (row) {
        row.cols.push({ id: `col-${Date.now()}`, width: 'flex-1', sections: [] });
      }
    });
  }

  removeColumn(dashboardId: string, rowId: string, colId: string): void {
    this.updateLayout(dashboardId, layout => {
      const row = layout.desktop.find(r => r.id === rowId);
      if (row) {
        const idx = row.cols.findIndex(c => c.id === colId);
        if (idx >= 0) row.cols.splice(idx, 1);
      }
    });
  }

  setColumnWidth(dashboardId: string, rowId: string, colId: string, width: ColWidth): void {
    this.updateLayout(dashboardId, layout => {
      const col = layout.desktop.find(r => r.id === rowId)?.cols.find(c => c.id === colId);
      if (col) col.width = width;
    });
  }

  assignSection(dashboardId: string, rowId: string, colId: string, sectionId: string): void {
    this.updateLayout(dashboardId, layout => {
      const col = layout.desktop.find(r => r.id === rowId)?.cols.find(c => c.id === colId);
      if (col && !col.sections.includes(sectionId)) {
        col.sections.push(sectionId);
      }
    });
  }

  unassignSection(dashboardId: string, sectionId: string): void {
    this.updateLayout(dashboardId, layout => {
      for (const row of layout.desktop) {
        for (const col of row.cols) {
          const idx = col.sections.indexOf(sectionId);
          if (idx >= 0) col.sections.splice(idx, 1);
        }
      }
      for (const page of layout.mobile) {
        const idx = page.sections.indexOf(sectionId);
        if (idx >= 0) page.sections.splice(idx, 1);
      }
    });
  }

  reorderDesktopSections(dashboardId: string, rowId: string, colId: string, sections: string[]): void {
    this.updateLayout(dashboardId, layout => {
      const col = layout.desktop.find(r => r.id === rowId)?.cols.find(c => c.id === colId);
      if (col) col.sections = sections;
    });
  }

  reorderRows(dashboardId: string, fromIndex: number, toIndex: number): void {
    this.updateLayout(dashboardId, layout => {
      if (fromIndex < 0 || fromIndex >= layout.desktop.length) return;
      const [moved] = layout.desktop.splice(fromIndex, 1);
      layout.desktop.splice(toIndex, 0, moved);
    });
  }

  moveDesktopSection(dashboardId: string, sectionId: string, fromRowId: string, fromColId: string, toRowId: string, toColId: string): void {
    this.updateLayout(dashboardId, layout => {
      const fromCol = layout.desktop.find(r => r.id === fromRowId)?.cols.find(c => c.id === fromColId);
      const toCol = layout.desktop.find(r => r.id === toRowId)?.cols.find(c => c.id === toColId);
      if (fromCol && toCol) {
        const idx = fromCol.sections.indexOf(sectionId);
        if (idx >= 0) {
          fromCol.sections.splice(idx, 1);
          toCol.sections.push(sectionId);
        }
      }
    });
  }

  insertSectionIntoCol(dashboardId: string, rowId: string, colId: string, sectionId: string, index: number): void {
    this.updateLayout(dashboardId, layout => {
      const col = layout.desktop.find(r => r.id === rowId)?.cols.find(c => c.id === colId);
      if (col) {
        col.sections.splice(index, 0, sectionId);
      }
    });
  }

  reorderInCol(dashboardId: string, rowId: string, colId: string, fromIdx: number, toIdx: number): void {
    this.updateLayout(dashboardId, layout => {
      const col = layout.desktop.find(r => r.id === rowId)?.cols.find(c => c.id === colId);
      if (col && fromIdx >= 0 && fromIdx < col.sections.length) {
        const [moved] = col.sections.splice(fromIdx, 1);
        const target = Math.min(toIdx, col.sections.length);
        col.sections.splice(target, 0, moved);
      }
    });
  }

  removeDesktopSectionFromCol(dashboardId: string, rowId: string, colId: string, sectionId: string): void {
    this.updateLayout(dashboardId, layout => {
      const col = layout.desktop.find(r => r.id === rowId)?.cols.find(c => c.id === colId);
      if (col) {
        const idx = col.sections.indexOf(sectionId);
        if (idx >= 0) col.sections.splice(idx, 1);
      }
    });
  }

  forceLayout(dashboardId: string, layout: DashboardLayoutPreference): void {
    this.layoutMap.update(map => ({ ...map, [dashboardId]: layout }));
    this.persist(dashboardId);
  }

  // ─── Mobile page operations ─────────────────────────────────

  addPage(dashboardId: string): void {
    this.updateLayout(dashboardId, layout => {
      layout.mobile.push({
        id: `page-${Date.now()}`,
        label: `Page ${layout.mobile.length + 1}`,
        sections: [],
      });
    });
  }

  removePage(dashboardId: string, pageId: string): void {
    this.updateLayout(dashboardId, layout => {
      const idx = layout.mobile.findIndex(p => p.id === pageId);
      if (idx >= 0) layout.mobile.splice(idx, 1);
    });
  }

  assignSectionToPage(dashboardId: string, pageId: string, sectionId: string): void {
    this.updateLayout(dashboardId, layout => {
      const page = layout.mobile.find(p => p.id === pageId);
      if (page && !page.sections.includes(sectionId)) {
        page.sections.push(sectionId);
      }
    });
  }

  removeSectionFromPage(dashboardId: string, pageId: string, sectionId: string): void {
    this.updateLayout(dashboardId, layout => {
      const page = layout.mobile.find(p => p.id === pageId);
      if (page) {
        const idx = page.sections.indexOf(sectionId);
        if (idx >= 0) page.sections.splice(idx, 1);
      }
    });
  }

  reorderPageSections(dashboardId: string, pageId: string, sections: string[]): void {
    this.updateLayout(dashboardId, layout => {
      const page = layout.mobile.find(p => p.id === pageId);
      if (page) page.sections = sections;
    });
  }

  reorderPages(dashboardId: string, fromIndex: number, toIndex: number): void {
    this.updateLayout(dashboardId, layout => {
      if (fromIndex < 0 || fromIndex >= layout.mobile.length) return;
      const [moved] = layout.mobile.splice(fromIndex, 1);
      layout.mobile.splice(toIndex, 0, moved);
    });
  }

  moveSectionBetweenPages(dashboardId: string, sectionId: string, fromPageId: string, toPageId: string): void {
    this.updateLayout(dashboardId, layout => {
      const fromPage = layout.mobile.find(p => p.id === fromPageId);
      const toPage = layout.mobile.find(p => p.id === toPageId);
      if (fromPage && toPage) {
        const idx = fromPage.sections.indexOf(sectionId);
        if (idx >= 0) {
          fromPage.sections.splice(idx, 1);
          toPage.sections.push(sectionId);
        }
      }
    });
  }

  updatePageLabel(dashboardId: string, pageId: string, label: string): void {
    this.updateLayout(dashboardId, layout => {
      const page = layout.mobile.find(p => p.id === pageId);
      if (page) page.label = label;
    });
  }

  // ─── General ────────────────────────────────────────────────

  resetToDefault(dashboardId: string): void {
    this.forceLayout(dashboardId, this.cloneLayout(this.getDefault(dashboardId)));
  }

  toggleSidebox(): void {
    this.sideboxOpen.update(v => !v);
  }

  closeSidebox(): void {
    this.sideboxOpen.set(false);
  }

  saveToCloud(dashboardId: string): void {
    const layout = this.getLayout(dashboardId);
    console.log('[DashboardLayout] Save to cloud (backend not yet connected):', dashboardId, layout);
  }

  loadFromCloud(dashboardId: string): void {
    console.log('[DashboardLayout] Load from cloud (backend not yet connected):', dashboardId);
  }

  private getDefault(dashboardId: string): DashboardLayoutPreference {
    const defaults: Record<string, DashboardLayoutPreference> = {
      'buyer-property-dashboard': DEFAULT_BUYER_LAYOUT,
      'invesmarket-buyer-console': DEFAULT_BUYER_CONSOLE_LAYOUT,
    };
    return defaults[dashboardId] ?? { dashboardId, version: 1, desktop: [], mobile: [] };
  }

  private updateLayout(dashboardId: string, mutate: (layout: DashboardLayoutPreference) => void): void {
    this.layoutMap.update(map => {
      const layout = this.cloneLayout(map[dashboardId] ?? this.getDefault(dashboardId));
      mutate(layout);
      return { ...map, [dashboardId]: layout };
    });
    this.persist(dashboardId);
  }

  private cloneLayout(layout: DashboardLayoutPreference): DashboardLayoutPreference {
    return JSON.parse(JSON.stringify(layout));
  }

  private persist(dashboardId: string): void {
    if (!this.storage) return;
    const layout = this.layoutMap()[dashboardId];
    if (layout) {
      this.storage.setItem(`${LS_PREFIX}${dashboardId}`, JSON.stringify(layout));
    }
  }

  private loadFromStorage(): void {
    if (!this.storage) return;
    const map: Record<string, DashboardLayoutPreference> = {};
    for (const key of Object.keys(this.catalogs)) {
      const raw = this.storage.getItem(`${LS_PREFIX}${key}`);
      if (raw) {
        try {
          map[key] = JSON.parse(raw) as DashboardLayoutPreference;
        } catch {
          map[key] = this.getDefault(key);
        }
      } else {
        map[key] = this.getDefault(key);
      }
    }
    if (Object.keys(map).length > 0) {
      this.layoutMap.set(map);
    }
  }
}