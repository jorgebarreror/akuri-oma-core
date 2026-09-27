/**
 * State: landing.state.service.ts
 * en: Reactive signals surface (FU-P): isLoading/error/isEmpty/data + items computed.
 * es: Superficie reactiva isLoading/error/isEmpty/data.
 */
import { Injectable, computed, inject, signal } from '@angular/core';
import { LandingDataService } from '../data/landing.data.service';
import { LandingItem, LandingModel } from '../models/landing.model';

@Injectable()
export class LandingStateService {
  private readonly dataService = inject(LandingDataService);

  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly isEmpty = signal(false);
  readonly data = signal<LandingModel | null>(null);
  readonly items = computed<LandingItem[]>(() => this.data()?.items ?? []);

  load(): void {
    this.error.set(null);
    this.isLoading.set(true);
    this.dataService.getLanding()
      .then((model: LandingModel) => {
        this.data.set(model);
        this.isEmpty.set(model.items.length === 0);
      })
      .catch((e: unknown) => this.error.set(e instanceof Error ? e.message : 'load failed'))
      .finally(() => this.isLoading.set(false));
  }
}
