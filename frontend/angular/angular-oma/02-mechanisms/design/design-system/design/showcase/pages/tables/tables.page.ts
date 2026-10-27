import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TablesUniversalIntegrator } from './integrators';
import { TablesDataService } from './business/data/tables.data.service';
import { TablesStateService } from './business/state/tables.state.service';

/**
 * TablesPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-tables-page',
  standalone: true,
  imports: [TablesUniversalIntegrator],
  providers: [TablesDataService, TablesStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div tables-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class TablesPage {}