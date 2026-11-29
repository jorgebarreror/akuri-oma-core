import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type UxProgressStageStatus = 'completed' | 'active' | 'inactive';

export interface UxProgressStage {
  label: string;
  status: UxProgressStageStatus;
}

export interface UxProgressItemData {
  id: string;
  title: string;
  subtitle?: string;
  percent: number;
  stages: UxProgressStage[];
}

/**
 * ux-progress-item — dashboard transaction/item progress card.
 * Header (title + subtitle + optional [header] actions) + progress bar (percent
 * from the `percent` input, falling back to `data().percent`) + stage steps
 * row. When `clickable`, the whole card is a button emitting `open` with the
 * data. Ported from invesmarket transaction-progress pattern, adapted to
 * tokens + ds-icon. Purely presentational.
 */
@Component({
  selector: 'ux-progress-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-pi' },
  template: `
    <div class="ux-pi__card" [class.ux-pi__card--btn]="clickable()" (click)="onOpen()">
      <div class="ux-pi__top">
        <div class="ux-pi__titles">
          <h3 class="ux-pi__title">{{ data().title }}</h3>
          @if (data().subtitle) { <p class="ux-pi__subtitle">{{ data().subtitle }}</p> }
        </div>
        <div class="ux-pi__actions">
          <ng-content select="[header]"/>
        </div>
      </div>
      <div class="ux-pi__bar">
        <div class="ux-pi__bar-track">
          <div class="ux-pi__bar-fill" [style.width.%]="value()"></div>
        </div>
        <span class="ux-pi__percent">{{ value() }}%</span>
      </div>
      <div class="ux-pi__stages">
        @for (stage of data().stages; track stage.label) {
          <div class="ux-pi__stage" [class.ux-pi__stage--active]="stage.status === 'active'"
               [class.ux-pi__stage--inactive]="stage.status === 'inactive'">
            <span class="ux-pi__stage-dot"></span>
            <span class="ux-pi__stage-label">{{ stage.label }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block; width: 100%;
      font-family: var(--ds-font-sans);
    }
    .ux-pi__card {
      display: flex; flex-direction: column; gap: var(--ds-space-3);
      background: var(--ds-component-card-bg); color: var(--ds-component-card-on);
      border: 1px solid var(--ds-component-card-border);
      border-radius: var(--ds-component-card-radius);
      box-shadow: var(--ds-component-card-shadow);
      padding: var(--ds-space-4) var(--ds-space-5);
    }
    .ux-pi__card--btn {
      cursor: pointer; width: 100%; text-align: left; font-family: inherit;
      transition: border-color var(--ds-duration-fast) var(--ds-ease-standard);
    }
    .ux-pi__card--btn:hover { border-color: var(--ds-color-brand-primary); }
    .ux-pi__top { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--ds-space-3); }
    .ux-pi__titles { min-width: 0; }
    .ux-pi__title { font-size: var(--ds-text-heading-4); font-weight: var(--ds-font-weight-semibold); color: var(--ds-component-card-on); margin: 0; }
    .ux-pi__subtitle { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; margin-top: var(--ds-space-0-5); }
    .ux-pi__actions { display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0; }
    .ux-pi__bar { display: flex; align-items: center; gap: var(--ds-space-3); }
    .ux-pi__bar-track { flex: 1; height: var(--ds-size-1-5); border-radius: var(--ds-radius-full); background: var(--ds-surface-muted); overflow: hidden; }
    .ux-pi__bar-fill { height: 100%; border-radius: var(--ds-radius-full); background: var(--ds-color-brand-primary); transition: width var(--ds-duration-normal) var(--ds-ease-standard); }
    .ux-pi__percent { font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-semibold); color: var(--ds-color-brand-primary); flex-shrink: 0; }
    .ux-pi__stages { display: flex; flex-wrap: wrap; gap: var(--ds-space-2); }
    .ux-pi__stage { display: inline-flex; align-items: center; gap: var(--ds-space-1); }
    .ux-pi__stage-dot { width: var(--ds-size-1-5); height: var(--ds-size-1-5); border-radius: var(--ds-radius-full); background: var(--ds-color-state-success); }
    .ux-pi__stage--active .ux-pi__stage-dot { background: var(--ds-color-brand-primary); box-shadow: 0 0 0 3px var(--ds-color-brand-primary-100); }
    .ux-pi__stage--inactive .ux-pi__stage-dot { background: var(--ds-surface-muted); }
    .ux-pi__stage-label { font-size: var(--ds-text-caption); color: var(--ds-text-muted); }
    .ux-pi__stage--active .ux-pi__stage-label { color: var(--ds-component-card-on); font-weight: var(--ds-font-weight-medium); }
  `,
})
export class UxProgressItemComponent {
  readonly data = input.required<UxProgressItemData>();
  /** 0–100. Falls back to data().percent when omitted. */
  readonly percent = input<number | null>(null);
  /** When true, the whole card emits open on press. */
  readonly clickable = input(false);

  readonly open = output<UxProgressItemData>();

  protected readonly value = computed(() => {
    const explicit = this.percent();
    const fallback = this.data().percent;
    const v = explicit != null && Number.isFinite(explicit) ? explicit : fallback;
    return Math.min(100, Math.max(0, Math.round(Number.isFinite(v) ? v : 0)));
  });

  protected onOpen(): void {
    if (this.clickable()) this.open.emit(this.data());
  }
}