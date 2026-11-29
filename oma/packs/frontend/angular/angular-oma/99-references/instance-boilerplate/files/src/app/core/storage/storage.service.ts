import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * StorageService — the durable-storage PORT. On the web it uses `localStorage`; in a Capacitor
 * native shell a `Preferences` adapter can be plugged in (`useNative(port)`) for more durable
 * storage. Every durable key (session, theme cache) goes through HERE, never through a bare
 * `localStorage`. The working memory (M4) stays `sessionStorage` — ephemeral by nature.
 */
export interface StoragePort {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

function webStorage(): StoragePort | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const ls = localStorage;
    return {
      get: (key) => ls.getItem(key),
      set: (key, value) => ls.setItem(key, value),
      remove: (key) => ls.removeItem(key),
    };
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private native: StoragePort | null = null;

  /** Plug a native adapter (e.g. Capacitor Preferences). */
  useNative(port: StoragePort): void {
    this.native = port;
  }

  private get store(): StoragePort | null {
    return this.native ?? (this.isBrowser ? webStorage() : null);
  }

  get(key: string): string | null {
    try {
      return this.store?.get(key) ?? null;
    } catch {
      return null;
    }
  }

  set(key: string, value: string): void {
    try {
      this.store?.set(key, value);
    } catch {
      /* quota or unavailable — ignore */
    }
  }

  remove(key: string): void {
    try {
      this.store?.remove(key);
    } catch {
      /* ignore */
    }
  }

  getJson<T>(key: string): T | null {
    const raw = this.get(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  setJson(key: string, value: unknown): void {
    this.set(key, JSON.stringify(value));
  }
}
