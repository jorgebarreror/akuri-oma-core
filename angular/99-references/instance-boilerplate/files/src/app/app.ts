import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationHostComponent } from '@shared/ux/feedback/notification-host/notification-host.component';
import { OfflineBannerComponent } from '@shared/ux/feedback/offline-banner/offline-banner.component';
import { ConfirmHostComponent } from '@shared/ux/feedback/confirm-host/confirm-host.component';

/**
 * App — the application root. Renders the top-level <router-outlet/> (a LAYOUT) plus the three
 * global hosts: notifications, the offline banner and the confirm dialog. Local/browser errors
 * are covered by `provideBrowserGlobalErrorListeners()` → GlobalErrorHandler (see app.config.ts).
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NotificationHostComponent, OfflineBannerComponent, ConfirmHostComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<router-outlet/><app-notification-host/><app-offline-banner/><app-confirm-host/>',
})
export class App {}
