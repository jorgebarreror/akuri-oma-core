import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

interface ThemeFonts {
  primary?: string;
  secondary?: string;
}

const FONT_MAP: Record<string, ThemeFonts> = {
  invesnetwork: { primary: 'Outfit', secondary: 'Inter' },
};

const LOADED_FONTS = new Set<string>(['Inter', 'JetBrains Mono']);

@Injectable({ providedIn: 'root' })
export class FontLoaderService {
  private doc = inject(DOCUMENT);
  private link: HTMLLinkElement | null = null;

  loadThemeFonts(themeName: string): void {
    const fonts = FONT_MAP[themeName];
    if (!fonts) return;

    const fontsToLoad: string[] = [];
    if (fonts.primary && !LOADED_FONTS.has(fonts.primary)) fontsToLoad.push(fonts.primary);
    if (fonts.secondary && !LOADED_FONTS.has(fonts.secondary)) fontsToLoad.push(fonts.secondary);
    if (fontsToLoad.length === 0) return;

    const families = fontsToLoad.map(f => `family=${f}:wght@400;500;600`).join('&');
    const url = `https://fonts.googleapis.com/css2?${families}&display=swap`;

    if (this.link) this.link.remove();
    this.link = this.doc.createElement('link');
    this.link.rel = 'stylesheet';
    this.link.href = url;
    this.doc.head.appendChild(this.link);
    fontsToLoad.forEach(f => LOADED_FONTS.add(f));
  }
}