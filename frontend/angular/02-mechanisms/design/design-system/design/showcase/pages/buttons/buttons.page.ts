import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonsUniversalIntegrator } from './integrators';
import { ButtonsDataService } from './business/data/buttons.data.service';
import { ButtonsStateService } from './business/state/buttons.state.service';

/**
 * ButtonsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-buttons-page',
  standalone: true,
  imports: [ButtonsUniversalIntegrator],
  providers: [ButtonsDataService, ButtonsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div buttons-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class ButtonsPage {}