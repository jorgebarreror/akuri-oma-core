import { ErrorHandler, Injectable, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { NotificationService } from '@core/notification/notification.service';
import { LoggerService } from '@core/observability/logger.service';

/**
 * GlobalErrorHandler — the LOCAL/BROWSER level: Angular routes every uncaught error here
 * (thrown in a lifecycle, a template, an effect, an async task Angular controls). It logs to
 * the telemetry seam and raises a notification. Unhandled PROMISE rejections and script errors
 * the framework does not own are covered by the window listeners in `app.ts`.
 */
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly notifier = inject(NotificationService);
  private readonly logger = inject(LoggerService);
  private readonly i18n = inject(TranslocoService);

  handleError(error: unknown): void {
    this.logger.error('unhandled error', error);
    const detail = error instanceof Error ? error.message : String(error);
    this.notifier.danger(this.i18n.translate('NOTIFY.BROWSER'), 'browser', detail);
  }
}
