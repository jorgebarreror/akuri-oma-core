/**
 * Section: landing-hero.section.ts
 * en: Dumb sibling section. Reads the page-scoped state (no own loads) and renders
 *     the design-system components mapped from the input HTML. Template inline.
 * es: Sección tonta; lee el state de la página y renderiza los componentes DS mapeados.
 */
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent, DsIconComponent } from '@shared/design';
import { LandingStateService } from '../business/state/landing.state.service';

@Component({
  standalone: true,
  selector: 'app-landing-hero-section',
  imports: [TranslocoPipe, DsButtonComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ 'LANDING.HERO_TITLE' | transloco }}</h2>
    <p class="text-sm text-gray-600 dark:text-gray-300">{{ 'LANDING.HERO_BODY' | transloco }}</p>
    <div class="flex flex-wrap gap-3">
      <ds-button variant="primary">
        <ds-icon name="arrow-right" size="sm"/>
        {{ 'LANDING.HERO_ACTION' | transloco }}
      </ds-button>
    </div>
`,
})
export class LandingHeroSection {
  protected readonly state = inject(LandingStateService);
}
