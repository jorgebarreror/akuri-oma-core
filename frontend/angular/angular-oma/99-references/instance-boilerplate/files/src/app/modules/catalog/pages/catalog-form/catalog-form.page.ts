import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';
import { ThemeService } from '@shared/design/system';
import { CatalogUpsert } from '@shared/api-sdk';
import { NotificationService } from '@core/notification/notification.service';
import { NetworkStateService } from '@core/services/network-state.service';
import { HasUnsavedChanges } from '@core/guards/unsaved-changes.guard';
import { CatalogFormStateService } from './business/state/catalog-form.state.service';
import { CatalogFormStateContract } from './business/contracts/catalog-form.state.contract';
import { CatalogFormFieldsSection } from './sections';

/**
 * @akuri-page
 * page:      catalog-form
 * route:     /main/catalog/new · /main/catalog/:id
 * layout:    main-layout
 * view:      VL2 — orchestrator composes sections (no integrator)
 * function:  FL3 — backend actions (create/update through the api-sdk)
 * spine:     page → area(body) → section*
 * sections:  catalog-form
 * logic:     pages/catalog-form/business (contract · state) + modules/catalog/data (api-sdk)
 * lifecycle: OPEN primary load (edit mode prefill)
 *
 * CREATE/EDIT page — the same page serves both: the `:id` route param (bound by
 * withComponentInputBinding) switches create ⇄ edit. Navigation lives here (UX), never in data.
 */
@Component({
  selector: 'app-catalog-form-page',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe, CatalogFormFieldsSection],
  providers: [
    CatalogFormStateService,
    { provide: CatalogFormStateContract, useExisting: CatalogFormStateService },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:block; width:100%; height:100%' },
  template: `
    <ds-container kind="page" page="catalog-form">
      <ds-container kind="area" name="body" class="flex flex-col gap-4 overflow-y-auto p-4 sm:p-6">
        <h1 class="text-xl font-bold" style="color: var(--ds-surface-body-on)">
          {{ (state.isEdit() ? 'CATALOG.FORM_EDIT_TITLE' : 'CATALOG.FORM_NEW_TITLE') | transloco }}
        </h1>
        @if (state.error()) {
          <p class="text-sm" style="color: var(--ds-color-state-danger)">{{ state.error() | transloco }}</p>
        }
        <app-catalog-form-fields-section
          [item]="state.item()"
          [saving]="state.saving()"
          (dirtyChange)="dirty.set($event)"
          (save)="onSave($event)"
          (cancel)="onCancel()" />
      </ds-container>
    </ds-container>
  `,
})
export class CatalogFormPage implements HasUnsavedChanges {
  readonly state = inject(CatalogFormStateContract);
  /** True while the form has UNSAVED changes (read by the `unsavedChangesGuard`). */
  readonly dirty = signal(false);
  /** Route param `:id` (undefined → create mode), bound by `withComponentInputBinding`. */
  readonly id = input<string | undefined>(undefined);
  private readonly router = inject(Router);
  private readonly notifier = inject(NotificationService);
  private readonly i18n = inject(TranslocoService);
  private readonly net = inject(NetworkStateService);

  constructor() {
    effect(() => this.state.load(this.id() ?? ''));
    effect(() => {
      if (this.state.saved()) {
        // Offline CAPTURE: the write was queued for sync → tell the user it is safe locally.
        const offline = this.net.offline();
        this.notifier.push({
          tone: offline ? 'info' : 'success',
          message: this.i18n.translate(offline ? 'CATALOG.QUEUED' : 'CATALOG.SAVED'),
          source: 'app',
        });
        this.router.navigate(['/main/catalog']);
      }
    });
    inject(ThemeService).pageMetadata.set({
      page: 'catalog-form',
      route: '/main/catalog/:id',
      layout: 'main-layout',
      ui: { containers: ['page', 'area'], rows: [], sections: ['catalog-form'], fields: ['name', 'category', 'status', 'price', 'description'] },
      logic: {
        dataModels: ['CatalogItem', 'CatalogUpsert'],
        services: ['CatalogFormStateService', 'CatalogDataService', 'CatalogApi'],
        components: ['CatalogFormFieldsSection'],
      },
      seo: { title: 'Catálogo · formulario', description: 'Alta/edición de un elemento del catálogo.', canonical: '/main/catalog', robots: 'noindex,follow', openGraph: {} },
      ai: {
        summary: 'Catalog create/edit form: prefills in edit mode and saves through the api-sdk.',
        entities: ['CatalogItem'],
        capabilities: ['create a catalog item', 'edit a catalog item'],
        actions: ['save', 'cancel'],
        sources: ['business/data → api-sdk (mock ⇄ backend)'],
      },
      lifecycle: { load: 'primary', onExit: 'teardown' },
    });
  }

  protected onSave(value: CatalogUpsert): void {
    this.state.save(value);
  }

  protected onCancel(): void {
    this.router.navigate(['/main/catalog']);
  }

  hasUnsavedChanges(): boolean {
    return this.dirty();
  }
}
