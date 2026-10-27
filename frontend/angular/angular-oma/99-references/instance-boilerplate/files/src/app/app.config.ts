import {
  ApplicationConfig,
  ErrorHandler,
  inject,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';

import { routes } from './app.routes';
import { APP_CONFIG } from './config';
import { baseUrlInterceptor } from '@core/interceptors/base-url.interceptor';
import { authInterceptor } from '@core/interceptors/auth.interceptor';
import { networkInterceptor } from '@core/interceptors/network.interceptor';
import { errorInterceptor } from '@core/interceptors/error.interceptor';
import { languageInterceptor } from '@core/i18n/language.interceptor';
import { apiSimulationInterceptor } from '@shared/api-sdk/simulation';
import { environment } from '@environments/environment';
import { TranslocoHttpLoader } from '@core/i18n/transloco-http.loader';
import { AppLanguageService } from '@core/i18n/language.service';
import { DataSourceService } from '@core/data/data-source.service';
import { AppTitleStrategy } from '@core/routing/app-title.strategy';
import { ConnectivityNotifierService } from '@core/connectivity/connectivity-notifier.service';
import { ThemesService } from '@shared/themes';
import { GlobalErrorHandler } from '@core/error/global-error.handler';
import { LANGUAGE_SERVICE, DESIGN_SYSTEM_SERVICE, DATA_SOURCE_SERVICE } from '@shared/design/system';

/**
 * Bootstrap providers only (no logic): router, HTTP + interceptors (base-url / language /
 * auth), i18n (transloco) and the global error handler. Angular 22+ is zoneless by default
 * (no `provideZoneChangeDetection`); the global listeners come from the browser provider.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    // Document title derived from each page's descriptor (`pageMetadata.seo`).
    { provide: TitleStrategy, useClass: AppTitleStrategy },
    provideHttpClient(
      withFetch(),
      // The api-sdk SIMULATION runs FIRST (transport-level fake backend) ONLY when enabled;
      // the base-url / language / auth interceptors are always applied.
      // Order matters (request top→bottom, response bottom→top):
      //   base-url → language → auth (token/refresh) → network (offline) → error (classify)
      //   → simulation (dev, acts as the BACKEND — it must see the final request: base URL +
      //   Authorization header). The error interceptor sits INSIDE auth so a 401 is
      //   re-authenticated before it is ever surfaced; 5xx/0 are classified + notified.
      withInterceptors([
        baseUrlInterceptor,
        languageInterceptor,
        authInterceptor,
        networkInterceptor,
        errorInterceptor,
        ...(environment.useApiSimulation ? [apiSimulationInterceptor] : []),
      ]),
    ),
    provideTransloco({
      config: {
        availableLangs: [...APP_CONFIG.availableLangs],
        defaultLang: APP_CONFIG.defaultLang,
        fallbackLang: APP_CONFIG.defaultLang,
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    // Preload the default language BEFORE the first render, so no template ever paints a raw
    // i18n key (labels, notifications) while the translation is still loading.
    provideAppInitializer(() => {
      const i18n = inject(TranslocoService);
      return firstValueFrom(i18n.load(i18n.getActiveLang()));
    }),
    // Instantiate the theme service BEFORE the first render so the CACHED theme is applied
    // synchronously (no flash of unbranded colors / FOUC).
    provideAppInitializer(() => {
      inject(ThemesService);
    }),
    // Inform the user on each connectivity transition (lost / restored).
    provideAppInitializer(() => {
      inject(ConnectivityNotifierService);
    }),
    // Bridge the design system's optional LANGUAGE_SERVICE to the app i18n so the FAB can toggle ES/EN.
    AppLanguageService,
    { provide: LANGUAGE_SERVICE, useExisting: AppLanguageService },
    // DATA-DRIVEN branding: the FAB switches the theme (design-system source: colors + fonts).
    ThemesService,
    { provide: DESIGN_SYSTEM_SERVICE, useExisting: ThemesService },
    // Global data origin (api-sdk ⇄ business mock), toggled from the FAB.
    DataSourceService,
    { provide: DATA_SOURCE_SERVICE, useExisting: DataSourceService },
  ],
};
