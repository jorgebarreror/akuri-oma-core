import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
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
  imports: [DsContainerComponent, NavigationUniversalIntegrator],
  providers: [NavigationDataService, NavigationStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="navigation">
      <div navigation-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class NavigationPage {}