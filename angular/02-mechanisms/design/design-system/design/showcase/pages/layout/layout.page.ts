import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LayoutUniversalIntegrator } from './integrators';
import { LayoutDataService } from './business/data/layout.data.service';
import { LayoutStateService } from './business/state/layout.state.service';

/**
 * LayoutPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * Demonstrates the outside-in layout primitives (ds-container kind="page" →
 * kind="area" → kind="row" → kind="section" → kind="subsection") with real usage examples.
 */
@Component({
  selector: 'showcase-layout-page',
  standalone: true,
  imports: [LayoutUniversalIntegrator],
  providers: [LayoutDataService, LayoutStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div layout-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class LayoutPage {}
