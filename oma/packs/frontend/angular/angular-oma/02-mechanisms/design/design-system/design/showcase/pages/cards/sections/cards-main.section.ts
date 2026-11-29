import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
/**
 * CardsMainSection — dumb section (OMA sections/).
 * Cards and stats (KPI cards with trend, header card, brand callout).
 */
@Component({
  selector: '[cards-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="cards" [title]="'SHOWCASE_CARDS.TITLE' | transloco">
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-2xl border border-brand-300 bg-white p-5 dark:border-brand-800 dark:bg-gray-900">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><path d="M14 2v6h6"></path></svg>
          </div>
          <p class="mt-4 text-sm text-gray-500 dark:text-gray-400">Invoices this month</p>
          <div class="mt-1 flex items-end justify-between">
            <span class="text-2xl font-semibold text-gray-900 dark:text-white">128</span>
            <span class="inline-flex items-center gap-1 rounded-full bg-success-50 px-2 py-0.5 text-xs font-medium text-success-700 dark:bg-success-500/15 dark:text-success-500">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>11.4%
            </span>
          </div>
        </div>
        <div class="rounded-2xl border border-brand-300 bg-white p-5 dark:border-brand-800 dark:bg-gray-900">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          </div>
          <p class="mt-4 text-sm text-gray-500 dark:text-gray-400">Paid this month</p>
          <div class="mt-1 flex items-end justify-between">
            <span class="text-2xl font-semibold text-gray-900 dark:text-white">$1.84M</span>
            <span class="inline-flex items-center gap-1 rounded-full bg-error-50 px-2 py-0.5 text-xs font-medium text-error-700 dark:bg-error-500/15 dark:text-error-500">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></svg>3.2%
            </span>
          </div>
        </div>
        <div class="rounded-2xl border border-brand-300 bg-white p-5 dark:border-brand-800 dark:bg-gray-900">
          <p class="text-base font-medium text-gray-900 dark:text-white">Card with header</p>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Card body with support text for free content.</p>
          <div class="mt-4 border-t border-gray-100 pt-3 dark:border-gray-800">
            <button class="text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-300">View detail →</button>
          </div>
        </div>
        <div class="rounded-2xl bg-brand-800 p-5 text-white">
          <p class="text-sm text-brand-200">Balance due (SAP, live)</p>
          <p class="mt-1 text-2xl font-semibold">$412,908.55</p>
          <p class="mt-3 flex items-center gap-1.5 text-xs text-brand-200"><span class="h-1.5 w-1.5 rounded-full bg-success-400"></span>Updated 12 s ago</p>
        </div>
      </div>
    </ds-container>
  `,
})
export class CardsMainSection {}