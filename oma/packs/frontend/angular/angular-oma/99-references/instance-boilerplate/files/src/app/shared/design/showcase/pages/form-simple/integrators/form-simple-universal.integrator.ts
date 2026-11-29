import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormSimpleMainSection } from '../sections';
import { ShowcasePageHeaderSection } from '../../../sections/showcase-page-header.section';
import { ShowcasePageNotificationSection } from '../../../sections/showcase-page-notification.section';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * FormSimpleUniversalIntegrator — OMA integrators/.
 * Composes the page layout (header + body) and places the dumb sections.
 * Owns POSITION + structure, never content.
 */
@Component({
  selector: '[form-simple-universal-integrator]',
  standalone: true,
  imports: [DsContainerComponent, FormSimpleMainSection, ShowcasePageHeaderSection, ShowcasePageNotificationSection, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="area" name="header" class="w-full pb-4">
      <div showcase-page-header
           [title]="'SHOWCASE_FORM_SIMPLE.TITLE' | transloco"
           [subtitle]="'SHOWCASE_FORM_SIMPLE.SUBTITLE' | transloco"></div>
      <div showcase-page-notification></div>
    </ds-container>
    <ds-container kind="area" name="body" class="w-full">
      <div class="grid w-full grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div form-simple-main></div>
        <aside class="hidden xl:block">
          <ds-container kind="section" name="form-simple-hint" class="block rounded-2xl border p-6"
                        style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card)">
            <h3 class="text-base font-semibold" style="color: var(--ds-surface-card-on)">
              {{ 'SHOWCASE_FORM_SIMPLE.HINT_TITLE' | transloco }}
            </h3>
            <p class="mt-2 text-sm" style="color: var(--ds-text-muted)">
              {{ 'SHOWCASE_FORM_SIMPLE.HINT_BODY' | transloco }}
            </p>
          </ds-container>
        </aside>
      </div>
    </ds-container>
  `,
})
export class FormSimpleUniversalIntegrator {}
