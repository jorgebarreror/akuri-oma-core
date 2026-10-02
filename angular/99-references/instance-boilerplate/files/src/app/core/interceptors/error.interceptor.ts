import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { catchError, throwError } from 'rxjs';
import { toApiError } from '@core/error/api-error';
import { NotificationService } from '@core/notification/notification.service';
import { LoggerService } from '@core/observability/logger.service';

/**
 * errorInterceptor — the HTTP LEVEL of the error handling (it sees every failure the backend
 * or the transport produces). It CLASSIFIES the error (`toApiError`) and, unless silenced,
 * raises a notification:
 *   - status 0   → connection error  → warning  (NOTIFY.NETWORK)
 *   - 5xx        → backend error     → danger   (NOTIFY.SERVER)
 *   - 4xx        → request error     → danger   (NOTIFY.REQUEST)
 * 401 is left to the auth interceptor (re-auth), and a request can opt out with the `X-Silent`
 * header. It always logs to the LoggerService and re-throws so callers keep their own handling.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifier = inject(NotificationService);
  const logger = inject(LoggerService);
  const i18n = inject(TranslocoService);

  return next(req).pipe(
    catchError((error: unknown) => {
      const apiError = toApiError(error);
      logger.error(`http ${req.method} ${req.url}`, apiError);

      const silent = req.headers.has('X-Silent') || apiError.status === 401;
      // A CONNECTION error (status 0) is informed by the connectivity layer (offline banner +
      // ConnectivityNotifier), so the interceptor only LOGS it — never a notification per request.
      if (!silent && apiError.kind !== 'network') {
        const key = apiError.status >= 500 ? 'NOTIFY.SERVER' : 'NOTIFY.REQUEST';
        const detail =
          apiError.serverMessage ||
          (error instanceof HttpErrorResponse ? error.message : undefined);
        notifier.push({
          tone: 'danger',
          message: i18n.translate(key),
          detail,
          source: 'http',
        });
      }
      return throwError(() => error);
    }),
  );
};
