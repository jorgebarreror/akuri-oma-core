import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ModalsUniversalIntegrator } from './integrators';
import { ModalsDataService } from './business/data/modals.data.service';
import { ModalsStateService } from './business/state/modals.state.service';

/**
 * ModalsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-modals-page',
  standalone: true,
  imports: [ModalsUniversalIntegrator],
  providers: [ModalsDataService, ModalsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div modals-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class ModalsPage {}