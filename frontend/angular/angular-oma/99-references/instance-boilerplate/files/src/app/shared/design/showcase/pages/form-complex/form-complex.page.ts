import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormComplexUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { FormComplexDataService } from './business/data/form-complex.data.service';
import { FormComplexStateService } from './business/state/form-complex.state.service';

/**
 * FormComplexPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 */
@Component({
  selector: 'showcase-form-complex-page',
  standalone: true,
  imports: [DsContainerComponent, FormComplexUniversalIntegrator],
  providers: [FormComplexDataService, FormComplexStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="form-complex">
      <div form-complex-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class FormComplexPage {}
