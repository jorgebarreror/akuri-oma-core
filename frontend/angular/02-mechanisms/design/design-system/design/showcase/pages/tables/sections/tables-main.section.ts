import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsButtonComponent, DsBadgeComponent } from '../../../../components';

/**
 * TablesMainSection — dumb section (OMA sections/).
 * Table with filters, active filter chips, data rows with status badges,
 * and pagination.
 */
@Component({
  selector: '[tables-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsButtonComponent, DsBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="tables" [title]="'SHOWCASE_TABLES.TITLE' | transloco">
      <div class="overflow-hidden rounded-2xl border border-brand-300 bg-white dark:border-brand-800 dark:bg-gray-900">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <div class="relative w-full max-w-xs">
            <svg class="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
            <input type="text" placeholder="Search folio or UUID…" class="h-10 w-full rounded-lg border border-brand-300 bg-white pl-10 pr-4 text-sm placeholder:text-gray-400 focus:border-brand-400 focus:shadow-focus-ring focus:outline-none dark:border-brand-800 dark:bg-gray-800 dark:text-gray-200">
          </div>
          <div class="flex items-center gap-2">
            <ds-button variant="secondary" size="md">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
              Filters <span class="rounded-full bg-brand-500 px-1.5 text-xs font-semibold text-white">2</span>
            </ds-button>
            <ds-button variant="secondary" size="md">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path><path d="M12 15V3"></path></svg>
              Export
            </ds-button>
            <ds-button variant="primary" size="md">Upload invoice</ds-button>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 border-b border-gray-200 px-5 py-3 dark:border-gray-800">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300">Status: Validated <button class="hover:text-brand-900" aria-label="Remove"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></span>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300">August 2026 <button class="hover:text-brand-900" aria-label="Remove"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></span>
          <button class="text-xs font-medium text-gray-500 underline hover:text-gray-700 dark:hover:text-gray-300">Clear all</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full min-w-[720px] text-left">
            <thead>
              <tr class="bg-gray-50 dark:bg-gray-800/50">
                <th class="w-12 px-5 py-3"><input type="checkbox" class="h-4 w-4 accent-brand-500"></th>
                <th class="px-4 py-3 text-xs font-medium uppercase tracking-wide text-gray-500">Folio</th>
                <th class="px-4 py-3 text-xs font-medium uppercase tracking-wide text-gray-500">PO</th>
                <th class="px-4 py-3 text-xs font-medium uppercase tracking-wide text-gray-500">Date</th>
                <th class="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">Amount</th>
                <th class="px-4 py-3 text-xs font-medium uppercase tracking-wide text-gray-500">Status</th>
                <th class="px-4 py-3 text-xs font-medium uppercase tracking-wide text-gray-500"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
              <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td class="px-5 py-3.5"><input type="checkbox" class="h-4 w-4 accent-brand-500"></td>
                <td class="px-4 py-3.5 text-sm font-medium text-gray-800 dark:text-gray-200">FAC-2026-0842</td>
                <td class="px-4 py-3.5 text-sm text-gray-500">PO-2201</td>
                <td class="px-4 py-3.5 text-sm text-gray-500">Aug 28, 2026</td>
                <td class="px-4 py-3.5 text-right text-sm text-gray-800 tabular-nums dark:text-gray-200">$18,420.00</td>
                <td class="px-4 py-3.5"><ds-badge tone="success">Validated</ds-badge></td>
                <td class="px-4 py-3.5 text-right">
                  <button class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800" aria-label="Actions"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                </td>
              </tr>
              <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td class="px-5 py-3.5"><input type="checkbox" class="h-4 w-4 accent-brand-500"></td>
                <td class="px-4 py-3.5 text-sm font-medium text-gray-800 dark:text-gray-200">FAC-2026-0841</td>
                <td class="px-4 py-3.5 text-sm text-gray-500">PO-2198</td>
                <td class="px-4 py-3.5 text-sm text-gray-500">Aug 27, 2026</td>
                <td class="px-4 py-3.5 text-right text-sm text-gray-800 tabular-nums dark:text-gray-200">$9,310.50</td>
                <td class="px-4 py-3.5"><ds-badge tone="warning">Pending</ds-badge></td>
                <td class="px-4 py-3.5 text-right">
                  <button class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800" aria-label="Actions"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <p class="text-sm text-gray-500">Showing <span class="font-medium text-gray-700 dark:text-gray-300">1–2</span> of <span class="font-medium text-gray-700 dark:text-gray-300">128</span></p>
          <div class="flex items-center gap-1">
            <button class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800" aria-label="Previous"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg></button>
            <button class="h-9 w-9 rounded-lg bg-brand-500 text-sm font-medium text-white">1</button>
            <button class="h-9 w-9 rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">2</button>
            <button class="h-9 w-9 rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">3</button>
            <span class="px-1 text-sm text-gray-400">…</span>
            <button class="h-9 w-9 rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">26</button>
            <button class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800" aria-label="Next"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg></button>
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class TablesMainSection {}