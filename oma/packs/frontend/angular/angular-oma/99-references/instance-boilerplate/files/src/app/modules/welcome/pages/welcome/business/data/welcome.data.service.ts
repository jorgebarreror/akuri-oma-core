import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { WelcomeContent } from '../models/welcome.model';
import { WELCOME_MOCK } from './welcome.mock.data';

/**
 * The page's ONLY data contact. It owns the mock switch (real vs mock) and offers the SAME
 * typed contract for both adapters (mock-switch-isolated). When wired to a backend, replace
 * the mock branch with the api-sdk call — the state and sections do not change.
 */
@Injectable()
export class WelcomeDataService {
  /** Mock switch — lives ONLY here; default on for the starter. */
  private readonly useMock = signal(true);

  load(): Observable<WelcomeContent> {
    if (this.useMock()) return of(WELCOME_MOCK);
    // Real: return this.apiSdk.loadWelcome();   // the api-sdk is the only backend contact
    return of(WELCOME_MOCK);
  }
}
