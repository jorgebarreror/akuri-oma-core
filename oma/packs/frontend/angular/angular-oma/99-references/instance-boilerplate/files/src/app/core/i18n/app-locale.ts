import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';

let registered = false;

/**
 * Register the Angular LOCALE DATA for the app's available languages (English is built in).
 * Called once by the language service. The localized pipes (see `shared/i18n`) then format
 * dates/numbers/currency with the ACTIVE language, so the format follows ES ⇄ EN.
 */
export function registerAppLocales(): void {
  if (registered) return;
  registered = true;
  registerLocaleData(localeEs, 'es');
}
