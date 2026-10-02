// One environment file per target. The build fileReplacements swap them.
export const environment = {
  production: false,
  apiBaseUrl: '/api',
  // Guard the app shell (`main`) behind the login page. Set false for a public area.
  requireAuth: true,
  useApiSimulation: true,
};
