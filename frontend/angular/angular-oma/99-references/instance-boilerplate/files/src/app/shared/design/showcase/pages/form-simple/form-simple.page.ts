import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormSimpleUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { FormSimpleDataService } from './business/data/form-simple.data.service';
import { FormSimpleStateService } from './business/state/form-simple.state.service';

/**
 * FormSimplePage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-form-simple-page',
  standalone: true,
  imports: [DsContainerComponent, FormSimpleUniversalIntegrator],
  providers: [FormSimpleDataService, FormSimpleStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="form-simple">
      <div form-simple-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class FormSimplePage {}
