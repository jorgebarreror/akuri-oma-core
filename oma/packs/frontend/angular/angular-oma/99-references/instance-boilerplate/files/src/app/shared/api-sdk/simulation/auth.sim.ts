import { Injectable } from '@angular/core';
import { AuthSession, AuthUser, LoginCredentials } from '../auth.types';

/**
 * ⚠ TEMPORARY — in-memory auth backend for the api-sdk SIMULATION.
 *
 * STATELESS on purpose: the issued tokens ENCODE their issue time (`atk-<n>-<ts>`), so any
 * instance can validate them without shared state (immune to bundler/DI duplications). The
 * access token has a SHORT ttl so the 401 → refresh → retry flow is observable. Delete with
 * `simulation/` when the real backend exists.
 */
const ACCESS_TTL_MS = 30_000;
const REFRESH_TTL_MS = 60 * 60 * 1000;

const DEMO_USER: AuthUser = {
  id: 'usr-1',
  name: 'Demo',
  email: 'demo@akuri.dev',
  permissions: ['catalog:read', 'catalog:write'],
};
const VIEWER_PERMISSIONS = ['catalog:read'];

@Injectable({ providedIn: 'root' })
export class AuthSim {
  private issue(user: AuthUser): AuthSession {
    const n = (AuthSim.seq += 1);
    const ts = Date.now();
    return {
      user,
      tokens: {
        accessToken: `atk-${n}-${ts}`,
        refreshToken: `rtk-${n}-${ts}`,
        expiresAt: ts + ACCESS_TTL_MS,
      },
    };
  }

  private static seq = 0;

  login(credentials: LoginCredentials): AuthSession | null {
    if (!credentials?.email || !credentials?.password) return null;
    const name = credentials.email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (m) => m.toUpperCase());
    // Demo RBAC: an email containing "viewer" gets read-only; anyone else gets full catalog access.
    const permissions = /viewer/i.test(credentials.email) ? VIEWER_PERMISSIONS : DEMO_USER.permissions;
    return this.issue({ id: 'usr-1', name, email: credentials.email, permissions });
  }

  refreshSession(refreshToken: string): AuthSession | null {
    const parsed = /^rtk-\d+-(\d+)$/.exec(refreshToken);
    if (!parsed || Number(parsed[1]) + REFRESH_TTL_MS < Date.now()) return null;
    return this.issue(DEMO_USER);
  }

  verify(accessToken: string): AuthUser | null {
    const parsed = /^atk-\d+-(\d+)$/.exec(accessToken);
    if (!parsed || Number(parsed[1]) + ACCESS_TTL_MS < Date.now()) return null;
    return DEMO_USER;
  }
}
