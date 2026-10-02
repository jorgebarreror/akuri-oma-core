/* UX layer — application-specific components that compose ds-* primitives.
   ux-* and adopted ds-* components carry domain vocabulary (real estate, flows,
   listings) and depend ONLY on shared/design + tokens. Grouped by functional
   block (layout/actions/forms/navigation/feedback/display/dashboard).
   See README.md (DS-UX-STD-001). */

// ─── layout/ — page structure & shells ───────────────────────
export { UxHeaderComponent } from './layout/header/header.component';
export { UxPageTitleComponent } from './layout/page-title/page-title.component';
export { UxSideBoxComponent } from './layout/side-box/side-box.component';
export { UxSectionOutletComponent } from './layout/section-outlet/section-outlet.component';
export { UxCardComponent } from './layout/card/card.component';
export { UxDashboardLayoutService } from './layout/dashboard-layout/dashboard-layout.service';
export type {
  UxDashboardLayoutPreference,
  UxLayoutRow,
  UxLayoutCol,
  UxLayoutPage,
  UxColWidth,
  UxSectionCatalogEntry,
  UxCatalogSection,
} from './layout/dashboard-layout/dashboard-layout.model';
export { UxDashboardShellComponent } from './layout/dashboard-shell/dashboard-shell.component';
export { DsPageGroupNavComponent } from './layout/ds-page-group-nav/ds-page-group-nav.component';
export type { PageGroupConfig } from './layout/ds-page-group-nav/ds-page-group-nav.component';
export { DsPanelContainer } from './layout/panels/ds-panel.container';
export { DsPanelHeaderContainer } from './layout/panels/ds-panel-header.container';
export { DsPanelBodyContainer } from './layout/panels/ds-panel-body.container';
export { DsPanelModalContainer } from './layout/panels/ds-panel-modal.container';

// ─── actions/ — action bars & tiles ──────────────────────────
export { UxCrudActionsComponent } from './actions/crud-actions/crud-actions.component';
export type { UxCrudMode } from './actions/crud-actions/crud-actions.component';
export { UxDashboardActionsComponent } from './actions/dashboard-actions/dashboard-actions.component';
export { UxListActionsComponent } from './actions/list-actions/list-actions.component';
export { UxQuickActionsComponent } from './actions/quick-actions/quick-actions.component';
export type { UxQuickAction, UxQuickActionTone } from './actions/quick-actions/quick-actions.component';

// ─── forms/ — input & filter controls ────────────────────────
export { UxFilterBarComponent } from './forms/filter-bar/filter-bar.component';
export type { UxFilterOption } from './forms/filter-bar/filter-bar.component';
export { UxToggleComponent } from './forms/toggle/toggle.component';
export { DsToggleComponent } from './forms/ds-toggle/ds-toggle.component';

// ─── feedback/ — banners, panels & transient feedback ────────
export { UxPageBannerComponent } from './feedback/page-banner/page-banner.component';
export { UxAlertPanelComponent } from './feedback/alert-panel/alert-panel.component';
export type { UxAlertItem, UxAlertTone } from './feedback/alert-panel/alert-panel.component';
export { DsErrorBannerComponent } from './feedback/ds-error-banner/ds-error-banner.component';
export { DsNotificationBannerComponent } from './feedback/ds-notification-banner/ds-notification-banner.component';

// ─── display/ — data presentation widgets ────────────────────
export { UxSkeletonComponent } from './display/skeleton/skeleton.component';
export { UxPropertyCardComponent } from './display/property-card/property-card.component';
export type {
  UxPropertyData,
  UxPropertyStatus,
  UxPropertyListingType,
  UxPropertyViewMode,
} from './display/property-card/property-card.component';
export { UxKpiGridComponent } from './display/kpi-grid/kpi-grid.component';
export type { UxKpiItem, UxKpiTone } from './display/kpi-grid/kpi-grid.component';
export { UxChartCardComponent } from './display/chart-card/chart-card.component';
export { UxRecentListComponent } from './display/recent-list/recent-list.component';
export type { UxRecentItem, UxRecentTone } from './display/recent-list/recent-list.component';
export { UxDataTableCardComponent } from './display/data-table-card/data-table-card.component';
export { UxAgendaListComponent } from './display/agenda-list/agenda-list.component';
export type { UxAgendaItem } from './display/agenda-list/agenda-list.component';
export { UxProgressItemComponent } from './display/progress-item/progress-item.component';
export type { UxProgressItemData, UxProgressStage, UxProgressStageStatus } from './display/progress-item/progress-item.component';
export { UxPipelineListComponent } from './display/pipeline-list/pipeline-list.component';
export type { UxPipelineStage, UxPipelineTone } from './display/pipeline-list/pipeline-list.component';
export { UxActivityTimelineComponent } from './display/activity-timeline/activity-timeline.component';
export type { UxTimelineEvent, UxTimelineDensity } from './display/activity-timeline/activity-timeline.component';
export { DsStatusBadgeComponent } from './display/ds-status-badge/ds-status-badge.component';
export type { StatusBadgeVariant, StatusBadgeStyle } from './display/ds-status-badge/ds-status-badge.component';
export { DsDonutChartComponent } from './display/ds-donut-chart/ds-donut-chart.component';
export type { DonutSegment } from './display/ds-donut-chart/ds-donut-chart.component';
export { DsBarChartComponent } from './display/ds-bar-chart/ds-bar-chart.component';
export type { BarChartData } from './display/ds-bar-chart/ds-bar-chart.component';

// ─── dashboard/ — layout designer & sidebox ──────────────────
export { UxDashboardDesignerComponent } from './dashboard/dashboard-designer/dashboard-designer.component';
export { DsDashboardDesignerSidebox } from './dashboard/ds-dashboard-designer-sidebox/ds-dashboard-designer-sidebox.component';