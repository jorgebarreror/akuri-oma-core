/**
 * Section: landing-top.section.ts
 * en: Dumb sibling section. Reads the page-scoped state (no own loads) and renders
 *     the design-system components mapped from the input HTML. Template inline.
 * es: Sección tonta; lee el state de la página y renderiza los componentes DS mapeados.
 */
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LandingStateService } from '../business/state/landing.state.service';

@Component({
  standalone: true,
  selector: 'app-landing-top-section',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ 'LANDING.TOP_TITLE' | transloco }}</h2>
`,
})
export class LandingTopSection {
  protected readonly state = inject(LandingStateService);
}
