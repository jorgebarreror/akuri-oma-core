import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CardsUniversalIntegrator } from './integrators';
import { CardsDataService } from './business/data/cards.data.service';
import { CardsStateService } from './business/state/cards.state.service';

/**
 * CardsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-cards-page',
  standalone: true,
  imports: [CardsUniversalIntegrator],
  providers: [CardsDataService, CardsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div cards-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class CardsPage {}