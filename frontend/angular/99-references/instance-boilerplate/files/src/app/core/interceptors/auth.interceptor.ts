import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthStateService } from '@core/auth/auth-state.service';
import { AuthService } from '@core/auth/auth.service';
import { NotificationService } from '@core/notification/notification.service';
import { LoggerService } from '@core/observability/logger.service';

const AUTH_CALL = /\/auth\/(login|refresh)$/;

/**
 * authInterceptor — the TOKEN level:
 *   1. attaches the bearer access token to every non-auth request,
 *   2. on 401 (an expired/absent token) it RE-AUTHENTICATES: calls `AuthService.refresh()`
 *      (single-flight) and RETRIES the original request once with the new token,
 *   3. if the refresh fails it logs out, notifies (session expired) and redirects to the login
 *      page carrying the returnUrl.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const state = inject(AuthStateService);
  const auth = inject(AuthService);
  const router = inject(Router);
  const notifier = inject(NotificationService);
  const logger = inject(LoggerService);
  const i18n = inject(TranslocoService);

  const token = state.accessToken();
  const isAuthCall = AUTH_CALL.test(req.url);
  const withToken = token && !isAuthCall ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(withToken).pipe(
    catchError((error: unknown) => {
      const is401 = error instanceof HttpErrorResponse && error.status === 401;
      if (!is401 || isAuthCall) return throwError(() => error);

      return auth.refresh().pipe(
        switchMap((session) =>
          next(req.clone({ setHeaders: { Authorization: `Bearer ${session.tokens.accessToken}` } })),
        ),
        catchError((refreshError: unknown) => {
          logger.error('auth: session expired, re-auth failed', refreshError);
          notifier.danger(i18n.translate('NOTIFY.SESSION_EXPIRED'), 'auth');
          auth.logout();
          router.navigate(['/auth/login'], { queryParams: { returnUrl: router.url } });
          return throwError(() => refreshError);
        }),
      );
    }),
  );
};
