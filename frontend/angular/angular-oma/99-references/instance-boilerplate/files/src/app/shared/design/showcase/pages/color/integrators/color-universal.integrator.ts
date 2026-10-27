import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ColorMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * ColorUniversalIntegrator — OMA integrators/.
 * Composes the page layout (data-container header + body) and places the
 * dumb sections. Owns POSITION + structure, never content. The header container
 * stacks TWO sections: title+subtitle, then the notification area (only active
 * on info/warning/error).
 */
@Component({
  selector: '[color-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, ColorMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_COLOR.TITLE' | transloco"
           [subtitle]="'SHOWCASE_COLOR.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="flex flex-col gap-6 w-full">
      <div color-main></div>
    </ds-container>
  `,
})
export class ColorUniversalIntegrator {}