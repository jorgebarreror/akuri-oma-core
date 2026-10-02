/**
 * Integrator: resumen.universal.integrator.ts
 * en: Single universal integrator — the composition root. Owns the canonical
 *     ds-container(kind=page)→(container)→(row)→(section) chain and places the dumb
 *     sibling sections. Exposes no business injection.
 * es: Integrador universal único; dueño de la cadena ds-container y de las secciones.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsContainerComponent } from '@shared/design';
import { ResumenBarraSection, ResumenKpisSection, ResumenClientesSection, ResumenAccionesSection, ResumenPieSection } from '../sections';

@Component({
  standalone: true,
  selector: '[resumen-universal-integrator]',
  imports: [DsContainerComponent, ResumenBarraSection, ResumenKpisSection, ResumenClientesSection, ResumenAccionesSection, ResumenPieSection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col h-full w-full' },
  template: `
  <ds-container kind="page">
    <ds-container kind="container" name="body">
      <ds-container kind="row">
        <ds-container kind="section" name="barra">
          <div app-resumen-barra-section></div>
        </ds-container>
        <ds-container kind="section" name="kpis">
          <div app-resumen-kpis-section></div>
        </ds-container>
        <ds-container kind="section" name="clientes">
          <div app-resumen-clientes-section></div>
        </ds-container>
        <ds-container kind="section" name="acciones">
          <div app-resumen-acciones-section></div>
        </ds-container>
        <ds-container kind="section" name="pie">
          <div app-resumen-pie-section></div>
        </ds-container>
      </ds-container>
    </ds-container>
  </ds-container>
`,
})
export class ResumenUniversalIntegrator {}
