import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * ds-media — the MULTIMEDIA primitive (standalone + OnPush) of the Akuri-OMA element group
 * "multimedia". It handles video/audio with the group's contract:
 *   - CONTROLS by default; `captions` (WebVTT tracks) for accessibility;
 *   - `poster` for video; lazy/`preload` honoured;
 *   - NON-INVASIVE BY DEFAULT: no padding/margin/surface; OPT-IN frame (`radius`) from tokens;
 *   - TOKEN-STYLED: the frame reads tokens; no literal value.
 *
 * Accessibility: pass `label` (the media's accessible name) and `captions` (track URLs).
 */
@Component({
  selector: 'ds-media',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ds-media',
    '[style.border-radius]': 'radius()',
    '[style.overflow]': "radius() !== '0' ? 'hidden' : null",
  },
  template: `
    @if (kind() === 'video') {
      <video
        [attr.src]="src()"
        [attr.poster]="poster() || null"
        [attr.controls]="controls() ? '' : null"
        [attr.autoplay]="autoplay() ? '' : null"
        [attr.muted]="muted() ? '' : null"
        [attr.loop]="loop() ? '' : null"
        [attr.playsinline]="''"
        [attr.preload]="preload()"
        [attr.aria-label]="label() || null"
        [style.object-fit]="fit()">
        @for (c of captionList(); track c) {
          <track kind="captions" [attr.src]="c" [attr.srclang]="lang()" [attr.label]="lang()" default />
        }
      </video>
    } @else {
      <audio
        [attr.src]="src()"
        [attr.controls]="controls() ? '' : null"
        [attr.preload]="preload()"
        [attr.aria-label]="label() || null"></audio>
    }
  `,
  styles: `
    :host { display: block; }
    video, audio { display: block; width: 100%; }
  `,
})
export class DsMediaComponent {
  readonly kind = input<'video' | 'audio'>('video');
  readonly src = input.required<string>();
  /** Accessible name (a11y). */
  readonly label = input('');
  /** Video poster (token/asset URL). */
  readonly poster = input('');
  /** WebVTT caption tracks. */
  readonly captions = input<string[]>([]);
  /** Language of the caption tracks. */
  readonly lang = input('en');
  readonly controls = input(true);
  readonly autoplay = input(false);
  readonly muted = input(false);
  readonly loop = input(false);
  readonly preload = input<'none' | 'metadata' | 'auto'>('metadata');
  readonly fit = input<'cover' | 'contain'>('contain');
  /** OPT-IN frame radius (token). Default 0 → non-invasive. */
  readonly radius = input('0');

  readonly captionList = computed(() => this.captions() ?? []);
}
