import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { AuthStateService } from '@core/auth/auth-state.service';

/**
 * `*appCan` — structural RBAC directive. Renders its content ONLY when the user holds the
 * permission(s):
 *
 *   <button *appCan="'catalog:write'" ...>New</button>
 *   <button *appCan="['a', 'b']" ...>…</button>   (any of them)
 *
 * It re-evaluates reactively (the session signal), so a login/logout hides/shows the UI.
 */
@Directive({ selector: '[appCan]', standalone: true })
export class CanDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly auth = inject(AuthStateService);

  readonly appCan = input.required<string | readonly string[]>();

  constructor() {
    effect(() => {
      const required = this.appCan();
      const allowed = Array.isArray(required) ? this.auth.canAny(required) : this.auth.can(required as string);
      this.viewContainer.clear();
      if (allowed) this.viewContainer.createEmbeddedView(this.templateRef);
    });
  }
}
