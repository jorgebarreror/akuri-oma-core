/* design-system components barrel — one entry per CATEGORY.
   Each category is a folder with its own index.ts. Functional blocks:
     layout/     — outside-in primitives (ds-container unico: kind=page|container|row|section|subsection)
     actions/    — user actions (ds-button, ds-fab)
     form/       — every data-entry control + form blocks (forms AND filters live here)
     navigation/ — nav, menu, tabs, breadcrumb, pagination
     feedback/   — alert, notification, toast, modal (transient attention/overlays)
     display/    — presentational + data display (badge, chart, empty-state, icon, kpi-card, surface, table)
   Components are standalone + OnPush and use ONLY design tokens + Tailwind. */
export * from './layout';
export { DsFabComponent } from './actions/ds-fab.component';
export { DsButtonComponent } from './actions/button/button.component';
export { DsIconComponent } from './display/icon/icon.component';
export { DsBadgeComponent } from './display/badge/badge.component';
export { DsSurfaceComponent } from './display/surface/surface.component';
export { DsEmptyStateComponent } from './display/empty-state/empty-state.component';
export { DsTableComponent } from './display/table/table.component';
export type { DsTableColumn, DsTableRow } from './display/table/table.component';
export { DsKpiCardComponent } from './display/kpi-card/kpi-card.component';
export { DsChartComponent } from './display/chart/chart.component';
export { DsImageComponent } from './display/image/image.component';
export { DsMediaComponent } from './display/media/media.component';
export { DsAlertComponent } from './feedback/alert/alert.component';
export { DsNotificationComponent } from './feedback/notification/notification.component';
export { DsModalComponent } from './feedback/modal/modal.component';
export { DsToastComponent } from './feedback/toast/toast.component';
export type { DsToastTone } from './feedback/toast/toast.component';
export { DsNavComponent } from './navigation/nav/nav.component';
export type { DsNavItem, DsNavVariant, DsNavSize } from './navigation/nav/nav.component';
export { DsMenuPanelComponent } from './navigation/menu/menu-panel.component';
export type { DsMenuTab, DsMenuSection, DsMenuItem, DsMenuChildItem } from './navigation/menu/menu-panel.component';
export { DsIconMenuComponent } from './navigation/menu/icon-menu.component';
export type { DsIconMenuItem } from './navigation/menu/icon-menu.component';
export { DsTabsComponent } from './navigation/tabs/tabs.component';
export type { DsTabItem, DsTabsVariant, DsTabsSize } from './navigation/tabs/tabs.component';
export { DsBreadcrumbComponent } from './navigation/breadcrumb/breadcrumb.component';
export type { DsBreadcrumbItem, DsBreadcrumbSize } from './navigation/breadcrumb/breadcrumb.component';
export { DsPaginationComponent } from './navigation/pagination/pagination.component';
export type { DsPaginationSize } from './navigation/pagination/pagination.component';
export { DsFormFieldComponent } from './form/field/form-field.component';
export type { DsFormFieldState } from './form/field/form-field.component';
export { DsFormGridComponent } from './form/grid/form-grid.component';
export type { DsFormGridCols } from './form/grid/form-grid.component';
export { DsFormInputComponent } from './form/input/form-input.component';
export { DsFormCheckboxComponent } from './form/checkbox/form-checkbox.component';
export { DsFormRadioComponent } from './form/radio/form-radio.component';
export { DsFormSwitchComponent } from './form/switch/form-switch.component';
export { DsFormTextareaComponent } from './form/textarea/form-textarea.component';
export { DsFormHintComponent } from './form/hint/form-hint.component';
export { DsFormActionsComponent } from './form/actions/form-actions.component';
export { DsFormSectionComponent } from './form/section/form-section.component';
export { DsFormSelectComponent } from './form/select/form-select.component';
export type { DsFormSelectOption, DsFormSelectState } from './form/select/form-select.component';
export { DsFormDateComponent } from './form/date/form-date.component';
export type { DsFormDateState } from './form/date/form-date.component';
export { DsFormDateRangeComponent } from './form/date/form-date-range.component';
export type { DsFormDateRangeState, DsFormDateRangeValue } from './form/date/form-date-range.component';
export { DsFormTimeComponent } from './form/time/form-time.component';
export type { DsFormTimeState } from './form/time/form-time.component';
export { DsFormTimeRangeComponent } from './form/time/form-time-range.component';
export type { DsFormTimeRangeState, DsFormTimeRangeValue } from './form/time/form-time-range.component';
export { DsFormUploadComponent } from './form/upload/form-upload.component';
export type { DsFormUploadState, DsFormUploadStatus, DsFormUploadFile, DsFormUploadConfig } from './form/upload/form-upload.component';
export { DsFilterBarComponent } from './form/filter-bar/form-filter-bar.component';