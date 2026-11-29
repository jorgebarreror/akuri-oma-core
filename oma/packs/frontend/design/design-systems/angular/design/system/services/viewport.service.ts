import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ViewportSize } from '../themes/theme.model';

/**
 * ViewportService — detects and tracks the current viewport size (mobile /
 * tablet / desktop) reactively. Used by responsive design decisions.
 */
@Injectable({ providedIn: 'root' })
export class ViewportService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly _width = signal<number>(this.isBrowser ? window.innerWidth : 1024);

  readonly width = this._width.asReadonly();
  readonly isMobile = computed(() => this._width() < 640);
  readonly isTablet = computed(() => this._width() >= 640 && this._width() < 1024);
  readonly isDesktop = computed(() => this._width() >= 1024);
  readonly size = computed<ViewportSize>(() =>
    this.isMobile() ? 'mobile' : this.isTablet() ? 'tablet' : 'desktop',
  );

  constructor() {
    if (this.isBrowser) {
      window.addEventListener('resize', () => this._width.set(window.innerWidth));
    }
  }
}