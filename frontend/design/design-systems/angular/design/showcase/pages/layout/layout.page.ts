import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LayoutUniversalIntegrator } from './integrators';
import { LayoutDataService } from './business/data/layout.data.service';
import { LayoutStateService } from './business/state/layout.state.service';
import { DsContainerComponent } from '../../../components/layout';

/**
 * LayoutPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * Demonstrates the outside-in layout primitives (the page canvas → area →
 * row → section → subsection) with real usage examples.
 */
@Component({
  selector: 'showcase-layout-page',
  standalone: true,
  imports: [DsContainerComponent, LayoutUniversalIntegrator],
  providers: [LayoutDataService, LayoutStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="layout">
      <div layout-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class LayoutPage {}
