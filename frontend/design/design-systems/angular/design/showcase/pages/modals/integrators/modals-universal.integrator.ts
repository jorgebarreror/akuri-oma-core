import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ModalsMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * ModalsUniversalIntegrator — OMA integrators/.
 * Composes the page layout (data-container body + section) and places the
 * dumb sections. Owns POSITION + structure, never content.
 */
@Component({
  selector: '[modals-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, ModalsMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_MODALS.TITLE' | transloco"
           [subtitle]="'SHOWCASE_MODALS.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex flex-col gap-6 w-full">
      <div modals-main></div>
    </ds-container>
  `,
})
export class ModalsUniversalIntegrator {}