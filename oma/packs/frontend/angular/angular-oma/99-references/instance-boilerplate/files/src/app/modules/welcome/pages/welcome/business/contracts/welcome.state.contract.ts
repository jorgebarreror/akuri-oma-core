import { Signal } from '@angular/core';
import { WelcomeContent } from '../models/welcome.model';

/**
 * The SEAM (ports & adapters): the visual layer depends on THIS contract, not on the state
 * service. It exposes read-only signals + actions (none here). See `state-contract-required`.
 */
export abstract class WelcomeStateContract {
  abstract readonly content: Signal<WelcomeContent | null>;
  abstract readonly isLoading: Signal<boolean>;
  abstract readonly error: Signal<string | null>;
  abstract reload(): void;
}
