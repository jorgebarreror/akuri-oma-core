import { Signal } from '@angular/core';
import { CatalogItem, CatalogStatus } from '@shared/api-sdk';

/**
 * The SEAM (ports & adapters): the visual layer depends on THIS contract, not on the state
 * service. Read-only signals + actions. See `state-contract-required`.
 */
export abstract class CatalogListStateContract {
  abstract readonly items: Signal<CatalogItem[]>;
  abstract readonly total: Signal<number>;
  abstract readonly isLoading: Signal<boolean>;
  abstract readonly error: Signal<string | null>;
  abstract readonly search: Signal<string>;
  abstract readonly status: Signal<CatalogStatus | ''>;
  /** Increments after a successful delete (the page watches it to notify). */
  abstract readonly removed: Signal<number>;
  abstract load(): void;
  abstract setSearch(value: string): void;
  abstract setStatus(value: CatalogStatus | ''): void;
  abstract remove(id: string): void;
}
