import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DsNotificationComponent } from '@shared/design/components';
import { NotificationService } from '@core/notification/notification.service';

/**
 * NotificationHostComponent — paints the app notification channel with the design-system
 * `ds-notification` (tones aligned). Rendered ONCE at the app root, above the router-outlet.
 */
@Component({
  selector: 'app-notification-host',
  standalone: true,
  imports: [DsNotificationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="app-notification-host">
      @for (n of notifier.items(); track n.id) {
        <ds-notification [tone]="n.tone" (dismissed)="notifier.dismiss(n.id)">
          {{ n.message }}
        </ds-notification>
      }
    </div>
  `,
  styles: `
    .app-notification-host {
      position: fixed; top: var(--ds-space-4); right: var(--ds-space-4);
      z-index: var(--ds-z-toast, 1100);
      display: flex; flex-direction: column; gap: var(--ds-space-2);
      width: min(420px, calc(100vw - 2 * var(--ds-space-4)));
      pointer-events: none;
    }
    .app-notification-host > * { pointer-events: auto; }
  `,
})
export class NotificationHostComponent {
  protected readonly notifier = inject(NotificationService);
}
