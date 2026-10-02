import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import type { ShowcaseSection } from '../business/showcase-layout.model';
import { DsContainerComponent } from '../../../../components/layout';

/**
 * ShowcaseSubnavSection — OMA sections/ (dumb, presentational).
 * Second row of the sticky showcase header: the 17 UI-Kit page links.
 * Receives the registry from the integrator; never loads data itself.
 */
@Component({
  selector: '[showcase-subnav-section]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DsContainerComponent, RouterLink, RouterLinkActive, TranslocoPipe],
  host: { style: 'display: block; width: 100%;' },
  template: `
    <ds-container kind="section" name="subnav" class="showcase__subnav-buttons">
      @for (section of sections(); track section.key) {
        <a [routerLink]="section.path"
           routerLinkActive="showcase__subnav-link--active"
           class="showcase__subnav-link">{{ labelKey(section.key) | transloco }}</a>
      }
    </ds-container>
  `,
  styles: `
    :host { display: flex; align-items: center; width: 100%; border-top: 1px solid var(--ds-surface-header-border); padding-top: var(--ds-space-2); }
    .showcase__subnav-buttons { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ds-space-4); }
    .showcase__subnav-link {
      padding: var(--ds-space-1) 0;
      font-size: var(--ds-text-label); font-weight: var(--ds-font-weight-medium);
      color: var(--ds-surface-header-on-muted); text-decoration: none; white-space: nowrap;
      border-bottom: 2px solid transparent;
      transition: color 0.15s ease, border-color 0.15s ease;
    }
    .showcase__subnav-link:hover { color: var(--ds-surface-header-on); }
    .showcase__subnav-link--active { color: var(--ds-surface-header-on); border-bottom: 2px solid var(--ds-color-brand-accent); }
  `,
})
export class ShowcaseSubnavSection {
  readonly sections = input<ShowcaseSection[]>([], { alias: 'sections' });

  /** Each showcase page already owns `SHOWCASE_<KEY>.TITLE` — reuse it for the subnav. */
  protected labelKey(key: string): string {
    return `SHOWCASE_${key.toUpperCase()}.TITLE`;
  }
}