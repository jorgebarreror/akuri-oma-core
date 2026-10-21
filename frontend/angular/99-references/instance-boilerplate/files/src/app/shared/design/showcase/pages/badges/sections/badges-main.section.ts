import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsBadgeComponent } from '../../../../components';

/**
 * BadgesMainSection — dumb section (OMA sections/).
 * Demonstrates ds-badge tones (status) + dot variant for users/ports.
 */
@Component({
  selector: '[badges-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="badges" [title]="'SHOWCASE_BADGES.TITLE' | transloco">
      <div class="flex flex-col gap-5 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Invoice</p>
          <div class="flex flex-wrap gap-2">
            <ds-badge tone="success">Validated</ds-badge>
            <ds-badge tone="warning">Pending</ds-badge>
            <ds-badge tone="sand">Quarantine</ds-badge>
            <ds-badge tone="danger">Rejected</ds-badge>
            <ds-badge tone="brand">Paid</ds-badge>
            <ds-badge tone="neutral">Canceled</ds-badge>
          </div>
        </div>
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">CEDIS appointment</p>
          <div class="flex flex-wrap gap-2">
            <ds-badge tone="info">Scheduled</ds-badge>
            <ds-badge tone="brand">At gate</ds-badge>
            <ds-badge tone="success">Received</ds-badge>
            <ds-badge tone="danger">No-show</ds-badge>
          </div>
        </div>
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">With status dot · users and ports</p>
          <div class="flex flex-wrap gap-2">
            <ds-badge variant="dot" tone="neutral" dotTone="success"><span class="text-gray-700 dark:text-gray-300">Active</span></ds-badge>
            <ds-badge variant="dot" tone="neutral" dotTone="warning"><span class="text-gray-700 dark:text-gray-300">Degraded</span></ds-badge>
            <ds-badge variant="dot" tone="neutral" dotTone="danger"><span class="text-gray-700 dark:text-gray-300">Down</span></ds-badge>
            <ds-badge variant="dot" tone="neutral" dotTone="neutral"><span class="text-gray-500">Locked</span></ds-badge>
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class BadgesMainSection {}