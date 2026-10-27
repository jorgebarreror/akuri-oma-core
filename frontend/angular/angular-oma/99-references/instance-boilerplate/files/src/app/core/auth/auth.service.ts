import { Injectable, inject } from '@angular/core';
import { Observable, catchError, finalize, of, shareReplay, tap, throwError } from 'rxjs';
import { AuthApi, AuthSession, LoginCredentials } from '@shared/api-sdk';
import { LoggerService } from '@core/observability/logger.service';
import { AuthStateService } from './auth-state.service';

/**
 * AuthService — the auth USE CASES (login / refresh / logout) over the api-sdk `AuthApi`.
 * It owns the token lifecycle in `AuthStateService`. `refresh()` is SINGLE-FLIGHT: concurrent
 * 401s share ONE refresh call, so a burst of failed requests triggers one refresh, not N.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(AuthApi);
  private readonly state = inject(AuthStateService);
  private readonly logger = inject(LoggerService);

  private refreshInFlight$: Observable<AuthSession> | null = null;

  get refreshing(): boolean {
    return this.refreshInFlight$ !== null;
  }

  login(credentials: LoginCredentials): Observable<AuthSession> {
    return this.api.login(credentials).pipe(tap((session) => this.state.setSession(session)));
  }

  /** Refresh the access token (single-flight). Rejects when there is no refresh token. */
  refresh(): Observable<AuthSession> {
    const refreshToken = this.state.refreshToken();
    if (!refreshToken) return throwError(() => new Error('no refresh token'));

    if (!this.refreshInFlight$) {
      this.refreshInFlight$ = this.api.refresh(refreshToken).pipe(
        tap((session) => this.state.setSession(session)),
        finalize(() => {
          this.refreshInFlight$ = null;
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }
    return this.refreshInFlight$;
  }

  logout(): void {
    this.api
      .logout()
      .pipe(catchError(() => of(void 0)))
      .subscribe();
    this.state.clear();
    this.logger.log('auth: logged out');
  }
}
