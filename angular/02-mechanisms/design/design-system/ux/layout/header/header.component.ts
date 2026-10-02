import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * ux-header — structural page header container.
 * Pure structure (NO content logic): it lays out rows, sections and sub-sections.
 * Any ux-* element can be placed in ANY section/sub-section — structure is
 * separated from the components, giving full composability:
 *
 *   <ux-header>
 *     <div class="ux-h__row">                              ← fila
 *       <div class="ux-h__section ux-h__section--end">     ← sección (derecha)
 *         <ux-page-title title="..." subtitle="..."/>
 *       </div>
 *       <div class="ux-h__section">                        ← sección
 *         <ux-crud-actions mode="view"/>
 *       </div>
 *     </div>
 *     <div class="ux-h__row">
 *       <div class="ux-h__section">
 *         <div class="ux-h__subsection">                   ← subsección
 *           <ux-filter-bar/>
 *         </div>
 *       </div>
 *     </div>
 *   </ux-header>
 *
 * Modifiers: .ux-h__section--end (push right), .ux-h__section--grow (fill),
 * .ux-h__subsection (tight group). Structure lives HERE (the container);
 * components are placed inside, never the reverse.
 */
@Component({
  selector: 'ux-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ux-h',
    '[class.ux-h--sticky]': 'sticky()',
  },
  template: `<ng-content/>`,
  styles: `
    :host { display: flex; flex-direction: column; width: 100%; }
    :host.ux-h--sticky {
      position: sticky; top: 0; z-index: var(--ds-z-sticky);
      background: var(--ds-surface-body); box-shadow: var(--ds-shadow-sm);
    }
    :host ::ng-deep .ux-h__row {
      display: flex; flex-wrap: wrap; align-items: center;
      gap: var(--ds-space-4); width: 100%;
    }
    :host ::ng-deep .ux-h__section {
      display: flex; flex-direction: column;
      gap: var(--ds-space-1); flex: 0 1 auto; min-width: 0;
    }
    :host ::ng-deep .ux-h__section--end { margin-left: auto; }
    :host ::ng-deep .ux-h__section--grow { flex: 1 1 0%; min-width: 0; }
    :host ::ng-deep .ux-h__subsection {
      display: flex; flex-wrap: wrap; align-items: center;
      gap: var(--ds-space-2);
    }
  `,
})
export class UxHeaderComponent {
  readonly sticky = input(false);
}