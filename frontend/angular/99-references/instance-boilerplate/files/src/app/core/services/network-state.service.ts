import { Injectable, PLATFORM_ID, inject, signal, computed } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Subject } from 'rxjs';
import { PlatformService } from '@core/platform/platform.service';

/**
 * NetworkStateService — the SINGLE connectivity signal (functional states: online/offline, busy).
 *
 * It is fed, in priority order, by: (1) the Capacitor Network plugin when native, (2) the web
 * `online`/`offline` events + `navigator.onLine`, and (3) the `network.interceptor`'s transport
 * failures (`status 0`) as the safety net. Nothing else decides "online".
 *
 * Writes are DEFERRED (macrotask): interceptors run SYNCHRONOUSLY when a request is created — and
 * the i18n loader creates one DURING the first render — where writing a signal throws NG0600.
 */
@Injectable({ providedIn: 'root' })
export class NetworkStateService {
  private readonly doc = inject(DOCUMENT);
  private readonly platform = inject(PlatformService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly inFlight = signal(0);
  private readonly _offline = signal(false);

  readonly offline = this._offline.asReadonly();
  readonly busy = computed(() => this.inFlight() > 0);

  /** Emits ONCE on each transition (used to INFORM the user and to REFRESH data). */
  readonly disconnect$ = new Subject<void>();
  readonly reconnect$ = new Subject<void>();

  constructor() {
    if (!this.isBrowser) return;
    const win = this.doc.defaultView;
    if (!win) return;

    // (2) web events + initial status
    const sync = (): void => this.setOffline(!win.navigator.onLine);
    win.addEventListener('online', sync);
    win.addEventListener('offline', sync);
    sync();

    // (1) Capacitor Network when native (the reliable status)
    const net = this.platform.capacitorNetwork;
    if (net?.addListener) {
      net.addListener('networkStatusChange', (status) => this.setOffline(!status.connected));
      net.getStatus?.().then((status) => this.setOffline(!status.connected)).catch(() => {});
    }
  }

  begin(): void {
    this.defer(() => this.inFlight.update((n) => n + 1));
  }

  end(): void {
    this.defer(() => this.inFlight.update((n) => Math.max(0, n - 1)));
  }

  setOffline(value: boolean): void {
    this.defer(() => {
      const was = this._offline();
      this._offline.set(value);
      if (value === was) return;
      (value ? this.disconnect$ : this.reconnect$).next();
    });
  }

  private defer(update: () => void): void {
    setTimeout(update, 0);
  }
}
