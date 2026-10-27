import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';
import { ThemeService } from '@shared/design/system';
import { WelcomeDataService } from './business/data/welcome.data.service';
import { WelcomeStateService } from './business/state/welcome.state.service';
import { WelcomeStateContract } from './business/contracts/welcome.state.contract';
import { WelcomeDsShowcaseSection, WelcomeHeroSection } from './sections';

/**
 * @akuri-page
 * page:      welcome
 * route:     /main/welcome
 * layout:    main-layout
 * view:      VL2 — orchestrator composes sections (no integrator)
 * function:  FL1 — read (mock ⇄ backend through business/data)
 * spine:     page → area(body) → section*
 * sections:  hero, ds-showcase
 * logic:     pages/welcome/business (contract · state · data · models)
 * lifecycle: OPEN primary load · RESUME via working memory (ttl 24h)
 *
 * The ORCHESTRATOR is the composition root (it does the old integrator's work): it consumes
 * the state CONTRACT and passes each dumb section its data via @Input. Responsive via the
 * container kinds + Tailwind. No `.html`/`.css` side files. The page HEADER now lives in the
 * layout shell (`shared/layouts/main`), not here.
 */
@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [
    DsContainerComponent,
    TranslocoPipe,
    WelcomeHeroSection,
    WelcomeDsShowcaseSection,
  ],
  providers: [
    WelcomeDataService,
    WelcomeStateService,
    { provide: WelcomeStateContract, useExisting: WelcomeStateService },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:block; width:100%; height:100%' },
  template: `
    <ds-container kind="page" page="welcome">
      @if (state.isLoading()) {
        <ds-container kind="area" name="body">
          <ds-container kind="section" name="welcome-loading" class="p-8 text-center">{{ 'WELCOME.LOADING' | transloco }}</ds-container>
        </ds-container>
      } @else if (state.error()) {
        <ds-container kind="area" name="body">
          <ds-container kind="section" name="welcome-error" class="p-8 text-center">{{ state.error() | transloco }}</ds-container>
        </ds-container>
      } @else if (state.content(); as content) {
        <ds-container kind="area" name="body" class="flex flex-col gap-6 overflow-y-auto p-4 sm:p-6">
          <app-welcome-hero-section [hero]="content.hero" />
          <app-welcome-ds-showcase-section [items]="content.showcase" />
        </ds-container>
      }
    </ds-container>
  `,
})
export class WelcomePage {
  readonly state = inject(WelcomeStateContract);

  constructor() {
    // Single descriptor (declare, don't infer): identity + ui + logic + seo + ai + lifecycle.
    inject(ThemeService).pageMetadata.set({
      page: 'welcome',
      route: '/main/welcome',
      layout: 'main-layout',
      ui: { containers: ['page', 'area'], rows: [], sections: ['hero', 'ds-showcase'], fields: [] },
      logic: {
        dataModels: ['WelcomeContent', 'WelcomeHeroData', 'DsShowcaseItem'],
        services: ['WelcomeStateService', 'WelcomeDataService'],
        components: ['WelcomeHeroSection', 'WelcomeDsShowcaseSection'],
      },
      seo: { title: 'Akuri-OMA', description: 'Akuri-OMA starter page.', canonical: '/main/welcome', robots: 'index,follow', openGraph: {} },
      ai: {
        summary: 'Welcome page of an Akuri-OMA instance: hero + design-system showcase, mock-driven.',
        entities: ['WelcomeContent'],
        capabilities: ['read the welcome content'],
        actions: [],
        sources: ['business/data (mock)'],
      },
      lifecycle: { load: 'primary', snapshot: [{ key: 'content', ttlMs: 86400000, restore: 'prefer' }], onExit: 'teardown' },
    });
  }
}
