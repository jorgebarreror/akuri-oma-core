import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ListingHeaderSection, ListingBodySection } from '../sections';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * ListingUniversalIntegrator — OMA integrators/ (page type: listing).
 * Composes the page: header container (ux-header) + body container (sections).
 * Owns POSITION + structure, never content.
 */
@Component({
  selector: '[listing-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, ListingHeaderSection, ListingBodySection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full">
      <div listing-header></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex flex-col gap-6 w-full mt-4">
      <div listing-body></div>
    </ds-container>
  `,
})
export class ListingUniversalIntegrator {}