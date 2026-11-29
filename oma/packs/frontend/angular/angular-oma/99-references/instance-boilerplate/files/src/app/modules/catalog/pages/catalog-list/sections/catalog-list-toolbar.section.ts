import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {
  DsButtonComponent,
  DsContainerComponent,
  DsFormFieldComponent,
  DsFormInputComponent,
  DsFormSelectComponent,
  type DsFormSelectOption,
} from '@shared/design/components';
import { CanDirective } from '@shared/security';
import { CatalogStatus } from '@shared/api-sdk';

/** Dumb section: the list toolbar — title + total, search, status filter and the "New" action. */
@Component({
  selector: 'app-catalog-list-toolbar-section',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsFormFieldComponent, DsFormInputComponent, DsFormSelectComponent, DsButtonComponent, CanDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <ds-container kind="section" name="catalog-toolbar" class="flex w-full flex-col gap-4">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 class="text-xl font-bold" style="color: var(--ds-surface-body-on)">{{ 'CATALOG.TITLE' | transloco }}</h1>
          <p class="text-sm" style="color: var(--ds-text-muted)">{{ 'CATALOG.TOTAL' | transloco }}: {{ total() }}</p>
        </div>
        <ng-container *appCan="'catalog:write'">
          <ds-button variant="primary" size="md" type="button" icon="plus" (click)="create.emit()">
            {{ 'CATALOG.NEW' | transloco }}
          </ds-button>
        </ng-container>
      </div>
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div class="sm:w-72">
          <ds-form-field [label]="'CATALOG.SEARCH' | transloco">
            <ds-form-input type="text" [value]="search()" (valueChange)="searchChange.emit($event)" />
          </ds-form-field>
        </div>
        <div class="sm:w-52">
          <ds-form-field [label]="'CATALOG.STATUS' | transloco">
            <ds-form-select name="status" [items]="statusOptions()" [value]="status()" (valueChange)="onStatus($event)" />
          </ds-form-field>
        </div>
      </div>
    </ds-container>
  `,
})
export class CatalogListToolbarSection {
  private readonly i18n = inject(TranslocoService);
  private readonly lang = toSignal(this.i18n.langChanges$, { initialValue: this.i18n.getActiveLang() });

  readonly total = input(0);
  readonly search = input('');
  readonly status = input<CatalogStatus | ''>('');

  readonly searchChange = output<string>();
  readonly statusChange = output<CatalogStatus | ''>();
  readonly create = output<void>();

  protected readonly statusOptions = computed<DsFormSelectOption[]>(() => {
    this.lang(); // re-label on language change
    return [
      { value: '', label: this.i18n.translate('CATALOG.ALL') },
      { value: 'active', label: this.i18n.translate('CATALOG.ACTIVE') },
      { value: 'draft', label: this.i18n.translate('CATALOG.DRAFT') },
      { value: 'archived', label: this.i18n.translate('CATALOG.ARCHIVED') },
    ];
  });

  protected onStatus(value: string): void {
    this.statusChange.emit(value as CatalogStatus | '');
  }
}
