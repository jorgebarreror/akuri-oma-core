import { Injectable, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { type ILanguageService, type SupportedLang } from '@shared/design/system';
import { APP_CONFIG } from '../../config';
import { LanguageStateService } from './language.state.service';
import { registerAppLocales } from './app-locale';

/**
 * Bridges the design system's OPTIONAL `LANGUAGE_SERVICE` to the app's i18n. It keeps the
 * three owners of the current language in sync — `LanguageStateService` (the Accept-Language
 * source the interceptor reads), Transloco (the rendered strings) and `<html lang>` — and is
 * provided via the `LANGUAGE_SERVICE` token so the design-mode FAB can toggle ES ⇄ EN.
 */
@Injectable({ providedIn: 'root' })
export class AppLanguageService implements ILanguageService {
  private readonly transloco = inject(TranslocoService);
  private readonly state = inject(LanguageStateService);
  private readonly doc = inject(DOCUMENT);

  readonly activeLang = signal<SupportedLang>(APP_CONFIG.defaultLang as SupportedLang);

  constructor() {
    registerAppLocales();
    this.setLanguage(this.activeLang());
  }

  setLanguage(lang: SupportedLang): void {
    this.activeLang.set(lang);
    this.state.set(lang);
    this.transloco.setActiveLang(lang);
    this.doc.documentElement.setAttribute('lang', lang);
  }

  toggle(): void {
    this.setLanguage(this.activeLang() === 'en' ? 'es' : 'en');
  }
}
