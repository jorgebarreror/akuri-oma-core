import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DsContainerComponent } from '../../../../components/layout';
import { DsFabComponent } from '../../../../components/actions/ds-fab.component';
import { ShowcaseHeaderSection, ShowcaseSubnavSection } from '../sections';
import { SHOWCASE_SECTIONS } from '../business/showcase-layout.model';

/**
 * ShowcaseMobileIntegrator — OMA integrators/ (mobile/tablet <1024px).
 * Compact shell: sticky header (brand mark only, subnav wraps) + page container.
 * Owns POSITION + structure, never content.
 */
@Component({
  selector: 'showcase-mobile-integrator',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, DsContainerComponent, DsFabComponent, ShowcaseHeaderSection, ShowcaseSubnavSection],
  host: { style: 'display: flex; flex-direction: column; width: 100%; height: 100%;' },
  template: `
    <ds-container kind="display" style="flex: 1 1 auto; min-height: 0;">
      <ds-container kind="area" name="shell-header" [sticky]="true"
                    style="padding: 0.5rem 1rem; background: var(--ds-surface-header-bg); color: var(--ds-surface-header-on);">
        <ds-container kind="row" name="header-row" class="showcase__header">
          <div showcase-header-section></div>
        </ds-container>
        <ds-container kind="row" name="subnav-row">
          <div showcase-subnav-section [sections]="sections"></div>
        </ds-container>
      </ds-container>

      <ds-container kind="area" name="shell-body" style="overflow-y:auto; padding:0.75rem 1rem;">
        <router-outlet/>
      </ds-container>
      <ds-fab />
    </ds-container>
  `,
  styles: `
    .showcase__header { display: flex; flex-direction: column; }
  `,
})
export class ShowcaseMobileIntegrator {
  protected readonly sections = SHOWCASE_SECTIONS;
}