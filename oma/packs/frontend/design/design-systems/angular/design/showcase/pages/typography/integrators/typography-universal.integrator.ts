import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TypographyMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * TypographyUniversalIntegrator — OMA integrators/.
 * Composes the page layout (data-container body + section) and places the
 * dumb sections. Owns POSITION + structure, never content.
 */
@Component({
  selector: '[typography-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, TypographyMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_TYPOGRAPHY.TITLE' | transloco"
           [subtitle]="'SHOWCASE_TYPOGRAPHY.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="w-full">
      <div class="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
        <div typography-main></div>
      </div>
    </ds-container>
  `,
})
export class TypographyUniversalIntegrator {}