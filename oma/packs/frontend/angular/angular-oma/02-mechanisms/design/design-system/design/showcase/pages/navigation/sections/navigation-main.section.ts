import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import {
  DsBadgeComponent,
  DsBreadcrumbComponent,
  DsIconMenuComponent,
  DsMenuPanelComponent,
  DsNavComponent,
  DsPaginationComponent,
  DsTabsComponent,
} from '../../../../components';
import type { DsBreadcrumbItem, DsIconMenuItem, DsMenuSection, DsMenuTab, DsNavItem, DsTabItem } from '../../../../components';

/**
 * NavigationMainSection — dumb section (OMA sections/).
 * Navigation patterns: ds-nav (underline / pills / segmented) + vertical list nav,
 * subnav with active state, tabs with brand underline.
 */
@Component({
  selector: '[navigation-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsBadgeComponent, DsBreadcrumbComponent, DsIconMenuComponent, DsMenuPanelComponent, DsNavComponent, DsPaginationComponent, DsTabsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="horizontal" [title]="'SHOWCASE_NAVIGATION.HORIZONTAL_TITLE' | transloco">
      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">Underline</p>
        <ds-nav [items]="navUnderline" size="md" />
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">Pills</p>
        <ds-nav [items]="navPills" variant="pills" size="sm" />
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-400">Segmented</p>
        <ds-nav [items]="navSegmented" variant="segmented" size="sm" />
      </div>
    </ds-container>

    <ds-container kind="section" name="vertical" [title]="'SHOWCASE_NAVIGATION.VERTICAL_TITLE' | transloco">
      <div class="flex h-[480px] gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <ds-icon-menu
          name="demo"
          [items]="iconMenuItems"
          [activeValue]="activeIconArea"
          [scrollable]="true"
          [surface]="'color-mix(in oklab, var(--ds-color-brand-primary) 6%, transparent)'"
          (valueChange)="onIconArea($event)"
          style="width: 3.5rem; border-radius: var(--ds-radius-md); border: 1px solid var(--ds-border-default);"
        />
        <ds-menu-panel
          name="demo"
          [title]="panelTitle"
          [subtitle]="panelSubtitle"
          [tabs]="panelTabs"
          [sections]="panelSections"
          [activeTab]="activePanelTab"
          (tabChange)="onPanelTab($event)"
          style="width: 260px; border-radius: var(--ds-radius-md); border: 1px solid var(--ds-border-default); overflow: hidden;"
        />
        <div class="flex-1 flex items-start justify-center pt-20">
          <p class="text-sm text-gray-400">Area: <span class="font-medium text-brand-700 dark:text-brand-300">{{ activeIconArea }}</span> · Tab: <span class="font-medium text-brand-700 dark:text-brand-300">{{ activePanelTab }}</span></p>
        </div>
      </div>
    </ds-container>

    <ds-container kind="section" name="navigation" [title]="'SHOWCASE_NAVIGATION.TITLE' | transloco">
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div class="rounded-2xl border border-brand-300 bg-white p-4 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Menu</p>
          <nav class="flex flex-col gap-0.5">
            <a class="flex items-center gap-2.5 rounded-lg bg-brand-50 px-3 py-2.5 text-sm font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path><path d="M17 7a5 5 0 0 1 0 10h5"></path><path d="m19 12 3 3"></path></svg>
              Invoices <ds-badge tone="warning" [class.ds-badge--dense]="true">12</ds-badge>
            </a>
            <a class="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              Payments
            </a>
            <a class="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 9a5 5 0 0 1 0 10"></path><path d="M19 19a5 5 0 0 1 0-10"></path><path d="M17 14.5h6.5a2 2 0 0 1 2 6.5a2 2 0 0 1 0-5"></path></svg>
              Ports
            </a>
            <a class="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a5 5 0 0 1 0-10"></path><path d="M20 6h2a5 5 0 0 1 2 10a5 5 0 0 1 0-10z"></path><path d="M18 12.5h2.5a4 4 0 0 1 2.5 5.5a4 4 0 0 1 0-4.5"></path></svg>
              Suppliers
            </a>
          </nav>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-4 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Tabs</p>
          <ds-tabs
            name="showcase"
            [items]="tabsItems"
            [activeId]="activeTabId"
            (tabChange)="onTabChange($event)"
          />
          <div class="mt-4 flex flex-col gap-1">
            <a class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 19 3 0 3-6h3a2 2 0 0 1-3-2v4z"></path><path d="M9 19v-3h4"></path><path d="M9 19v-5a2 2 0 0 1 2-5v-4z"></path></svg>
              Validate invoices
            </a>
            <a class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><path d="M14 2v6h6"></path></svg>
              Report a problem
            </a>
            <a class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12a10 10 0 1 1-6.218-8.686"></path><path d="M22 12a10 10 0 1 1-6.218-8.686a3.5 3.5 0 0 1-3.5-3.5"></path><path d="M22 12a10 10 0 1 1-6.218-8.686a1.25 1.25 0 0 1-1.25-1.25"></path></svg>
              Help center
            </a>
          </div>
        </div>

        <div class="rounded-2xl border border-brand-300 bg-white p-4 dark:border-brand-800 dark:bg-gray-900">
          <p class="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Breadcrumb</p>
          <div class="px-3">
            <ds-breadcrumb name="showcase" [items]="breadcrumbItems" size="sm" />
          </div>
          <div class="mt-4 flex flex-col gap-2">
            <p class="text-sm font-medium text-gray-700 dark:text-gray-300">Pagination</p>
            <ds-pagination name="showcase" [page]="page" [total]="12" size="sm" (pageChange)="onPageChange($event)" />
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class NavigationMainSection {
  protected activeIconArea = 'admin';
  protected activePanelTab = 'main';

  protected readonly iconMenuItems: DsIconMenuItem[] = [
    { id: 'admin', icon: 'settings', title: 'Admin' },
    { id: 'base', icon: 'home', title: 'Base' },
    { id: 'biz', icon: 'credit-card', title: 'Biz' },
    { id: 'market', icon: 'trending-up', title: 'Market' },
    { id: 'rental', icon: 'key', title: 'Rental' },
  ];

  /** One app config per icon-strip area: the WHOLE menu changes per area. */
  protected readonly areaConfigs: Record<string, {
    title: string;
    subtitle: string;
    tabs: DsMenuTab[];
    sectionsByTab: Record<string, DsMenuSection[]>;
  }> = {
    admin: {
      title: 'InvesAdmin',
      subtitle: 'ADMIN MASTER',
      tabs: [
        { id: 'main', icon: 'home', title: 'Main' },
        { id: 'users', icon: 'users', title: 'Users' },
        { id: 'audit', icon: 'activity', title: 'Audit' },
      ],
      sectionsByTab: {
        main: [
          { id: 'main', label: 'Main', items: [
            { label: 'Dashboard', icon: 'home' },
            { label: 'Inventory', icon: 'package', children: [
              { label: 'All items', icon: 'package' },
              { label: 'Warehouses', icon: 'home' },
              { label: 'Movements', icon: 'activity' },
            ] },
            { label: 'Orders', icon: 'key' },
          ] },
        ],
        users: [
          { id: 'users', label: 'Users', items: [
            { label: 'All users', icon: 'users' },
            { label: 'Roles', icon: 'lock' },
            { label: 'Permissions', icon: 'key' },
          ] },
          { id: 'segments', label: 'Segments', icon: 'pie-chart', items: [
            { label: 'VIP', icon: 'star' },
            { label: 'Internal', icon: 'users' },
          ] },
        ],
        audit: [
          { id: 'audit', label: 'Audit', items: [
            { label: 'Audit log', icon: 'activity' },
            { label: 'System logs', icon: 'file-text' },
          ] },
        ],
      },
    },
    base: {
      title: 'InvesBase',
      subtitle: 'MASTER DATA',
      tabs: [
        { id: 'main', icon: 'home', title: 'Main' },
        { id: 'catalog', icon: 'package', title: 'Catalog' },
      ],
      sectionsByTab: {
        main: [
          { id: 'main', label: 'Main', items: [
            { label: 'Dashboard', icon: 'home' },
            { label: 'Warehouses', icon: 'home' },
          ] },
        ],
        catalog: [
          { id: 'catalog', label: 'Catalog', items: [
            { label: 'Products', icon: 'package' },
            { label: 'Categories', icon: 'pie-chart' },
            { label: 'Suppliers', icon: 'users' },
          ] },
        ],
      },
    },
    biz: {
      title: 'InvesBiz',
      subtitle: 'BUSINESS',
      tabs: [
        { id: 'main', icon: 'home', title: 'Main' },
        { id: 'billing', icon: 'credit-card', title: 'Billing' },
      ],
      sectionsByTab: {
        main: [
          { id: 'main', label: 'Main', items: [
            { label: 'Dashboard', icon: 'home' },
            { label: 'Customers', icon: 'users' },
            { label: 'Leads', icon: 'trending-up' },
          ] },
        ],
        billing: [
          { id: 'billing', label: 'Billing', items: [
            { label: 'Invoices', icon: 'file-text' },
            { label: 'Payments', icon: 'credit-card' },
          ] },
        ],
      },
    },
    market: {
      title: 'InvesMarket',
      subtitle: 'MARKETPLACE',
      tabs: [
        { id: 'main', icon: 'home', title: 'Main' },
        { id: 'market', icon: 'trending-up', title: 'Market' },
      ],
      sectionsByTab: {
        main: [
          { id: 'main', label: 'Main', items: [
            { label: 'Dashboard', icon: 'home' },
            { label: 'Listings', icon: 'package' },
          ] },
        ],
        market: [
          { id: 'market', label: 'Market', items: [
            { label: 'Trends', icon: 'trending-up' },
            { label: 'Demand', icon: 'activity' },
          ] },
        ],
      },
    },
    rental: {
      title: 'InvesRental',
      subtitle: 'RENTALS',
      tabs: [
        { id: 'main', icon: 'home', title: 'Main' },
        { id: 'properties', icon: 'key', title: 'Properties' },
      ],
      sectionsByTab: {
        main: [
          { id: 'main', label: 'Main', items: [
            { label: 'Dashboard', icon: 'home' },
            { label: 'Calendar', icon: 'calendar' },
          ] },
        ],
        properties: [
          { id: 'properties', label: 'Properties', items: [
            { label: 'All properties', icon: 'key' },
            { label: 'Owners', icon: 'users' },
            { label: 'Contracts', icon: 'file-text' },
          ] },
        ],
      },
    },
  };

  /** Derived state of the ACTIVE area: whole menu (title, tabs, sections of active tab). */
  protected get areaConfig(): typeof this.areaConfigs['admin'] {
    return this.areaConfigs[this.activeIconArea];
  }

  protected get panelTitle(): string {
    return this.areaConfig.title;
  }

  protected get panelSubtitle(): string {
    return this.areaConfig.subtitle;
  }

  protected get panelTabs(): DsMenuTab[] {
    return this.areaConfig.tabs;
  }

  protected get panelSections(): DsMenuSection[] {
    return this.areaConfig.sectionsByTab[this.activePanelTab] ?? [];
  }

  protected onPanelTab(tabId: string): void {
    this.activePanelTab = tabId;
  }

  protected onIconArea(areaId: string): void {
    this.activeIconArea = areaId;
    this.activePanelTab = this.areaConfigs[areaId].tabs[0]?.id ?? 'main';
  }

  protected activeTabId = 'all';

  protected readonly tabsItems: DsTabItem[] = [
    { id: 'all', label: 'All' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'po', label: 'P.O.' },
  ];

  protected readonly breadcrumbItems: DsBreadcrumbItem[] = [
    { label: 'Portal' },
    { label: 'Invoices' },
    { label: 'FAC-2026-0842' },
  ];

  protected page = 1;

  protected onTabChange(tabId: string): void {
    this.activeTabId = tabId;
  }

  protected onPageChange(p: number): void {
    this.page = p;
  }

  protected readonly navUnderline: DsNavItem[] = [
    { label: 'Dashboard', active: true },
    { label: 'Inventory' },
    { label: 'Orders' },
    { label: 'Warehouses' },
    { label: 'Reports' },
    { label: 'Settings' },
  ];

  protected readonly navPills: DsNavItem[] = [
    { label: 'All', active: true },
    { label: 'Active' },
    { label: 'Pending' },
    { label: 'Archived' },
  ];

  protected readonly navSegmented: DsNavItem[] = [
    { label: 'Overview', active: true },
    { label: 'Details' },
    { label: 'History' },
  ];
}