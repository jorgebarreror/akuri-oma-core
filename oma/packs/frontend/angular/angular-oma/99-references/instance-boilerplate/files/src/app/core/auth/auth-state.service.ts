import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthSession } from '@shared/api-sdk';
import { StorageService } from '@core/storage/storage.service';

/**
 * AuthStateService — the SINGLE owner of the auth session (user + tokens). Persisted through the
 * storage PORT (localStorage web / Capacitor Preferences native). Read by the guard, the auth
 * interceptor and the UI; written ONLY through it (setSession/clear).
 */
@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly storage = inject(StorageService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private static readonly KEY = 'auth_session';

  private readonly _session = signal<AuthSession | null>(this.restore());

  readonly session = this._session.asReadonly();
  readonly user = computed(() => this._session()?.user ?? null);
  readonly accessToken = computed(() => this._session()?.tokens.accessToken ?? null);
  readonly refreshToken = computed(() => this._session()?.tokens.refreshToken ?? null);
  /** A session exists (the token EXPIRY is enforced by the interceptor via 401 → refresh). */
  readonly isAuthenticated = computed(() => !!this._session()?.tokens.accessToken);

  /** The user's RBAC permissions (empty when signed out). */
  readonly permissions = computed<string[]>(() => this._session()?.user.permissions ?? []);

  /** True when the user holds this exact permission. */
  can(permission: string): boolean {
    return this.permissions().includes(permission);
  }

  /** True when the user holds ANY of the given permissions. */
  canAny(permissions: readonly string[]): boolean {
    const held = this.permissions();
    return permissions.some((p) => held.includes(p));
  }

  setSession(session: AuthSession): void {
    this._session.set(session);
    this.storage.setJson(AuthStateService.KEY, session);
  }

  clear(): void {
    this._session.set(null);
    this.storage.remove(AuthStateService.KEY);
  }

  private restore(): AuthSession | null {
    if (!this.isBrowser) return null;
    return this.storage.getJson<AuthSession>(AuthStateService.KEY);
  }
}
