/**
 * State: resumen.state.service.ts
 * en: Reactive signals surface (FU-P): isLoading/error/isEmpty/data + items computed.
 * es: Superficie reactiva isLoading/error/isEmpty/data.
 */
import { Injectable, computed, inject, signal } from '@angular/core';
import { ResumenDataService } from '../data/resumen.data.service';
import { ResumenItem, ResumenModel } from '../models/resumen.model';

@Injectable()
export class ResumenStateService {
  private readonly dataService = inject(ResumenDataService);

  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly isEmpty = signal(false);
  readonly data = signal<ResumenModel | null>(null);
  readonly items = computed<ResumenItem[]>(() => this.data()?.items ?? []);

  load(): void {
    this.error.set(null);
    this.isLoading.set(true);
    this.dataService.getResumen()
      .then((model: ResumenModel) => {
        this.data.set(model);
        this.isEmpty.set(model.items.length === 0);
      })
      .catch((e: unknown) => this.error.set(e instanceof Error ? e.message : 'load failed'))
      .finally(() => this.isLoading.set(false));
  }
}
