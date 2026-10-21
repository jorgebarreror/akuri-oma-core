import { Component, input, ChangeDetectionStrategy } from '@angular/core';

export type StatusBadgeVariant = 'info' | 'success' | 'warning' | 'danger' | 'neutral';
export type StatusBadgeStyle = 'pill' | 'rounded';

/**
 * DsStatusBadge — Colored status indicator used across every page.
 *
 * Usage:
 *   <ds-status-badge label="IN_PROGRESS" variant="info" />
 *   <ds-status-badge label="PURCHASE" variant="info" style="rounded" />
 */
@Component({
  selector: 'ds-status-badge',
  standalone: true,
  host: { style: 'display: inline-flex;' },
  template: `
    <span
      class="ds-sb"
      [class.ds-sb--pill]="badgeStyle() === 'pill'"
      [class.ds-sb--rounded]="badgeStyle() === 'rounded'"
      [class.ds-sb--info]="variant() === 'info'"
      [class.ds-sb--success]="variant() === 'success'"
      [class.ds-sb--warning]="variant() === 'warning'"
      [class.ds-sb--danger]="variant() === 'danger'"
      [class.ds-sb--neutral]="variant() === 'neutral'"
      [attr.data-field]="field()"
    >{{ label() }}</span>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .ds-sb {
      display: inline-flex; align-items: center;
      font-size: 0.6875rem; font-weight: 600; line-height: 1;
      white-space: nowrap; user-select: none;
      padding: 0.125rem 0.5rem;
    }
    .ds-sb--pill    { border-radius: 9999px; }
    .ds-sb--rounded { border-radius: 0.375rem; padding: 0.25rem 0.625rem; }

    .ds-sb--info    { background: #dbeafe; color: #1e40af; }
    .ds-sb--success { background: #dcfce7; color: #166534; }
    .ds-sb--warning { background: #fef3c7; color: #92400e; }
    .ds-sb--danger  { background: #fee2e2; color: #991b1b; }
    .ds-sb--neutral { background: #f1f5f9; color: #475569; }
  `
})
export class DsStatusBadgeComponent {
  readonly label = input.required<string>();
  readonly variant = input<StatusBadgeVariant>('neutral');
  readonly badgeStyle = input<StatusBadgeStyle>('pill');
  readonly field = input('status_badge');
}