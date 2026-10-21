import { Pipe, PipeTransform, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { LANGUAGE_SERVICE } from '@shared/design/system';

/**
 * NOTE `pure: false`: the format depends on the ACTIVE language (a signal), so the pipe must
 * re-evaluate on every change-detection pass, not only when its input changes.
 *
 * localCurrency — formats money with the ACTIVE language's locale (ES ⇄ EN), unlike Angular's
 * built-in `currency` pipe which uses the static `LOCALE_ID`. Delegates to `CurrencyPipe`,
 * cached per locale. Falls back to `en` when no language service is provided.
 */
@Pipe({ name: 'localCurrency', standalone: true, pure: false })
export class LocalCurrencyPipe implements PipeTransform {
  private readonly lang = inject(LANGUAGE_SERVICE, { optional: true });
  private readonly cache = new Map<string, CurrencyPipe>();

  transform(
    value: number | string | null | undefined,
    currencyCode: string = 'USD',
    display: 'code' | 'symbol' | 'symbol-narrow' | boolean = 'symbol-narrow',
    digitsInfo?: string,
  ): string | null {
    if (value === null || value === undefined || value === '') return null;
    const locale = this.lang?.activeLang() ?? 'en';
    let pipe = this.cache.get(locale);
    if (!pipe) {
      pipe = new CurrencyPipe(locale);
      this.cache.set(locale, pipe);
    }
    return pipe.transform(value, currencyCode, display, digitsInfo);
  }
}
