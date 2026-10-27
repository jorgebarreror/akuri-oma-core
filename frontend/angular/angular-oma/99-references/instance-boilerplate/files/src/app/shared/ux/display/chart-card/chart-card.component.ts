import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DsChartComponent, DsChartSeries } from '../../../design/components/display/chart/chart.component';
import { DsEmptyStateComponent } from '../../../design/components/display/empty-state/empty-state.component';
import { DsDonutChartComponent, DonutSegment } from '../ds-donut-chart/ds-donut-chart.component';
import { DsBarChartComponent, BarChartData } from '../ds-bar-chart/ds-bar-chart.component';

export type UxChartType = 'grouped' | 'donut' | 'bar';

/**
 * ux-chart-card — dashboard chart presenter.
 * grouped → ds-chart (bar groups) wrapped in the ux card shell
 *           (title + subtitle + [header] actions + `max` scale).
 * donut/bar → ds-donut-chart / ds-bar-chart rendered DIRECTLY (those
 *           primitives already carry their own card shell + legend), so the
 *           ux shell is skipped. When there is no data for the type and
 *           `emptyTitle` is set, the ux shell + ds-empty-state are shown.
 * When grouped has no series and no emptyTitle, arbitrary chart content via
 * ng-content is preserved (custom charts). Token-driven (ds-viz-* palette
 * comes from the chart primitives).
 *
 *   <ux-chart-card title="Revenue" subtitle="Last 6 months">
 *     <ng-container header><ux-dashboard-actions/></ng-container>
 *   </ux-chart-card>
 */
@Component({
  selector: 'ux-chart-card',
  standalone: true,
  imports: [DsChartComponent, DsDonutChartComponent, DsBarChartComponent, DsEmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ux-cc' },
  template: `
    @switch (type()) {
      @case ('donut') {
        @if (hasDonutData()) {
          <ds-donut-chart [title]="title()" [subtitle]="subtitle()" [period]="period()"
                          [total]="total()" [totalLabel]="totalLabel()" [segments]="segments()"
                          [size]="size()"/>
        } @else {
          @if (showEmptyShell()) {
            <header class="ux-cc__header">
              <div class="ux-cc__titles">
                <h3 class="ux-cc__title">{{ title() }}</h3>
                @if (subtitle()) { <p class="ux-cc__subtitle">{{ subtitle() }}</p> }
              </div>
              <div class="ux-cc__actions">
                <ng-content select="[header]"/>
              </div>
            </header>
          }
          <div class="ux-cc__body"><ds-empty-state [title]="emptyTitle()" [body]="emptyBody()"/></div>
        }
      }
      @case ('bar') {
        @if (barData().length > 0) {
          <ds-bar-chart [title]="title()" [subtitle]="subtitle()" [data]="barData()"/>
        } @else {
          @if (showEmptyShell()) {
            <header class="ux-cc__header">
              <div class="ux-cc__titles">
                <h3 class="ux-cc__title">{{ title() }}</h3>
                @if (subtitle()) { <p class="ux-cc__subtitle">{{ subtitle() }}</p> }
              </div>
              <div class="ux-cc__actions">
                <ng-content select="[header]"/>
              </div>
            </header>
          }
          <div class="ux-cc__body"><ds-empty-state [title]="emptyTitle()" [body]="emptyBody()"/></div>
        }
      }
      @default {
        <header class="ux-cc__header">
          <div class="ux-cc__titles">
            <h3 class="ux-cc__title">{{ title() }}</h3>
            @if (subtitle()) { <p class="ux-cc__subtitle">{{ subtitle() }}</p> }
          </div>
          <div class="ux-cc__actions">
            <ng-content select="[header]"/>
          </div>
        </header>
        <div class="ux-cc__body">
          @if (series().length > 0) {
            <ds-chart [categories]="categories()" [series]="series()" [max]="max()" [ariaLabel]="ariaLabel()"/>
          } @else if (emptyTitle()) {
            <ds-empty-state [title]="emptyTitle()" [body]="emptyBody()"/>
          } @else {
            <ng-content/>
          }
        </div>
      }
    }
  `,
  styles: `
    :host {
      display: flex; flex-direction: column;
      background: var(--ds-component-card-bg);
      color: var(--ds-component-card-on);
      border: 1px solid var(--ds-component-card-border);
      border-radius: var(--ds-component-card-radius);
      box-shadow: var(--ds-component-card-shadow);
      font-family: var(--ds-font-sans);
    }
    .ux-cc__header {
      display: flex; align-items: center; justify-content: space-between;
      gap: var(--ds-space-3); padding: var(--ds-space-4) var(--ds-space-5); flex-shrink: 0;
    }
    .ux-cc__titles { min-width: 0; }
    .ux-cc__title {
      font-size: var(--ds-text-heading-3); font-weight: var(--ds-font-weight-semibold);
      color: var(--ds-component-card-on); margin: 0;
    }
    .ux-cc__subtitle { font-size: var(--ds-text-caption); color: var(--ds-text-muted); margin: 0; margin-top: var(--ds-space-0-5); }
    .ux-cc__actions { display: flex; align-items: center; gap: var(--ds-space-2); flex-shrink: 0; }
    .ux-cc__body { flex: 1; padding: var(--ds-space-4) var(--ds-space-5); min-width: 0; }
  `,
})
export class UxChartCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  /** Chart primitive to render: grouped bars (ds-chart) | donut | bar. */
  readonly type = input<UxChartType>('grouped');
  readonly ariaLabel = input('chart');

  // grouped
  readonly categories = input<string[]>([]);
  readonly series = input<DsChartSeries[]>([]);
  /** Explicit scale maximum forwarded to ds-chart (grouped only). */
  readonly max = input<number | null>(null);

  // donut
  readonly total = input(0);
  readonly totalLabel = input('TOTAL');
  readonly segments = input<DonutSegment[]>([]);
  readonly period = input('');
  readonly size = input(240);

  // bar
  readonly barData = input<BarChartData[]>([]);

  // empty state
  readonly emptyTitle = input('');
  readonly emptyBody = input('');

  protected hasDonutData(): boolean {
    return this.segments().length > 0;
  }

  /** Only render the ux card shell around the empty state when there is a title/action to show. */
  protected showEmptyShell(): boolean {
    return this.title() !== '' || this.subtitle() !== '';
  }
}