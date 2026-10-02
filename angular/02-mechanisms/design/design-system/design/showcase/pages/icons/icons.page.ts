import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconsUniversalIntegrator } from './integrators';
import { IconsDataService } from './business/data/icons.data.service';
import { IconsStateService } from './business/state/icons.state.service';

/**
 * IconsPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-icons-page',
  standalone: true,
  imports: [IconsUniversalIntegrator],
  providers: [IconsDataService, IconsStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div icons-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class IconsPage {}