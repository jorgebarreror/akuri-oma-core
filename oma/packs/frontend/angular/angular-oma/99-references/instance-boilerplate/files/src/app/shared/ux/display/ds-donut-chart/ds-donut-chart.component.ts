import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';

export interface DonutSegment {
  label: string;
  value: number;
  percent: number;
  color: string;
}

@Component({
  selector: 'ds-donut-chart',
  standalone: true,
  host: { class: 'block w-full' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-card !p-6 !rounded-2xl flex flex-col gap-4 h-full">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-display text-base font-bold" style="color: var(--ds-text-card)">{{ title() }}</h3>
          @if (subtitle()) {
            <p class="text-xs" style="color: var(--ds-text-muted)">{{ subtitle() }}</p>
          }
        </div>
        @if (period()) {
          <span class="text-xs font-semibold" style="color: var(--ds-color-focus)">{{ period() }}</span>
        }
      </div>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-6 py-4">
        <svg [attr.viewBox]="'0 0 ' + size() + ' ' + size()" class="shrink-0" [style.width.px]="size()" [style.height.px]="size()">
          @for (seg of segments(); track seg.label; let i = $index) {
            <circle
              [attr.cx]="center()"
              [attr.cy]="center()"
              [attr.r]="radius()"
              fill="none"
              [attr.stroke]="seg.color"
              [attr.stroke-width]="strokeWidth()"
              [attr.stroke-dasharray]="segDashArray(seg)"
              [attr.stroke-dashoffset]="dashOffset(i)"
              transform="rotate(-90)"
              [attr.transform-origin]="center() + ' ' + center()"
            />
          }
          <circle
            [attr.cx]="center()"
            [attr.cy]="center()"
            [attr.r]="centerRadius()"
            [attr.fill]="centerFill()"
          />
          <text
            [attr.x]="center()"
            [attr.y]="textY()"
            text-anchor="middle"
            [attr.font-size]="fontSize()"
            font-weight="700"
            [attr.fill]="centerTextColor()"
            font-family="var(--ds-font)"
          >{{ total() }}</text>
          <text
            [attr.x]="center()"
            [attr.y]="labelY()"
            text-anchor="middle"
            font-size="10"
            font-weight="600"
            style="fill: var(--ds-text-muted)"
            font-family="var(--ds-font)"
          >{{ totalLabel() }}</text>
        </svg>

        <div class="flex flex-col gap-2.5 text-xs w-full sm:w-auto min-w-0 overflow-hidden">
          @for (seg of segments(); track seg.label) {
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 min-w-0 overflow-hidden">
                <span class="w-2.5 h-2.5 rounded-[3px] shrink-0" [style.background]="seg.color"></span>
                <span class="truncate" style="color: var(--ds-text-card)">{{ seg.label }}</span>
              </div>
              <span class="font-bold shrink-0" style="color: var(--ds-text-card)">{{ seg.percent }}% ({{ seg.value }})</span>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class DsDonutChartComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly period = input<string>();
  readonly total = input.required<number>();
  readonly totalLabel = input('TOTAL');
  readonly segments = input.required<DonutSegment[]>();
  readonly size = input(240);

  protected readonly center = computed(() => this.size() / 2);
  protected readonly radius = computed(() => this.size() * 0.375);
  protected readonly strokeWidth = computed(() => this.size() * 0.15);
  protected readonly centerRadius = computed(() => this.size() * 0.275);
  protected readonly centerFill = computed(() => 'var(--ds-bg-card, #DEE1E6)');
  protected readonly centerTextColor = computed(() => 'var(--ds-text-card, #0F2A43)');
  protected readonly textY = computed(() => this.center() - 4);
  protected readonly labelY = computed(() => this.center() + 12);
  protected readonly fontSize = computed(() => this.size() < 200 ? 18 : 22);

  protected segCircumference = computed(() => 2 * Math.PI * this.radius());

  protected segDashArray(seg: DonutSegment): string {
    const c = this.segCircumference();
    const dash = (seg.percent / 100) * c;
    return `${dash} ${c}`;
  }

  protected dashOffset(i: number): number {
    const c = this.segCircumference();
    let offset = 0;
    for (let j = 0; j < i; j++) {
      offset += (this.segments()[j].percent / 100) * c;
    }
    return -offset;
  }
}