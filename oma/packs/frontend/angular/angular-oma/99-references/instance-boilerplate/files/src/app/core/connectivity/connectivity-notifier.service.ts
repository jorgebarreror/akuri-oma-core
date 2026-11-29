import { Injectable, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { NotificationService } from '@core/notification/notification.service';
import { NetworkStateService } from '@core/services/network-state.service';

/**
 * ConnectivityNotifierService — INFORMS the user on each connectivity TRANSITION: a warning when
 * the connection is LOST and a success when it is RESTORED. Instantiated once at bootstrap (an
 * app initializer) so the user is always told what is happening.
 */
@Injectable({ providedIn: 'root' })
export class ConnectivityNotifierService {
  private readonly net = inject(NetworkStateService);
  private readonly notifier = inject(NotificationService);
  private readonly i18n = inject(TranslocoService);

  constructor() {
    this.net.disconnect$.subscribe(() => this.notifier.warning(this.i18n.translate('OFFLINE.LOST'), 'network'));
    this.net.reconnect$.subscribe(() => this.notifier.success(this.i18n.translate('OFFLINE.RESTORED'), 'network'));
  }
}
