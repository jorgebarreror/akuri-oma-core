import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UxUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { UxDataService } from './business/data/ux.data.service';
import { UxStateService } from './business/state/ux.state.service';

/**
 * UxPage — OMA ORCHESTRATOR (showcase ux layer).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-ux-page',
  standalone: true,
  imports: [DsContainerComponent, UxUniversalIntegrator],
  providers: [UxDataService, UxStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="ux">
      <div ux-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class UxPage {}