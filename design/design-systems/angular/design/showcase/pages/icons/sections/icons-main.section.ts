import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {  DsContainerComponent  } from '../../../../components/layout';
import { DsIconComponent } from '../../../../components';
import { DS_ICON_REGISTRY, type DsIconName } from '../../../../components/display/icon';
import { DS_EXTERNAL_ICON_REGISTRY, type DsExternalIconName } from '../../../../components/display/icon';

/** Curated icon names grouped by domain (mirrors DS_ICON_REGISTRY). */
const ICON_GROUPS: { label: string; names: DsIconName[] }[] = [
  {
    label: 'Navigation',
    names: ['home', 'menu', 'sidebar', 'search', 'bell', 'calendar', 'mail', 'globe', 'map-pin'],
  },
  {
    label: 'Actions',
    names: ['plus', 'minus', 'check', 'check-circle', 'x', 'x-circle', 'more-vertical', 'edit', 'trash-2', 'download', 'upload', 'external-link'],
  },
  {
    label: 'Arrows & chevrons',
    names: ['arrow-up', 'arrow-down', 'arrow-left', 'arrow-right', 'chevron-up', 'chevron-down', 'chevron-left', 'chevron-right'],
  },
  {
    label: 'Status & feedback',
    names: ['info', 'alert-circle', 'alert-triangle', 'help-circle', 'shield-alert', 'eye', 'eye-off', 'lock', 'key', 'refresh-cw'],
  },
  {
    label: 'Business',
    names: ['banknote', 'wallet', 'credit-card', 'file-text', 'file-up', 'package', 'truck', 'building', 'bar-chart', 'pie-chart', 'trending-up', 'printer'],
  },
  {
    label: 'Users & misc',
    names: ['user', 'users', 'settings', 'cog', 'moon', 'sun', 'star', 'heart', 'zap', 'sparkles', 'send', 'log-out'],
  },
];

/**
 * IconsMainSection — dumb section (OMA sections/).
 * Demonstrates the ds-icon wrapper (curated Lucide registry) grouped by domain,
 * with size prefabs and token-driven tones.
 */
@Component({
  selector: '[icons-main]',
  standalone: true,
  imports: [TranslocoPipe, DsContainerComponent, DsIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents;' },
  template: `
    <ds-container kind="section" name="icons" [title]="'SHOWCASE_ICONS.TITLE' | transloco">
      <p class="mb-4 text-sm text-gray-500 dark:text-gray-400">Icon library: Lucide, wrapped by ds-icon ({{ registryCount }} curated icons). Color inherits currentColor (token-driven); size presets xs→xl.</p>

      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div>
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Size presets</p>
          <div class="flex flex-wrap items-center gap-5 text-gray-600 dark:text-gray-300">
            <ds-icon name="home" size="xs"/>
            <ds-icon name="home" size="sm"/>
            <ds-icon name="home" size="md"/>
            <ds-icon name="home" size="lg"/>
            <ds-icon name="home" size="xl"/>
          </div>
        </div>

        <div>
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Tones (token-driven text colors)</p>
          <div class="flex flex-wrap items-center gap-4">
            <ds-icon name="check-circle" size="xl" color="var(--ds-status-success)"/>
            <ds-icon name="alert-circle" size="xl" color="var(--ds-status-danger)"/>
            <ds-icon name="alert-triangle" size="xl" color="var(--ds-status-warning)"/>
            <ds-icon name="info" size="xl" color="var(--ds-status-info)"/>
            <ds-icon name="sparkles" size="xl" color="var(--ds-color-brand-accent)"/>
          </div>
        </div>

        @for (group of groups; track group.label) {
          <div>
            <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">{{ group.label }}</p>
            <div class="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
              @for (name of group.names; track name) {
                <div class="flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-2 py-3 dark:border-gray-800 dark:bg-gray-800/40">
                  <ds-icon [name]="name" size="xl" class="text-gray-500 dark:text-gray-400"/>
                  <code class="text-[9px] leading-tight text-center text-gray-400 break-all">{{ name }}</code>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </ds-container>

    <ds-container kind="section" name="icons-external" [title]="'SHOWCASE_ICONS.EXTERNAL_TITLE' | transloco">
      <p class="mb-4 text-sm text-gray-500 dark:text-gray-400">External / custom SVGs stored locally (public/assets/icons) are rendered inline so they inherit currentColor — same theming as Lucide. Register each stored file in ds-external-icon-registry.ts.</p>

      <div class="flex flex-col gap-6 rounded-2xl border border-brand-300 bg-white p-6 dark:border-brand-800 dark:bg-gray-900">
        <div>
          <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Stored SVGs (inline, theme-aware)</p>
          <div class="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
            @for (name of externalNames; track name) {
              <div class="flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-2 py-3 dark:border-gray-800 dark:bg-gray-800/40">
                <ds-icon [name]="name" size="xl" class="text-gray-600 dark:text-gray-300"/>
                <code class="text-[9px] leading-tight text-center text-gray-400 break-all">{{ name }}</code>
              </div>
            }
          </div>
        </div>
      </div>
    </ds-container>
  `,
})
export class IconsMainSection {
  protected readonly groups = ICON_GROUPS;
  protected readonly registryCount = Object.keys(DS_ICON_REGISTRY).length;
  protected readonly externalNames = Object.keys(DS_EXTERNAL_ICON_REGISTRY) as DsExternalIconName[];
}