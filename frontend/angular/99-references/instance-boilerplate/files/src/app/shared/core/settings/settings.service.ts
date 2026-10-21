import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AppSettings, DEFAULT_SETTINGS, DashboardPrefs, DsInspectorPrefs } from './settings.model';

const STORAGE_KEY = 'inv_settings';

// Legacy keys — migrated on first load when inv_settings is absent
const LEGACY = {
  themeName: 'inv_theme_name',
  themeMode: 'inv_theme_mode',
  fabVisible: 'inv_fab_visible',
  useMockData: 'inv_mock_data',
  language: 'inv_lang',
  iconStripOpen: 'inv_layout_icon_strip',
  menuPanelOpen: 'inv_layout_menu_panel',
  dashboard: 'inv_dashboard_settings',
} as const;

function clone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly settings = signal<AppSettings>(this._load());

  constructor() {
    // Persist to localStorage on every change (single source of truth)
    if (this.isBrowser) {
      effect(() => {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings())); }
        catch { /* quota exceeded */ }
      });
    }
  }

  /** Update a top-level setting key. */
  update<K extends keyof AppSettings>(key: K, value: AppSettings[K]): void {
    this.settings.update(s => ({ ...s, [key]: value }));
  }

  /** Update a nested dashboard preference. */
  updateDashboard<K extends keyof DashboardPrefs>(key: K, value: DashboardPrefs[K]): void {
    this.settings.update(s => ({ ...s, dashboard: { ...s.dashboard, [key]: value } }));
  }

  /** Update a nested ds-inspector preference. */
  updateOmaInspector<K extends keyof DsInspectorPrefs>(key: K, value: DsInspectorPrefs[K]): void {
    this.settings.update(s => ({
      ...s,
      dsInspector: { ...s.dsInspector, [key]: value },
    }));
  }

  /** Set the default page route for a given app. */
  setDefaultPage(appId: string, route: string): void {
    this.settings.update(s => ({
      ...s,
      defaultPages: { ...s.defaultPages, [appId]: route },
    }));
  }

  /** Remove the default page for a given app (falls back to first nav item). */
  clearDefaultPage(appId: string): void {
    this.settings.update(s => {
      const { [appId]: _, ...rest } = s.defaultPages;
      return { ...s, defaultPages: rest };
    });
  }

  /** Set the default tab id for a given app. */
  setDefaultTab(appId: string, tabId: string): void {
    this.settings.update(s => ({
      ...s,
      defaultTabs: { ...s.defaultTabs, [appId]: tabId },
    }));
  }

  /** Get the default tab id for a given app, or null when none is set. */
  getDefaultTab(appId: string): string | null {
    return this.settings().defaultTabs[appId] ?? null;
  }

  /** Remove the default tab for a given app. */
  clearDefaultTab(appId: string): void {
    this.settings.update(s => {
      const { [appId]: _, ...rest } = s.defaultTabs;
      return { ...s, defaultTabs: rest };
    });
  }

  /** Restore all settings to factory defaults. */
  resetAll(): void {
    this.settings.set(clone(DEFAULT_SETTINGS));
  }

  // ── Private ──

  private _load(): AppSettings {
    if (!this.isBrowser) return clone(DEFAULT_SETTINGS);
    const merged = clone(DEFAULT_SETTINGS);
    let hadNew = false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(merged, parsed);
        if (parsed.dashboard) merged.dashboard = { ...merged.dashboard, ...parsed.dashboard };
        if (parsed.dsInspector) merged.dsInspector = { ...merged.dsInspector, ...parsed.dsInspector };
        hadNew = true;
      }
    } catch { /* ignore corrupt data */ }
    if (!hadNew) this._migrateLegacy(merged);
    // Sanitize themeMode: only 'light' or 'dark' are valid
    if (merged.themeMode !== 'light' && merged.themeMode !== 'dark') merged.themeMode = 'light';
    // Remap old route: invesbase "dashboard" page was renamed to "settings"
    for (const appId of Object.keys(merged.defaultPages)) {
      const route = merged.defaultPages[appId];
      if (route === '/main/invesbase/dashboard') merged.defaultPages[appId] = '/main/invesbase/settings';
    }
    return merged;
  }

  private _migrateLegacy(target: AppSettings): void {
    try {
      const l = localStorage;
      const t = l.getItem(LEGACY.themeMode);
      if (t === 'dark' || t === 'light') target.themeMode = t;
      const n = l.getItem(LEGACY.themeName);
      if (n) target.themeName = n;
      const fab = l.getItem(LEGACY.fabVisible);
      if (fab === 'true' || fab === 'false') target.fabVisible = fab === 'true';
      const mock = l.getItem(LEGACY.useMockData);
      if (mock === 'true' || mock === 'false') target.useMockData = mock === 'true';
      const lang = l.getItem(LEGACY.language);
      if (lang === 'en' || lang === 'es') target.language = lang;
      const strip = l.getItem(LEGACY.iconStripOpen);
      if (strip) target.iconStripOpen = strip === 'true';
      const panel = l.getItem(LEGACY.menuPanelOpen);
      if (panel) target.menuPanelOpen = panel === 'true';
      const dash = l.getItem(LEGACY.dashboard);
      if (dash) {
        try { target.dashboard = { ...target.dashboard, ...JSON.parse(dash) }; } catch {}
      }
      // Remove old keys after migration
      Object.values(LEGACY).forEach(k => { try { l.removeItem(k); } catch {} });
    } catch { /* ignore */ }
  }
}