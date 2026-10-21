import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent } from '@shared/design/components';
import { NetworkStateService } from '@core/services/network-state.service';
import { SyncService } from '@core/offline/sync.service';

/**
 * SyncIndicatorComponent — shows the OUTBOX pending count and lets the user force a sync.
 * Rendered in the shell header, so the state of field captures is always visible.
 */
@Component({
  selector: 'app-sync-indicator',
  standalone: true,
  imports: [TranslocoPipe, DsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (sync.pending() || sync.failed()) {
      <ds-button
        variant="secondary"
        size="sm"
        type="button"
        icon="refresh-cw"
        [loading]="sync.syncing()"
        [disabled]="sync.syncing() || net.offline()"
        (click)="sync.flush()">
        {{ (sync.syncing() ? 'OFFLINE.SYNCING' : 'OFFLINE.SYNC') | transloco }} · {{ sync.pending() }}
      </ds-button>
    }
  `,
})
export class SyncIndicatorComponent {
  protected readonly sync = inject(SyncService);
  protected readonly net = inject(NetworkStateService);
}
