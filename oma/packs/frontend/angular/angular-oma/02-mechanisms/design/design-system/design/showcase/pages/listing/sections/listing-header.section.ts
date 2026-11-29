import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {
  UxHeaderComponent,
  UxPageTitleComponent,
  UxListActionsComponent,
  UxFilterBarComponent,
  UxFilterOption,
} from '@shared/ux';
import { DsNotificationService } from '@shared/design/system';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { ListingStateService } from '../business/state/listing.state.service';

/**
 * ListingHeaderSection — page-type header (listing):
 * ux-header structure, 3 rows:
 *   1. page title (grow) + list actions (end)
 *   2. filter bar (search + status) affecting the list
 *   3. notification banner section
 */
@Component({
  selector: '[listing-header]',
  standalone: true,
  imports: [TranslocoPipe, UxHeaderComponent, UxPageTitleComponent, UxListActionsComponent, UxFilterBarComponent, ShowcasePageNotificationSection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ux-header [sticky]="true">
      <div class="ux-h__row">
        <div class="ux-h__section ux-h__section--grow">
          <ux-page-title [title]="'LISTING.TITLE' | transloco"
                         [subtitle]="'LISTING.SUBTITLE' | transloco"
                         [showBack]="true" [backLabel]="'LISTING.BACK' | transloco"/>
        </div>
        <div class="ux-h__section ux-h__section--end">
          <ux-list-actions [newLabel]="'LISTING.ACTION_NEW' | transloco"
                           [refreshLabel]="'LISTING.ACTION_REFRESH' | transloco"
                           [exportLabel]="'LISTING.ACTION_EXPORT' | transloco"
                           (newItem)="onNew()" (refresh)="onRefresh()" (exportData)="onExport()"/>
        </div>
      </div>

      <div class="ux-h__row">
        <div class="ux-h__section ux-h__section--grow">
          <div class="ux-h__subsection">
            <ux-filter-bar [(search)]="state.search"
                           [(activeFilters)]="state.activeFilters"
                           [total]="state.filteredRows().length"
                           [placeholder]="'LISTING.SEARCH_PLACEHOLDER' | transloco"
                           [filters]="filters()"/>
          </div>
        </div>
      </div>

      <div class="ux-h__row">
        <div class="ux-h__section ux-h__section--grow">
          <div showcase-page-notification></div>
        </div>
      </div>
    </ux-header>
  `,
})
export class ListingHeaderSection {
  protected readonly state = inject(ListingStateService);
  private readonly notifSvc = inject(DsNotificationService);
  private readonly transloco = inject(TranslocoService);

  protected filters(): UxFilterOption[] {
    const t = (key: string) => this.transloco.translate(`LISTING.${key}`);
    return [
      {
        label: t('FILTER_STATUS'),
        value: 'status',
        options: [
          { label: t('STATUS_ACTIVE'), value: 'Active' },
          { label: t('STATUS_PENDING'), value: 'Pending' },
          { label: t('STATUS_SOLD'), value: 'Sold' },
        ],
      },
    ];
  }

  protected onNew(): void {
    this.notifSvc.notify('info', this.transloco.translate('LISTING.NOTIF_NEW'));
  }

  protected onRefresh(): void {
    this.notifSvc.notify('info', this.transloco.translate('LISTING.NOTIF_REFRESH'));
  }

  protected onExport(): void {
    this.notifSvc.notify('info', this.transloco.translate('LISTING.NOTIF_EXPORT'));
  }
}