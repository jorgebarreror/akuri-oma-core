/**
 * App-level constants (not secrets). Secrets/environment come from `environments/`.
 */
export const APP_CONFIG = {
  defaultLang: 'es',
  availableLangs: ['es', 'en'] as const,
} as const;
