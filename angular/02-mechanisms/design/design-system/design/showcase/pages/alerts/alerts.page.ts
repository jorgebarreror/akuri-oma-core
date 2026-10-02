import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AlertsUniversalIntegrator } from './integrators';
import { AlertsDataService } from './business/data/alerts.data.service';
import { AlertsStateService } from './business/state/alerts.state.service';

/**
 * AlertsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-alerts-page',
  standalone: true,
  imports: [AlertsUniversalIntegrator],
  providers: [AlertsDataService, AlertsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div alerts-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class AlertsPage {}