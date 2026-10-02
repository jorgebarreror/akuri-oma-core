import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';

/** Dumb section: the recovery actions (go home / go back). No data, no state. */
@Component({
  selector: 'app-not-found-actions-section',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <ds-container kind="section" name="not-found-actions" class="flex items-center justify-center gap-3">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold"
        style="background: var(--ds-gradient-primary-to-accent); color: var(--ds-text-on-accent); border-radius: var(--ds-radius-standard)"
        (click)="goHome()">
        {{ 'NOT_FOUND.GO_HOME' | transloco }}
      </button>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold"
        style="background: var(--ds-surface-body); color: var(--ds-surface-page-on); border: 1px solid var(--ds-border-subtle); border-radius: var(--ds-radius-standard)"
        (click)="goBack()">
        {{ 'NOT_FOUND.GO_BACK' | transloco }}
      </button>
    </ds-container>
  `,
})
export class NotFoundActionsSection {
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  protected goHome(): void {
    this.router.navigate(['/main/welcome']);
  }

  protected goBack(): void {
    this.location.back();
  }
}
