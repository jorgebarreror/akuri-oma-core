/**
 * Section: resumen-acciones.section.ts
 * en: Dumb sibling section. Reads the page-scoped state (no own loads) and renders
 *     the design-system components mapped from the input HTML. Template inline.
 * es: Sección tonta; lee el state de la página y renderiza los componentes DS mapeados.
 */
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent, DsIconComponent } from '@shared/design';
import { ResumenStateService } from '../business/state/resumen.state.service';

@Component({
  standalone: true,
  selector: 'app-resumen-acciones-section',
  imports: [TranslocoPipe, DsButtonComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ 'RESUMEN.ACCIONES_TITLE' | transloco }}</h2>
    <p class="text-sm text-gray-600 dark:text-gray-300">{{ 'RESUMEN.ACCIONES_BODY' | transloco }}</p>
    <div class="flex flex-wrap gap-3">
      <ds-button variant="primary">
        <ds-icon name="arrow-right" size="sm"/>
        {{ 'RESUMEN.ACCIONES_ACTION' | transloco }}
      </ds-button>
    </div>
`,
})
export class ResumenAccionesSection {
  protected readonly state = inject(ResumenStateService);
}
