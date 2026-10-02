import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface DsChartSeries {
  name: string;
  data: number[];
}

/**
 * ds-chart — grouped bar chart (standalone + OnPush, zero-dependency).
 * Built with divs + data-viz tokens. Series colors use the ds-viz-series tokens.
 */
@Component({
  selector: 'ds-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-chart" role="img" [attr.aria-label]="ariaLabel()">
      @for (s of series(); track s.name) {
        <div class="ds-chart__legend">
          <span class="ds-chart__swatch" [style.background]="swatch($index)"></span>
          <span class="ds-chart__legend-name">{{ s.name }}</span>
        </div>
      }
      <div class="ds-chart__grid">
        @for (c of categories(); track $index) {
          <div class="ds-chart__col">
            @for (s of series(); track s.name; let si = $index) {
              <div class="ds-chart__bar-group">
                <div
                  class="ds-chart__bar"
                  [style.height]="barHeight(s.data[$index] ?? 0) + '%'"
                  [style.background]="swatch(si)"
                  title="{{ s.name }}: {{ s.data[$index] ?? 0 }}"
                ></div>
              </div>
            }
            <span class="ds-chart__cat">{{ c }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .ds-chart { display: flex; flex-direction: column; gap: var(--ds-gap-md); font-family: var(--ds-font-sans); }
    .ds-chart__legend { display: flex; align-items: center; gap: var(--ds-gap-sm); }
    .ds-chart__swatch { width: var(--ds-size-3); height: var(--ds-size-3); border-radius: var(--ds-radius-sm); }
    .ds-chart__legend-name { font-size: var(--ds-text-caption); color: var(--ds-viz-label); }
    .ds-chart__grid {
      display: flex; align-items: flex-end; gap: var(--ds-gap-md);
      height: 180px;
      border-bottom: 1px solid var(--ds-viz-axis-line);
      padding-top: var(--ds-space-2);
    }
    .ds-chart__col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: var(--ds-gap-xs); }
    .ds-chart__bar-group { flex: 1; width: 100%; display: flex; align-items: flex-end; gap: 2px; }
    .ds-chart__bar {
      flex: 1; border-radius: var(--ds-radius-sm) var(--ds-radius-sm) 0 0;
      transition: height var(--ds-duration-normal) var(--ds-ease-standard);
      min-height: 2px;
    }
    .ds-chart__cat { font-size: var(--ds-text-caption); color: var(--ds-viz-tick); white-space: nowrap; }
  `,
})
export class DsChartComponent {
  readonly categories = input<string[]>([]);
  readonly series = input<DsChartSeries[]>([]);
  readonly ariaLabel = input('chart');
  /** Explicit scale maximum. When omitted, derived from the data (max across series). */
  readonly max = input<number | null>(null);

  /** Effective max = explicit input, else the largest value across all series. */
  protected readonly chartMax = computed(() => {
    const explicit = this.max();
    if (explicit != null && explicit > 0) return explicit;
    let mx = 0;
    for (const s of this.series()) {
      for (const v of s.data) {
        if (Number.isFinite(v)) mx = Math.max(mx, v);
      }
    }
    return mx > 0 ? mx : 100;
  });

  protected swatch(index: number): string {
    const palette = [
      'var(--ds-viz-series-1)',
      'var(--ds-viz-series-2)',
      'var(--ds-viz-series-3)',
      'var(--ds-viz-series-4)',
      'var(--ds-viz-series-5)',
      'var(--ds-viz-series-6)',
    ];
    return palette[index % palette.length];
  }

  /** Bar height as a % of the scale max (0..100). CSS min-height keeps tiny bars visible. */
  protected barHeight(value: number): number {
    if (!value || value <= 0) return 0;
    const max = this.chartMax();
    if (max <= 0) return 0;
    return Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  }
}