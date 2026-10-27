import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent } from '@shared/design/components';
import { NotFoundData } from '../business/models/not-found.model';

/** Dumb section: the big code + title + message. Data via @Input. */
@Component({
  selector: 'app-not-found-title-section',
  standalone: true,
  imports: [DsContainerComponent, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <ds-container kind="section" name="not-found-title" class="flex flex-col items-center gap-3 text-center">
      <p class="text-8xl font-bold leading-none" style="color: var(--ds-color-brand-primary-500)">
        {{ data().code }}
      </p>
      <h1 class="text-2xl font-bold" style="color: var(--ds-surface-card-on)">
        {{ data().titleKey | transloco }}
      </h1>
      <p class="text-sm leading-relaxed" style="color: var(--ds-text-muted)">
        {{ data().messageKey | transloco }}
      </p>
    </ds-container>
  `,
})
export class NotFoundTitleSection {
  readonly data = input.required<NotFoundData>();
}
