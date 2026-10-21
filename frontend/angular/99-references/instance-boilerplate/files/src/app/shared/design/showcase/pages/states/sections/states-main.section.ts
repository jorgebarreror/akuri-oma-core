import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import {
  DsBadgeComponent,
  DsButtonComponent,
  DsEmptyStateComponent,
  DsAlertComponent,
  DsFormFieldComponent,
} from '../../../../components';
import { StatesStateService } from '../business/state/states.state.service';

/**
 * StatesMainSection — dumb section (OMA sections/).
 * Demonstrates the 17 operational states of spec §13 on real ds-* components:
 * default, hover, focus, active, selected, disabled, loading/skeleton, empty,
 * partial data, success, warning, error+recovery, permission restricted, locked,
 * awaiting, blocked/overdue, offline. No speculative components — only existing
 * ds-* primitives + badge operational tones (R3).
 */
@Component({
  selector: '[states-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsBadgeComponent, DsButtonComponent, DsEmptyStateComponent, DsAlertComponent, DsFormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="system-states" [title]="'SHOWCASE_STATES.TITLE' | transloco">
      <!-- Interaction states -->
      <div class="mb-3 grid gap-6 lg:grid-cols-3">
        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Default · Hover · Active</p>
          <div class="flex flex-wrap items-center gap-3">
            <ds-button variant="primary" [loading]="false">Click me</ds-button>
            <ds-button variant="primary" [disabled]="false">Hover lifts</ds-button>
            <ds-button variant="brand-outline">Press me</ds-button>
          </div>
          <p class="mt-3 text-xs text-gray-500">Default (rest), hover (elevation + shadow), active/pressed (no translate). Focus visible via Tab — foco teclado en cada control.</p>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Selected · Disabled</p>
          <div class="flex flex-wrap items-center gap-3">
            <button ds-button variant="secondary" size="sm"
                    [class.ds-button--active]="state.toggled()"
                    (click)="state.toggled.update(v => !v)">Selected: {{ state.toggled() ? 'on' : 'off' }}</button>
            <ds-button variant="primary" [disabled]="true">Disabled</ds-button>
          </div>
          <p class="mt-3 text-xs text-gray-500">Toggle = active/selected state. Disabled: flat, not-allowed, aria-disabled.</p>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Loading · Skeleton</p>
          <div class="flex flex-wrap items-center gap-3">
            <ds-button variant="primary" [loading]="state.loading()"
                       (click)="state.simulateFetch()">Load data</ds-button>
          </div>
          <div class="mt-4 flex flex-col gap-2">
            <div class="h-3 w-1/3 animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
            <div class="h-3 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>
          <p class="mt-3 text-xs text-gray-500">Loading = spinner + aria-busy + blocked. Skeleton = mirage of content (ux-skeleton pattern).</p>
        </div>
      </div>

      <!-- Feedback states -->
      <div class="mb-3 grid gap-6 lg:grid-cols-2">
        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Success · Warning · Error + recovery</p>
          <div class="flex flex-col gap-3">
            <ds-alert tone="success">Payee confirmed — the transfer was recorded.</ds-alert>
            <ds-alert tone="warning">Stock below safety threshold for 3 SKUs.</ds-alert>
            <ds-alert tone="danger" [dismissible]="true" (dismissed)="state.toggled.set(false)">Sync failed. Refresh to retry.</ds-alert>
            <div class="flex flex-wrap gap-3 pt-1">
              <ds-badge tone="success">Completed</ds-badge>
              <ds-badge tone="warning">Delayed</ds-badge>
              <ds-badge tone="danger">Failed</ds-badge>
              <ds-button variant="secondary" size="sm" (click)="state.simulateFetch()">Retry (recovery)</ds-button>
            </div>
          </div>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Form field states</p>
          <div class="flex flex-col gap-3">
            <ds-form-field label="Unit price" state="error" message="Value is below the allowed floor."><input class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" value="99.9"/></ds-form-field>
            <ds-form-field label="Quantity" state="warning" message="Running low — reorder suggested."><input class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" value="3"/></ds-form-field>
            <ds-form-field label="Reference" state="success" message="Saved successfully."><input class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" value="INV-2041"/></ds-form-field>
          </div>
        </div>
      </div>

      <!-- Operational states §13 -->
      <div class="grid gap-6 lg:grid-cols-2">
        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Empty · Partial</p>
          <ds-empty-state title="No inspections scheduled" body="There are no inspections for this property yet. Schedule the first one to start the workflow.">
            <div icon>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
            </div>
            <ds-button variant="primary" size="sm">Schedule inspection</ds-button>
          </ds-empty-state>
          <div class="mt-4 flex items-center gap-2">
            <ds-badge tone="info" variant="dot">Partial data</ds-badge>
            <span class="text-xs text-gray-500">2 of 5 documents uploaded — rest pending.</span>
          </div>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Permission · Locked · Awaiting · Blocked · Offline</p>
          <div class="flex flex-wrap gap-2">
            <ds-badge tone="locked">Permission restricted</ds-badge>
            <ds-badge tone="locked" variant="dot">Locked · workflow stage</ds-badge>
            <ds-badge tone="awaiting">Awaiting participant</ds-badge>
            <ds-badge tone="blocked">Blocked · overdue</ds-badge>
            <ds-badge tone="offline">Offline · sync pending</ds-badge>
          </div>
          <ds-empty-state title="Locked by inspection stage" body="This dossier is locked until the inspection report is signed. Contact the workflow owner to advance.">
            <div icon>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            </div>
            <ds-button variant="secondary" size="sm" [disabled]="true">Request unlock</ds-button>
          </ds-empty-state>
        </div>
      </div>
    </ds-container>
  `,
})
export class StatesMainSection {
  protected readonly state = inject(StatesStateService);
}