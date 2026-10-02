import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent } from '@shared/design/components';
import { ConfirmService } from '@core/confirm/confirm.service';

/**
 * ConfirmHostComponent — paints the single confirmation dialog from `ConfirmService`, aligned
 * with the design system (tokens only). Rendered ONCE at the app root.
 */
@Component({
  selector: 'app-confirm-host',
  standalone: true,
  imports: [TranslocoPipe, DsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (confirm.current(); as c) {
      <div class="app-confirm__backdrop" (click)="confirm.resolve(false)"></div>
      <div class="app-confirm" role="alertdialog" aria-modal="true" aria-labelledby="app-confirm-title">
        <h2 id="app-confirm-title" class="app-confirm__title">{{ c.titleKey | transloco }}</h2>
        <p class="app-confirm__msg">{{ c.messageKey | transloco }}</p>
        <div class="app-confirm__actions">
          <ds-button variant="ghost" size="md" type="button" (click)="confirm.resolve(false)">
            {{ (c.cancelKey ?? 'COMMON.CANCEL') | transloco }}
          </ds-button>
          <ds-button [variant]="c.tone === 'danger' ? 'danger' : 'primary'" size="md" type="button" (click)="confirm.resolve(true)">
            {{ (c.confirmKey ?? 'COMMON.CONFIRM') | transloco }}
          </ds-button>
        </div>
      </div>
    }
  `,
  styles: `
    .app-confirm__backdrop { position: fixed; inset: 0; z-index: var(--ds-z-modal, 1200); background: color-mix(in oklab, var(--ds-color-black) 45%, transparent); }
    .app-confirm {
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      z-index: calc(var(--ds-z-modal, 1200) + 1);
      width: min(420px, calc(100vw - 2rem));
      display: flex; flex-direction: column; gap: var(--ds-space-4);
      padding: var(--ds-space-6); border-radius: var(--ds-radius-standard);
      background: var(--ds-surface-card); color: var(--ds-surface-card-on);
      border: 1px solid var(--ds-border-subtle); box-shadow: var(--ds-shadow-lg);
    }
    .app-confirm__title { margin: 0; font-size: var(--ds-text-heading-3); font-weight: var(--ds-font-weight-semibold); }
    .app-confirm__msg { margin: 0; color: var(--ds-text-muted); font-size: var(--ds-text-small); }
    .app-confirm__actions { display: flex; justify-content: flex-end; gap: var(--ds-space-3); }
  `,
})
export class ConfirmHostComponent {
  protected readonly confirm = inject(ConfirmService);
}
