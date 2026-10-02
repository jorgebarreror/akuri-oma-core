import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from '../../../system';
import { ShowcaseDesktopIntegrator, ShowcaseMobileIntegrator } from './integrators';
import { SHOWCASE_SECTIONS } from './business/showcase-layout.model';

/**
 * ShowcaseLayout — OMA ORCHESTRATOR (the layout entry point).
 * A layout is a page shell: it owns NO content, it picks the responsive
 * integrator (desktop ≥1024px | mobile). The DISPLAY container (wraps the
 * router-outlet + design-mode FAB) lives inside each integrator; the shell
 * structure lives in integrators/, the header rows in sections/, and the
 * navigation registry in business/.
 */
@Component({
  selector: 'showcase-layout',
  standalone: true,
  imports: [ShowcaseDesktopIntegrator, ShowcaseMobileIntegrator, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col h-screen w-full overflow-hidden' },
  template: `
    @if (isDesktop()) {
      <showcase-desktop-integrator>
        <router-outlet />
      </showcase-desktop-integrator>
    } @else {
      <showcase-mobile-integrator>
        <router-outlet />
      </showcase-mobile-integrator>
    }
  `,
})
export class ShowcaseLayout {
  protected readonly themeSvc = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly bpo = inject(BreakpointObserver);

  protected readonly isDesktop = toSignal(
    this.bpo.observe('(min-width: 1024px)').pipe(map(r => r.matches)),
    { initialValue: true }
  );

  constructor() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const seg = event.url.split('/').filter(Boolean).pop() ?? '';
        this.themeSvc.pageName.set(seg && SHOWCASE_SECTIONS.some(s => s.path === seg) ? seg : 'color');
      }
    });
  }
}