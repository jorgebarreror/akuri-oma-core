import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { DsButtonComponent, DsContainerComponent, DsImageComponent } from '@shared/design/components';
import { WelcomeHeroData } from '../business/models/welcome.model';

/**
 * Dumb section: a COMPACT, expressive hero. Left: an eyebrow badge (logo + label) on a brand
 * gradient, a display title, a subtitle and the CTA. Right: the asset image, framed. All
 * visual values are tokens. The eyebrow uses the white logo (it sits on the brand gradient).
 */
@Component({
  selector: 'app-welcome-hero-section',
  standalone: true,
  imports: [DsContainerComponent, DsImageComponent, DsButtonComponent, TranslocoPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <ds-container
      kind="section"
      name="welcome-hero"
      class="relative grid items-center gap-6 overflow-hidden p-6 sm:p-8 lg:grid-cols-2"
      style="background: var(--ds-surface-card); border-radius: var(--ds-radius-standard); box-shadow: var(--ds-shadow-md)">
      <!-- decorative brand blob -->
      <div
        class="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full"
        style="background: var(--ds-gradient-primary-to-transparent); opacity: 0.25"></div>

      <div class="relative z-10 flex flex-col items-start gap-3">
        <span
          class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide"
          style="background: var(--ds-gradient-primary-to-accent); color: var(--ds-text-on-accent)">
          <ds-image [src]="hero().logoDarkPath" alt="" [width]="142" [height]="57" class="h-3.5 w-auto" />
          {{ 'WELCOME.HERO.EYEBROW' | transloco }}
        </span>

        <h2
          class="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
          style="color: var(--ds-surface-card-on); font-family: var(--ds-font-display)">
          {{ hero().titleKey | transloco }}
        </h2>

        <p class="max-w-md text-sm sm:text-base" style="color: var(--ds-text-muted)">
          {{ hero().subtitleKey | transloco }}
        </p>

        <div class="mt-1 flex flex-wrap items-center gap-3">
          <a [routerLink]="hero().ctaRoute" class="inline-flex">
            <ds-button>{{ hero().ctaLabelKey | transloco }}</ds-button>
          </a>
          <a
            [routerLink]="hero().ctaRoute"
            class="text-sm font-semibold underline-offset-4 hover:underline"
            style="color: var(--ds-color-brand-primary-500)">
            {{ 'WELCOME.HERO.LEARN_MORE' | transloco }}
          </a>
        </div>
      </div>

      <div class="relative z-10 flex justify-center">
        <ds-image
          class="w-full max-w-md"
          [aspect]="'3 / 2'"
          [src]="hero().imagePath"
          [alt]="hero().imageAltKey | transloco"
          [width]="480"
          [height]="320"
          [priority]="true"
          radius="var(--ds-radius-standard)" />
      </div>
    </ds-container>
  `,
})
export class WelcomeHeroSection {
  readonly hero = input.required<WelcomeHeroData>();
}
