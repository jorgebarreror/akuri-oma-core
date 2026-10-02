import { Injectable, signal } from '@angular/core';

/**
 * StatesStateService — OMA business/state (demonstration page).
 * Holds mutable demo counters for the interactive state chips.
 */
@Injectable()
export class StatesStateService {
  readonly toggled = signal(false);
  readonly loading = signal(true);

  /** Simulates a fetch: flip loading after a short delay. */
  simulateFetch(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 1200);
  }
}