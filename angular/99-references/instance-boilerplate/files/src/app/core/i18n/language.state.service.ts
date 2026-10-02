import { Injectable, signal } from '@angular/core';
import { APP_CONFIG } from '../../config';

/** Holds the active language as a signal (used by i18n + the language interceptor). */
@Injectable({ providedIn: 'root' })
export class LanguageStateService {
  readonly lang = signal<string>(APP_CONFIG.defaultLang);

  set(lang: string): void {
    this.lang.set(lang);
  }
}
