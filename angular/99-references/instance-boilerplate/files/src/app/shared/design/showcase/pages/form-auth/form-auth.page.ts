import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormAuthUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { FormAuthDataService } from './business/data/form-auth.data.service';
import { FormAuthStateService } from './business/state/form-auth.state.service';

/**
 * FormAuthPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 */
@Component({
  selector: 'showcase-form-auth-page',
  standalone: true,
  imports: [DsContainerComponent, FormAuthUniversalIntegrator],
  providers: [FormAuthDataService, FormAuthStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="form-auth">
      <div form-auth-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class FormAuthPage {}
