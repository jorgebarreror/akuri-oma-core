import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';
import { ThemeService } from '@shared/design/system';
import { ConfirmService } from '@core/confirm/confirm.service';
import { NotificationService } from '@core/notification/notification.service';
import { CatalogListStateService } from './business/state/catalog-list.state.service';
import { CatalogListStateContract } from './business/contracts/catalog-list.state.contract';
import { CatalogListTableSection, CatalogListToolbarSection } from './sections';

/**
 * @akuri-page
 * page:      catalog-list
 * route:     /main/catalog
 * layout:    main-layout
 * view:      VL2 — orchestrator composes sections (no integrator)
 * function:  FL3 — backend actions (list + delete through the api-sdk)
 * spine:     page → area(body) → section*
 * sections:  catalog-list-toolbar, catalog-list-table
 * logic:     pages/catalog-list/business (contract · state) + modules/catalog/data (api-sdk)
 * lifecycle: OPEN primary load
 *
 * The CRUD LIST: the orchestrator consumes the state CONTRACT, passes each dumb section its data
 * via @Input, and owns the UX: navigation, the confirm-before-delete and the success notification.
 */
@Component({
  selector: 'app-catalog-list-page',
  standalone: true,
  imports: [DsContainerComponent, CatalogListToolbarSection, CatalogListTableSection],
  providers: [
    CatalogListStateService,
    { provide: CatalogListStateContract, useExisting: CatalogListStateService },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:block; width:100%; height:100%' },
  template: `
    <ds-container kind="page" page="catalog-list">
      <ds-container kind="area" name="body" class="flex flex-col gap-4 overflow-y-auto p-4 sm:p-6">
        <app-catalog-list-toolbar-section
          [total]="state.total()"
          [search]="state.search()"
          [status]="state.status()"
          (searchChange)="state.setSearch($event)"
          (statusChange)="state.setStatus($event)"
          (create)="create()" />
        <app-catalog-list-table-section
          [items]="state.items()"
          [isLoading]="state.isLoading()"
          [error]="state.error()"
          (edit)="edit($event)"
          (remove)="remove($event)"
          (retry)="state.load()" />
      </ds-container>
    </ds-container>
  `,
})
export class CatalogListPage {
  readonly state = inject(CatalogListStateContract);
  private readonly router = inject(Router);
  private readonly confirm = inject(ConfirmService);
  private readonly notifier = inject(NotificationService);
  private readonly i18n = inject(TranslocoService);

  constructor() {
    // Notify on a successful delete (the state only publishes the counter).
    effect(() => {
      if (this.state.removed()) this.notifier.success(this.i18n.translate('CATALOG.DELETED'));
    });

    inject(ThemeService).pageMetadata.set({
      page: 'catalog-list',
      route: '/main/catalog',
      layout: 'main-layout',
      ui: { containers: ['page', 'area'], rows: [], sections: ['catalog-list-toolbar', 'catalog-list-table'], fields: [] },
      logic: {
        dataModels: ['CatalogItem', 'CatalogStatus'],
        services: ['CatalogListStateService', 'CatalogDataService', 'CatalogApi'],
        components: ['CatalogListToolbarSection', 'CatalogListTableSection'],
      },
      seo: { title: 'Catálogo', description: 'Catálogo de ejemplo (CRUD con api-sdk).', canonical: '/main/catalog', robots: 'noindex,follow', openGraph: {} },
      ai: {
        summary: 'Catalog list page: lists items from the api-sdk, with search/status filters, create and delete.',
        entities: ['CatalogItem'],
        capabilities: ['list catalog items', 'filter by status', 'delete an item'],
        actions: ['create', 'edit', 'remove'],
        sources: ['business/data → api-sdk (mock ⇄ backend)'],
      },
      lifecycle: { load: 'primary', onExit: 'teardown' },
    });
  }

  protected create(): void {
    this.router.navigate(['/main/catalog/new']);
  }

  protected edit(id: string): void {
    this.router.navigate(['/main/catalog', id]);
  }

  protected async remove(id: string): Promise<void> {
    const ok = await this.confirm.confirm({
      titleKey: 'CATALOG.DELETE_TITLE',
      messageKey: 'CATALOG.DELETE_MESSAGE',
      confirmKey: 'CATALOG.DELETE',
      tone: 'danger',
    });
    if (ok) this.state.remove(id);
  }
}
