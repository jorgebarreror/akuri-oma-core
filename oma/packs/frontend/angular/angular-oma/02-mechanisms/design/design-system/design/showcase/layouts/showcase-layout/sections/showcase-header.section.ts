import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * ShowcaseHeaderSection — OMA sections/ (dumb, presentational).
 * First row of the sticky showcase header: brand mark + copy on the left,
 * "UI Kit" label on the right. Owns content only; the integrator positions it.
 */
@Component({
  selector: '[showcase-header-section]',
  standalone: true,
  imports: [DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="section" name="brand" class="showcase__header__brand">
      <img class="showcase__brand-mark"
           src="/logos/invesnetwork-logo-white-md.png"
           alt="InvesNetwork logo" />
      <div class="showcase__brand-copy">
        <h1 class="showcase__title">Design System · UI Kit</h1>
        <p class="showcase__subtitle">InvesNetwork · Brand Primary · Brand Accent</p>
      </div>
    </ds-container>
    <ds-container kind="section" name="nav" class="showcase__nav">
      <span class="showcase__nav-label">UI Kit</span>
    </ds-container>
  `,
  styles: `
    :host { display: grid; grid-template-columns: 1fr; gap: var(--ds-gap-md); align-items: center; padding-bottom: var(--ds-space-2); }
    .showcase__header__brand { display: flex; align-items: center; gap: var(--ds-gap-sm); }
    .showcase__brand-copy { display: flex; flex-direction: column; }
    .showcase__brand-mark { height: 2.5rem; width: auto; object-fit: contain; display: block; }
    .showcase__title { font-family: var(--ds-font-brand); font-size: var(--ds-text-heading-4); font-weight: var(--ds-font-weight-semibold); color: var(--ds-surface-header-on); margin: 0; }
    .showcase__subtitle { font-size: var(--ds-text-caption); color: var(--ds-surface-header-on-muted); margin: 0; }
    .showcase__nav { display: flex; align-items: center; justify-content: flex-end; gap: var(--ds-gap-md); }
    .showcase__nav-label { font-size: var(--ds-text-small); font-weight: var(--ds-font-weight-semibold); color: var(--ds-surface-header-on-muted); text-transform: uppercase; letter-spacing: 0.05em; }
    @media (min-width: 1024px) { :host { grid-template-columns: 30% 1fr; } }
    @media (max-width: 1023px) {
      :host { grid-template-columns: 1fr; }
      .showcase__header__brand { width: 10%; }
      .showcase__brand-copy { display: none; }
      .showcase__nav { justify-content: flex-start; }
    }
  `,
})
export class ShowcaseHeaderSection {}