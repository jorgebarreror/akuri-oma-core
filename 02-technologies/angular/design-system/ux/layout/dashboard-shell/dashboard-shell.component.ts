import { ChangeDetectionStrategy, Component, computed, inject, input, Type } from '@angular/core';
import { UxDashboardLayoutService } from '../dashboard-layout/dashboard-layout.service';
import { UxSectionOutletComponent } from '../section-outlet/section-outlet.component';
import { UxLayoutCol, UxColWidth } from '../dashboard-layout/dashboard-layout.model';

/** Column width token → CSS grid track. */
const COL_WIDTH: Record<UxColWidth, string> = {
  'flex-1': 'minmax(0, 1fr)',
  'w-64': '256px',
  'w-80': '320px',
  'w-96': '384px',
  'col-span-3': '3fr',
  'col-span-4': '4fr',
  'col-span-5': '5fr',
  'col-span-8': '8fr',
  'col-span-12': '12fr',
};

/**
 * ux-dashboard-shell — dashboard body RENDERER (the missing piece of the
 * customizable layout trio). Reads the injected UxDashboardLayoutService
 * (init'd + mutated by the page/designer) and renders:
 *   desktop → rows/cols grid, each col width mapped from UxColWidth to a CSS
 *             grid track, sections placed via ux-section-outlet;
 *   mobile  → mobile pages (stacked, or only the active one when
 *             mobilePaginated), sections stacked per page.
 * Composes ux-section-outlet + tokens. The consumer owns the section registry
 * (Record<sectionId, Type<Component>>) and provides it via `sections`.
 */
@Component({
  selector: 'ux-dashboard-shell',
  standalone: true,
  imports: [UxSectionOutletComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-dsh' },
  template: `
    @if (layout.platform() === 'desktop') {
      @for (row of desktopRows(); track row.id) {
        <div class="ux-dsh__row" [style.grid-template-columns]="columnsFor(row.cols)">
          @for (col of row.cols; track col.id) {
            <div class="ux-dsh__col">
              @for (sectionId of col.sections; track sectionId) {
                <ux-section-outlet [sectionId]="sectionId" [sections]="sections()"/>
              }
            </div>
          }
        </div>
      } @empty {
        <p class="ux-dsh__empty">{{ emptyLabel() }}</p>
      }
    } @else {
      @for (page of mobilePages(); track page.id; let i = $index) {
        @if (!mobilePaginated() || i === mobilePage()) {
          <section class="ux-dsh__page">
            @if (page.label && showPageLabels()) {
              <h3 class="ux-dsh__page-label">{{ page.label }}</h3>
            }
            @for (sectionId of page.sections; track sectionId) {
              <ux-section-outlet [sectionId]="sectionId" [sections]="sections()"/>
            } @empty {
              <p class="ux-dsh__empty">{{ emptyLabel() }}</p>
            }
          </section>
        }
      }
    }
  `,
  styles: `
    :host { display: block; width: 100%; }
    .ux-dsh { display: flex; flex-direction: column; gap: var(--ds-space-4); width: 100%; }
    .ux-dsh__row { display: grid; gap: var(--ds-space-4); align-items: start; }
    .ux-dsh__col { display: flex; flex-direction: column; gap: var(--ds-space-4); min-width: 0; }
    .ux-dsh__page { display: flex; flex-direction: column; gap: var(--ds-space-4); }
    .ux-dsh__page-label {
      font-size: var(--ds-text-heading-4); font-weight: var(--ds-font-weight-semibold);
      color: var(--ds-text-muted); margin: 0;
    }
    .ux-dsh__empty {
      font-size: var(--ds-text-caption); color: var(--ds-text-muted);
      margin: var(--ds-space-2) 0; padding: var(--ds-space-4);
      border: 1px dashed var(--ds-border-subtle); border-radius: var(--ds-radius-standard);
    }
  `,
})
export class UxDashboardShellComponent {
  protected readonly layout = inject(UxDashboardLayoutService);

  /** Section registry the outlet resolves against: Record<id, Type<Component>>. */
  readonly sections = input.required<Record<string, Type<unknown>>>();
  /** Mobile: render every page stacked (false) or only the active one (true). */
  readonly mobilePaginated = input(false);
  /** Mobile: active page index when mobilePaginated. */
  readonly mobilePage = input(0);
  /** Mobile: render page label headings. */
  readonly showPageLabels = input(true);
  readonly emptyLabel = input('No sections assigned.');

  protected readonly desktopRows = computed(() => this.layout.desktopRows());
  protected readonly mobilePages = computed(() => this.layout.mobilePages());

  protected columnsFor(cols: UxLayoutCol[]): string {
    if (cols.length === 0) return 'minmax(0, 1fr)';
    return cols.map((c) => COL_WIDTH[c.width] ?? 'minmax(0, 1fr)').join(' ');
  }
}