import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';

/** Layout section (nav): the horizontal navigation bar, pushed to the right. */
@Component({
  selector: 'app-main-nav-section',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <ds-container kind="section" name="main-nav" class="ml-auto flex items-center gap-1">
      @for (link of links; track link.route) {
        <a
          [routerLink]="link.route"
          routerLinkActive="ds-nav-link--active"
          class="ds-nav-link rounded px-3 py-1.5 text-sm font-medium"
          style="color: var(--ds-text-muted)">
          {{ link.labelKey | transloco }}
        </a>
      }
    </ds-container>
  `,
  styles: `
    .ds-nav-link:hover { background: var(--ds-surface-body); color: var(--ds-surface-page-on); }
    .ds-nav-link--active { background: var(--ds-surface-body); color: var(--ds-color-brand-primary-500); }
  `,
})
export class MainNavSection {
  protected readonly links = [
    { route: '/main/welcome', labelKey: 'LAYOUT.NAV.HOME' },
    { route: '/main/catalog', labelKey: 'LAYOUT.NAV.CATALOG' },
    { route: '/showcase', labelKey: 'LAYOUT.NAV.SHOWCASE' },
  ];
}
