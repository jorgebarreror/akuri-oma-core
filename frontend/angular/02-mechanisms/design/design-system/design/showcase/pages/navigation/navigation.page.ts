import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationUniversalIntegrator } from './integrators';
import { NavigationDataService } from './business/data/navigation.data.service';
import { NavigationStateService } from './business/state/navigation.state.service';

/**
 * NavigationPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-navigation-page',
  standalone: true,
  imports: [NavigationUniversalIntegrator],
  providers: [NavigationDataService, NavigationStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div navigation-universal-integrator></div>',
  host: { style: 'display: block; width: 100%;' },
})
export class NavigationPage {}