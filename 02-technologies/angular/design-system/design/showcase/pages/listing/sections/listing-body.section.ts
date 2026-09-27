import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsTableComponent, DsPaginationComponent } from '../../../../components';
import { UxKpiGridComponent } from '@shared/ux';
import { ListingStateService } from '../business/state/listing.state.service';

/**
 * ListingBodySection — page-type body (listing):
 * KPI row (4 KPIs) + data list (ds-table) + paginator (ds-pagination).
 * The filter bar in the header drives this section through ListingStateService.
 */
@Component({
  selector: '[listing-body]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsTableComponent, DsPaginationComponent, UxKpiGridComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="kpi-row" [title]="'LISTING.SECTION_KPIS' | transloco">
      <ux-kpi-grid [items]="state.kpis"/>
    </ds-container>

    <ds-container kind="section" name="list" [title]="'LISTING.SECTION_LIST' | transloco">
      <ds-table [columns]="state.columns" [rows]="state.pagedRows()" [rowsTrack]="'folio'"/>
      <div class="listing-body__footer">
        <p class="listing-body__count">
          {{ 'LISTING.SHOWING' | transloco }} <strong>{{ state.resultLabel().start }}–{{ state.resultLabel().end }}</strong>
          {{ 'LISTING.OF' | transloco }} <strong>{{ state.resultLabel().total }}</strong>
        </p>
        <ds-pagination [page]="state.page()" [total]="state.totalPages()" size="md"
                       (pageChange)="state.setPage($event)"/>
      </div>
    </ds-container>
  `,
  styles: `
    .listing-body__footer {
      display: flex; align-items: center; justify-content: space-between;
      gap: var(--ds-space-4); margin-top: var(--ds-space-3);
      border-top: 1px solid var(--ds-border-default); padding-top: var(--ds-space-3);
    }
    .listing-body__count { font-size: var(--ds-text-small); color: var(--ds-text-muted); margin: 0; }
  `,
})
export class ListingBodySection {
  protected readonly state = inject(ListingStateService);
}