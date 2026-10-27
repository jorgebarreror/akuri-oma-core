import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BadgesUniversalIntegrator } from './integrators';
import { BadgesDataService } from './business/data/badges.data.service';
import { BadgesStateService } from './business/state/badges.state.service';

/**
 * BadgesPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-badges-page',
  standalone: true,
  imports: [BadgesUniversalIntegrator],
  providers: [BadgesDataService, BadgesStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div badges-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class BadgesPage {}