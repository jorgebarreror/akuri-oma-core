import { Injectable, signal } from '@angular/core';
import { AppNotification, AppNotificationSource, AppNotificationTone } from './notification.model';

/**
 * NotificationService — the app's SINGLE notification channel (one entry point for every level:
 * transport, backend, auth, browser, app). It only OWNS the list; the visible host
 * (`app-notification-host`, rendered at the app root) paints it with the design-system
 * `ds-notification`. Tones are aligned with the DS.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private static readonly MAX = 4;
  private readonly _items = signal<AppNotification[]>([]);
  private nextId = 1;

  readonly items = this._items.asReadonly();

  push(notification: Omit<AppNotification, 'id'>): string {
    const id = `n${this.nextId++}`;
    // Deferred write: notifications can be raised from HTTP interceptors, which run
    // SYNCHRONOUSLY during a render (the i18n loader), where writing a signal throws NG0600.
    setTimeout(() => {
      this._items.update((list) => [...list.slice(-(NotificationService.MAX - 1)), { ...notification, id }]);
    }, 0);
    return id;
  }

  info(message: string, source: AppNotificationSource = 'app', detail?: string): string {
    return this.push({ tone: 'info', message, source, detail });
  }
  success(message: string, source: AppNotificationSource = 'app', detail?: string): string {
    return this.push({ tone: 'success', message, source, detail });
  }
  warning(message: string, source: AppNotificationSource = 'app', detail?: string): string {
    return this.push({ tone: 'warning', message, source, detail });
  }
  danger(message: string, source: AppNotificationSource = 'app', detail?: string): string {
    return this.push({ tone: 'danger', message, source, detail });
  }

  dismiss(id: string): void {
    this._items.update((list) => list.filter((n) => n.id !== id));
  }

  clear(): void {
    this._items.set([]);
  }
}
