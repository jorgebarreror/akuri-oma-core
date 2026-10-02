import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DsContainerComponent } from '../../../../components/layout';
import { DsFabComponent } from '../../../../components/actions/ds-fab.component';
import { ShowcaseHeaderSection, ShowcaseSubnavSection } from '../sections';
import { SHOWCASE_SECTIONS } from '../business/showcase-layout.model';

/**
 * ShowcaseDesktopIntegrator — OMA integrators/ (desktop ≥1024px).
 * Owns POSITION + structure of the showcase shell: a ds-layout with a sticky
 * header container (brand row + UI-Kit subnav) and a page container where the
 * active UI-Kit page renders. Never owns content — sections do.
 */
@Component({
  selector: 'showcase-desktop-integrator',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, DsContainerComponent, DsFabComponent, ShowcaseHeaderSection, ShowcaseSubnavSection],
  host: { style: 'display: flex; flex-direction: column; width: 100%; height: 100%;' },
  template: `
    <ds-container kind="display" style="flex: 1 1 auto; min-height: 0;">
      <ds-container kind="area" name="shell-header" [sticky]="true"
                    style="padding: 0.5rem 2rem; background: var(--ds-surface-header-bg); color: var(--ds-surface-header-on);">
        <ds-container kind="row" name="header-row" class="showcase__header">
          <div showcase-header-section></div>
        </ds-container>
        <ds-container kind="row" name="subnav-row">
          <div showcase-subnav-section [sections]="sections"></div>
        </ds-container>
      </ds-container>

      <ds-container kind="area" name="shell-body" style="overflow-y:auto; padding:1rem 2rem;">
        <router-outlet/>
      </ds-container>
      <ds-fab />
    </ds-container>
  `,
  styles: `
    .showcase__header { display: flex; flex-direction: column; }
  `,
})
export class ShowcaseDesktopIntegrator {
  protected readonly sections = SHOWCASE_SECTIONS;
}