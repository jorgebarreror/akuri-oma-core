import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { DsIconComponent } from '../../../design/components/display/icon/icon.component';

export interface UxFilterOption {
  label: string;
  value: string;
  options: { label: string; value: string }[];
}

/**
 * ux-filter-bar — search input + select filters + result count.
 * Two-way bindings via model() (search, activeFilters). Token-driven.
 * Token-driven filter bar (ds-* tokens).
 */
@Component({
  selector: 'ux-filter-bar',
  standalone: true,
  imports: [DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: flex; flex-wrap: wrap; align-items: center; gap: var(--ds-space-2); width: 100%;' },
  template: `
    <div class="ux-fb__search">
      <ds-icon class="ux-fb__search-icon" name="search" size="sm"/>
      <input class="ux-fb__input" type="search" [placeholder]="placeholder()" [value]="search()"
             (input)="onSearch($event)"/>
      @if (search()) {
        <button type="button" class="ux-fb__clear" (click)="search.set('')" aria-label="Clear search">
          <ds-icon name="x" size="xs"/>
        </button>
      }
    </div>

    @for (f of filters(); track f.value) {
      <select class="ux-fb__select" [value]="activeFilters()[f.value] || ''"
              (change)="setFilter(f.value, $event)" [attr.data-field]="f.value + '_filter'">
        <option value="">{{ f.label }}</option>
        @for (opt of f.options; track opt.value) {
          <option [value]="opt.value">{{ opt.label }}</option>
        }
      </select>
    }

    @if (total() >= 0) {
      <span class="ux-fb__count" data-field="filter_count">{{ total() }} items</span>
    }
  `,
  styles: `
    .ux-fb__search { position: relative; flex: 1; min-width: var(--ds-size-40); max-width: var(--ds-container-sm); }
    .ux-fb__search-icon { position: absolute; left: var(--ds-space-2); top: 50%; transform: translateY(-50%); color: var(--ds-text-muted); pointer-events: none; }
    .ux-fb__input {
      width: 100%;
      padding: var(--ds-space-2) var(--ds-space-8) var(--ds-space-2) var(--ds-space-8);
      border: 1px solid var(--ds-form-input-border);
      border-radius: var(--ds-form-radius-standard);
      background: var(--ds-form-input-bg); color: var(--ds-form-input-bg-on);
      font-size: var(--ds-text-small); font-family: var(--ds-font-sans);
    }
    .ux-fb__input:focus { outline: none; border-color: var(--ds-form-input-border-focus); }
    .ux-fb__clear {
      position: absolute; right: var(--ds-space-1); top: 50%; transform: translateY(-50%);
      border: none; background: none; color: var(--ds-text-muted); cursor: pointer;
      padding: var(--ds-space-1) var(--ds-space-1); border-radius: var(--ds-radius-full);
    }
    .ux-fb__clear:hover { color: var(--ds-surface-body-on); }
    .ux-fb__select {
      padding: var(--ds-space-2);
      border: 1px solid var(--ds-form-input-border);
      border-radius: var(--ds-form-radius-standard);
      background: var(--ds-form-input-bg); color: var(--ds-form-input-bg-on);
      font-size: var(--ds-text-small); font-family: var(--ds-font-sans);
    }
    .ux-fb__select:focus { outline: none; border-color: var(--ds-form-input-border-focus); }
    .ux-fb__count { font-size: var(--ds-text-caption); color: var(--ds-text-muted); white-space: nowrap; margin-left: auto; }
  `,
})
export class UxFilterBarComponent {
  readonly search = model('');
  readonly placeholder = input('Search...');
  readonly total = input(-1);
  readonly filters = input<UxFilterOption[]>([]);
  readonly activeFilters = model<Record<string, string>>({});

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected setFilter(key: string, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.activeFilters.update(f => value ? { ...f, [key]: value } : (() => { const { [key]: _, ...rest } = f; return rest; })());
  }
}