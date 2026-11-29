import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {  DsNotificationComponent, DsContainerComponent  } from '../../components';
import { DsNotificationService } from '../../system';

/**
 * ShowcasePageNotificationSection — dumb section (OMA): the page HEADER notification
 * area. Renders a `ds-section` (page-notification) ONLY while the notification
 * channel is active (info | warning | error). Uses the PERSISTENT ds-notification:
 * it stays visible until the channel is REPLACED (new notify) or DISMISSED (close).
 */
@Component({
  selector: '[showcase-page-notification]',
  standalone: true,
  imports: [DsNotificationComponent, DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    @if (notif(); as n) {
      <ds-container kind="section" name="page-notification">
        <ds-notification [tone]="alertTone(n.tone)"
                         (dismissed)="dismiss()">
          {{ n.message }}
        </ds-notification>
      </ds-container>
    }
  `,
})
export class ShowcasePageNotificationSection {
  private readonly notifSvc = inject(DsNotificationService);

  protected readonly notif = this.notifSvc.active;

  protected alertTone(tone: string): 'info' | 'warning' | 'danger' {
    return tone === 'error' ? 'danger' : tone as 'info' | 'warning';
  }

  protected dismiss(): void {
    this.notifSvc.clear();
  }
}