import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { EmptyDataService } from './business/data/empty.data.service';
import { EmptyStateService } from './business/state/empty.state.service';

/**
 * EmptyPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-empty-page',
  standalone: true,
  imports: [DsContainerComponent, EmptyUniversalIntegrator],
  providers: [EmptyDataService, EmptyStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="empty">
      <div empty-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class EmptyPage {}