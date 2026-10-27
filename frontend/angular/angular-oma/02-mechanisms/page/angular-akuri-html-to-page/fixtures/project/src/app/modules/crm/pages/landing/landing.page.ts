/**
 * Page: landing.page.ts (orchestrator)
 * en: Standalone, OnPush page. Owns providers (state + data), auto-declares its design
 *     via pageMetadata and renders ONLY the universal integrator. Template inline.
 * es: Página standalone OnPush; provee state/data, declara diseño y renderiza el integrator.
 */
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ThemeService } from '@shared';
import { LandingUniversalIntegrator } from './integrators';
import { LandingDataService } from './business/data/landing.data.service';
import { LandingStateService } from './business/state/landing.state.service';

@Component({
  standalone: true,
  selector: 'app-landing',
  imports: [LandingUniversalIntegrator],
  providers: [LandingDataService, LandingStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div landing-universal-integrator></div>`,
  host: { class: 'flex flex-col flex-1 min-h-0 w-full' },
})
export class LandingPage implements OnInit {
  ngOnInit(): void {
    inject(LandingStateService).load();
    inject(ThemeService).pageMetadata.set({
      page: 'landing',
      route: '/main-layout/crm/landing',
      layout: 'main-layout',
      subSections: ['top', 'hero', 'features', 'plans', 'contact', 'footer'],
      dataModels: ['landing'],
      dsStructure: { sections: ['top', 'hero', 'features', 'plans', 'contact', 'footer'] },
      dependencies: { services: ['LandingDataService', 'LandingStateService'], components: ['LandingTopSection', 'LandingHeroSection', 'LandingFeaturesSection', 'LandingPlansSection', 'LandingContactSection', 'LandingFooterSection'] },
    });
  }
}
