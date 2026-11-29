import { Component, input, ChangeDetectionStrategy } from '@angular/core';

export interface BarChartData {
  month: string;
  completed: number;
  target: number;
  isCurrent: boolean;
}

@Component({
  selector: 'ds-bar-chart',
  standalone: true,
  host: { class: 'block w-full' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-card !p-6 !rounded-2xl flex flex-col gap-4 h-full">
      <div class="flex items-center justify-between shrink-0">
        <div>
          <h3 class="font-display text-base font-bold" style="color: var(--ds-text-card)">{{ title() }}</h3>
          @if (subtitle()) {
            <p class="text-xs" style="color: var(--ds-text-muted)">{{ subtitle() }}</p>
          }
        </div>
        <div class="flex items-center gap-2 text-xs">
          <span class="inline-flex items-center gap-1" style="color: var(--ds-text-muted)">
            <span class="w-2.5 h-2.5 rounded-xs" [style.background]="completedColor()"></span>
            {{ completedLabel() }}
          </span>
          <span class="inline-flex items-center gap-1" style="color: var(--ds-text-muted)">
            <span class="w-2.5 h-2.5 rounded-xs opacity-60" [style.background]="targetColor()"></span>
            {{ targetLabel() }}
          </span>
        </div>
      </div>

      <div class="flex-1 min-h-0 pt-2">
        <svg viewBox="0 0 400 180" class="w-full h-full" preserveAspectRatio="none">
          @for (y of yLabels; track y.value) {
            <line
              [attr.x1]="chartLeft"
              [attr.y1]="y.y"
              [attr.x2]="chartRight"
              [attr.y2]="y.y"
              stroke="var(--ds-border-card)"
              stroke-dasharray="4"
            />
            <text
              [attr.x]="chartLeft - 8"
              [attr.y]="y.y + 4"
              font-size="9"
              fill="var(--ds-text-muted)"
              text-anchor="end"
            >{{ y.value }}</text>
          }

          @for (d of data(); track d.month; let i = $index) {
            <rect
              [attr.x]="barX(i)"
              [attr.y]="barY(d.completed)"
              [attr.width]="barWidth()"
              [attr.height]="barHeight(d.completed)"
              rx="4"
              [attr.fill]="d.isCurrent ? currentMonthColor() : completedColor()"
            />
            <rect
              [attr.x]="barX(i) + barWidth() + gap()"
              [attr.y]="barY(d.target)"
              [attr.width]="barWidth()"
              [attr.height]="barHeight(d.target)"
              rx="4"
              [attr.fill]="targetColor()"
              opacity="0.6"
            />
            <text
              [attr.x]="barX(i) + barWidth() + gap() / 2"
              [attr.y]="chartBottom + 14"
              font-size="10"
              [attr.font-weight]="d.isCurrent ? 700 : 600"
              text-anchor="middle"
              [attr.fill]="d.isCurrent ? completedColor() : 'var(--ds-text-muted)'"
            >{{ d.month }}</text>
          }
        </svg>
      </div>
    </div>
  `,
})
export class DsBarChartComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly completedColor = input('var(--ds-color-focus)');
  readonly targetColor = input('var(--ds-color-warning)');
  readonly currentMonthColor = input('var(--ds-color-cta)');
  readonly completedLabel = input('Completed');
  readonly targetLabel = input('Target');
  readonly data = input.required<BarChartData[]>();

  protected readonly chartLeft = 35;
  protected readonly chartRight = 395;
  protected readonly chartBottom = 150;
  protected readonly chartHeight = 120;
  protected readonly maxDataValue = 50;

  protected readonly yLabels = [
    { value: 50, y: 30 },
    { value: 30, y: 75 },
    { value: 10, y: 120 },
    { value: 0, y: 150 },
  ];

  protected barWidth = () => 10;
  protected gap = () => 4;

  protected barX(i: number): number {
    const step = (this.chartRight - this.chartLeft) / this.data().length;
    return this.chartLeft + step * i + step * 0.15;
  }

  protected barY(value: number): number {
    return this.chartBottom - this.barHeight(value);
  }

  protected barHeight(value: number): number {
    return (value / this.maxDataValue) * this.chartHeight;
  }
}