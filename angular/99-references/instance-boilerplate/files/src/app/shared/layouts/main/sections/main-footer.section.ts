import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';

/**
 * Layout section (footer): the shell footer — copyright + tagline on the left, a short
 * link list on the right. Chrome only (reads `APP.*` / `LAYOUT.*`), never page data.
 */
@Component({
  selector: 'app-main-footer-section',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <ds-container
      kind="section"
      name="main-footer"
      class="flex flex-col items-start gap-2 text-xs sm:flex-row sm:items-center sm:justify-between"
      style="color: var(--ds-text-muted)">
      <span>© {{ year }} {{ 'APP.TITLE' | transloco }} — {{ 'LAYOUT.FOOTER' | transloco }}</span>
      <nav class="flex items-center gap-4">
        @for (link of links; track link.route) {
          <a [routerLink]="link.route" class="hover:underline" style="color: inherit">
            {{ link.labelKey | transloco }}
          </a>
        }
      </nav>
    </ds-container>
  `,
})
export class MainFooterSection {
  protected readonly year = new Date().getFullYear();
  protected readonly links = [
    { route: '/main/welcome', labelKey: 'LAYOUT.NAV.HOME' },
  ];
}
