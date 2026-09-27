import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DsIconComponent } from '../../../design/components/display/icon/icon.component';

export type UxKpiTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface UxKpiItem {
  /** Optional stable id — used as the @for track key (falls back to label). */
  id?: string;
  label: string;
  value: string | number;
  icon: string;
  tone?: UxKpiTone;
  trend?: string;
  trendUp?: boolean;
}

/** Column layout by item count (auto-fit: 4→4, 5–6→3, 7–8→4). */
const COLS_BY_COUNT: Array<{ min: number; cols: string }> = [
  { min: 7, cols: 'repeat(4, 1fr)' },
  { min: 5, cols: 'repeat(3, 1fr)' },
  { min: 4, cols: 'repeat(4, 1fr)' },
  { min: 3, cols: 'repeat(3, 1fr)' },
  { min: 1, cols: 'repeat(2, 1fr)' },
];

/** Value font-size by length (auto-shrink long data). */
const VALUE_FONT: Array<{ max: number; cls: string }> = [
  { max: 4, cls: 'ds-kg__value--xl' },
  { max: 6, cls: 'ds-kg__value--lg' },
  { max: 9, cls: 'ds-kg__value--md' },
  { max: 99, cls: 'ds-kg__value--sm' },
];

const TONE_COLOR: Record<UxKpiTone, string> = {
  neutral: 'var(--ds-color-state-locked)',
  info: 'var(--ds-color-state-info)',
  success: 'var(--ds-color-state-success)',
  warning: 'var(--ds-color-state-warning)',
  danger: 'var(--ds-color-state-danger)',
};

const TONE_BG: Record<UxKpiTone, string> = {
  neutral: 'var(--ds-color-state-locked-100)',
  info: 'var(--ds-color-state-info-100)',
  success: 'var(--ds-color-state-success-100)',
  warning: 'var(--ds-color-state-warning-100)',
  danger: 'var(--ds-color-state-danger-100)',
};

/**
 * ux-kpi-grid — dashboard KPI cards (4–8) that auto-fit.
 * Column count adapts to the number of items (4→4col, 5–6→3col, 7–8→4col);
 * the value font-size shrinks as the data gets longer (auto-fit by length);
 * each card shows an evocative ds-icon + optional trend arrow. When `clickable`
 * the cards become buttons emitting kpiClick with the item.
 * Composes ds-icon + tokens. Ported from invesmarket stats-row pattern.
 */
@Component({
  selector: 'ux-kpi-grid',
  standalone: true,
  imports: [DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <div class="ux-kg" [style.grid-template-columns]="columns()">
      @for (kpi of items(); track kpi.id ?? kpi.label) {
        @if (clickable()) {
          <button type="button" class="ux-kg__card ux-kg__card--btn" [class.ux-kg__card--accent]="kpi.tone && kpi.tone !== 'neutral'"
                  (click)="kpiClick.emit(kpi)">
            <div class="ux-kg__icon" [style.background]="toneBg(kpi)" [style.color]="toneColor(kpi)">
              <ds-icon [name]="kpi.icon" size="md"/>
            </div>
            <div class="ux-kg__info">
              <div class="ux-kg__label">{{ kpi.label }}</div>
              <div class="ux-kg__value {{ valueClass(kpi.value) }}">{{ kpi.value }}</div>
              @if (kpi.trend) {
                <div class="ux-kg__trend" [style.color]="toneColor(kpi)">
                  @if (kpi.trendUp !== undefined) {
                    <ds-icon [name]="kpi.trendUp ? 'arrow-up' : 'arrow-down'" size="xs"/>
                  }
                  {{ kpi.trend }}
                </div>
              }
            </div>
          </button>
        } @else {
          <div class="ux-kg__card" [class.ux-kg__card--accent]="kpi.tone && kpi.tone !== 'neutral'">
            <div class="ux-kg__icon" [style.background]="toneBg(kpi)" [style.color]="toneColor(kpi)">
              <ds-icon [name]="kpi.icon" size="md"/>
            </div>
            <div class="ux-kg__info">
              <div class="ux-kg__label">{{ kpi.label }}</div>
              <div class="ux-kg__value {{ valueClass(kpi.value) }}">{{ kpi.value }}</div>
              @if (kpi.trend) {
                <div class="ux-kg__trend" [style.color]="toneColor(kpi)">
                  @if (kpi.trendUp !== undefined) {
                    <ds-icon [name]="kpi.trendUp ? 'arrow-up' : 'arrow-down'" size="xs"/>
                  }
                  {{ kpi.trend }}
                </div>
              }
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; }
    .ux-kg {
      display: grid; gap: var(--ds-space-4);
      grid-template-columns: repeat(4, 1fr);
    }
    @media (max-width: 1024px) { .ux-kg { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px)  { .ux-kg { grid-template-columns: 1fr; } }

    .ux-kg__card {
      display: flex; align-items: center; gap: var(--ds-space-3);
      background: var(--ds-component-kpi-bg); color: var(--ds-component-kpi-on);
      border: 1px solid var(--ds-component-kpi-border);
      border-radius: var(--ds-component-kpi-radius);
      padding: var(--ds-space-4) var(--ds-space-5);
      min-width: 0;
    }
    .ux-kg__card--btn {
      width: 100%; text-align: left; cursor: pointer; font-family: inherit;
      transition: border-color var(--ds-duration-fast) var(--ds-ease-standard),
                  box-shadow var(--ds-duration-fast) var(--ds-ease-standard);
    }
    .ux-kg__card--btn:hover { border-color: var(--ds-color-brand-primary); box-shadow: var(--ds-component-card-shadow); }
    .ux-kg__card--accent { border-color: var(--ds-border-default); }

    .ux-kg__icon {
      display: flex; align-items: center; justify-content: center;
      width: var(--ds-size-10); height: var(--ds-size-10);
      border-radius: var(--ds-radius-lg); flex-shrink: 0;
    }
    .ux-kg__info { flex: 1; min-width: 0; }
    .ux-kg__label {
      font-size: var(--ds-text-caption); font-weight: var(--ds-font-weight-semibold);
      text-transform: uppercase; letter-spacing: var(--ds-letter-spacing-wide);
      color: var(--ds-text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .ux-kg__value {
      font-weight: var(--ds-font-weight-bold); line-height: 1.2;
      color: var(--ds-component-kpi-on);
      font-variant-numeric: tabular-nums; margin-top: var(--ds-space-0-5);
    }
    .ux-kg__value--xl { font-size: var(--ds-text-heading-1); }
    .ux-kg__value--lg { font-size: var(--ds-text-heading-2); }
    .ux-kg__value--md { font-size: var(--ds-text-heading-3); }
    .ux-kg__value--sm { font-size: var(--ds-text-heading-4); }
    .ux-kg__trend {
      display: inline-flex; align-items: center; gap: var(--ds-space-1);
      font-size: var(--ds-text-caption); margin-top: var(--ds-space-0-5);
    }
  `,
})
export class UxKpiGridComponent {
  readonly items = input.required<UxKpiItem[]>();
  /** When true, cards render as buttons and emit kpiClick on press. */
  readonly clickable = input(false);

  readonly kpiClick = output<UxKpiItem>();

  protected readonly columns = computed(() => {
    const count = this.items().length;
    const row = COLS_BY_COUNT.find((c) => count >= c.min) ?? COLS_BY_COUNT[0];
    return row.cols;
  });

  protected toneColor(kpi: UxKpiItem): string {
    return TONE_COLOR[(kpi.tone ?? 'neutral')];
  }

  protected toneBg(kpi: UxKpiItem): string {
    return TONE_BG[(kpi.tone ?? 'neutral')];
  }

  protected valueClass(value: string | number): string {
    const len = String(value).length;
    const row = VALUE_FONT.find((v) => len <= v.max) ?? VALUE_FONT[VALUE_FONT.length - 1];
    return row.cls;
  }
}