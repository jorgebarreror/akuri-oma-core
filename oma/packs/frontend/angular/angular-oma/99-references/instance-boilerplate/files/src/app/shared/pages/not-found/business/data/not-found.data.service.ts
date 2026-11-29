import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { NotFoundData } from '../models/not-found.model';
import { NOT_FOUND_MOCK } from './not-found.mock.data';

/**
 * The page's ONLY data contact. It owns the mock switch (real vs mock) and offers the SAME
 * typed contract for both adapters (mock-switch-isolated). When wired to a backend, replace
 * the mock branch with the api-sdk call — the state and sections do not change.
 */
@Injectable()
export class NotFoundDataService {
  /** Mock switch — lives ONLY here; default on for the starter. */
  private readonly useMock = signal(true);

  load(): Observable<NotFoundData> {
    if (this.useMock()) return of(NOT_FOUND_MOCK);
    // Real: return this.apiSdk.loadNotFound();
    return of(NOT_FOUND_MOCK);
  }
}
