import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormComplexMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * FormComplexUniversalIntegrator — OMA integrators/.
 * Composes the page layout (header + body) and places the dumb sections.
 */
@Component({
  selector: '[form-complex-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, FormComplexMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_FORM_COMPLEX.TITLE' | transloco"
           [subtitle]="'SHOWCASE_FORM_COMPLEX.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="w-full">
      <div form-complex-main></div>
    </ds-container>
  `,
})
export class FormComplexUniversalIntegrator {}
