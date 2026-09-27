import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DsIconComponent } from '../../../design/components/display/icon/icon.component';

export type UxRecentTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface UxRecentItem {
  /** Optional stable id — used as the @for track key (falls back to index). */
  id?: string;
  icon: string;
  title: string;
  subtitle?: string;
  timeAgo?: string;
  author?: string;
  tone?: UxRecentTone;
}

const TONE_BG: Record<UxRecentTone, string> = {
  info: 'var(--ds-color-state-info-100)',
  success: 'var(--ds-color-state-success-100)',
  warning: 'var(--ds-color-state-warning-100)',
  danger: 'var(--ds-color-state-danger-100)',
  neutral: 'var(--ds-color-state-locked-100)',
};
const TONE_FG: Record<UxRecentTone, string> = {
  info: 'var(--ds-color-state-info-700)',
  success: 'var(--ds-color-state-success-700)',
  warning: 'var(--ds-color-state-warning-700)',
  danger: 'var(--ds-color-state-danger-700)',
  neutral: 'var(--ds-color-state-locked-700)',
};

/**
 * ux-recent-list — dashboard list of the N (5–10) most recent records.
 * Header ("Recent X" + [header] slot + optional "View all" link) + items with
 * circular icon, title, subtitle, timeAgo and author. When `clickable`, rows
 * become buttons emitting itemClick with the item. Ported from invesmarket
 * recent-activity pattern, adapted to tokens + ds-icon.
 */
@Component({
  selector: 'ux-recent-list',
  standalone: true,
  imports: [DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-rl' },
  template: `
    <header class="ux-rl__header">
      <div class="ux-rl__heading">
        <h3 class="ux-rl__title">{{ title() }}</h3>
        <ng-content select="[header]"/>
      </div>
      @if (viewAllLabel()) {
        <button type="button" class="ux-rl__viewall" (click)="viewAll.emit()">{{ viewAllLabel() }}</button>
      }
    </header>
    <div class="ux-rl__list">
      @for (item of items(); track item.id ?? $index) {
        @if (clickable()) {
          <button type="button" class="ux-rl__row ux-rl__row--btn" (click)="itemClick.emit(item)">
            <span class="ux-rl__icon" [style.background]="toneBg(item)" [style.color]="toneFg(item)">
              <ds-icon [name]="item.icon" size="sm"/>
            </span>
            <div class="ux-rl__main">
              <div class="ux-rl__row-title">{{ item.title }}</div>
              @if (item.subtitle) { <div class="ux-rl__subtitle">{{ item.subtitle }}</div> }
            </div>
            <div class="ux-rl__meta">
              @if (item.timeAgo) { <div class="ux-rl__time">{{ item.timeAgo }}</div> }
              @if (item.author) { <div class="ux-rl__author">{{ item.author }}</div> }
            </div>
          </button>
        } @else {
          <div class="ux-rl__row">
            <span class="ux-rl__icon" [style.background]="toneBg(item)" [style.color]="toneFg(item)">
              <ds-icon [name]="item.icon" size="sm"/>
            </span>
            <div class="ux-rl__main">
              <div class="ux-rl__row-title">{{ item.title }}</div>
              @if (item.subtitle) { <div class="ux-rl__subtitle">{{ item.subtitle }}</div> }
            </div>
            <div class="ux-rl__meta">
              @if (item.timeAgo) { <div class="ux-rl__time">{{ item.timeAgo }}</div> }
              @if (item.author) { <div class="ux-rl__author">{{ item.author }}</div> }
            </div>
          </div>
        }
      } @empty {
        <p class="ux-rl__empty">—</p>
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
    .ux-rl__header {
      display: flex; align-items: center; justify-content: space-between;
      gap: var(--ds-space-3); padding: var(--ds-space-4) var(--ds-space-5); flex-shrink: 0;
    }
    .ux-rl__heading { display: flex; align-items: center; gap: var(--ds-space-2); min-width: 0; }
    .ux-rl__title { font-size: var(--ds-text-heading-3); font-weight: var(--ds-font-weight-semibold); color: var(--ds-component-card-on); margin: 0; }
    .ux-rl__viewall {
      font-size: var(--ds-text-caption); color: var(--ds-color-brand-primary);
      background: none; border: none; cursor: pointer; padding: 0; flex-shrink: 0;
    }
    .ux-rl__viewall:hover { text-decoration: underline; }
    .ux-rl__list { flex: 1; padding: 0 var(--ds-space-5) var(--ds-space-4); }
    .ux-rl__row { display: flex; align-items: flex-start; gap: var(--ds-space-3); padding: var(--ds-space-2) 0; }
    .ux-rl__row--btn {
      width: 100%; text-align: left; font-family: inherit; cursor: pointer;
      background: transparent; border: none; border-radius: var(--ds-radius-md);
      transition: background-color var(--ds-duration-fast) var(--ds-ease-standard);
    }
    .ux-rl__row--btn:hover { background: var(--ds-surface-hover); }
    .ux-rl__icon {
      display: flex; align-items: center; justify-content: center;
      width: var(--ds-size-7); height: var(--ds-size-7);
      border-radius: var(--ds-radius-full); flex-shrink: 0;
    }
    .ux-rl__main { flex: 1; min-width: 0; }
    .ux-rl__row-title { font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-medium); color: var(--ds-component-card-on); }
    .ux-rl__subtitle { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-rl__meta { text-align: right; flex-shrink: 0; }
    .ux-rl__time, .ux-rl__author { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-rl__empty { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; padding: var(--ds-space-4) 0; }
  `,
})
export class UxRecentListComponent {
  readonly title = input.required<string>();
  readonly items = input.required<UxRecentItem[]>();
  readonly viewAllLabel = input('View all');
  /** When true, rows render as buttons and emit itemClick on press. */
  readonly clickable = input(false);

  readonly viewAll = output();
  readonly itemClick = output<UxRecentItem>();

  protected toneBg(item: UxRecentItem): string {
    return TONE_BG[(item.tone ?? 'neutral')];
  }
  protected toneFg(item: UxRecentItem): string {
    return TONE_FG[(item.tone ?? 'neutral')];
  }
}