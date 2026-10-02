import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ListingUniversalIntegrator } from './integrators';
import { DsContainerComponent } from '../../../components/layout';
import { ListingDataService } from './business/data/listing.data.service';
import { ListingStateService } from './business/state/listing.state.service';

/**
 * ListingPage — OMA ORCHESTRATOR (page type: listing).
 * Provides state + data services and renders the universal integrator.
 * It does NOT render content directly and never references a layout.
 */
@Component({
  selector: 'showcase-listing-page',
  standalone: true,
  imports: [DsContainerComponent, ListingUniversalIntegrator],
  providers: [ListingDataService, ListingStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="listing">
      <div listing-universal-integrator></div>
    </ds-container>
  `,
  host: { style: 'display: block; width: 100%;' },
})
export class ListingPage {}