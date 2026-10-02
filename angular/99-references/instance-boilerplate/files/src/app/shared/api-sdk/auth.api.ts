import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClient } from './api-client';
import { AuthSession, AuthUser, LoginCredentials } from './auth.types';

/**
 * AuthApi — the api-sdk controller for authentication. Pages/services reach it like any other
 * controller; the auth interceptor attaches the token and handles 401 by refreshing.
 */
@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly client = inject(ApiClient);
  private readonly base = '/auth';

  login(credentials: LoginCredentials): Observable<AuthSession> {
    return this.client.post<AuthSession>(`${this.base}/login`, credentials);
  }

  refresh(refreshToken: string): Observable<AuthSession> {
    return this.client.post<AuthSession>(`${this.base}/refresh`, { refreshToken });
  }

  logout(): Observable<void> {
    return this.client.post<void>(`${this.base}/logout`, {});
  }

  me(): Observable<AuthUser> {
    return this.client.get<AuthUser>(`${this.base}/me`);
  }
}
