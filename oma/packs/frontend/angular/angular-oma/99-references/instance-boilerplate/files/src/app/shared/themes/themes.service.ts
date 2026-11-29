import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ThemeService, type DesignSystemOption, type IDesignSystemService } from '@shared/design/system';
import { StorageService } from '@core/storage/storage.service';
import { ThemeDefinition, ThemeRegistry } from './theme.model';

const CACHE_KEY = 'ds_theme_cache';

/**
 * ThemesService — the app's DATA-DRIVEN branding mechanism.
 *
 * A "theme" is a full design-system configuration (colors + fonts + mode) loaded from a
 * CONFIGURABLE SOURCE (`/assets/themes/{registry.json,<id>.json}`). Applying sets the COLOR
 * anchors + FONT stacks as CSS custom properties on `<html>`, sets `data-ds` and the light/dark
 * MODE. To avoid a flash (FOUC), the last applied theme is CACHED and re-applied SYNCHRONOUSLY at
 * construction (before the first render); the async load then refreshes it.
 */
@Injectable({ providedIn: 'root' })
export class ThemesService implements IDesignSystemService {
  private readonly http = inject(HttpClient);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly themeSvc = inject(ThemeService);
  private readonly storage = inject(StorageService);

  private static readonly KEY = 'app_theme';
  private static readonly BASE = '/assets/themes';

  readonly options = signal<DesignSystemOption[]>([]);
  readonly activeId = signal<string>('akuri');
  readonly activeMode = signal<'light' | 'dark'>('light');
  readonly activeFont = signal<string>('');

  private readonly appliedTokens = new Set<string>();
  private fontLinks: HTMLLinkElement[] = [];

  constructor() {
    if (!this.isBrowser) return;
    // 1) FOUC guard: apply the CACHED theme SYNCHRONOUSLY before anything paints.
    this.applyCached();
    // 2) then load the registry and re-apply the saved theme (fresh token source).
    const saved = this.storage.get(ThemesService.KEY) ?? 'akuri';
    this.http.get<ThemeRegistry>(`${ThemesService.BASE}/registry.json`).subscribe((reg) => {
      this.options.set(reg.themes.map((t) => ({ id: t.id, name: t.name })));
      const wanted = reg.themes.some((t) => t.id === saved) ? saved : reg.default;
      this.setActive(wanted);
    });
  }

  /** Apply a theme by id: load its configuration and re-bind colors + fonts + mode. */
  setActive(id: string): void {
    this.http.get<ThemeDefinition>(`${ThemesService.BASE}/${id}.json`).subscribe((theme) => {
      this.apply(theme);
      this.activeId.set(theme.id);
      this.storage.set(ThemesService.KEY, theme.id);
      this.storage.setJson(CACHE_KEY, theme);
    });
  }

  private apply(theme: ThemeDefinition): void {
    this.applyTokens(theme.tokens);
    this.doc.documentElement.setAttribute('data-ds', theme.id);
    this.applyFonts(theme);
    if (theme.mode) {
      this.themeSvc.themeMode.set(theme.mode);
      this.activeMode.set(theme.mode);
    }
  }

  /** Synchronously re-apply the cached theme so the first paint already has the right colors. */
  private applyCached(): void {
    const theme = this.storage.getJson<ThemeDefinition>(CACHE_KEY);
    if (!theme) return;
    try {
      this.applyTokens(theme.tokens);
      this.doc.documentElement.setAttribute('data-ds', theme.id);
      this.activeFont.set(theme.fonts?.primary?.family ?? '');
    } catch {
      /* ignore a corrupt cache */
    }
  }

  private applyTokens(tokens: Record<string, string>): void {
    const root = this.doc.documentElement;
    for (const key of this.appliedTokens) {
      if (!(key in tokens)) root.style.removeProperty(key);
    }
    this.appliedTokens.clear();
    for (const [key, value] of Object.entries(tokens)) {
      root.style.setProperty(key, value);
      this.appliedTokens.add(key);
    }
  }

  /** PRIMARY font + optional complementary ones (display/brand, mono). */
  private applyFonts(theme: ThemeDefinition): void {
    const fonts = theme.fonts ?? {};
    const root = this.doc.documentElement;
    const assign = (cssVar: string, font?: { stack?: string; family?: string }): void => {
      const stack = font?.stack || (font?.family ? `"${font.family}", system-ui, sans-serif` : null);
      if (stack) root.style.setProperty(cssVar, stack);
    };
    assign('--ds-font-sans', fonts.primary);
    assign('--ds-font-brand', fonts.display ?? fonts.primary);
    assign('--ds-font-mono', fonts.mono);
    this.activeFont.set(fonts.primary?.family ?? '');

    for (const link of this.fontLinks) link.remove();
    this.fontLinks = [];
    const urls = new Set([fonts.primary?.url, fonts.display?.url, fonts.mono?.url].filter(Boolean) as string[]);
    for (const url of urls) {
      const link = this.doc.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      this.doc.head.appendChild(link);
      this.fontLinks.push(link);
    }
  }
}
