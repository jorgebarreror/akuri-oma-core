import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatesMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * StatesUniversalIntegrator — OMA integrators/.
 * Composes the page layout and places the dumb sections.
 */
@Component({
  selector: '[states-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, StatesMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_STATES.TITLE' | transloco"
           [subtitle]="'SHOWCASE_STATES.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex flex-col gap-6 w-full">
      <div states-main></div>
    </ds-container>
  `,
})
export class StatesUniversalIntegrator {}