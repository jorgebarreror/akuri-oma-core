import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Snapshot format version. Bump it when the shape of the persisted data changes. */
export const WORKING_MEMORY_VERSION = '1.0';

/**
 * WorkingMemoryService — the M4 mechanism: ephemeral view-state persistence
 * (sessionStorage), SSR-safe, with a TTL and a VERSION.
 *
 * The page state reads the snapshot FIRST, and falls back to the loader when it is too old
 * OR written with a different `version` (a stale snapshot whose shape changed is DISCARDED,
 * never restored). Bump the `version` whenever the persisted shape changes.
 * See 01-principles/06-pages.md.
 */
@Injectable({ providedIn: 'root' })
export class WorkingMemoryService {
  private readonly platformId = inject(PLATFORM_ID);
  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  save<T>(feature: string, key: string, data: T, version: string = WORKING_MEMORY_VERSION): void {
    if (!this.isBrowser) return;
    try {
      sessionStorage.setItem(this.resolveKey(feature, key), JSON.stringify({ data, ts: Date.now(), v: version }));
    } catch (e) {
      console.warn('[WorkingMemory] save failed', e);
    }
  }

  restore<T>(feature: string, key: string, maxAgeMs: number, version: string = WORKING_MEMORY_VERSION): T | null {
    if (!this.isBrowser) return null;
    const storageKey = this.resolveKey(feature, key);
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // Discard a stale snapshot: different version (shape changed) or too old.
      if (parsed.v !== version) {
        sessionStorage.removeItem(storageKey);
        return null;
      }
      if (maxAgeMs && parsed.ts && Date.now() - parsed.ts > maxAgeMs) {
        sessionStorage.removeItem(storageKey);
        return null;
      }
      return parsed.data as T;
    } catch (e) {
      console.warn('[WorkingMemory] restore failed', e);
      return null;
    }
  }

  clear(feature: string, key: string): void {
    if (!this.isBrowser) return;
    sessionStorage.removeItem(this.resolveKey(feature, key));
  }

  private resolveKey(feature: string, key: string): string {
    return `ds_wm_${feature}_${key}`;
  }
}
