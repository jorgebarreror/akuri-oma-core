import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { NetworkStateService } from '@core/services/network-state.service';

/**
 * networkInterceptor — the CONNECTION level: it tracks in-flight requests (for a busy signal)
 * and flips the offline flag when a transport failure (status 0: offline/DNS/CORS/aborted) is
 * seen, clearing it on any success. The app can render a persistent "offline" banner from
 * `NetworkStateService.offline`.
 */
export const networkInterceptor: HttpInterceptorFn = (req, next) => {
  const net = inject(NetworkStateService);
  net.begin();
  return next(req).pipe(
    tap({
      next: () => net.setOffline(false),
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 0) net.setOffline(true);
      },
    }),
    finalize(() => net.end()),
  );
};
