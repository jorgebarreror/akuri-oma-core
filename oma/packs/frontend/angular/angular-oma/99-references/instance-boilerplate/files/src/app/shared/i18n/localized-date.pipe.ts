import { Pipe, PipeTransform, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LANGUAGE_SERVICE } from '@shared/design/system';

/**
 * NOTE `pure: false`: the format depends on the ACTIVE language (a signal), so the pipe must
 * re-evaluate on every change-detection pass, not only when its input changes.
 *
 * localDate — formats a date with the ACTIVE language's locale (ES ⇄ EN), unlike Angular's
 * built-in `date` pipe which uses the static `LOCALE_ID`. Delegates to `DatePipe`, cached per
 * locale. Falls back to `en` when no language service is provided.
 */
@Pipe({ name: 'localDate', standalone: true, pure: false })
export class LocalDatePipe implements PipeTransform {
  private readonly lang = inject(LANGUAGE_SERVICE, { optional: true });
  private readonly cache = new Map<string, DatePipe>();

  transform(
    value: string | number | Date | null | undefined,
    format: string = 'short',
    timezone?: string,
  ): string | null {
    if (value === null || value === undefined || value === '') return null;
    const locale = this.lang?.activeLang() ?? 'en';
    let pipe = this.cache.get(locale);
    if (!pipe) {
      pipe = new DatePipe(locale);
      this.cache.set(locale, pipe);
    }
    return pipe.transform(value, format, timezone);
  }
}
