import { Injectable, isDevMode } from '@angular/core';

/**
 * LoggerService — the app's logging/telemetry SEAM. In dev it writes to the console; in a real
 * instance it forwards to your telemetry backend (Sentry/Datadog/…). Error handling at every
 * level funnels through here so one place decides what is logged vs alerted.
 */
@Injectable({ providedIn: 'root' })
export class LoggerService {
  log(event: string, payload?: unknown): void {
    if (isDevMode()) console.info(`[akuri] ${event}`, payload ?? '');
  }

  warn(event: string, payload?: unknown): void {
    console.warn(`[akuri] ${event}`, payload ?? '');
  }

  error(event: string, payload?: unknown): void {
    console.error(`[akuri] ${event}`, payload ?? '');
    // telemetry.capture(event, payload) goes here
  }
}
