import { ChangeDetectionStrategy, Component, Type, input } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';

/**
 * ux-section-outlet — declarative section renderer for customizable dashboards.
 * Receives a sectionId and resolves it against the consumer's section registry
 * (Record<sectionId, Type<Component>>) to instantiate the right section.
 *
 * Usage (in an integrator):
 *   const SECTIONS: Record<string, Type<unknown>> = {
 *     'kpis': MyKpisSection,
 *     'alerts': MyAlertsSection,
 *   };
 *   ...
 *   <ux-section-outlet [sectionId]="id" [sections]="SECTIONS"/>
 */
@Component({
  selector: 'ux-section-outlet',
  standalone: true,
  imports: [NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    @if (resolved) {
      <ng-container *ngComponentOutlet="resolved"/>
    }
  `,
})
export class UxSectionOutletComponent {
  readonly sectionId = input.required<string>();
  readonly sections = input.required<Record<string, Type<unknown>>>();

  protected get resolved(): Type<unknown> | null {
    const id = this.sectionId();
    const map = this.sections();
    return map[id] ?? null;
  }
}