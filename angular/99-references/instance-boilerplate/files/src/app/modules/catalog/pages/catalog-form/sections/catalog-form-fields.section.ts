import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {
  DsButtonComponent,
  DsContainerComponent,
  DsFormFieldComponent,
  DsFormGridComponent,
  DsFormInputComponent,
  DsFormSelectComponent,
  DsFormTextareaComponent,
  type DsFormSelectOption,
} from '@shared/design/components';
import { CatalogItem, CatalogUpsert, CatalogStatus } from '@shared/api-sdk';

/** Dumb section: the create/edit form fields. Prefills from @Input(item); emits @Output(save). */
@Component({
  selector: 'app-catalog-form-fields-section',
  standalone: true,
  imports: [
    TranslocoPipe,
    DsContainerComponent,
    DsFormGridComponent,
    DsFormFieldComponent,
    DsFormInputComponent,
    DsFormSelectComponent,
    DsFormTextareaComponent,
    DsButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <form
      class="flex flex-col gap-6 rounded-2xl border p-6"
      style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card)"
      (submit)="$event.preventDefault(); submit()">
      <ds-container kind="section" name="catalog-form" class="w-full">
        <ds-form-grid [cols]="2">
          <ds-form-field [label]="'CATALOG.FIELD_NAME' | transloco" [required]="true">
            <ds-form-input type="text" [value]="model().name" (valueChange)="patch('name', $event)" />
          </ds-form-field>
          <ds-form-field [label]="'CATALOG.FIELD_CATEGORY' | transloco" [required]="true">
            <ds-form-input type="text" [value]="model().category" (valueChange)="patch('category', $event)" />
          </ds-form-field>
          <ds-form-field [label]="'CATALOG.FIELD_STATUS' | transloco">
            <ds-form-select name="status" [items]="statusOptions()" [value]="model().status" (valueChange)="onStatus($event)" />
          </ds-form-field>
          <ds-form-field [label]="'CATALOG.FIELD_PRICE' | transloco" hint="MXN">
            <ds-form-input type="number" [value]="priceText()" (valueChange)="onPrice($event)" />
          </ds-form-field>
          <div class="sm:col-span-2">
            <ds-form-field [label]="'CATALOG.FIELD_DESCRIPTION' | transloco">
              <ds-form-textarea [value]="model().description" [rows]="3" (valueChange)="patch('description', $event)" />
            </ds-form-field>
          </div>
        </ds-form-grid>
      </ds-container>

      <div class="flex justify-end gap-3">
        <ds-button variant="ghost" size="md" type="button" (click)="cancel.emit()">{{ 'CATALOG.CANCEL' | transloco }}</ds-button>
        <ds-button variant="primary" size="md" type="submit" [disabled]="!valid()" [loading]="saving()">
          {{ 'CATALOG.SAVE' | transloco }}
        </ds-button>
      </div>
    </form>
  `,
})
export class CatalogFormFieldsSection {
  private readonly i18n = inject(TranslocoService);
  private readonly lang = toSignal(this.i18n.langChanges$, { initialValue: this.i18n.getActiveLang() });

  readonly item = input<CatalogItem | null>(null);
  readonly saving = input(false);

  readonly save = output<CatalogUpsert>();
  readonly cancel = output<void>();
  /** Emits true/false whether the form differs from its initial value (drives the dirty-guard). */
  readonly dirtyChange = output<boolean>();

  protected readonly model = signal<CatalogUpsert>({ name: '', category: '', status: 'draft', price: 0, description: '' });
  private initial = JSON.stringify(this.model());

  protected readonly priceText = computed(() => (this.model().price ? String(this.model().price) : ''));

  protected readonly statusOptions = computed<DsFormSelectOption[]>(() => {
    this.lang();
    return [
      { value: 'draft', label: this.i18n.translate('CATALOG.DRAFT') },
      { value: 'active', label: this.i18n.translate('CATALOG.ACTIVE') },
      { value: 'archived', label: this.i18n.translate('CATALOG.ARCHIVED') },
    ];
  });

  constructor() {
    effect(() => {
      const item = this.item();
      if (item) {
        this.model.set({ name: item.name, category: item.category, status: item.status, price: item.price, description: item.description });
        this.initial = JSON.stringify(this.model());
        this.dirtyChange.emit(false);
      }
    });
  }

  protected patch<K extends keyof CatalogUpsert>(key: K, value: CatalogUpsert[K]): void {
    this.model.update((m) => ({ ...m, [key]: value }));
    this.dirtyChange.emit(JSON.stringify(this.model()) !== this.initial);
  }

  protected onStatus(value: string): void {
    this.patch('status', value as CatalogStatus);
  }

  protected onPrice(value: string): void {
    this.patch('price', Number(value) || 0);
  }

  protected valid(): boolean {
    const m = this.model();
    return !!m.name && !!m.category;
  }

  protected submit(): void {
    if (this.valid()) this.save.emit(this.model());
  }
}
