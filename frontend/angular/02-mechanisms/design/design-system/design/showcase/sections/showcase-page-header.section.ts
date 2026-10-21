import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DsContainerComponent } from '../../components/layout';

/**
 * ShowcasePageHeaderSection — dumb section (OMA sections/): the page HEADER.
 * Placed by the integrator inside a `data-container="header"`. Renders the page
 * TITLE + SUBTITLE from i18n (SHOWCASE_*=.<i18n-root>). Renders only, never logic.
 */
@Component({
  selector: '[showcase-page-header]',
  standalone: true,
  
    imports: [DsContainerComponent],changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="section" name="header-title"><header class="showcase-page-header">
      <h1 class="showcase-page-header__title">{{ title() }}</h1>
      <p class="showcase-page-header__subtitle">{{ subtitle() }}</p>
    </header></ds-container>
  `,
  styles: `
    .showcase-page-header { display: block; width: 100%; }
    .showcase-page-header__title {
      font-family: var(--ds-font-brand);
      font-size: var(--ds-text-heading-2);
      font-weight: var(--ds-font-weight-semibold);
      color: var(--ds-surface-body-on);
      margin: 0;
    }
    .showcase-page-header__subtitle {
      font-size: var(--ds-text-small);
      color: var(--ds-text-muted);
      margin: var(--ds-space-1) 0 0;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  `,
})
export class ShowcasePageHeaderSection {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}