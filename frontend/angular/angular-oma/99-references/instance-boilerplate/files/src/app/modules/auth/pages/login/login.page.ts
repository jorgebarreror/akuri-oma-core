import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent, DsContainerComponent, DsFormFieldComponent, DsFormInputComponent } from '@shared/design/components';
import { ThemeService } from '@shared/design/system';
import { AuthService } from '@core/auth/auth.service';

/**
 * @akuri-page
 * page:      login
 * route:     /auth/login
 * view:      VL1 — single file (no sections)
 * function:  FL0 — no page logic layer (it delegates to core/auth)
 * spine:     page → area(body)
 * logic:     core/auth (AuthService · AuthStateService) + api-sdk (AuthApi)
 * lifecycle: OPEN (no preload)
 *
 * The public login page. On success it navigates to the `returnUrl` the guard captured.
 * It lives OUTSIDE the app shell (no layout): it is the app's public entry.
 */
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    TranslocoPipe,
    DsContainerComponent,
    DsFormFieldComponent,
    DsFormInputComponent,
    DsButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:block; width:100%; height:100%' },
  template: `
    <ds-container kind="page" page="login">
      <ds-container kind="area" name="body" class="flex min-h-screen items-center justify-center p-4">
        <div
          class="flex w-full max-w-sm flex-col gap-6 rounded-2xl border p-8"
          style="border-color: var(--ds-border-subtle); background: var(--ds-surface-card); box-shadow: var(--ds-shadow-lg)">
          <div class="flex flex-col gap-1">
            <h1 class="text-xl font-bold" style="color: var(--ds-surface-card-on)">{{ 'AUTH.TITLE' | transloco }}</h1>
            <p class="text-sm" style="color: var(--ds-text-muted)">{{ 'AUTH.SUBTITLE' | transloco }}</p>
          </div>

          <form class="flex flex-col gap-4" (submit)="submit($event)">
            <ds-form-field [label]="'AUTH.EMAIL' | transloco" [required]="true">
              <ds-form-input type="email" autocomplete="username" [value]="email()" (valueChange)="email.set($event)" />
            </ds-form-field>
            <ds-form-field [label]="'AUTH.PASSWORD' | transloco" [required]="true">
              <ds-form-input type="password" autocomplete="current-password" [value]="password()" (valueChange)="password.set($event)" />
            </ds-form-field>
            @if (error()) {
              <p class="text-sm" style="color: var(--ds-color-state-danger)">{{ error() | transloco }}</p>
            }
            <ds-button variant="primary" size="md" type="submit" class="w-full" [disabled]="!valid()" [loading]="loading()">
              {{ 'AUTH.SIGN_IN' | transloco }}
            </ds-button>
          </form>

          <p class="text-xs" style="color: var(--ds-text-muted)">{{ 'AUTH.DEMO_HINT' | transloco }}</p>
        </div>
      </ds-container>
    </ds-container>
  `,
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly email = signal('demo@akuri.dev');
  protected readonly password = signal('demo1234');
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  constructor() {
    inject(ThemeService).pageMetadata.set({
      page: 'login',
      route: '/auth/login',
      ui: { containers: ['page', 'area'], rows: [], sections: [], fields: ['email', 'password'] },
      logic: { dataModels: ['LoginCredentials', 'AuthSession'], services: ['AuthService', 'AuthApi'], components: [] },
      seo: { title: 'Iniciar sesión', description: 'Acceso a la aplicación.', canonical: '/auth/login', robots: 'noindex,nofollow', openGraph: {} },
      ai: {
        summary: 'Login page: authenticates with email + password and returns to the intended route.',
        entities: ['AuthUser'],
        capabilities: ['sign in'],
        actions: ['login'],
        sources: ['core/auth → api-sdk (AuthApi)'],
      },
      lifecycle: { load: 'none', onExit: 'teardown' },
    });
  }

  protected valid(): boolean {
    return !!this.email() && !!this.password();
  }

  protected submit(event: Event): void {
    event.preventDefault();
    if (!this.valid()) return;
    this.loading.set(true);
    this.error.set(null);
    this.auth.login({ email: this.email(), password: this.password() }).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/main/welcome';
        this.router.navigateByUrl(returnUrl);
      },
      error: () => {
        this.error.set('AUTH.ERROR');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
}
