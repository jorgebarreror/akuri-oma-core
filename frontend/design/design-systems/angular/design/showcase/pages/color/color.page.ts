import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ColorUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { ColorDataService } from './business/data/color.data.service';
import { ColorStateService } from './business/state/color.state.service';

/**
 * ColorPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-color-page',
  standalone: true,
  imports: [DsContainerComponent, ColorUniversalIntegrator],
  providers: [ColorDataService, ColorStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="color">
      <div color-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class ColorPage {}