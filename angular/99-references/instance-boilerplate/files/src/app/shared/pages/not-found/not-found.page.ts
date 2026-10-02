import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';
import { ThemeService } from '@shared/design/system';
import { NotFoundDataService } from './business/data/not-found.data.service';
import { NotFoundStateService } from './business/state/not-found.state.service';
import { NotFoundStateContract } from './business/contracts/not-found.state.contract';
import { NotFoundActionsSection, NotFoundTitleSection } from './sections';

/**
 * @akuri-page
 * page:      not-found
 * route:     /main/404
 * layout:    main-layout
 * view:      VL2 — orchestrator composes sections (no integrator)
 * function:  FL1 — read (mock ⇄ backend through business/data)
 * spine:     page → area(body) → section*
 * sections:  not-found-title, not-found-actions
 * logic:     pages/not-found/business (contract · state · data · models)
 * lifecycle: OPEN primary load
 *
 * Shared page (outside any module): the 404. Same anatomy as a module page — orchestrator
 * + business/ + dumb sections — mounted inside the main layout shell.
 */
@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe, NotFoundTitleSection, NotFoundActionsSection],
  providers: [
    NotFoundDataService,
    NotFoundStateService,
    { provide: NotFoundStateContract, useExisting: NotFoundStateService },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:block; width:100%; height:100%' },
  template: `
    <ds-container kind="page" page="not-found">
      <ds-container kind="area" name="body" class="flex h-full w-full items-center justify-center p-4">
        <ds-container
          kind="block"
          name="not-found-card"
          class="flex w-full max-w-md flex-col items-center gap-6 p-8 text-center"
          style="background: var(--ds-surface-card); border: 1px solid var(--ds-border-subtle); border-radius: var(--ds-radius-standard); box-shadow: var(--ds-shadow-md)">
          @if (state.isLoading()) {
            <ds-container kind="section" name="not-found-loading" class="text-sm" style="color: var(--ds-text-muted)">
              {{ 'NOT_FOUND.LOADING' | transloco }}
            </ds-container>
          } @else if (state.error()) {
            <ds-container kind="section" name="not-found-error" class="text-sm" style="color: var(--ds-text-muted)">
              {{ state.error() | transloco }}
            </ds-container>
          } @else if (state.data(); as data) {
            <app-not-found-title-section [data]="data" />
            <app-not-found-actions-section />
          }
        </ds-container>
      </ds-container>
    </ds-container>
  `,
})
export class NotFoundPage {
  readonly state = inject(NotFoundStateContract);

  constructor() {
    // Single descriptor (declare, don't infer): identity + ui + logic + seo + ai + lifecycle.
    inject(ThemeService).pageMetadata.set({
      page: 'not-found',
      route: '/main/404',
      layout: 'main-layout',
      ui: { containers: ['page', 'area', 'block'], rows: [], sections: ['not-found-title', 'not-found-actions'], fields: [] },
      logic: {
        dataModels: ['NotFoundData'],
        services: ['NotFoundStateService', 'NotFoundDataService'],
        components: ['NotFoundTitleSection', 'NotFoundActionsSection'],
      },
      seo: { title: 'Akuri-OMA', description: 'Page not found.', canonical: '/main/404', robots: 'noindex,follow', openGraph: {} },
      ai: {
        summary: 'Shared 404 page: a recovery state with a code, message and two actions.',
        entities: ['NotFoundData'],
        capabilities: ['recover from a missing route'],
        actions: ['go home', 'go back'],
        sources: ['business/data (mock)'],
      },
      lifecycle: { load: 'primary', onExit: 'teardown' },
    });
  }
}
