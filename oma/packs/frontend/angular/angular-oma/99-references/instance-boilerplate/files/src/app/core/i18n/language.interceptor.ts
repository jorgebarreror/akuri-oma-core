import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LanguageStateService } from './language.state.service';

/** Sends the active language on every request (`Accept-Language`). */
export const languageInterceptor: HttpInterceptorFn = (req, next) => {
  const lang = inject(LanguageStateService).lang();
  return next(req.clone({ setHeaders: { 'Accept-Language': lang } }));
};
