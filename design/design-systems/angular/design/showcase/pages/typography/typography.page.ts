import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TypographyUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { TypographyDataService } from './business/data/typography.data.service';
import { TypographyStateService } from './business/state/typography.state.service';

/**
 * TypographyPage — OMA ORCHESTRATOR (the page entry point).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-typography-page',
  standalone: true,
  imports: [DsContainerComponent, TypographyUniversalIntegrator],
  providers: [TypographyDataService, TypographyStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="typography">
      <div typography-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class TypographyPage {}