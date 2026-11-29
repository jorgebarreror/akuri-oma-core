import { ThemeMode } from '../../design/system/themes/theme.model';
import { SupportedLang } from '../../design/system/services/language.service';

export interface DashboardPrefs {
  timezone: string;
  location: string;
  currency: string;
  defaultModule: string;
}

export interface DsInspectorPrefs {
  /** Master toggle for the OMA structural overlay */
  enabled: boolean;
  /** Highlight areas (structural blocks: header, body, footer) */
  showAreas: boolean;
  /** Highlight rows */
  showRows: boolean;
  /** Highlight sections */
  showSections: boolean;
  /** Highlight sub-sections (sections nested inside blocks/areas) */
  showSubsections: boolean;
  /** Highlight forms */
  showForms: boolean;
  /** Highlight hardcoded colors (not using var(--ds-*)) */
  showHardcodedColors: boolean;
  /** Highlight structural errors (missing data-container, LP05, etc.) */
  showErrors: boolean;
}

export interface AppSettings {
  themeName: string;
  themeMode: ThemeMode;
  language: SupportedLang;
  fabVisible: boolean;
  useMockData: boolean;
  iconStripOpen: boolean;
  menuPanelOpen: boolean;
  dashboard: DashboardPrefs;
  dsInspector: DsInspectorPrefs;
  visibleTools: Record<string, boolean>;
  /** Per-app default page route, e.g. { invesmarket: '/main/invesmarket/buyer/dashboard' } */
  defaultPages: Record<string, string>;
  /** Per-app default tab, e.g. { invesmarket: 'buyer' } — resolved at boot to land on the right tab */
  defaultTabs: Record<string, string>;
}

export const DEFAULT_DS_INSPECTOR: DsInspectorPrefs = {
  enabled: false,
  showAreas: true,
  showRows: true,
  showSections: true,
  showSubsections: true,
  showForms: true,
  showHardcodedColors: true,
  showErrors: true,
};

export const DEFAULT_SETTINGS: AppSettings = {
  themeName: 'invesnetwork',
  themeMode: 'light',
  language: 'en',
  fabVisible: true,
  useMockData: false,
  iconStripOpen: true,
  menuPanelOpen: true,
  dashboard: {
    timezone: 'America/New_York',
    location: 'United States',
    currency: 'USD',
    defaultModule: 'invesbase',
  },
  dsInspector: DEFAULT_DS_INSPECTOR,
  visibleTools: {},
  defaultPages: {},
  defaultTabs: {},
};