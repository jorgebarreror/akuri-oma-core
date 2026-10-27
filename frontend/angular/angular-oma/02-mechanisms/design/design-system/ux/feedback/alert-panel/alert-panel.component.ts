import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DsIconComponent } from '../../../design/components/display/icon/icon.component';

export type UxAlertTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface UxAlertItem {
  id: string;
  tone: UxAlertTone;
  title: string;
  message?: string;
  timestamp?: string;
  icon?: string;
  actionLabel?: string;
  dismissible?: boolean;
}

const TONE_COLOR: Record<UxAlertTone, string> = {
  info: 'var(--ds-color-state-info)',
  success: 'var(--ds-color-state-success)',
  warning: 'var(--ds-color-state-warning)',
  danger: 'var(--ds-color-state-danger)',
  neutral: 'var(--ds-color-state-locked)',
};

const TONE_BG: Record<UxAlertTone, string> = {
  info: 'var(--ds-color-state-info-100)',
  success: 'var(--ds-color-state-success-100)',
  warning: 'var(--ds-color-state-warning-100)',
  danger: 'var(--ds-color-state-danger-100)',
  neutral: 'var(--ds-color-state-locked-100)',
};

const TONE_FG: Record<UxAlertTone, string> = {
  info: 'var(--ds-color-state-info-700)',
  success: 'var(--ds-color-state-success-700)',
  warning: 'var(--ds-color-state-warning-700)',
  danger: 'var(--ds-color-state-danger-700)',
  neutral: 'var(--ds-color-state-locked-700)',
};

/**
 * ux-alert-panel — dashboard attention/severity feed (critical findings,
 * alerts, AI insights). Card header + list of tonal items, each with a left
 * accent bar, ds-icon chip, title + message, timestamp and optional action /
 * dismiss. Replaces the hand-rolled severity panels (invesinspect findings,
 * orderer attention feed, buyer-console ai-insights).
 */
@Component({
  selector: 'ux-alert-panel',
  standalone: true,
  imports: [DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-ap' },
  template: `
    <header class="ux-ap__header">
      <div class="ux-ap__titles">
        <h3 class="ux-ap__title">{{ title() }}</h3>
        @if (subtitle()) { <p class="ux-ap__subtitle">{{ subtitle() }}</p> }
      </div>
      <div class="ux-ap__actions">
        <ng-content select="[header]"/>
      </div>
    </header>
    <div class="ux-ap__list">
      @for (item of items(); track item.id; let last = $last) {
        <div class="ux-ap__row" [class.ux-ap__row--last]="last" [class.ux-ap__row--clickable]="clickable()"
             (click)="onRowClick(item)">
          <span class="ux-ap__accent" [style.background]="toneColor(item)"></span>
          <span class="ux-ap__icon" [style.background]="toneBg(item)" [style.color]="toneFg(item)">
            <ds-icon [name]="item.icon || 'alert-triangle'" size="sm"/>
          </span>
          <div class="ux-ap__main">
            <div class="ux-ap__row-title">{{ item.title }}</div>
            @if (item.message) { <div class="ux-ap__message">{{ item.message }}</div> }
          </div>
          <div class="ux-ap__meta">
            @if (item.timestamp) { <span class="ux-ap__time">{{ item.timestamp }}</span> }
            @if (item.actionLabel) {
              <button type="button" class="ux-ap__action" (click)="onAction(item); $event.stopPropagation()">
                {{ item.actionLabel }}
              </button>
            }
            @if (item.dismissible !== false) {
              <button type="button" class="ux-ap__dismiss" (click)="dismiss.emit(item); $event.stopPropagation()"
                      aria-label="Dismiss {{ item.title }}">
                <ds-icon name="x" size="xs"/>
              </button>
            }
          </div>
        </div>
      } @empty {
        <p class="ux-ap__empty">{{ emptyLabel() }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex; flex-direction: column;
      background: var(--ds-component-card-bg); color: var(--ds-component-card-on);
      border: 1px solid var(--ds-component-card-border);
      border-radius: var(--ds-component-card-radius);
      box-shadow: var(--ds-component-card-shadow);
      font-family: var(--ds-font-sans);
    }
    .ux-ap__header {
      display: flex; align-items: center; justify-content: space-between;
      gap: var(--ds-space-3); padding: var(--ds-space-4) var(--ds-space-5); flex-shrink: 0;
    }
    .ux-ap__titles { min-width: 0; }
    .ux-ap__title { font-size: var(--ds-text-heading-3); font-weight: var(--ds-font-weight-semibold); color: var(--ds-component-card-on); margin: 0; }
    .ux-ap__subtitle { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; margin-top: var(--ds-space-0-5); }
    .ux-ap__actions { display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0; }
    .ux-ap__list { flex: 1; padding: 0 var(--ds-space-5) var(--ds-space-3); }
    .ux-ap__row { display: flex; align-items: flex-start; gap: var(--ds-space-3); padding: var(--ds-space-3) 0; position: relative; }
    .ux-ap__row--clickable { cursor: pointer; }
    .ux-ap__row:not(.ux-ap__row--last) { border-bottom: 1px solid var(--ds-border-divider); }
    .ux-ap__accent { width: 3px; align-self: stretch; border-radius: var(--ds-radius-full); flex-shrink: 0; }
    .ux-ap__icon {
      display: flex; align-items: center; justify-content: center;
      width: var(--ds-size-7); height: var(--ds-size-7);
      border-radius: var(--ds-radius-md); flex-shrink: 0; margin-top: var(--ds-space-0-5);
    }
    .ux-ap__main { flex: 1; min-width: 0; }
    .ux-ap__row-title { font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-semibold); color: var(--ds-component-card-on); }
    .ux-ap__message { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin-top: var(--ds-space-0-5); }
    .ux-ap__meta { display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0; margin-top: var(--ds-space-0-5); }
    .ux-ap__time { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-ap__action {
      font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-semibold);
      color: var(--ds-color-brand-primary); background: none; border: none; cursor: pointer; padding: 0;
    }
    .ux-ap__action:hover { text-decoration: underline; }
    .ux-ap__dismiss {
      display: inline-flex; align-items: center; justify-content: center;
      width: var(--ds-size-6); height: var(--ds-size-6);
      border: none; border-radius: var(--ds-radius-md);
      background: transparent; color: var(--ds-text-muted); cursor: pointer;
    }
    .ux-ap__dismiss:hover { background: var(--ds-surface-hover); }
    .ux-ap__empty { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; padding: var(--ds-space-3) 0; }
  `,
})
export class UxAlertPanelComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly items = input.required<UxAlertItem[]>();
  readonly clickable = input(false);
  readonly emptyLabel = input('—');

  readonly itemClick = output<UxAlertItem>();
  readonly action = output<UxAlertItem>();
  readonly dismiss = output<UxAlertItem>();

  protected toneColor(item: UxAlertItem): string {
    return TONE_COLOR[item.tone];
  }
  protected toneBg(item: UxAlertItem): string {
    return TONE_BG[item.tone];
  }
  protected toneFg(item: UxAlertItem): string {
    return TONE_FG[item.tone];
  }

  protected onRowClick(item: UxAlertItem): void {
    if (this.clickable()) this.itemClick.emit(item);
  }
  protected onAction(item: UxAlertItem): void {
    this.action.emit(item);
  }
}