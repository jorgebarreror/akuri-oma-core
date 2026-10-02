import { Injectable, computed, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { UxKpiItem } from '@shared/ux';
import { ListingDataService, ListingRow } from '../data/listing.data.service';

/**
 * ListingStateService — OMA business/state. Owns the listing page state:
 * search term, active filters, current page; exposes filtered + paged rows.
 * 5 rows per page (demo).
 */
@Injectable()
export class ListingStateService {
  private readonly data = inject(ListingDataService);
  private readonly transloco = inject(TranslocoService);

  readonly search = signal('');
  readonly activeFilters = signal<Record<string, string>>({});
  readonly page = signal(1);

  readonly pageSize = 5;

  get kpis(): UxKpiItem[] {
    return this.data.kpis.map((k) => ({ ...k, label: this.transloco.translate(k.label) }));
  }

  get columns() {
    return this.data.columns.map((c) => ({ ...c, label: this.transloco.translate(c.label) }));
  }

  get totalRows() { return this.data.rows.length; }

  readonly filteredRows = computed<ListingRow[]>(() => {
    const q = this.search().toLowerCase().trim();
    const status = this.activeFilters()['status'];
    return this.data.rows.filter((r) => {
      const matchesQuery = !q ||
        Object.values(r).some((v) => String(v).toLowerCase().includes(q));
      const matchesStatus = !status || r.status === status;
      return matchesQuery && matchesStatus;
    });
  });

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filteredRows().length / this.pageSize)));

  readonly pagedRows = computed<ListingRow[]>(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filteredRows().slice(start, start + this.pageSize).map((r) => ({
      ...r,
      type: this.transloco.translate(this.data.typeLabels[r.type] ?? r.type),
      status: this.transloco.translate(this.data.statusLabels[r.status] ?? r.status),
    }));
  });

  readonly resultLabel = computed(() => {
    const total = this.filteredRows().length;
    const start = this.filteredRows().length === 0 ? 0 : (this.page() - 1) * this.pageSize + 1;
    const end = Math.min(this.page() * this.pageSize, this.filteredRows().length);
    return { start, end, total };
  });

  setPage(p: number): void { this.page.set(p); }

  clearFilters(): void {
    this.search.set('');
    this.activeFilters.set({});
    this.page.set(1);
  }
}