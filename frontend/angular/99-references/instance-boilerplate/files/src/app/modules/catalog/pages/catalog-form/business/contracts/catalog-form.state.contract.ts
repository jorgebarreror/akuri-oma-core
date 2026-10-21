import { Signal } from '@angular/core';
import { CatalogItem, CatalogUpsert } from '@shared/api-sdk';

/**
 * The SEAM (ports & adapters): the visual layer depends on THIS contract. `saved` increments
 * after a successful create/update so the orchestrator (not the state) decides to navigate.
 */
export abstract class CatalogFormStateContract {
  abstract readonly item: Signal<CatalogItem | null>;
  abstract readonly isEdit: Signal<boolean>;
  abstract readonly isLoading: Signal<boolean>;
  abstract readonly saving: Signal<boolean>;
  abstract readonly error: Signal<string | null>;
  /** Increments on every successful save (the page watches it to navigate back). */
  abstract readonly saved: Signal<number>;
  abstract load(id: string): void;
  abstract save(value: CatalogUpsert): void;
}
