import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsContainerComponent, DsImageComponent } from '@shared/design/components';
import { ThemeService } from '@shared/design/system';

/**
 * Layout section (header): the app header. Theme-aware logo + the app title/subtitle.
 * This is CHROME — it used to be the welcome page's header and now belongs to the shell,
 * so it reads the app identity (`APP.*`), never page data.
 */
@Component({
  selector: 'app-main-header-section',
  standalone: true,
  imports: [DsContainerComponent, DsImageComponent, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-w-0' },
  template: `
    <ds-container kind="section" name="main-header" class="flex items-center gap-3 sm:gap-4">
      <ds-image
        [src]="logoSrc()"
        [alt]="'APP.TITLE' | transloco"
        [width]="142"
        [height]="57"
        [priority]="true"
        class="w-24 shrink-0 sm:w-36" />
      <div class="flex min-w-0 flex-col">
        <span class="truncate text-lg font-bold sm:text-xl" style="color: var(--ds-surface-page-on)">
          {{ 'APP.TITLE' | transloco }}
        </span>
        <span class="hidden truncate text-xs sm:block sm:text-sm" style="color: var(--ds-text-muted)">
          {{ 'APP.SUBTITLE' | transloco }}
        </span>
      </div>
    </ds-container>
  `,
})
export class MainHeaderSection {
  private readonly theme = inject(ThemeService);
  readonly logoSrc = computed(() =>
    this.theme.isDark() ? '/logos/akuri-logo-white.svg' : '/logos/akuri-logo-black.svg',
  );
}
