import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsButtonComponent, DsEmptyStateComponent } from '../../../../components';

/**
 * EmptyMainSection — dumb section (OMA sections/).
 * Empty states (no invoices, no ports) + skeleton loading pattern.
 */
@Component({
  selector: '[empty-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsButtonComponent, DsEmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="empty" [title]="'SHOWCASE_EMPTY.TITLE' | transloco">
      <div class="grid gap-6 lg:grid-cols-2">
        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">No invoices</p>
          <ds-empty-state title="No invoices match" body="No invoices matched those filters. Try a different month or status.">
            <div icon>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 7h8"></path><path d="M13 12h8"></path><path d="M13 17h8"></path></svg>
            </div>
            <ds-button variant="secondary" size="md">Clear filters</ds-button>
          </ds-empty-state>
        </div>
        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">No ports</p>
          <ds-empty-state title="No ports available" body="There are no ports configured for this user yet.">
            <div icon>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 9a5 5 0 0 1 0 10"></path><path d="M19 19a5 5 0 0 1 0-10"></path><path d="M17 14.5h6.5a2 2 0 0 1 2 6.5a2 2 0 0 1 0-5"></path></svg>
            </div>
            <ds-button variant="primary" size="md">Request access</ds-button>
          </ds-empty-state>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Skeleton · loading</p>
          <div class="flex flex-col gap-3">
            <div class="h-4 w-1/3 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            <div class="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            <div class="h-4 w-5/6 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            <div class="h-4 w-2/3 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Skeleton · table</p>
          <div class="flex flex-col gap-2">
            <div class="flex gap-3">
              <div class="h-8 w-8 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700"></div>
              <div class="h-4 flex-1 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>
            <div class="flex gap-3">
              <div class="h-8 w-8 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700"></div>
              <div class="h-4 flex-1 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>
            <div class="flex gap-3">
              <div class="h-8 w-8 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700"></div>
              <div class="h-4 flex-1 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class EmptyMainSection {}