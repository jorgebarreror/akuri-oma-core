/**
 * Section: landing-plans.section.ts
 * en: Dumb sibling section. Reads the page-scoped state (no own loads) and renders
 *     the design-system components mapped from the input HTML. Template inline.
 * es: Sección tonta; lee el state de la página y renderiza los componentes DS mapeados.
 */
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsErrorBannerComponent, DsTableComponent } from '@shared/design';
import { LandingStateService } from '../business/state/landing.state.service';

@Component({
  standalone: true,
  selector: 'app-landing-plans-section',
  imports: [TranslocoPipe, DsErrorBannerComponent, DsTableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ 'LANDING.PLANS_TITLE' | transloco }}</h2>
    @if (state.isLoading()) { <p class="text-sm text-gray-500">{{ 'LANDING.LOADING' | transloco }}</p> }
    @if (state.error()) { <ds-error-banner>{{ state.error() }}</ds-error-banner> }
    <ds-table [rows]="state.items()"></ds-table>
`,
})
export class LandingPlansSection {
  protected readonly state = inject(LandingStateService);
}
