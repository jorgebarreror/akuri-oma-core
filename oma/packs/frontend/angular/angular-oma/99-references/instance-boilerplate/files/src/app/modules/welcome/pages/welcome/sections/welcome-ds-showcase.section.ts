import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';
import { DsShowcaseItem } from '../business/models/welcome.model';

/** Dumb section: shows key design-system elements (colors, typography, radius, shadow, spacing). */
@Component({
  selector: 'app-welcome-ds-showcase-section',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <ds-container kind="section" name="welcome-ds-showcase" class="flex flex-col gap-4">
      <h2 class="text-lg font-bold sm:text-xl" style="color: var(--ds-surface-body-on)">
        {{ 'WELCOME.DS.TITLE' | transloco }}
      </h2>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        @for (item of items(); track item.labelKey) {
          <div
            class="flex items-center gap-3 p-4"
            style="background: var(--ds-surface-card); border-radius: var(--ds-radius-standard)">
            @if (item.kind === 'typography') {
              <span class="text-2xl leading-none" [style.font-family]="item.token">{{ item.sample }}</span>
            } @else {
              <span
                class="h-10 w-10 shrink-0"
                [style.background]="item.token"
                style="border-radius: var(--ds-radius-sm)"></span>
            }
            <div class="flex min-w-0 flex-col">
              <span class="truncate text-sm font-medium" style="color: var(--ds-surface-card-on)">
                {{ item.labelKey | transloco }}
              </span>
              <code class="truncate text-[11px]" style="color: var(--ds-text-muted)">{{ item.token }}</code>
            </div>
          </div>
        }
      </div>
    </ds-container>
  `,
})
export class WelcomeDsShowcaseSection {
  readonly items = input.required<DsShowcaseItem[]>();
}
