import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { environment } from '@environments/environment';
import { AuthStateService } from '@core/auth/auth-state.service';

/**
 * authGuard — protects an AREA at the route level (never inside a component). When a session
 * is absent it redirects to the login page carrying the intended `returnUrl`. Set
 * `environment.requireAuth = false` to make an area public (e.g. a public marketing shell).
 */
export const authGuard: CanActivateFn = (_route, state) => {
  if (!environment.requireAuth) return true;
  const auth = inject(AuthStateService);
  if (auth.isAuthenticated()) return true;
  return inject(Router).createUrlTree(['/auth/login'], { queryParams: { returnUrl: state.url } });
};
