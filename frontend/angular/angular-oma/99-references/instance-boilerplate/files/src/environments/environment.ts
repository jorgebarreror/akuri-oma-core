// Akuri-OMA instance — default environment. One file per target:
// environment.ts, environment.develop.ts, environment.staging.ts, environment.prod.ts …
// No secret is hardcoded in the HTML; keys come from here (read by app.config.ts).
export const environment = {
  production: false,
  apiBaseUrl: '/api',
  // Guard the app shell (`main`) behind the login page. Set false for a public area.
  requireAuth: true,
  // TEMPORARY: enable the api-sdk simulation (in-memory backend, no server needed).
  // Set false / remove once the real api-sdk points to a backend.
  useApiSimulation: true,
};
