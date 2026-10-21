import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { ColorStateService } from '../business/state/color.state.service';
import { ColorRole } from '../business/models/color.model';

/**
 * ColorMainSection — dumb section (OMA sections/).
 * Renders the COLOR INVENTORY: every fundamental token from colors.css grouped
 * by section (Special, Brand, Design, State, Tooling). Each role shows its
 * official token name, resolved hex and a live swatch, plus its full tonal ramp
 * (50→950) when the role has a derived scale.
 */
@Component({
  selector: '[color-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    @for (group of state.groups; track group.id) {
      <ds-container kind="section" [name]="'color-' + group.id" [title]="group.titleKey | transloco">
        <div class="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          @for (role of group.roles; track role.token) {
            <div class="flex flex-col rounded-xl border border-brand-300 bg-white p-4 dark:border-brand-800 dark:bg-gray-900">
              <div class="flex items-center gap-3">
                <div class="h-8 w-8 rounded-lg ring-1 ring-gray-200 ring-inset dark:ring-gray-700"
                     [style.background]="'var(' + role.base + ')'"></div>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ role.label }}</p>
                  <code class="text-xs text-gray-500">{{ state.swatches(role.token, role.steps)[0].name }}
                    <span class="text-gray-400 font-mono uppercase">{{ state.swatches(role.token, role.steps)[0].hex }}</span>
                  </code>
                </div>
              </div>

              @if (role.steps.length > 0) {
                <div class="mt-3 flex flex-wrap gap-1.5">
                  @for (swatch of state.swatches(role.token, role.steps); track swatch.name) {
                    <div class="flex flex-col items-center gap-0.5 w-9">
                      <div class="h-9 w-9 rounded-md ring-1 ring-gray-200 ring-inset dark:ring-gray-700"
                           [style.background]="'var(' + swatch.name + ')'"
                           [attr.data-name]="swatch.name"
                           [attr.data-hex]="swatch.hex"
                           [title]="swatch.name + ' · ' + swatch.hex"></div>
                      <span class="text-[9px] leading-none text-gray-700 dark:text-gray-400">{{ role.steps[$index] }}</span>
                    </div>
                  }
                </div>
              }
            </div>
          }
        </div>
      </ds-container>
    }
  `,
})
export class ColorMainSection {
  protected readonly state = inject(ColorStateService);
}