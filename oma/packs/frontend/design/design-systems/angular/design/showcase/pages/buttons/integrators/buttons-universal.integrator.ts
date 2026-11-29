import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonsMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * ButtonsUniversalIntegrator — OMA integrators/.
 * Composes the page layout (data-container body + section) and places the
 * dumb sections. Owns POSITION + structure, never content.
 */
@Component({
  selector: '[buttons-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, ButtonsMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_BUTTONS.TITLE' | transloco"
           [subtitle]="'SHOWCASE_BUTTONS.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="w-full">
      <div class="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
        <div buttons-main></div>
      </div>
    </ds-container>
  `,
})
export class ButtonsUniversalIntegrator {}