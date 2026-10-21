import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CardsUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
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
  imports: [DsContainerComponent, CardsUniversalIntegrator],
  providers: [CardsDataService, CardsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="cards">
      <div cards-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class CardsPage {}