/** shared/api-sdk — the ONLY backend contact. Pages depend on these controllers, never on HttpClient. */
export { ApiClient } from './api-client';
export { CatalogApi } from './catalog.api';
export { AuthApi } from './auth.api';
export type { Page, ApiError } from './api.types';
export type {
  CatalogItem,
  CatalogUpsert,
  CatalogQuery,
  CatalogPage,
  CatalogStatus,
} from './catalog.types';
export type { AuthUser, AuthTokens, AuthSession, LoginCredentials } from './auth.types';
