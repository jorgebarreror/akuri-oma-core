import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatesUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { StatesDataService } from './business/data/states.data.service';
import { StatesStateService } from './business/state/states.state.service';

/**
 * StatesPage — OMA ORCHESTRATOR (the page entry point).
 * Demonstrates the 17 operational states (§13 spec) on real ds-* components.
 * Provides state + data services and renders the universal integrator.
 */
@Component({
  selector: 'showcase-states-page',
  standalone: true,
  imports: [DsContainerComponent, StatesUniversalIntegrator],
  providers: [StatesDataService, StatesStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="states">
      <div states-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class StatesPage {}