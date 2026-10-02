import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent, DsFabComponent } from '@shared/design/components';
import { SyncIndicatorComponent } from '@shared/ux/feedback/sync-indicator/sync-indicator.component';
import {
  MainAccountSection,
  MainFooterSection,
  MainHeaderSection,
  MainNavSection,
} from './sections';

/**
 * MainLayout — an app SHELL (the LAYOUT plane).
 *   display (root) → area shell-header (sections: header + nav + account)
 *                  → area shell-body  (the canvas; fills the remaining viewport, scrolls)
 *                  → area shell-footer (section: footer)
 *                  → the design-mode FAB.
 * The header is CHROME; the PAGE (routed) renders INSIDE shell-body via the outlet. The FAB
 * toggles LAYOUT vs PAGE. A SKIP-LINK (the first focusable element) jumps to the page canvas.
 */
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    TranslocoPipe,
    DsContainerComponent,
    DsFabComponent,
    SyncIndicatorComponent,
    MainHeaderSection,
    MainNavSection,
    MainAccountSection,
    MainFooterSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main-content">{{ 'A11Y.SKIP_TO_CONTENT' | transloco }}</a>

    <ds-container kind="display">
      <ds-container
        kind="area"
        name="shell-header"
        class="flex flex-wrap items-center gap-4 border-b px-4 py-3"
        style="border-color: var(--ds-border-subtle); background: var(--ds-surface-page)">
        <app-main-header-section />
        <app-main-nav-section />
        <app-sync-indicator />
        <app-main-account-section />
      </ds-container>

      <ds-container kind="area" name="shell-body" id="main-content" tabindex="-1" class="min-h-0 flex-1">
        <router-outlet />
      </ds-container>

      <ds-container
        kind="area"
        name="shell-footer"
        class="border-t px-4 py-2"
        style="border-color: var(--ds-border-subtle); background: var(--ds-surface-page)">
        <app-main-footer-section />
      </ds-container>

      <ds-fab />
    </ds-container>
  `,
  styles: `
    /* Skip-link: hidden until focused (keyboard users only). */
    .skip-link {
      position: fixed; top: var(--ds-space-2); left: var(--ds-space-2);
      z-index: var(--ds-z-toast, 1100);
      transform: translateY(-200%);
      padding: var(--ds-space-2) var(--ds-space-4);
      border-radius: var(--ds-radius-standard);
      background: var(--ds-surface-card); color: var(--ds-surface-card-on);
      border: 1px solid var(--ds-border-subtle); text-decoration: none;
      font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-medium);
      transition: transform 120ms ease;
    }
    .skip-link:focus-visible { transform: translateY(0); outline: 2px solid var(--ds-color-brand-primary); outline-offset: 2px; }
    #main-content:focus { outline: none; }
  `,
})
export class MainLayout {}
