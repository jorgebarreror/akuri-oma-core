import { Injectable, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { UxKpiItem } from '@shared/ux';
import { UxRecentItem } from '@shared/ux';
import { UxAgendaItem } from '@shared/ux';
import { UxTimelineEvent } from '@shared/ux';
import { UxPropertyData } from '@shared/ux';
import { UxQuickAction } from '@shared/ux';
import { UxAlertItem } from '@shared/ux';
import { UxPipelineStage } from '@shared/ux';
import { DsTableColumn, DsTableRow } from '@shared/design/components';
import { DsChartSeries } from '@shared/design/components/display/chart/chart.component';
import { DonutSegment } from '@shared/ux/display/ds-donut-chart/ds-donut-chart.component';
import { BarChartData } from '@shared/ux/display/ds-bar-chart/ds-bar-chart.component';

/**
 * UxDataService — OMA business/data. Provides the showcase mock data.
 * All visible strings resolve through TranslocoService (SHOWCASE_UX.*), so the
 * demo content re-renders on language change (reRenderOnLangChange).
 */
@Injectable()
export class UxDataService {
  private readonly transloco = inject(TranslocoService);

  private t(key: string): string {
    return this.transloco.translate(`SHOWCASE_UX.${key}`);
  }

  get kpis(): UxKpiItem[] {
    return [
      { id: 'value', label: this.t('KPI_VALUE'), value: '$1.84M', icon: 'banknote', tone: 'success', trend: '+11.4%', trendUp: true },
      { id: 'tasks', label: this.t('KPI_TASKS'), value: 23, icon: 'check', tone: 'info', trend: this.t('TREND_DUE_TODAY'), trendUp: false },
      { id: 'transactions', label: this.t('KPI_TRANSACTIONS'), value: 3, icon: 'users', tone: 'neutral', trend: this.t('TREND_ON_TRACK') },
      { id: 'approvals', label: this.t('KPI_APPROVALS'), value: 2, icon: 'inbox', tone: 'warning', trend: this.t('TREND_AWAITING') },
      { id: 'stock', label: this.t('KPI_STOCK'), value: 0, icon: 'truck', tone: 'success', trend: this.t('TREND_NONE') },
      { id: 'financing', label: this.t('KPI_FINANCING'), value: 1, icon: 'banknote', tone: 'neutral', trend: this.t('TREND_IN_PROGRESS') },
    ];
  }

  get chartCategories(): string[] {
    return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  }

  get chartSeries(): DsChartSeries[] {
    return [
      { name: this.t('CHART_ENTRIES'), data: [12, 19, 8, 22, 15, 9, 17] },
      { name: this.t('CHART_EXITS'), data: [8, 14, 11, 9, 18, 6, 12] },
    ];
  }

  get recent(): UxRecentItem[] {
    return [
      { icon: 'upload', title: this.t('RECENT_PROP_ADDED'), subtitle: '1234 Oak Ridge Dr', timeAgo: '2m', author: 'You', tone: 'success' },
      { icon: 'check', title: this.t('RECENT_INSP_APPROVED'), subtitle: '567 Pine St', timeAgo: '1h', author: 'John', tone: 'info' },
      { icon: 'users', title: this.t('RECENT_TEAM_JOINED'), subtitle: this.t('RECENT_TRANSACTION'), timeAgo: '3h', author: 'Sara', tone: 'neutral' },
      { icon: 'banknote', title: this.t('RECENT_PAYMENT'), subtitle: '$12,500', timeAgo: '5h', author: 'System', tone: 'warning' },
      { icon: 'calendar', title: this.t('RECENT_CLOSING'), subtitle: '901 Maple Ave', timeAgo: '1d', author: 'You', tone: 'danger' },
    ];
  }

  get agenda(): UxAgendaItem[] {
    return [
      { time: '09:00', duration: '30m', title: this.t('AGENDA_TITLE_COMMIT'), subtitle: '1234 Oak Ridge Dr', color: 'var(--ds-color-brand-primary)' },
      { time: '11:30', duration: '45m', title: this.t('AGENDA_EARNEST'), subtitle: '567 Pine St', color: 'var(--ds-color-state-success)' },
      { time: '14:00', duration: '1h', title: this.t('AGENDA_WALK'), subtitle: '901 Maple Ave', color: 'var(--ds-color-state-warning)' },
      { time: '16:30', duration: '30m', title: this.t('AGENDA_FINANCE'), subtitle: 'Zoom', color: 'var(--ds-color-state-info)' },
    ];
  }

  get timeline(): UxTimelineEvent[] {
    return [
      { timestamp: '09:12', type: this.t('TIMELINE_TYPE_DOC'), description: this.t('TIMELINE_DOC_UPLOADED'), actor: 'You', icon: 'file-text', color: 'var(--ds-color-state-success)' },
      { timestamp: '10:05', type: this.t('TIMELINE_TYPE_TASK'), description: this.t('TIMELINE_TASK_STARTED'), actor: 'Maria', metadata: this.t('TIMELINE_META_HIGH'), icon: 'check', color: 'var(--ds-color-state-warning)' },
      { timestamp: '11:40', type: this.t('TIMELINE_TYPE_PAYMENT'), description: this.t('TIMELINE_DEPOSIT'), actor: 'System', icon: 'banknote', color: 'var(--ds-color-state-info)' },
      { timestamp: '13:20', type: this.t('TIMELINE_TYPE_INSPECTION'), description: this.t('TIMELINE_SCHEDULED'), actor: 'You', metadata: 'Property 567', icon: 'building', color: 'var(--ds-color-brand-primary)' },
    ];
  }

  get columns(): DsTableColumn[] {
    return [
      { key: 'property', label: this.t('COL_PROPERTY') },
      { key: 'type', label: this.t('COL_TYPE') },
      { key: 'status', label: this.t('COL_STATUS') },
      { key: 'price', label: this.t('COL_PRICE'), format: (v) => `$${v}` },
    ];
  }

  get rows(): DsTableRow[] {
    return [
      { property: '1234 Oak Ridge Dr', type: this.t('ROW_SINGLE'), status: this.t('ROW_ACTIVE'), price: '425,000' },
      { property: '567 Pine St', type: this.t('ROW_CONDO'), status: this.t('ROW_PENDING'), price: '289,500' },
      { property: '901 Maple Ave', type: this.t('ROW_DUPLEX'), status: this.t('ROW_SOLD'), price: '512,000' },
      { property: '222 Birch Ln', type: this.t('ROW_TOWNHOUSE'), status: this.t('ROW_ACTIVE'), price: '348,000' },
    ];
  }

  get progress() {
    return {
      id: 'p1',
      title: this.t('PROGRESS_TITLE'),
      subtitle: 'Austin, TX 78704',
      percent: 65,
      stages: [
        { label: this.t('STAGE_OFFER'), status: 'completed' as const },
        { label: this.t('STAGE_INSPECTION'), status: 'completed' as const },
        { label: this.t('STAGE_FINANCING'), status: 'active' as const },
        { label: this.t('STAGE_CLOSING'), status: 'inactive' as const },
      ],
    };
  }

  get property(): UxPropertyData {
    return {
      id: 'pr1',
      title: '1234 Oak Ridge Dr',
      location: 'Austin, TX 78704',
      price: 425000,
      status: 'AVAILABLE',
      listingType: 'FOR_SALE',
      categoryName: this.t('PROP_CATEGORY'),
      typeName: this.t('PROP_TYPE'),
      bedrooms: 4,
      bathrooms: 3,
      squareFeet: 2450,
      isFeatured: true,
      roi: 8.4,
      canEdit: true,
    };
  }

  get quickActions(): UxQuickAction[] {
    return [
      { id: 'new-listing', label: this.t('QA_NEW_LISTING'), icon: 'plus', tone: 'brand' as const, subtitle: this.t('QA_SUB_NEW_LISTING') },
      { id: 'schedule', label: this.t('QA_SCHEDULE'), icon: 'calendar', tone: 'info', subtitle: this.t('QA_SUB_SCHEDULE') },
      { id: 'upload', label: this.t('QA_UPLOAD'), icon: 'upload', tone: 'success', subtitle: this.t('QA_SUB_UPLOAD') },
      { id: 'team', label: this.t('QA_ADD_TEAM'), icon: 'user-plus', tone: 'neutral' },
      { id: 'report', label: this.t('QA_REPORT'), icon: 'alert-triangle', tone: 'warning', badge: '3' },
      { id: 'export', label: this.t('QA_EXPORT'), icon: 'download', tone: 'neutral' },
    ];
  }

  get alerts(): UxAlertItem[] {
    return [
      { id: 'a1', tone: 'danger', title: this.t('ALERT_1'), message: this.t('ALERT_1_MSG'), timestamp: '2d', icon: 'calendar', actionLabel: this.t('ALERT_ACTION') },
      { id: 'a2', tone: 'warning', title: this.t('ALERT_2'), message: this.t('ALERT_2_MSG'), timestamp: '1d', icon: 'file-text', actionLabel: this.t('ALERT_ACTION') },
      { id: 'a3', tone: 'info', title: this.t('ALERT_3'), message: this.t('ALERT_3_MSG'), timestamp: '3h', icon: 'banknote', actionLabel: this.t('ALERT_ACTION') },
    ];
  }

  get pipelineStages(): UxPipelineStage[] {
    return [
      { id: 'requested', label: this.t('PIPELINE_STAGE_REQUESTED'), count: 14, tone: 'info' },
      { id: 'scheduled', label: this.t('PIPELINE_STAGE_SCHEDULED'), count: 9, tone: 'brand' },
      { id: 'in-progress', label: this.t('PIPELINE_STAGE_IN_PROGRESS'), count: 6, tone: 'warning', status: 'active' },
      { id: 'reported', label: this.t('PIPELINE_STAGE_REPORTED'), count: 11, tone: 'success' },
    ];
  }

  get donutTotal(): number {
    return 40;
  }

  get donutSegments(): DonutSegment[] {
    return [
      { label: this.t('DONUT_SEG_1'), value: 22, percent: 55, color: 'var(--ds-viz-series-1)' },
      { label: this.t('DONUT_SEG_2'), value: 12, percent: 30, color: 'var(--ds-viz-series-2)' },
      { label: this.t('DONUT_SEG_3'), value: 6, percent: 15, color: 'var(--ds-viz-series-3)' },
    ];
  }

  get barData(): BarChartData[] {
    return [
      { month: 'Jan', completed: 12, target: 20, isCurrent: false },
      { month: 'Feb', completed: 18, target: 20, isCurrent: false },
      { month: 'Mar', completed: 24, target: 25, isCurrent: false },
      { month: 'Apr', completed: 21, target: 25, isCurrent: false },
      { month: 'May', completed: 28, target: 25, isCurrent: false },
      { month: 'Jun', completed: 15, target: 25, isCurrent: true },
    ];
  }
}