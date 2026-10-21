export type ColWidth = 'flex-1' | 'w-64' | 'w-80' | 'w-96' | 'col-span-3' | 'col-span-4' | 'col-span-5' | 'col-span-8' | 'col-span-12';

export interface LayoutCol {
  id: string;
  width: ColWidth;
  sections: string[];
}

export interface LayoutRow {
  id: string;
  cols: LayoutCol[];
}

export interface LayoutPage {
  id: string;
  label: string;
  sections: string[];
}

export interface DashboardLayoutPreference {
  dashboardId: string;
  version: number;
  desktop: LayoutRow[];
  mobile: LayoutPage[];
}

export interface DashboardLayoutRegistry {
  dashboardId: string;
  sectionMap: Record<string, { label: string; defaultWidth: ColWidth }>;
}

export const DEFAULT_BUYER_LAYOUT: DashboardLayoutPreference = {
  dashboardId: 'buyer-property-dashboard',
  version: 1,
  desktop: [
    {
      id: 'row-1',
      cols: [
        {
          id: 'col-main-1',
          width: 'flex-1',
          sections: ['content-property-command', 'content-invesflow'],
        },
      ],
    },
    {
      id: 'row-2',
      cols: [
        { id: 'col-main-2', width: 'flex-1', sections: ['content-status-cards'] },
      ],
    },
    {
      id: 'row-3',
      cols: [
        { id: 'col-main-3', width: 'flex-1', sections: ['content-task-engine'] },
      ],
    },
    {
      id: 'row-4',
      cols: [
        {
          id: 'col-main-4',
          width: 'flex-1',
          sections: [
            'content-financing-summary',
            'content-transaction-team',
            'content-activity-timeline',
          ],
        },
        {
          id: 'col-sidebar-1',
          width: 'w-64',
          sections: [
            'sidebar-calendar',
            'sidebar-key-dates',
            'sidebar-insights',
            'content-property-snapshot',
          ],
        },
      ],
    },
  ],
  mobile: [
    { id: 'm-page-1', label: 'Dashboard', sections: ['content-status-cards', 'content-task-engine', 'content-property-command'] },
    { id: 'm-page-2', label: 'Team', sections: ['content-transaction-team', 'content-activity-timeline', 'sidebar-key-dates'] },
    { id: 'm-page-3', label: 'Finances', sections: ['content-financing-summary', 'content-property-snapshot', 'sidebar-insights'] },
    { id: 'm-page-4', label: 'Calendar', sections: ['sidebar-calendar'] },
  ],
};

export const BUYER_SECTION_CATALOG: Record<string, { label: string; defaultWidth: ColWidth }> = {
  'content-property-command': { label: 'Property Command', defaultWidth: 'flex-1' },
  'content-invesflow': { label: 'InvesFlow Steps', defaultWidth: 'flex-1' },
  'content-status-cards': { label: 'Status Cards', defaultWidth: 'flex-1' },
  'content-task-engine': { label: 'Task Engine', defaultWidth: 'flex-1' },
  'content-financing-summary': { label: 'Financing Summary', defaultWidth: 'flex-1' },
  'content-transaction-team': { label: 'Transaction Team', defaultWidth: 'flex-1' },
  'content-activity-timeline': { label: 'Activity Timeline', defaultWidth: 'flex-1' },
  'content-property-snapshot': { label: 'Property Snapshot', defaultWidth: 'w-64' },
  'sidebar-calendar': { label: 'Calendar', defaultWidth: 'w-64' },
  'sidebar-key-dates': { label: 'Key Dates', defaultWidth: 'w-64' },
  'sidebar-insights': { label: 'Agent Insights', defaultWidth: 'w-64' },
};

export const BUYER_CONSOLE_SECTION_CATALOG: Record<string, { label: string; defaultWidth: ColWidth }> = {
  'content-ai-task-engine': { label: 'AI Task Engine', defaultWidth: 'col-span-3' },
  'content-ai-command-center': { label: 'AI Command Center', defaultWidth: 'col-span-4' },
  'content-calendar-key-dates': { label: 'Calendar & Key Dates', defaultWidth: 'col-span-5' },
  'content-property-discovery': { label: 'Property Discovery', defaultWidth: 'col-span-8' },
  'content-buyer-score': { label: 'Buyer Score', defaultWidth: 'col-span-4' },
  'content-buyer-goals': { label: 'Buyer Goals', defaultWidth: 'col-span-4' },
  'content-active-transactions': { label: 'Active Transactions', defaultWidth: 'col-span-3' },
  'content-financing-lending': { label: 'Financing & Lending', defaultWidth: 'col-span-3' },
  'content-portfolio-overview': { label: 'Portfolio Overview', defaultWidth: 'col-span-3' },
  'content-lending-opportunities': { label: 'Lending Opportunities', defaultWidth: 'col-span-3' },
  'content-deals-evaluated': { label: 'Deals Evaluated', defaultWidth: 'col-span-3' },
  'content-watchlist': { label: 'Watchlist', defaultWidth: 'col-span-3' },
  'content-market-pulse': { label: 'Market Pulse', defaultWidth: 'col-span-3' },
  'content-ai-insights': { label: 'AI Insights', defaultWidth: 'col-span-3' },
  'content-my-team': { label: 'My Team', defaultWidth: 'col-span-3' },
  'content-documents': { label: 'Documents', defaultWidth: 'col-span-3' },
  'content-activity-timeline': { label: 'Activity Timeline', defaultWidth: 'col-span-3' },
  'content-quick-actions': { label: 'Quick Actions', defaultWidth: 'col-span-3' },
};

export const DEFAULT_BUYER_CONSOLE_LAYOUT: DashboardLayoutPreference = {
  dashboardId: 'invesmarket-buyer-console',
  version: 1,
  desktop: [
    {
      id: 'row-1',
      cols: [
        { id: 'col-1-1', width: 'col-span-3', sections: ['content-ai-task-engine'] },
        { id: 'col-1-2', width: 'col-span-4', sections: ['content-ai-command-center'] },
        { id: 'col-1-3', width: 'col-span-5', sections: ['content-calendar-key-dates'] },
      ],
    },
    {
      id: 'row-2',
      cols: [
        { id: 'col-2-1', width: 'col-span-8', sections: ['content-property-discovery'] },
        { id: 'col-2-2', width: 'col-span-4', sections: ['content-buyer-score', 'content-buyer-goals'] },
      ],
    },
    {
      id: 'row-3',
      cols: [
        { id: 'col-3-1', width: 'col-span-3', sections: ['content-active-transactions'] },
        { id: 'col-3-2', width: 'col-span-3', sections: ['content-financing-lending'] },
        { id: 'col-3-3', width: 'col-span-3', sections: ['content-portfolio-overview'] },
        { id: 'col-3-4', width: 'col-span-3', sections: ['content-lending-opportunities'] },
      ],
    },
    {
      id: 'row-4',
      cols: [
        { id: 'col-4-1', width: 'col-span-3', sections: ['content-deals-evaluated'] },
        { id: 'col-4-2', width: 'col-span-3', sections: ['content-watchlist'] },
        { id: 'col-4-3', width: 'col-span-3', sections: ['content-market-pulse'] },
        { id: 'col-4-4', width: 'col-span-3', sections: ['content-ai-insights'] },
      ],
    },
    {
      id: 'row-5',
      cols: [
        { id: 'col-5-1', width: 'col-span-3', sections: ['content-my-team'] },
        { id: 'col-5-2', width: 'col-span-3', sections: ['content-documents'] },
        { id: 'col-5-3', width: 'col-span-3', sections: ['content-activity-timeline'] },
        { id: 'col-5-4', width: 'col-span-3', sections: ['content-quick-actions'] },
      ],
    },
  ],
  mobile: [
    {
      id: 'm-page-1',
      label: 'Dashboard',
      sections: [
        'content-ai-task-engine',
        'content-ai-command-center',
        'content-calendar-key-dates',
        'content-property-discovery',
        'content-quick-actions',
      ],
    },
    {
      id: 'm-page-2',
      label: 'Análisis',
      sections: [
        'content-buyer-score',
        'content-buyer-goals',
        'content-deals-evaluated',
        'content-watchlist',
        'content-market-pulse',
        'content-ai-insights',
      ],
    },
    {
      id: 'm-page-3',
      label: 'Financiero',
      sections: [
        'content-active-transactions',
        'content-financing-lending',
        'content-portfolio-overview',
        'content-lending-opportunities',
      ],
    },
    {
      id: 'm-page-4',
      label: 'Equipo',
      sections: [
        'content-my-team',
        'content-documents',
        'content-activity-timeline',
      ],
    },
  ],
};