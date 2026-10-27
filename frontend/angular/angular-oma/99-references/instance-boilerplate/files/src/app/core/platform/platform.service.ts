import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/** Minimal shape of the Capacitor global (detected at runtime — no hard dependency). */
interface CapacitorGlobal {
  isNativePlatform?: () => boolean;
  getPlatform?: () => string;
  Plugins?: Record<string, unknown>;
}

/**
 * PlatformService — detects WHERE the SAME build runs: the browser/PWA or a Capacitor native
 * shell (iOS/Android). It is the ONLY place that branches on the runtime; the rest of the app
 * reads `isNative` / `isPwa` / the optional Capacitor plugins.
 */
@Injectable({ providedIn: 'root' })
export class PlatformService {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly cap = (globalThis as unknown as { Capacitor?: CapacitorGlobal }).Capacitor;

  /** True inside a Capacitor native shell. */
  readonly isNative = signal(this.cap?.isNativePlatform?.() ?? false);
  /** 'web' | 'ios' | 'android' (Capacitor) — 'web' in the browser. */
  readonly platform = signal<string>(this.cap?.getPlatform?.() ?? 'web');
  /** True when launched as an installed PWA (standalone display mode). */
  readonly isPwa = signal(this.detectPwa());

  /** The Capacitor Network plugin, when native (else null) — used by NetworkStateService. */
  get capacitorNetwork(): { addListener?: (e: string, cb: (s: { connected: boolean }) => void) => void; getStatus?: () => Promise<{ connected: boolean }> } | null {
    const plugins = this.cap?.Plugins as Record<string, unknown> | undefined;
    return (plugins?.['Network'] as never) ?? null;
  }

  private detectPwa(): boolean {
    if (!this.isBrowser) return false;
    return this.doc.defaultView?.matchMedia?.('(display-mode: standalone)').matches ?? false;
  }
}
