import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import {
  UxKpiGridComponent,
  UxChartCardComponent,
  UxRecentListComponent,
  UxDataTableCardComponent,
  UxAgendaListComponent,
  UxProgressItemComponent,
  UxCardComponent,
  UxSkeletonComponent,
  UxQuickActionsComponent,
  UxAlertPanelComponent,
  UxPipelineListComponent,
  type UxKpiItem,
  type UxRecentItem,
  type UxProgressItemData,
  type UxQuickAction,
  type UxAlertItem,
  type UxPipelineStage,
} from '@shared/ux';
import { DsButtonComponent, DsIconComponent } from '@shared/design/components';
import { UxStateService } from '../business/state/ux.state.service';

/**
 * UxWidgetsSection — showcase of the dashboard widget family.
 * Every widget group lives in its own framed ds-section: KPI grid, chart,
 * recent/agenda lists, data table, progress, card, skeleton, quick actions,
 * alert panel, pipeline list.
 */
@Component({
  selector: '[ux-widgets-section]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, UxKpiGridComponent, UxChartCardComponent, UxRecentListComponent, UxDataTableCardComponent, UxAgendaListComponent, UxProgressItemComponent, UxCardComponent, UxSkeletonComponent, UxQuickActionsComponent, UxAlertPanelComponent, UxPipelineListComponent, DsButtonComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="ux-widgets" [title]="'SHOWCASE_UX.KPI_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-kpi-grid [items]="state.kpis" [clickable]="true" (kpiClick)="onKpi($event)"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-quick-actions" [title]="'SHOWCASE_UX.QUICK_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-quick-actions [actions]="state.quickActions" (action)="onQuickAction($event)"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-alert-panel" [title]="'SHOWCASE_UX.ALERT_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-alert-panel [title]="'SHOWCASE_UX.ALERT_TITLE' | transloco" [subtitle]="'SHOWCASE_UX.ALERT_SUBTITLE' | transloco"
                        [items]="state.alerts" [clickable]="true"
                        (itemClick)="onAlert($event)" (action)="onAlert($event)"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-pipeline" [title]="'SHOWCASE_UX.PIPELINE_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-pipeline-list [title]="'SHOWCASE_UX.PIPELINE_TITLE' | transloco"
                          [subtitle]="'SHOWCASE_UX.PIPELINE_SUBTITLE' | transloco"
                          [stages]="state.pipelineStages" [unit]="'SHOWCASE_UX.PIPELINE_UNIT' | transloco"
                          [clickable]="true" (stageClick)="onStage($event)"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-chart" [title]="'SHOWCASE_UX.CHART_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="ux-showcase-grid-2">
          <ux-chart-card [title]="'SHOWCASE_UX.CHART_TITLE' | transloco"
                         [subtitle]="'SHOWCASE_UX.CHART_SUBTITLE' | transloco" [categories]="state.chartCategories" [series]="state.chartSeries">
            <ng-container header>
              <ds-button variant="ghost" size="sm">
                <ds-icon name="refresh-cw" size="sm"/>
              </ds-button>
            </ng-container>
          </ux-chart-card>
          <ux-chart-card [title]="'SHOWCASE_UX.DONUT_TITLE' | transloco"
                         [subtitle]="'SHOWCASE_UX.DONUT_SUBTITLE' | transloco"
                         type="donut" [total]="state.donutTotal" [segments]="state.donutSegments"/>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-chart-bar" [title]="'SHOWCASE_UX.BAR_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-chart-card [title]="'SHOWCASE_UX.BAR_TITLE' | transloco"
                       [subtitle]="'SHOWCASE_UX.BAR_SUBTITLE' | transloco"
                       type="bar" [barData]="state.barData"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-recent" [title]="'SHOWCASE_UX.RECENT_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="ux-showcase-grid-2">
          <ux-recent-list [title]="'SHOWCASE_UX.RECENT_ACTIVITY' | transloco" [items]="state.recent"
                          [viewAllLabel]="'SHOWCASE_UX.RECENT_VIEWALL' | transloco" [clickable]="true"
                          (itemClick)="onRecent($event)" (viewAll)="onViewAll()">
            <ng-container header>
              <ds-icon name="activity" size="sm"/>
            </ng-container>
          </ux-recent-list>
          <ux-agenda-list [title]="'SHOWCASE_UX.AGENDA_CARD' | transloco" [items]="state.agenda"
                          [itemClickable]="true" [viewCalendarLabel]="'SHOWCASE_UX.AGENDA_VIEWCAL' | transloco"/>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-table" [title]="'SHOWCASE_UX.TABLE_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-data-table-card [title]="'SHOWCASE_UX.TABLE_CARD_TITLE' | transloco"
                            [subtitle]="'SHOWCASE_UX.TABLE_CARD_SUBTITLE' | transloco"
                            [columns]="state.columns" [rows]="state.rows" [paged]="true" [totalPages]="3"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-progress" [title]="'SHOWCASE_UX.PROGRESS_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-progress-item [data]="state.progress" [clickable]="true" (open)="onProgress($event)"/>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-card" [title]="'SHOWCASE_UX.CARD_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ux-card [title]="'SHOWCASE_UX.CARD_TITLE' | transloco" [subtitle]="'Header + body + footer slots'" [showFooter]="true">
          <ng-container header>
            <ds-button variant="ghost" size="sm"><ds-icon name="settings" size="sm"/></ds-button>
          </ng-container>
          <p style="margin:0; color: var(--ds-text-muted); font-size: var(--ds-text-small);">
            {{ 'SHOWCASE_UX.CARD_BODY' | transloco }}
          </p>
          <ng-container footer>
            <ds-button variant="secondary" size="sm">{{ 'SHOWCASE_UX.CARD_ACTION' | transloco }}</ds-button>
          </ng-container>
        </ux-card>
      </div>
    </ds-container>

    <ds-container kind="section" name="ux-skeleton" [title]="'SHOWCASE_UX.SKELETON_TITLE' | transloco">
      <div class="rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div class="ux-showcase-grid-2">
          <ux-skeleton type="kpi" [rows]="[1, 2, 3, 4]"/>
          <ux-skeleton type="table" [rows]="[1, 2, 3]"/>
          <ux-skeleton type="chart" [rows]="[1, 2, 3, 4, 5, 6]"/>
          <ux-skeleton type="agenda" [rows]="[1, 2, 3, 4]"/>
          <ux-skeleton type="timeline" [rows]="[1, 2, 3]"/>
        </div>
      </div>
    </ds-container>
  `,
  styles: [
    `
    .ux-showcase-grid-2 { display: grid; gap: var(--ds-space-4); grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); }
    `,
  ],
})
export class UxWidgetsSection {
  protected readonly state = inject(UxStateService);

  protected onKpi(kpi: UxKpiItem): void { void kpi; }
  protected onQuickAction(action: UxQuickAction): void { void action; }
  protected onAlert(alert: UxAlertItem): void { void alert; }
  protected onStage(stage: UxPipelineStage): void { void stage; }
  protected onRecent(item: UxRecentItem): void { void item; }
  protected onProgress(data: UxProgressItemData): void { void data; }
  protected onViewAll(): void { /* demo hook */ }
}