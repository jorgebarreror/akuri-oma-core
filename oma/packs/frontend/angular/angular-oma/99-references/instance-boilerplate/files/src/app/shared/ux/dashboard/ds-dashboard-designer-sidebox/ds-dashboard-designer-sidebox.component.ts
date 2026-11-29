import { Component, inject, ChangeDetectionStrategy, signal, computed, input } from '@angular/core';
import { DashboardLayoutService } from '../../../core/dashboard-layout/dashboard-layout.service';
import { ColWidth } from '../../../core/dashboard-layout/dashboard-layout.model';

@Component({
  selector: 'ds-dashboard-designer-sidebox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    @if (service.isSideboxOpen()) {
      <div class="sp-backdrop" (click)="service.closeSidebox()"></div>

      <aside class="sp-panel" role="dialog" aria-modal="true">
        <header class="sp-header">
          <div class="sp-header-text">
            <h2 class="sp-title">Dashboard Designer</h2>
            <p class="sp-subtitle">Arrange sections to customize your view</p>
          </div>
          <button class="sp-close" (click)="service.closeSidebox()" aria-label="Close">&times;</button>
        </header>

        <div class="sp-body">
          @if (dashboardId()) {
            <div class="sp-two-col">
              <div class="sp-col-left">
                <div class="sp-section-label">Section Catalog</div>
                <div class="sp-catalog-note">Tap sections to select, then tap a column or screen to place them</div>
                <div class="sp-full-catalog">
                  @for (entry of catalogEntries(); track entry.id) {
                    <button class="sp-catalog-item"
                      [class.selected]="isSelected(entry.id)"
                      [class.unassigned]="!entry.assigned"
                      [class.assigned]="entry.assigned"
                      (click)="toggleSelection(entry.id)"
                    >
                      <span class="sp-catalog-icon">{{ entry.assigned ? '✓' : '+' }}</span>
                      <div class="sp-catalog-text">
                        <span class="sp-catalog-name">{{ entry.label }}</span>
                        <span class="sp-catalog-width">{{ entry.minWidth }}</span>
                      </div>
                    </button>
                  }
                </div>
              </div>

              <div class="sp-col-right">
                <div class="sp-tabs">
                  <button class="sp-tab" [class.active]="platform() === 'desktop'" (click)="platform.set('desktop'); clearSelection()">Desktop</button>
                  <button class="sp-tab" [class.active]="platform() === 'mobile'" (click)="platform.set('mobile'); clearSelection()">Mobile</button>
                </div>

                @if (selectedSections().size > 0) {
                  <div class="sp-selection-bar">
                    <span class="sp-selection-label">{{ selectedSections().size }} section{{ selectedSections().size > 1 ? 's' : '' }} selected</span>
                    <button class="sp-btn-sm" (click)="clearSelection()">Clear</button>
                  </div>
                }

                @if (selectedSections().size > 0) {
                  <div class="sp-catalog-note" style="color: var(--ds-accent); font-weight: 600;">{{ selectedSections().size }} selected — tap a column or screen to place</div>
                }

                @if (platform() === 'desktop') {
                  <div class="sp-section-label">
                    <span>Layout Rows</span>
                    <button class="sp-btn-icon" (click)="addRow()" title="Add Row">+</button>
                  </div>
                  <div class="sp-rows">
                    @for (row of rows(); track row.id; let rowIdx = $index) {
                      <div class="sp-row-card">
                        <div class="sp-row-header">
                          <div class="sp-row-tools">
                            <button class="sp-btn-icon" (click)="moveRow(rowIdx, -1)" [disabled]="rowIdx === 0" title="Move row up">↑</button>
                            <button class="sp-btn-icon" (click)="moveRow(rowIdx, 1)" [disabled]="rowIdx === rows().length - 1" title="Move row down">↓</button>
                          </div>
                          <span class="sp-row-label">Row</span>
                          <button class="sp-btn-icon sp-btn-danger" (click)="removeRow(row.id)" title="Remove Row">✕</button>
                        </div>
                        <div class="sp-cols">
                          @for (col of row.cols; track col.id) {
                            <div class="sp-col-card"
                              [class.target-highlight]="selectedSections().size > 0"
                              (click)="onTargetTap(row.id, col.id)">
                              <div class="sp-col-header">
                                <span class="sp-col-label">{{ col.width }}</span>
                                <button class="sp-btn-icon" (click)="addColumn(row.id)" title="Add Column">+</button>
                                @if (row.cols.length > 1) {
                                  <button class="sp-btn-icon sp-btn-danger" (click)="removeColumn(row.id, col.id)" title="Remove Column">✕</button>
                                }
                              </div>
                              <select class="sp-select" [value]="col.width" (change)="setWidth(row.id, col.id, $event)">
                                <option value="flex-1">Auto</option>
                                <option value="w-64">256px</option>
                                <option value="w-80">320px</option>
                                <option value="w-96">384px</option>
                                <option value="col-span-3">3 cols</option>
                                <option value="col-span-4">4 cols</option>
                                <option value="col-span-5">5 cols</option>
                                <option value="col-span-8">8 cols</option>
                                <option value="col-span-12">Full width</option>
                              </select>
                              <div class="sp-sections">
                                @for (sectionId of col.sections; track sectionId) {
                                  <div class="sp-section-chip"
                                    [class.selected]="isSelected(sectionId)"
                                    (click)="toggleSelection(sectionId); $event.stopPropagation()">
                                    <span>{{ catalog()[sectionId]?.label ?? sectionId }}</span>
                                    <button class="sp-chip-remove"
                                      (click)="removeSingle(sectionId); $event.stopPropagation()"
                                      title="Remove">&times;</button>
                                  </div>
                                }
                                @if (selectedSections().size > 0) {
                                  <div class="sp-drop-zone" (click)="onTargetTap(row.id, col.id)">Tap to place {{ selectedSections().size }} section{{ selectedSections().size > 1 ? 's' : '' }} here</div>
                                }
                              </div>
                            </div>
                          }
                        </div>
                        <div class="sp-card-actions">
                            <button class="sp-btn-sm" (click)="moveSelectedInRow(row.id, -1); $event.stopPropagation()" [disabled]="selectedCountInRow(row.id) === 0" title="Move selected up">↑</button>
                            <button class="sp-btn-sm" (click)="moveSelectedInRow(row.id, 1); $event.stopPropagation()" [disabled]="selectedCountInRow(row.id) === 0" title="Move selected down">↓</button>
                            <button class="sp-btn-sm sp-btn-danger-sm" (click)="removeSelectedInRow(row.id); $event.stopPropagation()" [disabled]="selectedCountInRow(row.id) === 0" title="Remove selected">Remove</button>
                          </div>
                      </div>
                    }
                  </div>
                } @else {
                  <div class="sp-section-label">
                    <span>Mobile Screens</span>
                    <button class="sp-btn-icon" (click)="addPage()" title="Add Page">+</button>
                  </div>
                  <div class="sp-pages">
                    @for (page of pages(); track page.id; let pageIdx = $index) {
                      <div class="sp-page-card"
                        [class.target-highlight]="selectedSections().size > 0"
                        (click)="onMobilePageTap(page.id)">
                        <div class="sp-page-header">
                          <div class="sp-row-tools">
                            <button class="sp-btn-icon" (click)="movePage(pageIdx, -1)" [disabled]="pageIdx === 0" title="Move page up">↑</button>
                            <button class="sp-btn-icon" (click)="movePage(pageIdx, 1)" [disabled]="pageIdx === pages().length - 1" title="Move page down">↓</button>
                          </div>
                          <input class="sp-page-label-input" [value]="page.label" (input)="updateLabel(page.id, $event)" (click)="$event.stopPropagation()"/>
                          <button class="sp-btn-icon sp-btn-danger" (click)="removePage(page.id)" title="Remove Page">✕</button>
                        </div>
                        <div class="sp-page-preview">
                          @for (sectionId of page.sections; track sectionId) {
                            <div class="sp-section-chip"
                              [class.selected]="isSelected(sectionId)"
                              (click)="toggleSelection(sectionId); $event.stopPropagation()">
                              <span>{{ catalog()[sectionId]?.label ?? sectionId }}</span>
                              <button class="sp-chip-remove"
                                (click)="removeSingleFromPage(page.id, sectionId); $event.stopPropagation()"
                                title="Remove">&times;</button>
                            </div>
                          }
                          @if (selectedSections().size > 0) {
                            <div class="sp-drop-zone" (click)="onMobilePageTap(page.id)">Tap to place {{ selectedSections().size }} section{{ selectedSections().size > 1 ? 's' : '' }} here</div>
                          }
                        </div>
                        <div class="sp-card-actions">
                            <button class="sp-btn-sm" (click)="moveSelectedInPage(page.id, -1); $event.stopPropagation()" [disabled]="selectedCountInPage(page.id) === 0" title="Move selected up">↑</button>
                            <button class="sp-btn-sm" (click)="moveSelectedInPage(page.id, 1); $event.stopPropagation()" [disabled]="selectedCountInPage(page.id) === 0" title="Move selected down">↓</button>
                            <button class="sp-btn-sm sp-btn-danger-sm" (click)="removeSelectedInPage(page.id); $event.stopPropagation()" [disabled]="selectedCountInPage(page.id) === 0" title="Remove selected">Remove</button>
                          </div>
                        <div class="sp-page-nav">
                          <span class="sp-dot"> </span>
                          <span class="sp-dot active"> </span>
                          <span class="sp-dot"> </span>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
          } @else {
            <p class="sp-muted">No dashboard selected</p>
          }
        </div>

        <footer class="sp-footer">
          <button class="sp-btn sp-btn-ghost" (click)="reset()">Reset Defaults</button>
          <button class="sp-btn sp-btn-primary" (click)="save()">Save to Account</button>
        </footer>
      </aside>
    }
  `,
  styles: [
    `
    .sp-backdrop { position: fixed; top: 56px; right: 0; bottom: 0; left: 0; z-index: 40; background: rgba(0,0,0,0.3); backdrop-filter: blur(2px); }
    .sp-panel { position: fixed; top: 56px; right: 0; bottom: 0; z-index: 50; display: flex; flex-direction: column; width: 740px; background: var(--ds-bg-card); border-left: 1px solid var(--ds-border-card); box-shadow: -4px 0 24px rgba(0,0,0,0.08); }
    .sp-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; padding: 1rem 1.25rem; border-bottom: 1px solid var(--ds-border-card); flex-shrink: 0; }
    .sp-header-text { display: flex; flex-direction: column; gap: 2px; }
    .sp-title { font-size: 1rem; font-weight: 700; color: var(--ds-text-card); }
    .sp-subtitle { font-size: 0.75rem; color: var(--ds-text-muted); }
    .sp-close { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border: none; border-radius: var(--ds-radius-control); background: transparent; color: var(--ds-text-muted); cursor: pointer; font-size: 1.25rem; transition: background var(--ds-transition); flex-shrink: 0; }
    .sp-close:hover { background: var(--ds-bg-field); }
    .sp-body { flex: 1; overflow-y: auto; padding: 1rem 1.25rem; }
    .sp-footer { display: flex; gap: 0.75rem; justify-content: flex-end; padding: 0.75rem 1.25rem; border-top: 1px solid var(--ds-border-card); flex-shrink: 0; }

    .sp-two-col { display: flex; gap: 1rem; height: 100%; }
    .sp-col-left { width: 220px; flex-shrink: 0; display: flex; flex-direction: column; gap: 0.5rem; overflow-y: auto; border-right: 1px solid var(--ds-border-card); padding-right: 1rem; }
    .sp-col-right { flex: 1; display: flex; flex-direction: column; gap: 0.75rem; overflow-y: auto; min-width: 0; }

    .sp-tabs { display: flex; gap: 0; border-bottom: 1px solid var(--ds-border-card); }
    .sp-tab { padding: 0.5rem 1rem; border: none; background: transparent; color: var(--ds-text-muted); cursor: pointer; font-size: 0.875rem; font-weight: 500; border-bottom: 2px solid transparent; transition: all var(--ds-transition); }
    .sp-tab.active { color: var(--ds-accent); border-bottom-color: var(--ds-accent); }
    .sp-tab:hover { color: var(--ds-text-card); }

    .sp-selection-bar { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem; background: var(--ds-accent); border-radius: 6px; }
    .sp-selection-label { flex: 1; font-size: 0.8125rem; font-weight: 600; color: var(--ds-color-focus, #1e3a5c); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sp-selection-bar .sp-btn-sm { background: rgba(0,0,0,0.1); color: var(--ds-color-focus, #1e3a5c); border-color: rgba(0,0,0,0.15); }

    .sp-selection-actions { display: flex; gap: 0.25rem; padding: 0.25rem 0; }
    .sp-selection-actions .sp-btn-sm { flex: 1; text-align: center; }

    .sp-section-label { display: flex; align-items: center; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; color: var(--ds-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
    .sp-btn-icon { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border: none; border-radius: 4px; background: transparent; color: var(--ds-text-muted); cursor: pointer; font-size: 1rem; line-height: 1; transition: all var(--ds-transition); padding: 0; }
    .sp-btn-icon:hover { background: var(--ds-bg-field); color: var(--ds-text-card); }
    .sp-btn-icon:disabled { opacity: 0.3; cursor: default; }
    .sp-btn-danger:hover { background: rgba(239,68,68,0.1); color: #ef4444; }
    .sp-btn-sm { padding: 0.25rem 0.5rem; border-radius: 4px; border: 1px solid var(--ds-border-card); background: transparent; color: var(--ds-text-card); cursor: pointer; font-size: 0.75rem; font-weight: 500; transition: all var(--ds-transition); }
    .sp-btn-sm:hover { background: var(--ds-bg-field); }
    .sp-btn-sm:disabled { opacity: 0.3; cursor: default; }
    .sp-btn-danger-sm { color: #ef4444; border-color: #fca5a5; }
    .sp-btn-danger-sm:hover { background: rgba(239,68,68,0.1); }

    .sp-rows { display: flex; flex-direction: column; gap: 0.75rem; }
    .sp-row-card { border: 1px solid var(--ds-border-card); border-radius: var(--ds-radius-card); padding: 0.5rem; background: var(--ds-bg-field); }
    .sp-row-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem; gap: 0.25rem; }
    .sp-row-tools { display: flex; gap: 0.125rem; }
    .sp-row-label { font-size: 0.6875rem; font-weight: 600; color: var(--ds-text-muted); text-transform: uppercase; letter-spacing: 0.05em; flex: 1; }

    .sp-cols { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .sp-col-card { flex: 1; min-width: 100px; border: 1px dashed var(--ds-border-card); border-radius: 6px; padding: 0.375rem; background: var(--ds-bg-card); display: flex; flex-direction: column; gap: 0.375rem; transition: border-color var(--ds-transition), box-shadow var(--ds-transition); cursor: default; }
    .sp-col-card.target-highlight { border-color: var(--ds-accent); box-shadow: 0 0 0 1px var(--ds-accent); }
    .sp-col-header { display: flex; align-items: center; gap: 0.25rem; }
    .sp-col-label { font-size: 0.6875rem; font-weight: 600; color: var(--ds-accent); font-family: monospace; flex: 1; }
    .sp-select { font-size: 0.75rem; padding: 0.25rem 0.5rem; border: 1px solid var(--ds-border-card); border-radius: 4px; background: var(--ds-bg-field); color: var(--ds-text-card); outline: none; }

    .sp-sections { display: flex; flex-direction: column; gap: 0.375rem; min-height: 36px; }
    .sp-section-chip { display: flex; align-items: center; justify-content: space-between; gap: 0.25rem; padding: 0.25rem 0.5rem; background: var(--ds-color-focus, #1e3a5c); border: 1px solid var(--ds-color-focus); border-radius: 4px; font-size: 0.75rem; color: #ffffff; cursor: pointer; user-select: none; transition: all var(--ds-transition); }
    .sp-section-chip:hover { opacity: 0.9; }
    .sp-section-chip.selected { background: var(--ds-accent, #C9A050); border-color: var(--ds-accent, #C9A050); box-shadow: 0 0 0 2px rgba(201,160,80,0.4); }
    .sp-chip-remove { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border: none; border-radius: 50%; background: transparent; color: rgba(255,255,255,0.6); cursor: pointer; font-size: 0.75rem; line-height: 1; padding: 0; }
    .sp-chip-remove:hover { background: rgba(239,68,68,0.3); color: #fff; }
    .sp-drop-zone { border: 1px dashed var(--ds-accent); border-radius: 4px; padding: 0.5rem; text-align: center; font-size: 0.6875rem; color: var(--ds-accent); cursor: pointer; background: var(--ds-accent-light); }
    .sp-card-actions { display: flex; gap: 0.25rem; padding: 0.5rem 0.25rem 0.25rem; border-top: 1px solid var(--ds-border-card); margin-top: 0.375rem; }

    .sp-full-catalog { display: flex; flex-direction: column; gap: 0.125rem; }
    .sp-catalog-item { display: flex; align-items: center; gap: 0.375rem; padding: 0.25rem 0.375rem; border-radius: 4px; font-size: 0.75rem; cursor: pointer; user-select: none; transition: all var(--ds-transition); text-align: left; width: 100%; border: 2px solid transparent; }
    .sp-catalog-item.unassigned { background: var(--ds-color-focus, #1e3a5c); border-color: var(--ds-color-focus); color: #ffffff; }
    .sp-catalog-item.assigned { background: var(--ds-bg-field); border-color: var(--ds-border-card); color: var(--ds-text-muted); }
    .sp-catalog-item.selected { background: var(--ds-accent); border-color: var(--ds-accent); color: #ffffff; }
    .sp-catalog-item:hover { opacity: 0.85; }
    .sp-catalog-icon { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border-radius: 50%; font-size: 0.6rem; font-weight: 700; flex-shrink: 0; }
    .sp-catalog-item.unassigned .sp-catalog-icon { background: #ffffff; color: var(--ds-color-focus, #1e3a5c); }
    .sp-catalog-item.assigned .sp-catalog-icon { background: var(--ds-bg-card); color: var(--ds-text-muted); border: 1px solid var(--ds-border-card); }
    .sp-catalog-item.selected .sp-catalog-icon { background: rgba(255,255,255,0.3); color: #ffffff; }
    .sp-catalog-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
    .sp-catalog-name { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; line-height: 1.3; }
    .sp-catalog-width { font-size: 0.6rem; color: inherit; opacity: 0.7; line-height: 1.2; }
    .sp-catalog-note { font-size: 0.6875rem; color: var(--ds-text-muted); }

    .sp-btn { padding: 0.5rem 1rem; border-radius: var(--ds-radius-control); font-size: 0.8125rem; font-weight: 600; border: none; cursor: pointer; transition: all var(--ds-transition); }
    .sp-btn-primary { background: var(--ds-accent); color: white; }
    .sp-btn-primary:hover { opacity: 0.9; }
    .sp-btn-ghost { background: transparent; color: var(--ds-text-muted); border: 1px solid var(--ds-border-card); }
    .sp-btn-ghost:hover { background: var(--ds-bg-field); }

    .sp-muted { font-size: 0.875rem; color: var(--ds-text-muted); text-align: center; padding: 2rem 0; }

    .sp-pages { display: flex; flex-direction: column; gap: 1rem; }
    .sp-page-card { border: 1px solid var(--ds-border-card); border-radius: var(--ds-radius-card); padding: 0.75rem; background: var(--ds-bg-field); transition: box-shadow var(--ds-transition); }
    .sp-page-card.target-highlight { box-shadow: 0 0 0 2px var(--ds-accent); }
    .sp-page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem; gap: 0.5rem; }
    .sp-page-label-input { flex: 1; font-size: 0.8125rem; padding: 0.25rem 0.5rem; border: 1px solid var(--ds-border-card); border-radius: 4px; background: var(--ds-bg-card); color: var(--ds-text-card); outline: none; font-weight: 600; }
    .sp-page-preview { display: flex; flex-direction: column; gap: 0.375rem; border: 2px dashed var(--ds-border-card); border-radius: 8px; padding: 0.75rem; background: var(--ds-bg-card); margin-top: 0.5rem; }
    .sp-page-nav { display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.5rem 0; font-size: 0.75rem; color: var(--ds-text-muted); }
    .sp-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ds-border-card); }
    .sp-dot.active { background: var(--ds-accent); width: 20px; border-radius: 3px; }
    `,
  ],
})
export class DsDashboardDesignerSidebox {
  readonly service = inject(DashboardLayoutService);

  readonly dashboardId = input('buyer-property-dashboard');
  readonly platform = signal<'desktop' | 'mobile'>('desktop');
  readonly selectedSections = signal<Set<string>>(new Set());

  readonly rows = computed(() => {
    const id = this.dashboardId();
    return id ? this.service.getDesktopRows(id) : [];
  });

  readonly pages = computed(() => {
    const id = this.dashboardId();
    return id ? this.service.getMobilePages(id) : [];
  });

  readonly catalog = computed(() => {
    const id = this.dashboardId();
    return id ? this.service.getSectionCatalog(id) : {};
  });

  readonly catalogEntries = computed(() => {
    const id = this.dashboardId();
    if (!id) return [];
    const cat = this.service.getSectionCatalog(id);
    const assigned = this.service.getAssignedSections(id);
    return Object.entries(cat).map(([sectionId, info]) => ({
      id: sectionId,
      label: info.label,
      assigned: assigned.has(sectionId),
      minWidth: info.defaultWidth === 'flex-1' ? 'Full width' : this.widthLabel(info.defaultWidth),
    }));
  });

  readonly hasLayoutSelection = computed(() => {
    const sel = this.selectedSections();
    const id = this.dashboardId();
    if (!id || sel.size === 0) return false;
    const assigned = this.service.getAssignedSections(id);
    for (const s of sel) {
      if (assigned.has(s)) return true;
    }
    return false;
  });

  readonly canMoveUp = computed(() => {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return false;
    for (const sectionId of sel) {
      const pos = this.findSectionPosition(sectionId);
      if (pos && pos.index > 0) return true;
    }
    return false;
  });

  readonly canMoveDown = computed(() => {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return false;
    for (const sectionId of sel) {
      const pos = this.findSectionPosition(sectionId);
      if (pos && pos.index < pos.col.sections.length - 1) return true;
    }
    return false;
  });

  private findSectionPosition(sectionId: string): { rowId: string; colId: string; col: { sections: string[] }; index: number } | null {
    const id = this.dashboardId();
    if (!id) return null;
    for (const row of this.service.getDesktopRows(id)) {
      for (const col of row.cols) {
        const idx = col.sections.indexOf(sectionId);
        if (idx >= 0) return { rowId: row.id, colId: col.id, col, index: idx };
      }
    }
    return null;
  }

  private widthLabel(w: string): string {
    const map: Record<string, string> = {
      'w-64': '256px',
      'w-80': '320px',
      'w-96': '384px',
      'col-span-3': '3 cols',
      'col-span-4': '4 cols',
      'col-span-5': '5 cols',
      'col-span-8': '8 cols',
      'col-span-12': 'Full width',
    };
    return map[w] ?? w;
  }

  isSelected(sectionId: string): boolean {
    return this.selectedSections().has(sectionId);
  }

  toggleSelection(sectionId: string): void {
    this.selectedSections.update(set => {
      const next = new Set(set);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  }

  clearSelection(): void {
    this.selectedSections.set(new Set());
  }

  // ─── Target tap: place all selected sections ─────────────────

  onTargetTap(rowId: string, colId: string): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    for (const sectionId of sel) {
      const pos = this.findSectionPosition(sectionId);
      if (pos) {
        if (pos.rowId !== rowId || pos.colId !== colId) {
          this.service.moveDesktopSection(id, sectionId, pos.rowId, pos.colId, rowId, colId);
        }
      } else {
        this.service.assignSection(id, rowId, colId, sectionId);
      }
    }
    this.clearSelection();
  }

  onMobilePageTap(pageId: string): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    for (const sectionId of sel) {
      const pos = this.findSectionPosition(sectionId);
      if (pos) {
        this.service.removeDesktopSectionFromCol(id, pos.rowId, pos.colId, sectionId);
        this.service.assignSectionToPage(id, pageId, sectionId);
      } else if (!this.pages().find(p => p.id === pageId)?.sections.includes(sectionId)) {
        this.service.assignSectionToPage(id, pageId, sectionId);
      }
    }
    this.clearSelection();
  }

  // ─── Move selected sections up/down ─────────────────────────

  moveSelected(direction: -1 | 1): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    const ids = [...sel];
    const sorted = direction === 1
      ? ids.sort((a, b) => (this.findSectionPosition(b)?.index ?? 0) - (this.findSectionPosition(a)?.index ?? 0))
      : ids.sort((a, b) => (this.findSectionPosition(a)?.index ?? 0) - (this.findSectionPosition(b)?.index ?? 0));
    for (const sectionId of sorted) {
      const pos = this.findSectionPosition(sectionId);
      if (!pos) continue;
      const toIdx = pos.index + direction;
      if (toIdx < 0 || toIdx >= pos.col.sections.length) continue;
      this.service.reorderInCol(id, pos.rowId, pos.colId, pos.index, toIdx);
    }
  }

  // ─── Remove selected sections ───────────────────────────────

  removeSelected(): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    for (const sectionId of sel) {
      this.service.unassignSection(id, sectionId);
    }
    this.clearSelection();
  }

  removeSingle(sectionId: string): void {
    const id = this.dashboardId();
    if (!id) return;
    this.service.unassignSection(id, sectionId);
    this.selectedSections.update(set => {
      const next = new Set(set);
      next.delete(sectionId);
      return next;
    });
  }

  removeSingleFromPage(pageId: string, sectionId: string): void {
    const id = this.dashboardId();
    if (!id) return;
    this.service.removeSectionFromPage(id, pageId, sectionId);
    this.selectedSections.update(set => {
      const next = new Set(set);
      next.delete(sectionId);
      return next;
    });
  }

  selectedCountInRow(rowId: string): number {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return 0;
    const row = this.service.getDesktopRows(id).find(r => r.id === rowId);
    if (!row) return 0;
    let count = 0;
    for (const col of row.cols) {
      for (const s of col.sections) {
        if (sel.has(s)) count++;
      }
    }
    return count;
  }

  selectedCountInPage(pageId: string): number {
    const sel = this.selectedSections();
    if (sel.size === 0) return 0;
    const page = this.pages().find(p => p.id === pageId);
    if (!page) return 0;
    let count = 0;
    for (const s of page.sections) {
      if (sel.has(s)) count++;
    }
    return count;
  }

  moveSelectedInRow(rowId: string, direction: -1 | 1): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    const row = this.service.getDesktopRows(id).find(r => r.id === rowId);
    if (!row) return;
    const sectionsInRow: { sectionId: string; colId: string; index: number }[] = [];
    for (const col of row.cols) {
      for (const s of col.sections) {
        if (sel.has(s)) {
          sectionsInRow.push({ sectionId: s, colId: col.id, index: col.sections.indexOf(s) });
        }
      }
    }
    sectionsInRow.sort((a, b) => direction === 1 ? b.index - a.index : a.index - b.index);
    for (const item of sectionsInRow) {
      const col = row.cols.find(c => c.id === item.colId);
      if (!col) continue;
      const currentIdx = col.sections.indexOf(item.sectionId);
      if (currentIdx < 0) continue;
      const toIdx = currentIdx + direction;
      if (toIdx < 0 || toIdx >= col.sections.length) continue;
      this.service.reorderInCol(id, rowId, item.colId, currentIdx, toIdx);
    }
  }

  removeSelectedInRow(rowId: string): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    for (const sectionId of sel) {
      const row = this.service.getDesktopRows(id).find(r => r.id === rowId);
      if (!row) continue;
      for (const col of row.cols) {
        if (col.sections.includes(sectionId)) {
          this.service.unassignSection(id, sectionId);
        }
      }
    }
    this.clearSelection();
  }

  removeSelectedInPage(pageId: string): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    const page = this.pages().find(p => p.id === pageId);
    if (!page) return;
    for (const sectionId of sel) {
      if (page.sections.includes(sectionId)) {
        this.service.removeSectionFromPage(id, pageId, sectionId);
      }
    }
    this.clearSelection();
  }

  moveSelectedInPage(pageId: string, direction: -1 | 1): void {
    const id = this.dashboardId();
    const sel = this.selectedSections();
    if (!id || sel.size === 0) return;
    const page = this.pages().find(p => p.id === pageId);
    if (!page) return;
    const items = [...sel].filter(s => page.sections.includes(s));
    const sections = [...page.sections];
    const sorted = direction === 1
      ? items.sort((a, b) => sections.indexOf(b) - sections.indexOf(a))
      : items.sort((a, b) => sections.indexOf(a) - sections.indexOf(b));
    for (const sectionId of sorted) {
      const currentIdx = sections.indexOf(sectionId);
      if (currentIdx < 0) continue;
      const toIdx = Math.max(0, Math.min(sections.length - 1, currentIdx + direction));
      if (toIdx === currentIdx) continue;
      sections.splice(currentIdx, 1);
      sections.splice(toIdx, 0, sectionId);
    }
    this.service.reorderPageSections(id, pageId, sections);
  }

  // ─── Row reorder ─────────────────────────────────────────────

  moveRow(fromIndex: number, direction: -1 | 1): void {
    const id = this.dashboardId();
    if (!id) return;
    const toIndex = fromIndex + direction;
    if (toIndex < 0 || toIndex >= this.rows().length) return;
    this.service.reorderRows(id, fromIndex, toIndex);
  }

  // ─── Page reorder ────────────────────────────────────────────

  movePage(fromIndex: number, direction: -1 | 1): void {
    const id = this.dashboardId();
    if (!id) return;
    const toIndex = fromIndex + direction;
    if (toIndex < 0 || toIndex >= this.pages().length) return;
    this.service.reorderPages(id, fromIndex, toIndex);
  }

  // ─── Layout operations ───────────────────────────────────────

  addRow(): void {
    const id = this.dashboardId();
    if (id) this.service.addRow(id);
  }

  removeRow(rowId: string): void {
    const id = this.dashboardId();
    if (id) this.service.removeRow(id, rowId);
  }

  addColumn(rowId: string): void {
    const id = this.dashboardId();
    if (id) this.service.addColumn(id, rowId);
  }

  removeColumn(rowId: string, colId: string): void {
    const id = this.dashboardId();
    if (id) this.service.removeColumn(id, rowId, colId);
  }

  setWidth(rowId: string, colId: string, event: Event): void {
    const id = this.dashboardId();
    const width = (event.target as HTMLSelectElement).value as ColWidth;
    if (id) this.service.setColumnWidth(id, rowId, colId, width);
  }

  addPage(): void {
    const id = this.dashboardId();
    if (id) this.service.addPage(id);
  }

  removePage(pageId: string): void {
    const id = this.dashboardId();
    if (id) this.service.removePage(id, pageId);
  }

  updateLabel(pageId: string, event: Event): void {
    const id = this.dashboardId();
    const label = (event.target as HTMLInputElement).value;
    if (id) this.service.updatePageLabel(id, pageId, label);
  }

  reset(): void {
    const id = this.dashboardId();
    if (id) this.service.resetToDefault(id);
    this.clearSelection();
  }

  save(): void {
    const id = this.dashboardId();
    if (id) this.service.saveToCloud(id);
  }
}