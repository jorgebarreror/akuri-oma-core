import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UxHeaderSection, UxWidgetsSection, UxMiscSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * UxUniversalIntegrator — OMA integrators/.
 * Composes the page layout (header + body sections) and places the dumb sections.
 */
@Component({
  selector: '[ux-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, UxHeaderSection, UxWidgetsSection, UxMiscSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_UX.TITLE' | transloco"
           [subtitle]="'SHOWCASE_UX.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex flex-col gap-6 w-full">
      <div ux-header-section></div>
      <div ux-widgets-section></div>
      <div ux-misc-section></div>
    </ds-container>
  `,
})
export class UxUniversalIntegrator {}