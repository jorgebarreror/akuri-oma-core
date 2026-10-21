import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DsBadgeComponent, DsButtonComponent, DsContainerComponent } from '@shared/design/components';
import { LocalCurrencyPipe, LocalDatePipe } from '@shared/i18n';
import { CanDirective } from '@shared/security';
import { CatalogItem, CatalogStatus } from '@shared/api-sdk';

/** Dumb section: the list table. Data in via @Input, actions out via @Output. */
@Component({
  selector: 'app-catalog-list-table-section',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsBadgeComponent, DsButtonComponent, LocalDatePipe, LocalCurrencyPipe, CanDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <ds-container kind="section" name="catalog-table" class="w-full">
      @if (isLoading()) {
        <p class="p-4 text-sm" style="color: var(--ds-text-muted)">{{ 'CATALOG.LOADING' | transloco }}</p>
      } @else if (error()) {
        <div class="flex items-center gap-3 p-4">
          <p class="text-sm" style="color: var(--ds-color-state-danger)">{{ error() | transloco }}</p>
          <ds-button variant="secondary" size="sm" type="button" icon="refresh-cw" (click)="retry.emit()">
            {{ 'COMMON.RETRY' | transloco }}
          </ds-button>
        </div>
      } @else if (items().length === 0) {
        <p class="p-4 text-sm" style="color: var(--ds-text-muted)">{{ 'CATALOG.EMPTY' | transloco }}</p>
      } @else {
        <div class="overflow-x-auto rounded-2xl border" style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card)">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left" style="color: var(--ds-text-muted)">
                <th class="px-4 py-3 font-semibold">{{ 'CATALOG.COL_NAME' | transloco }}</th>
                <th class="px-4 py-3 font-semibold">{{ 'CATALOG.COL_CATEGORY' | transloco }}</th>
                <th class="px-4 py-3 font-semibold">{{ 'CATALOG.COL_STATUS' | transloco }}</th>
                <th class="px-4 py-3 text-right font-semibold">{{ 'CATALOG.COL_PRICE' | transloco }}</th>
                <th class="px-4 py-3 font-semibold">{{ 'CATALOG.COL_UPDATED' | transloco }}</th>
                <th class="px-4 py-3 text-right font-semibold">{{ 'CATALOG.COL_ACTIONS' | transloco }}</th>
              </tr>
            </thead>
            <tbody>
              @for (item of items(); track item.id) {
                <tr class="border-t" style="border-color: var(--ds-border-subtle)">
                  <td class="px-4 py-3 font-medium" style="color: var(--ds-surface-card-on)">{{ item.name }}</td>
                  <td class="px-4 py-3" style="color: var(--ds-text-muted)">{{ item.category }}</td>
                  <td class="px-4 py-3">
                    <ds-badge [tone]="statusTone(item.status)">{{ statusLabel(item.status) }}</ds-badge>
                  </td>
                  <td class="px-4 py-3 text-right" style="color: var(--ds-surface-card-on)">{{ item.price | localCurrency: 'MXN' : 'symbol-narrow' : '1.2-2' }}</td>
                  <td class="px-4 py-3" style="color: var(--ds-text-muted)">{{ item.updatedAt | localDate: 'short' }}</td>
                  <td class="px-4 py-3">
                    <div class="flex justify-end gap-2">
                      <ng-container *appCan="'catalog:write'">
                        <ds-button variant="ghost" size="sm" type="button" icon="edit" [ariaLabel]="'CATALOG.EDIT' | transloco" (click)="edit.emit(item.id)" />
                        <ds-button variant="danger" size="sm" type="button" icon="trash-2" [ariaLabel]="'CATALOG.DELETE' | transloco" (click)="remove.emit(item.id)" />
                      </ng-container>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </ds-container>
  `,
})
export class CatalogListTableSection {
  private readonly i18n = inject(TranslocoService);

  readonly items = input<CatalogItem[]>([]);
  readonly isLoading = input(false);
  readonly error = input<string | null>(null);

  readonly edit = output<string>();
  readonly remove = output<string>();
  readonly retry = output<void>();

  protected statusTone(status: CatalogStatus): 'neutral' | 'success' | 'warning' {
    return status === 'active' ? 'success' : status === 'draft' ? 'warning' : 'neutral';
  }

  protected statusLabel(status: CatalogStatus): string {
    return this.i18n.translate(status === 'active' ? 'CATALOG.ACTIVE' : status === 'draft' ? 'CATALOG.DRAFT' : 'CATALOG.ARCHIVED');
  }
}
