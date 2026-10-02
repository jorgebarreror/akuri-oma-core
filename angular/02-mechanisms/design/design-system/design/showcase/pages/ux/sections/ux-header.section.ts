import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import {
  UxHeaderComponent,
  UxPageTitleComponent,
  UxCrudActionsComponent,
  UxDashboardActionsComponent,
  UxListActionsComponent,
  UxToggleComponent,
  UxFilterBarComponent,
  UxFilterOption,
} from '@shared/ux';

/**
 * UxHeaderSection — showcase of composable page structure (D-UX-3).
 * Each demo group lives in its own framed ds-section:
 *   1. Composable header — rows / sections / subsections separated from content.
 *   2. Page actions — CRUD (view/create) + list action groups.
 */
@Component({
  selector: '[ux-header-section]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, UxHeaderComponent, UxPageTitleComponent, UxCrudActionsComponent, UxDashboardActionsComponent, UxListActionsComponent, UxToggleComponent, UxFilterBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="ux-header" [title]="'SHOWCASE_UX.HEADER_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="ux-showcase-note">{{ 'SHOWCASE_UX.HEADER_SUBTITLE' | transloco }}</p>

        <ux-header>
          <div class="ux-h__row">
            <div class="ux-h__section ux-h__section--grow">
              <ux-page-title [title]="'SHOWCASE_UX.PAGE_TITLE_TITLE' | transloco"
                             [subtitle]="'SHOWCASE_UX.PAGE_TITLE_SUBTITLE' | transloco"/>
            </div>
            <div class="ux-h__section ux-h__section--end">
              <ux-dashboard-actions [refreshLabel]="'SHOWCASE_UX.ACTION_REFRESH' | transloco"
                                    [exportLabel]="'SHOWCASE_UX.ACTION_EXPORT' | transloco"/>
            </div>
          </div>
          <div class="ux-h__row">
            <div class="ux-h__section ux-h__section--grow">
              <div class="ux-h__subsection">
                <ux-filter-bar [filters]="filters()" [total]="42"/>
              </div>
            </div>
            <div class="ux-h__section ux-h__section--end">
              <ux-toggle [checked]="true"/>
            </div>
          </div>
        </ux-header>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-actions" [title]="'SHOWCASE_UX.ACTIONS_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="ux-showcase-grid">
          <div class="ux-showcase-box">
            <p class="ux-showcase-label">{{ 'SHOWCASE_UX.CRUD_TITLE' | transloco }} — view</p>
            <ux-crud-actions mode="view" [modeLabel]="'SHOWCASE_UX.ACTION_VIEW' | transloco"
                             [editLabel]="'SHOWCASE_UX.ACTION_EDIT' | transloco"
                             [exportLabel]="'SHOWCASE_UX.ACTION_EXPORT' | transloco"/>
          </div>
          <div class="ux-showcase-box">
            <p class="ux-showcase-label">{{ 'SHOWCASE_UX.CRUD_TITLE' | transloco }} — create</p>
            <ux-crud-actions mode="create" [modeLabel]="'SHOWCASE_UX.ACTION_NEW' | transloco"
                             [createLabel]="'SHOWCASE_UX.ACTION_CREATE' | transloco"
                             [cancelLabel]="'SHOWCASE_UX.ACTION_CANCEL' | transloco"/>
          </div>
          <div class="ux-showcase-box">
            <p class="ux-showcase-label">{{ 'SHOWCASE_UX.LIST_TITLE' | transloco }}</p>
            <ux-list-actions [newLabel]="'SHOWCASE_UX.ACTION_NEW' | transloco"
                             [refreshLabel]="'SHOWCASE_UX.ACTION_REFRESH' | transloco"
                             [exportLabel]="'SHOWCASE_UX.ACTION_EXPORT' | transloco"/>
          </div>
        </div>
      </div>
    </ds-container>
  `,
  styles: [
    `
    .ux-showcase-note { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0 0 var(--ds-space-4); }
    .ux-showcase-grid { display: grid; gap: var(--ds-space-4); grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); }
    .ux-showcase-box {
      border: 1px solid var(--ds-border-subtle); border-radius: var(--ds-radius-standard);
      padding: var(--ds-space-3) var(--ds-space-4); background: var(--ds-surface-card);
    }
    .ux-showcase-label { font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-semibold); text-transform: uppercase; letter-spacing: var(--ds-letter-spacing-caps); color: var(--ds-text-muted); margin: 0 0 var(--ds-space-2); }
    `,
  ],
})
export class UxHeaderSection {
  private readonly transloco = inject(TranslocoService);

  protected filters(): UxFilterOption[] {
    const t = (key: string) => this.transloco.translate(`SHOWCASE_UX.${key}`);
    return [
      {
        label: t('FILTER_STATUS'),
        value: 'status',
        options: [
          { label: t('FILTER_ACTIVE'), value: 'active' },
          { label: t('FILTER_PENDING'), value: 'pending' },
          { label: t('FILTER_SOLD'), value: 'sold' },
        ],
      },
    ];
  }
}