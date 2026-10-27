import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DsButtonComponent } from '../../../design/components/actions/button/button.component';
import { DsIconComponent } from '../../../design/components/display/icon/icon.component';
import { UxSideBoxComponent } from '../../layout/side-box/side-box.component';
import { UxDashboardLayoutService } from '../../layout/dashboard-layout/dashboard-layout.service';
import { UxColWidth } from '../../layout/dashboard-layout/dashboard-layout.model';

/**
 * ux-dashboard-designer — dashboard layout editor (sidebox).
 * Renders the section catalog + desktop rows/cols + mobile pages from the
 * injected UxDashboardLayoutService. Assign/unassign sections, add/remove/
 * reorder rows/cols/pages, resize columns, reset. Composable over ux-side-box
 * (focus/Esc handled there). Token-driven, ds-icon only.
 */
@Component({
  selector: 'ux-dashboard-designer',
  standalone: true,
  imports: [UxSideBoxComponent, DsButtonComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ux-side-box [open]="layout.isSideboxOpen()" title="Dashboard Designer" [showFooter]="true">
      <ng-container header>
        <p style="font-size: var(--ds-text-caption); color: var(--ds-text-muted);">
          Arrange sections to customize your view
        </p>
      </ng-container>

      <div class="ux-dd__tabs">
        <button type="button" class="ux-dd__tab" [class.ux-dd__tab--active]="platform() === 'desktop'"
                (click)="platform.set('desktop')">Desktop</button>
        <button type="button" class="ux-dd__tab" [class.ux-dd__tab--active]="platform() === 'mobile'"
                (click)="platform.set('mobile')">Mobile</button>
      </div>

      @if (platform() === 'desktop') {
        <div class="ux-dd__section-label">Section Catalog</div>
        <div class="ux-dd__catalog">
          @for (section of catalogSections(); track section.id) {
            <button type="button" class="ux-dd__catalog-item"
              [class.ux-dd__catalog-item--assigned]="section.assigned"
              [class.ux-dd__catalog-item--selected]="isSelected(section.id)"
              (click)="toggleSelection(section.id)">
              <ds-icon [name]="section.assigned ? 'eye' : 'eye-off'" size="xs"/>
              <span class="ux-dd__catalog-name">{{ section.label }}</span>
            </button>
          }
        </div>

        <div class="ux-dd__section-label ux-dd__row-label">
          <span>Layout Rows</span>
          <ds-button variant="ghost" size="sm" (click)="layout.addRow()">
            <ds-icon name="plus" size="xs"/><span>Row</span>
          </ds-button>
        </div>

        <div class="ux-dd__rows">
          @for (row of desktopRows(); track row.id; let rowIdx = $index) {
            <div class="ux-dd__row-card">
              <div class="ux-dd__row-tools">
                <ds-button variant="ghost" size="sm" [disabled]="rowIdx === 0" (click)="layout.moveRow(rowIdx, rowIdx - 1)" aria-label="Move row up">
                  <ds-icon name="chevron-up" size="xs"/>
                </ds-button>
                <ds-button variant="ghost" size="sm" [disabled]="rowIdx === desktopRows().length - 1" (click)="layout.moveRow(rowIdx, rowIdx + 1)" aria-label="Move row down">
                  <ds-icon name="chevron-down" size="xs"/>
                </ds-button>
                <span class="ux-dd__row-name">Row {{ rowIdx + 1 }}</span>
                <ds-button variant="ghost" size="sm" (click)="removeRow(row.id)" aria-label="Remove row">
                  <ds-icon name="x" size="xs"/>
                </ds-button>
              </div>
              <div class="ux-dd__cols">
                @for (col of row.cols; track col.id) {
                  <div class="ux-dd__col" [class.ux-dd__col--target]="selectionCount() > 0"
                       (click)="onColTap(row.id, col.id)">
                    <div class="ux-dd__col-tools">
                      <span class="ux-dd__col-width">{{ col.width }}</span>
                      <ds-button variant="ghost" size="sm" (click)="layout.addColumn(row.id)" aria-label="Add column">
                        <ds-icon name="plus" size="xs"/>
                      </ds-button>
                      @if (row.cols.length > 1) {
                        <ds-button variant="ghost" size="sm" (click)="layout.removeColumn(row.id, col.id)" aria-label="Remove column">
                          <ds-icon name="x" size="xs"/>
                        </ds-button>
                      }
                    </div>
                    <select class="ux-dd__width-select" [value]="col.width"
                            (change)="onWidthChange(row.id, col.id, $event)">
                      @for (w of widths; track w) {
                        <option [value]="w">{{ widthLabel(w) }}</option>
                      }
                    </select>
                    <div class="ux-dd__chips">
                      @for (sid of col.sections; track sid; let i = $index) {
                        <div class="ux-dd__chip"
                          [class.ux-dd__chip--selected]="isSelected(sid)"
                          (click)="toggleSelection(sid); $event.stopPropagation()">
                          <span class="ux-dd__chip-label">{{ labelOf(sid) }}</span>
                          <button type="button" class="ux-dd__chip-x"
                            (click)="layout.removeSectionFromCol(row.id, col.id, sid); $event.stopPropagation()"
                            aria-label="Remove section">
                            <ds-icon name="x" size="xs"/>
                          </button>
                        </div>
                      }
                      @if (selectionCount() > 0) {
                        <div class="ux-dd__drop-zone" (click)="onColTap(row.id, col.id)">
                          Tap to place {{ selectionCount() }}
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>
          } @empty {
            <p class="ux-dd__empty">No rows. Add one with <b>+ Row</b>.</p>
          }
        </div>
      } @else {
        <div class="ux-dd__section-label ux-dd__row-label">
          <span>Mobile Screens</span>
          <ds-button variant="ghost" size="sm" (click)="layout.addPage()">
            <ds-icon name="plus" size="xs"/><span>Page</span>
          </ds-button>
        </div>
        <div class="ux-dd__pages">
          @for (page of mobilePages(); track page.id; let pageIdx = $index) {
            <div class="ux-dd__page-card" [class.ux-dd__col--target]="selectionCount() > 0"
                 (click)="onPageTap(page.id)">
              <div class="ux-dd__row-tools">
                <ds-button variant="ghost" size="sm" [disabled]="pageIdx === 0" (click)="layout.movePage(pageIdx, pageIdx - 1)" aria-label="Move page up">
                  <ds-icon name="chevron-up" size="xs"/>
                </ds-button>
                <ds-button variant="ghost" size="sm" [disabled]="pageIdx === mobilePages().length - 1" (click)="layout.movePage(pageIdx, pageIdx + 1)" aria-label="Move page down">
                  <ds-icon name="chevron-down" size="xs"/>
                </ds-button>
                <input class="ux-dd__page-label" [value]="page.label" (click)="$event.stopPropagation()"
                       (change)="onPageLabelChange(page.id, $event)"/>
                <ds-button variant="ghost" size="sm" (click)="layout.removePage(page.id)" aria-label="Remove page">
                  <ds-icon name="x" size="xs"/>
                </ds-button>
              </div>
              <div class="ux-dd__chips">
                @for (sid of page.sections; track sid) {
                  <div class="ux-dd__chip"
                    [class.ux-dd__chip--selected]="isSelected(sid)"
                    (click)="toggleSelection(sid); $event.stopPropagation()">
                    <span class="ux-dd__chip-label">{{ labelOf(sid) }}</span>
                    <button type="button" class="ux-dd__chip-x"
                      (click)="layout.removeSectionFromPage(page.id, sid); $event.stopPropagation()"
                      aria-label="Remove section">
                      <ds-icon name="x" size="xs"/>
                    </button>
                  </div>
                }
                @if (selectionCount() > 0) {
                  <div class="ux-dd__drop-zone" (click)="onPageTap(page.id)">
                    Tap to place {{ selectionCount() }}
                  </div>
                }
              </div>
            </div>
          } @empty {
            <p class="ux-dd__empty">No mobile screens. Add one with <b>+ Page</b>.</p>
          }
        </div>
      }

      <ng-container footer>
        <ds-button variant="secondary" size="sm" (click)="reset()">
          <ds-icon name="refresh-cw" size="xs"/><span>Reset Defaults</span>
        </ds-button>
      </ng-container>
    </ux-side-box>
  `,
  styles: [
    `
    :host { display: contents; }
    .ux-dd__tabs { display: flex; gap: var(--ds-space-1); border-bottom: 1px solid var(--ds-border-divider); }
    .ux-dd__tab {
      padding: var(--ds-space-1) var(--ds-space-3); border: none; cursor: pointer;
      background: transparent; color: var(--ds-text-muted);
      font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-medium);
      border-radius: var(--ds-radius-md) var(--ds-radius-md) 0 0;
    }
    .ux-dd__tab--active { color: var(--ds-color-brand-primary); box-shadow: inset 0 -2px 0 var(--ds-color-brand-primary); }
    .ux-dd__section-label { font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-bold); text-transform: uppercase; letter-spacing: var(--ds-letter-spacing-caps); color: var(--ds-text-muted); margin: var(--ds-space-3) 0 var(--ds-space-1); }
    .ux-dd__row-label { display: flex; align-items: center; justify-content: space-between; gap: var(--ds-space-2); }

    .ux-dd__catalog { display: flex; flex-wrap: wrap; gap: var(--ds-space-1); max-height: var(--ds-size-40); overflow-y: auto; }
    .ux-dd__catalog-item {
      display: inline-flex; align-items: center; gap: var(--ds-space-1);
      padding: var(--ds-space-1) var(--ds-space-2); border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-md); cursor: pointer;
      background: var(--ds-surface-field); color: var(--ds-text-muted);
      font-size: var(--ds-text-caption);
    }
    .ux-dd__catalog-item--assigned { color: var(--ds-color-state-success); }
    .ux-dd__catalog-item--selected { border-color: var(--ds-color-brand-primary); background: var(--ds-surface-hover); }
    .ux-dd__catalog-name { color: var(--ds-text-muted); }

    .ux-dd__rows, .ux-dd__pages { display: flex; flex-direction: column; gap: var(--ds-space-3); }
    .ux-dd__row-card, .ux-dd__page-card {
      border: 1px solid var(--ds-border-default); border-radius: var(--ds-radius-standard);
      background: var(--ds-surface-card); padding: var(--ds-space-2) var(--ds-space-3);
    }
    .ux-dd__row-tools { display: flex; align-items: center; gap: var(--ds-space-1); }
    .ux-dd__row-name { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-dd__cols { display: flex; gap: var(--ds-space-2); flex-wrap: wrap; margin-top: var(--ds-space-2); }
    .ux-dd__col {
      border: 1px dashed var(--ds-border-subtle); border-radius: var(--ds-radius-md);
      padding: var(--ds-space-1) var(--ds-space-2); min-width: var(--ds-size-20);
      flex: 1 1 0%;
    }
    .ux-dd__col--target { border-color: var(--ds-color-brand-primary); background: var(--ds-surface-hover); }
    .ux-dd__col-tools { display: flex; align-items: center; justify-content: space-between; gap: var(--ds-space-1); }
    .ux-dd__col-width { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-dd__width-select {
      width: 100%; padding: var(--ds-space-0-5) var(--ds-space-1);
      border: 1px solid var(--ds-border-input); border-radius: var(--ds-radius-sm);
      background: var(--ds-surface-field); color: var(--ds-surface-field-on);
      font-size: var(--ds-text-caption); margin-top: var(--ds-space-1);
    }
    .ux-dd__chips { display: flex; flex-wrap: wrap; gap: var(--ds-space-1); min-height: var(--ds-size-6); }
    .ux-dd__chip {
      display: inline-flex; align-items: center; gap: var(--ds-space-0-5);
      padding: var(--ds-space-0-5) var(--ds-space-1);
      border-radius: var(--ds-radius-full); cursor: pointer;
      background: var(--ds-surface-muted); color: var(--ds-surface-muted-on);
      font-size: var(--ds-text-caption);
    }
    .ux-dd__chip--selected { border: 1px solid var(--ds-color-brand-primary); }
    .ux-dd__chip-label { font-size: var(--ds-text-caption); }
    .ux-dd__chip-x { display: inline-flex; border: none; background: transparent; cursor: pointer; color: var(--ds-text-muted); padding: 0; }
    .ux-dd__drop-zone {
      padding: var(--ds-space-1) var(--ds-space-2); border: 1px dashed var(--ds-color-brand-primary);
      border-radius: var(--ds-radius-md); color: var(--ds-color-brand-primary);
      font-size: var(--ds-text-caption); cursor: pointer;
    }
    .ux-dd__page-label {
      padding: var(--ds-space-0-5) var(--ds-space-1); border: 1px solid var(--ds-border-input);
      border-radius: var(--ds-radius-sm); background: var(--ds-surface-field);
      color: var(--ds-surface-field-on); font-size: var(--ds-text-small);
    }
    .ux-dd__empty { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: var(--ds-space-2) 0; }
    `,
  ],
})
export class UxDashboardDesignerComponent {
  protected readonly layout = inject(UxDashboardLayoutService);

  protected readonly platform = this.layout.platform;
  protected readonly selection = this.layout.selection;

  protected readonly catalogSections = computed(() => this.layout.catalogSections());
  protected readonly desktopRows = computed(() => this.layout.desktopRows());
  protected readonly mobilePages = computed(() => this.layout.mobilePages());

  protected readonly widths: UxColWidth[] = ['flex-1', 'w-64', 'w-80', 'w-96', 'col-span-3', 'col-span-4', 'col-span-5', 'col-span-8', 'col-span-12'];

  protected widthLabel(w: UxColWidth): string {
    const map: Record<UxColWidth, string> = {
      'flex-1': 'Auto', 'w-64': '256px', 'w-80': '320px', 'w-96': '384px',
      'col-span-3': '3 cols', 'col-span-4': '4 cols', 'col-span-5': '5 cols',
      'col-span-8': '8 cols', 'col-span-12': 'Full width',
    };
    return map[w];
  }

  protected labelOf(sectionId: string): string {
    return this.layout.sectionCatalog()[sectionId]?.label ?? sectionId;
  }

  protected isSelected(sectionId: string): boolean {
    return this.selection().includes(sectionId);
  }

  protected selectionCount(): number {
    return this.selection().length;
  }

  protected toggleSelection(sectionId: string): void {
    this.selection.update((sel) =>
      sel.includes(sectionId) ? sel.filter((s) => s !== sectionId) : [...sel, sectionId],
    );
  }

  protected onColTap(rowId: string, colId: string): void {
    const sel = this.selection();
    if (sel.length === 0) return;
    sel.forEach((sid) => this.layout.assignSection(rowId, colId, sid));
    this.selection.set([]);
  }

  protected onPageTap(pageId: string): void {
    const sel = this.selection();
    if (sel.length === 0) return;
    sel.forEach((sid) => this.layout.assignSectionToPage(pageId, sid));
    this.selection.set([]);
  }

  protected removeRow(rowId: string): void {
    this.layout.removeRow(rowId);
  }

  protected onWidthChange(rowId: string, colId: string, event: Event): void {
    this.layout.setColumnWidth(rowId, colId, (event.target as HTMLSelectElement).value);
  }

  protected onPageLabelChange(pageId: string, event: Event): void {
    this.layout.updatePageLabel(pageId, (event.target as HTMLInputElement).value);
  }

  protected reset(): void {
    this.layout.resetToDefault();
    this.selection.set([]);
  }
}