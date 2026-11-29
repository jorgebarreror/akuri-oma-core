import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsAlertComponent } from '../../../../components';

/**
 * AlertsMainSection — dumb section (OMA sections/).
 * Demonstrates ds-alert tones (info/success/warning/danger) + toast pattern.
 */
@Component({
  selector: '[alerts-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsAlertComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="alerts" [title]="'SHOWCASE_ALERTS.TITLE' | transloco">
      <div class="grid gap-4 rounded-2xl border border-brand-300 bg-white p-6 lg:grid-cols-2 dark:border-brand-800 dark:bg-gray-900">
        <ds-alert tone="info">
          <p class="text-sm font-semibold text-gray-800 dark:text-white">New payment addendum version</p>
          <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">From October 1st only addenda 4.0 are accepted.</p>
        </ds-alert>
        <ds-alert tone="success">
          <p class="text-sm font-semibold text-gray-800 dark:text-white">Invoice validated</p>
          <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">F-2039 passed PAC and EFOS validation. Linked to PO 4500018221.</p>
        </ds-alert>
        <ds-alert tone="warning">
          <p class="text-sm font-semibold text-gray-800 dark:text-white">Appointment expiring</p>
          <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">Your September 2nd appointment requires an ASN before 18:00.</p>
        </ds-alert>
        <ds-alert tone="danger">
          <p class="text-sm font-semibold text-gray-800 dark:text-white">Invoice rejected</p>
          <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-400">The issuer appears on the SAT EFOS list. Code ERR-CFDI-07.</p>
        </ds-alert>
        <div class="lg:col-span-2">
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Toast</p>
          <div class="flex max-w-sm items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-theme-lg dark:border-gray-700 dark:bg-gray-800">
            <svg class="mt-0.5 shrink-0 text-success-600" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
            <div class="flex-1"><p class="text-sm font-semibold text-gray-800 dark:text-white">Appointment confirmed</p><p class="text-xs text-gray-500 dark:text-gray-400">CEDIS León · Sep 2 · 10:40</p></div>
            <button class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Close"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class AlertsMainSection {}