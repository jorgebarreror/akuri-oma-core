import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { NetworkStateService } from '@core/services/network-state.service';

/**
 * OfflineBannerComponent — a persistent banner while the transport reports a connection error
 * (`NetworkStateService.offline`). Rendered at the app root, above the router-outlet.
 */
@Component({
  selector: 'app-offline-banner',
  standalone: true,
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (net.offline()) {
      <div class="app-offline" role="status" aria-live="polite">{{ 'NETWORK.OFFLINE' | transloco }}</div>
    }
  `,
  styles: `
    .app-offline {
      position: fixed; top: 0; left: 0; right: 0; z-index: var(--ds-z-toast, 1100);
      padding: var(--ds-space-2) var(--ds-space-4); text-align: center;
      background: var(--ds-color-state-warning); color: var(--ds-text-on-accent);
      font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-medium);
    }
  `,
})
export class OfflineBannerComponent {
  protected readonly net = inject(NetworkStateService);
}
