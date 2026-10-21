import { Signal } from '@angular/core';
import { NotFoundData } from '../models/not-found.model';

/**
 * The SEAM (ports & adapters): the visual layer depends on THIS contract, not on the state
 * service. It exposes read-only signals + actions. See `state-contract-required`.
 */
export abstract class NotFoundStateContract {
  abstract readonly data: Signal<NotFoundData | null>;
  abstract readonly isLoading: Signal<boolean>;
  abstract readonly error: Signal<string | null>;
  abstract reload(): void;
}
