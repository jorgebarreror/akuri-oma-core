/**
 * Page: resumen.page.ts (orchestrator)
 * en: Standalone, OnPush page. Owns providers (state + data), auto-declares its design
 *     via pageMetadata and renders ONLY the universal integrator. Template inline.
 * es: Página standalone OnPush; provee state/data, declara diseño y renderiza el integrator.
 */
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ThemeService } from '@shared';
import { ResumenUniversalIntegrator } from './integrators';
import { ResumenDataService } from './business/data/resumen.data.service';
import { ResumenStateService } from './business/state/resumen.state.service';

@Component({
  standalone: true,
  selector: 'app-resumen',
  imports: [ResumenUniversalIntegrator],
  providers: [ResumenDataService, ResumenStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div resumen-universal-integrator></div>`,
  host: { class: 'flex flex-col flex-1 min-h-0 w-full' },
})
export class ResumenPage implements OnInit {
  ngOnInit(): void {
    inject(ResumenStateService).load();
    inject(ThemeService).pageMetadata.set({
      page: 'resumen',
      route: '/main-layout/analytics/resumen',
      layout: 'main-layout',
      subSections: ['barra', 'kpis', 'clientes', 'acciones', 'pie'],
      dataModels: ['resumen'],
      dsStructure: { sections: ['barra', 'kpis', 'clientes', 'acciones', 'pie'] },
      dependencies: { services: ['ResumenDataService', 'ResumenStateService'], components: ['ResumenBarraSection', 'ResumenKpisSection', 'ResumenClientesSection', 'ResumenAccionesSection', 'ResumenPieSection'] },
    });
  }
}
