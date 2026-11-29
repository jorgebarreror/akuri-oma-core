import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

/**
 * ds-image — the IMAGE primitive (standalone + OnPush) of the Akuri-OMA element group
 * "images". It enforces the group's contract:
 *   - OPTIMIZED: uses `ngSrc` (NgOptimizedImage) → lazy by default, sized, responsive;
 *     pass `priority` for above-the-fold images.
 *   - ACCESSIBLE: `alt` is REQUIRED (the compiler will not let you omit it).
 *   - NON-INVASIVE BY DEFAULT: no padding, no margin, no surface; the DS adds only an
 *     OPT-IN frame (`radius`, `aspect`) from tokens.
 *   - TOKEN-STYLED: the frame reads tokens; no literal value.
 *
 * Sizing: give `width`+`height` (intrinsic ratio) OR `fill` (layout-driven; the host must
 * be positioned by the parent container).
 */
@Component({
  selector: 'ds-image',
  standalone: true,
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ds-image',
    '[style.border-radius]': 'radius()',
    '[style.overflow]': "radius() !== '0' ? 'hidden' : null",
    '[style.aspect-ratio]': 'aspect() || null',
  },
  template: `
    <img
      [ngSrc]="src()"
      [alt]="alt()"
      [fill]="fill()"
      [width]="fill() ? 0 : width()"
      [height]="fill() ? 0 : height()"
      [priority]="priority()"
      [attr.loading]="priority() ? null : loading()"
      [style.object-fit]="fit()" />
  `,
  styles: `
    :host { display: block; }
    img { display: block; width: 100%; height: 100%; }
  `,
})
export class DsImageComponent {
  readonly src = input.required<string>();
  /** a11y mandatory. */
  readonly alt = input.required<string>();
  /** Intrinsic width (px) when not `fill`. */
  readonly width = input(0);
  /** Intrinsic height (px) when not `fill`. */
  readonly height = input(0);
  /** Layout-driven sizing (host sized by the parent). */
  readonly fill = input(false);
  readonly fit = input<'cover' | 'contain' | 'fill' | 'none'>('cover');
  /** OPT-IN frame radius (token). Default 0 → non-invasive. */
  readonly radius = input('0');
  /** OPT-IN aspect ratio, e.g. '16 / 9' or '4 / 3'. */
  readonly aspect = input('');
  readonly loading = input<'lazy' | 'eager'>('lazy');
  readonly priority = input(false);
}
