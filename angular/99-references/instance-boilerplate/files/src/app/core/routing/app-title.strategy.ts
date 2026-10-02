import { Injectable, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TitleStrategy } from '@angular/router';
import { ThemeService } from '@shared/design/system';

/**
 * AppTitleStrategy — the document title follows the page DESCRIPTOR (`pageMetadata.seo.title`).
 *
 * It is REACTIVE (an `effect` on the descriptor signal) instead of overriding `updateTitle`:
 * with lazy routes the page sets its descriptor slightly after the router computes the title,
 * so reading it once in `updateTitle` misses it. Registered as `TitleStrategy` in app.config.ts.
 */
@Injectable({ providedIn: 'root' })
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly theme = inject(ThemeService);

  constructor() {
    super();
    effect(() => {
      const seo = this.theme.pageMetadata()?.seo;
      this.title.setTitle(seo?.title ? `${seo.title}` : 'Akuri-OMA');
    });
  }

  /** Kept for the contract: the title is driven by the descriptor signal above. */
  override updateTitle(): void {}
}
