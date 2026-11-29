import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent, DsContainerComponent } from '@shared/design/components';
import { AuthService } from '@core/auth/auth.service';
import { AuthStateService } from '@core/auth/auth-state.service';

/** Layout section (account): the signed-in user + the logout action. */
@Component({
  selector: 'app-main-account-section',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <ds-container kind="section" name="main-account" class="flex items-center gap-3">
      @if (state.user(); as user) {
        <span class="hidden max-w-[12rem] truncate text-sm sm:inline" style="color: var(--ds-text-muted)">{{ user.name }}</span>
      }
      <ds-button variant="ghost" size="sm" type="button" icon="log-out" (click)="logout()">
        {{ 'AUTH.LOGOUT' | transloco }}
      </ds-button>
    </ds-container>
  `,
})
export class MainAccountSection {
  protected readonly state = inject(AuthStateService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
