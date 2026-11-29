import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsButtonComponent, DsAlertComponent, DsIconComponent } from '../../../../components';

/**
 * ModalsMainSection — dumb section (OMA sections/).
 * Static modal previews (small/medium/wide) as visual reference. A functional
 * ds-modal lives in the design system (behavior component); these are the
 * static surface examples.
 */
@Component({
  selector: '[modals-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsButtonComponent, DsAlertComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="modals" [title]="'SHOWCASE_MODALS.TITLE' | transloco">
      <div class="grid gap-6 lg:grid-cols-2">
        <div class="relative rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-400">Small · confirm</p>
          <div class="mx-auto max-w-sm rounded-2xl bg-white p-5 shadow-theme-lg dark:bg-gray-800">
            <div class="flex items-start gap-3">
              <ds-icon name="alert-triangle" size="lg" class="mt-1 shrink-0 text-warning-500"/>
              <div class="flex-1">
                <p class="text-base font-semibold text-gray-900 dark:text-white">Cancel invoice?</p>
                <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">FAC-2026-0842 will be rejected by the PAC and cannot be reused.</p>
              </div>
            </div>
            <div class="mt-4 flex justify-end gap-2">
              <ds-button variant="secondary" size="md">Keep</ds-button>
              <ds-button variant="danger" size="md">Cancel invoice</ds-button>
            </div>
          </div>
        </div>

        <div class="relative rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-400">Medium · form</p>
          <div class="mx-auto max-w-md rounded-2xl bg-white p-5 shadow-theme-lg dark:bg-gray-800">
            <div class="flex items-center justify-between border-b border-gray-200 pb-3 dark:border-gray-700">
              <p class="text-base font-semibold text-gray-900 dark:text-white">New appointment</p>
              <button class="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
            <div class="flex flex-col gap-3">
              <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Port</label>
              <select class="h-10 w-full rounded-lg border border-brand-300 bg-white px-3 text-sm text-gray-800 focus:border-brand-400 focus:outline-none dark:border-brand-800 dark:bg-gray-800 dark:text-gray-200"><option>CEDIS León</option><option>CEDIS Guadalajara</option></select>
              <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
              <input type="date" class="h-10 w-full rounded-lg border border-brand-300 bg-white px-3 text-sm text-gray-800 focus:border-brand-400 focus:outline-none dark:border-brand-800 dark:bg-gray-800 dark:text-gray-200">
            </div>
            <div class="mt-4 flex justify-end gap-2">
              <ds-button variant="secondary" size="md">Cancel</ds-button>
              <ds-button variant="primary" size="md">Create appointment</ds-button>
            </div>
          </div>
        </div>

        <div class="relative rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-400">Wide · upload + summary</p>
          <div class="mx-auto max-w-xl rounded-2xl bg-white p-5 shadow-theme-lg dark:bg-gray-800">
            <div class="flex items-center justify-between border-b border-gray-200 pb-3 dark:border-gray-700">
              <p class="text-base font-semibold text-gray-900 dark:text-white">Upload CFDI</p>
              <button class="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
            <div class="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-8 text-center hover:border-brand-400 dark:border-gray-700 dark:bg-gray-800/50">
              <svg class="text-brand-600 dark:text-brand-300" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13v8"></path><path d="m8 17 4-4 4 4"></path><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path></svg>
              <p class="text-sm text-gray-600 dark:text-gray-400">Drop XML + PDF or <span class="text-brand-600 underline dark:text-brand-300">browse</span></p>
            </div>
            <ds-alert tone="info" class="mt-3">
              <p class="text-xs">The PDF is optional but speeds up validation.</p>
            </ds-alert>
            <div class="mt-3 flex justify-end gap-2">
              <ds-button variant="secondary" size="md">Cancel</ds-button>
              <ds-button variant="primary" size="md">Upload &amp; validate</ds-button>
            </div>
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class ModalsMainSection {}