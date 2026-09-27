import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsUniversalIntegrator } from './integrators';
import { FormsDataService } from './business/data/forms.data.service';
import { FormsStateService } from './business/state/forms.state.service';

/**
 * FormsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-forms-page',
  standalone: true,
  imports: [FormsUniversalIntegrator],
  providers: [FormsDataService, FormsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div forms-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class FormsPage {}