import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ExternalsUniversalIntegrator } from './integrators';
import { ExternalsDataService } from './business/data/externals.data.service';
import { ExternalsStateService } from './business/state/externals.state.service';

/**
 * ExternalsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-externals-page',
  standalone: true,
  imports: [ExternalsUniversalIntegrator],
  providers: [ExternalsDataService, ExternalsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div externals-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class ExternalsPage {}