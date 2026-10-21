/** App-level notification model — aligned with the design-system notification tones. */

export type AppNotificationTone = 'info' | 'success' | 'warning' | 'danger';

/** Where the notification came from (used for filtering/telemetry). */
export type AppNotificationSource = 'http' | 'network' | 'auth' | 'browser' | 'app';

export interface AppNotification {
  id: string;
  tone: AppNotificationTone;
  /** i18n key or literal message shown to the user. */
  message: string;
  /** Optional technical detail (backend text, stack, …). */
  detail?: string;
  source: AppNotificationSource;
}
