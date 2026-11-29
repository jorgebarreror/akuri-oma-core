import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * ux-skeleton — loading placeholder (shimmer).
 * Types: table / card / form / kpi / chart / agenda / timeline.
 * Token-driven (surfaces domain).
 */
@Component({
  selector: 'ux-skeleton',
  standalone: true,
  host: { style: 'display: block; width: 100%;' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (type()) {
      @case ('table') {
        <div class="ux-sk-table" role="status" aria-label="Loading">
          <div class="ux-sk-row ux-sk-head"></div>
          @for (i of rows(); track i) { <div class="ux-sk-row"></div> }
        </div>
      }
      @case ('card') {
        <div class="ux-sk-cards" role="status" aria-label="Loading">
          @for (i of rows(); track i) { <div class="ux-sk-card ux-sk-pulse"></div> }
        </div>
      }
      @case ('form') {
        <div class="ux-sk-form" role="status" aria-label="Loading">
          @for (i of rows(); track i) { <div class="ux-sk-field ux-sk-pulse"></div> }
        </div>
      }
      @case ('kpi') {
        <div class="ux-sk-kpis" role="status" aria-label="Loading">
          @for (i of rows(); track i) { <div class="ux-sk-kpi ux-sk-pulse"></div> }
        </div>
      }
      @case ('chart') {
        <div class="ux-sk-chart" role="status" aria-label="Loading">
          <div class="ux-sk-chart__head"></div>
          <div class="ux-sk-chart__area">
            @for (i of rows(); track i) {
              <div class="ux-sk-chart__bar ux-sk-pulse" [style.height]="chartBarHeight(i)"></div>
            }
          </div>
        </div>
      }
      @case ('agenda') {
        <div class="ux-sk-agenda" role="status" aria-label="Loading">
          @for (i of rows(); track i) {
            <div class="ux-sk-agenda__row">
              <span class="ux-sk-agenda__time ux-sk-pulse"></span>
              <span class="ux-sk-agenda__dot ux-sk-pulse"></span>
              <span class="ux-sk-agenda__line ux-sk-pulse"></span>
            </div>
          }
        </div>
      }
      @case ('timeline') {
        <div class="ux-sk-timeline" role="status" aria-label="Loading">
          @for (i of rows(); track i) {
            <div class="ux-sk-timeline__row">
              <span class="ux-sk-timeline__circle ux-sk-pulse"></span>
              <div class="ux-sk-timeline__lines">
                <span class="ux-sk-timeline__line ux-sk-pulse"></span>
                <span class="ux-sk-timeline__line ux-sk-pulse" style="width: 55%"></span>
              </div>
            </div>
          }
        </div>
      }
    }
  `,
  styles: `
    @keyframes ux-sk-shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    .ux-sk-pulse {
      background: linear-gradient(90deg, var(--ds-surface-muted) 25%, var(--ds-surface-hover) 50%, var(--ds-surface-muted) 75%);
      background-size: 200% 100%;
      animation: ux-sk-shimmer 1.5s infinite;
      border-radius: var(--ds-radius-standard);
    }
    .ux-sk-table { display: flex; flex-direction: column; gap: var(--ds-space-2); }
    .ux-sk-row { height: var(--ds-size-11); border-radius: var(--ds-radius-standard); }
    .ux-sk-row:not(.ux-sk-head) { background: var(--ds-surface-muted); }
    .ux-sk-head {
      background: linear-gradient(90deg, var(--ds-surface-muted) 25%, var(--ds-surface-hover) 50%, var(--ds-surface-muted) 75%);
      background-size: 200% 100%;
      animation: ux-sk-shimmer 1.5s infinite;
      width: 50%;
    }
    .ux-sk-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr)); gap: var(--ds-space-4); }
    .ux-sk-card { height: 7.5rem; }
    .ux-sk-form { display: flex; flex-direction: column; gap: var(--ds-space-4); }
    .ux-sk-field { height: var(--ds-size-12); }
    .ux-sk-kpis { display: grid; grid-template-columns: repeat(auto-fill, minmax(12.5rem, 1fr)); gap: var(--ds-space-4); }
    .ux-sk-kpi { height: var(--ds-size-20); }

    .ux-sk-chart { display: flex; flex-direction: column; gap: var(--ds-space-4); }
    .ux-sk-chart__head { width: 40%; height: var(--ds-size-5); }
    .ux-sk-chart__area { display: flex; align-items: flex-end; gap: var(--ds-space-3); height: 10rem; padding-top: var(--ds-space-4); }
    .ux-sk-chart__bar { flex: 1; border-radius: var(--ds-radius-sm) var(--ds-radius-sm) 0 0; min-height: var(--ds-size-6); }

    .ux-sk-agenda { display: flex; flex-direction: column; gap: var(--ds-space-3); }
    .ux-sk-agenda__row { display: flex; align-items: center; gap: var(--ds-space-3); }
    .ux-sk-agenda__time { width: var(--ds-size-16); height: var(--ds-size-4); }
    .ux-sk-agenda__dot { width: var(--ds-size-3); height: var(--ds-size-3); border-radius: var(--ds-radius-full); flex-shrink: 0; }
    .ux-sk-agenda__line { flex: 1; height: var(--ds-size-4); }

    .ux-sk-timeline { display: flex; flex-direction: column; gap: var(--ds-space-5); position: relative; }
    .ux-sk-timeline__row { display: flex; align-items: flex-start; gap: var(--ds-space-4); }
    .ux-sk-timeline__circle { width: var(--ds-size-10); height: var(--ds-size-10); border-radius: var(--ds-radius-full); flex-shrink: 0; }
    .ux-sk-timeline__lines { flex: 1; display: flex; flex-direction: column; gap: var(--ds-space-2); padding-top: var(--ds-space-1); }
    .ux-sk-timeline__line { height: var(--ds-size-4); }
  `,
})
export class UxSkeletonComponent {
  readonly type = input<'table' | 'card' | 'form' | 'kpi' | 'chart' | 'agenda' | 'timeline'>('table');
  readonly rows = input<number[]>([1, 2, 3, 4, 5]);

  protected chartBarHeight(index: number): string {
    const heights = ['38%', '64%', '50%', '78%', '44%', '70%', '58%'];
    return heights[index % heights.length];
  }
}