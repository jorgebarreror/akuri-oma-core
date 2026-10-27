import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormAuthMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * FormAuthUniversalIntegrator — OMA integrators/.
 * Composes the page layout (header + centered body) and places the dumb sections.
 */
@Component({
  selector: '[form-auth-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, FormAuthMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_FORM_AUTH.TITLE' | transloco"
           [subtitle]="'SHOWCASE_FORM_AUTH.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex w-full justify-center">
      <div class="w-full max-w-md">
        <div form-auth-main></div>
      </div>
    </ds-container>
  `,
})
export class FormAuthUniversalIntegrator {}
