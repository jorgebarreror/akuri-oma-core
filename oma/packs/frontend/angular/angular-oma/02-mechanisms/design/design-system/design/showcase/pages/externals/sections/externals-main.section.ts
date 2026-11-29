import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsAlertComponent } from '../../../../components';

/**
 * ExternalsMainSection — dumb section (OMA sections/).
 * External system states (SAP / Scale / PAC) with honest loading + fallbacks.
 */
@Component({
  selector: '[externals-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsAlertComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="externals" [title]="'SHOWCASE_EXTERNALS.TITLE' | transloco">
      <div class="grid gap-4 rounded-2xl border border-brand-300 bg-white p-6 lg:grid-cols-2 dark:border-brand-800 dark:bg-gray-900">
        <div class="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-6 py-10 dark:border-gray-700 dark:bg-gray-800/50">
          <svg class="animate-spin text-brand-500" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300">Consulting SAP…</p>
          <p class="text-xs text-gray-400">Balances are read live, no cache. This may take a few seconds.</p>
        </div>
        <div class="flex flex-col gap-4">
          <ds-alert tone="warning">
            <p class="text-sm font-semibold text-gray-800 dark:text-white">SAP unavailable</p>
            <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">We could not read your lines. Your movements will be queued and sent once the connection is restored.</p>
          </ds-alert>
          <ds-alert tone="danger">
            <p class="text-sm font-semibold text-gray-800 dark:text-white">Scale is down — scheduling blocked</p>
            <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">No appointments can be created or modified for now. Try again later; existing appointments are safe.</p>
          </ds-alert>
          <ds-alert tone="warning">
            <p class="text-sm font-semibold text-gray-800 dark:text-white">Invoice in quarantine</p>
            <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">The PAC did not respond. We will retry automatically every hour, or you can retry now.</p>
          </ds-alert>
        </div>
      </div>
    </ds-container>
  `,
})
export class ExternalsMainSection {}