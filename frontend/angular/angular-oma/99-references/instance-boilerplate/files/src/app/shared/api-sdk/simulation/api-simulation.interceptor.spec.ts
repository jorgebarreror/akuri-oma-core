import { beforeEach, describe, expect, it } from 'vitest';
import { HttpErrorResponse, HttpHeaders, HttpRequest, HttpResponse } from '@angular/common/http';
import { EnvironmentInjector, createEnvironmentInjector, runInInjectionContext } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { apiSimulationInterceptor } from './api-simulation.interceptor';
import { AuthSim } from './auth.sim';
import { CatalogDb } from './catalog.db';

/**
 * Tests the SIMULATION at the transport level: the interceptor answers the api-sdk's HTTP calls
 * from the in-memory backends (auth + catalog) so the real SDK path is exercised with no server.
 */
describe('apiSimulationInterceptor (api-sdk simulation)', () => {
  let injector: EnvironmentInjector;
  let auth: AuthSim;

  beforeEach(() => {
    injector = createEnvironmentInjector([AuthSim, CatalogDb]);
    auth = injector.get(AuthSim);
  });

  const run = (req: HttpRequest<unknown>) =>
    runInInjectionContext(injector, () =>
      apiSimulationInterceptor(req, () => {
        throw new Error('must not pass through');
      }),
    );

  const authed = (url: string, method = 'GET', body?: unknown) => {
    const session = auth.login({ email: 'demo@akuri.dev', password: 'demo1234' });
    const headers = new HttpHeaders({ Authorization: `Bearer ${session?.tokens.accessToken}` });
    return new HttpRequest(method, url, body ?? null, { headers });
  };

  it('logs in and issues tokens (POST /api/auth/login)', async () => {
    const res = await firstValueFrom(
      run(new HttpRequest('POST', '/api/auth/login', { email: 'a@b.co', password: 'x' })),
    );
    expect((res as HttpResponse<{ tokens: { accessToken: string } }>).body?.tokens.accessToken).toMatch(/^atk-/);
  });

  it('rejects the catalog without a token (401)', async () => {
    await expect(firstValueFrom(run(new HttpRequest('GET', '/api/catalog')))).rejects.toBeInstanceOf(HttpErrorResponse);
  });

  it('lists the catalog with a valid token', async () => {
    const res = await firstValueFrom(run(authed('/api/catalog')));
    expect((res as HttpResponse<{ total: number }>).body?.total).toBe(6);
  });

  it('creates then lists 7 with a valid token', async () => {
    const body = { name: 'Nuevo', category: 'Testing', status: 'draft', price: 1, description: '' };
    const created = await firstValueFrom(run(authed('/api/catalog', 'POST', body)));
    expect((created as HttpResponse<{ id: string }>).body?.id).toMatch(/^itm-/);
    const list = await firstValueFrom(run(authed('/catalog')));
    expect((list as HttpResponse<{ total: number }>).body?.total).toBe(7);
  });
});
