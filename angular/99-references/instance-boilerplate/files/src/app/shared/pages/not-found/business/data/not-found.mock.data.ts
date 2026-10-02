import { NotFoundData } from '../models/not-found.model';

/**
 * Fake data (same type as the real backend). Every text is an i18n KEY (bilingual via
 * transloco). The mock switch lives in `not-found.data.service.ts`.
 */
export const NOT_FOUND_MOCK: NotFoundData = {
  code: '404',
  titleKey: 'NOT_FOUND.TITLE',
  messageKey: 'NOT_FOUND.MESSAGE',
};
