import { DOCUMENT, PLATFORM_ID, inject } from '@angular/core';
import { Injectable } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ColorDataService } from '../data/color.data.service';
import { ColorSwatch } from '../models/color.model';

/**
 * ColorStateService — OMA business/state.
 * Exposes the color inventory (from the data service) and resolves the ACTUAL
 * rendered hex of every token by asking the browser to paint it (getComputedStyle
 * resolves the color-mix() derived scales). Sections read state, never compute.
 */
@Injectable()
export class ColorStateService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly data = inject(ColorDataService);

  readonly groups = this.data.groups;

  /** Resolve a CSS token to its rendered hex (e.g. #084c61). Falls back to the raw value. */
  hexOf(token: string): string {
    if (!this.isBrowser) return '';
    const probe = this.document.createElement('div');
    probe.style.setProperty('background', `var(${token})`);
    this.document.body.appendChild(probe);
    const computed = this.document.defaultView?.getComputedStyle(probe).backgroundColor ?? '';
    probe.remove();
    return this.rgbToHex(computed);
  }

  /** Build the swatch list for a role: base token + each tonal step. */
  swatches(token: string, steps: number[]): ColorSwatch[] {
    const names = [token, ...steps.map((s) => `${token}-${s}`)];
    return names.map((name) => ({ name, hex: this.hexOf(name) }));
  }

  /** rgb(12, 76, 97) / rgba(..., 1) → #0c4c61 (lowercase). */
  private rgbToHex(rgb: string): string {
    const m = /rgba?\(([^)]+)\)/.exec(rgb);
    if (!m) return rgb;
    const parts = m[1].split(',').map((p) => p.trim());
    const r = Math.round(Number(parts[0]));
    const g = Math.round(Number(parts[1]));
    const b = Math.round(Number(parts[2]));
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  }
}