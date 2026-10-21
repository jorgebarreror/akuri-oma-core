import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * NavigationUniversalIntegrator — OMA integrators/.
 * Composes the page layout (data-container body + section) and places the
 * dumb sections. Owns POSITION + structure, never content.
 */
@Component({
  selector: '[navigation-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, NavigationMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_NAVIGATION.TITLE' | transloco"
           [subtitle]="'SHOWCASE_NAVIGATION.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex flex-col gap-6 w-full">
      <div navigation-main></div>
    </ds-container>
  `,
})
export class NavigationUniversalIntegrator {}