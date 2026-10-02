import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { AuthStateService } from '@core/auth/auth-state.service';
import { NotificationService } from '@core/notification/notification.service';

/**
 * permissionGuard — route-level RBAC. `permissionGuard('catalog:write')` (or an array for
 * `canAny`) lets the route through only when the signed-in user holds the permission; otherwise
 * it notifies and redirects. Pair it with the `*appCan` directive to also hide the entry UI.
 */
export function permissionGuard(required: string | readonly string[]): CanActivateFn {
  return () => {
    const auth = inject(AuthStateService);
    const router = inject(Router);
    const notifier = inject(NotificationService);
    const i18n = inject(TranslocoService);

    const allowed = Array.isArray(required) ? auth.canAny(required) : auth.can(required as string);
    if (allowed) return true;

    notifier.danger(i18n.translate('AUTH.FORBIDDEN'), 'auth');
    return router.createUrlTree(['/main/catalog']);
  };
}
