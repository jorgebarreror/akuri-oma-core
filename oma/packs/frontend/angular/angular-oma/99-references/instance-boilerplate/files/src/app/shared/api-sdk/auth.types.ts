/** Auth domain types (the api-sdk auth controller). */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  /** RBAC permissions granted to the user (e.g. `catalog:read`, `catalog:write`). */
  permissions: string[];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  /** Epoch ms when the ACCESS token expires. */
  expiresAt: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthSession {
  user: AuthUser;
  tokens: AuthTokens;
}
